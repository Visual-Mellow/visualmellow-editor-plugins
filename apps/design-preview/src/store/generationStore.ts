import { create } from "zustand";

import type {
  GeneratedAudioCue,
  GenerationJobCreateRequest,
  GenerationJobStatusResponse,
} from "../../../../packages/api-client/src";

import { api } from "../../../../packages/api-client/src";

export type GenerationUiStatus =
  | "idle"
  | "submitting"
  | "queued"
  | "processing"
  | "completed"
  | "failed";

export interface GenerationAudioResult {
  cues: GeneratedAudioCue[];
  cueCount: number;
  totalDurationMs: number;
  completedAt: string;
}

export interface StorageAdapter {
  getItem(key: string): string | null;
  setItem(key: string, value: string): void;
  removeItem(key: string): void;
}

interface PersistedGeneration {
  jobId: string;
  submittedAt: string;
  totalDurationMs: number;
}

const STORAGE_KEY = "visualmellow:generation-job:v1";
const POLL_INTERVAL_MS = 3000;

const browserStorage: StorageAdapter = {
  getItem(key) {
    try {
      return typeof window !== "undefined"
        ? window.localStorage.getItem(key)
        : null;
    } catch {
      return null;
    }
  },

  setItem(key, value) {
    try {
      if (typeof window !== "undefined") {
        window.localStorage.setItem(key, value);
      }
    } catch {
      // Storage can be unavailable in restricted browser contexts.
    }
  },

  removeItem(key) {
    try {
      if (typeof window !== "undefined") {
        window.localStorage.removeItem(key);
      }
    } catch {
      // Ignore storage cleanup failures.
    }
  },
};

function persistGeneration(value: PersistedGeneration): void {
  browserStorage.setItem(STORAGE_KEY, JSON.stringify(value));
}

function readPersistedGeneration(): PersistedGeneration | null {
  const raw = browserStorage.getItem(STORAGE_KEY);

  if (!raw) return null;

  try {
    const parsed = JSON.parse(raw) as Partial<PersistedGeneration>;

    if (
      typeof parsed.jobId !== "string" ||
      !parsed.jobId ||
      typeof parsed.submittedAt !== "string"
    ) {
      return null;
    }

    return {
      jobId: parsed.jobId,
      submittedAt: parsed.submittedAt,
      totalDurationMs:
        typeof parsed.totalDurationMs === "number" ? parsed.totalDurationMs : 0,
    };
  } catch {
    return null;
  }
}

function mapBackendStatus(
  status: GenerationJobStatusResponse["status"],
): GenerationUiStatus {
  switch (status) {
    case "pending":
      return "queued";
    case "running":
      return "processing";
    case "complete":
      return "completed";
    case "failed":
      return "failed";
    default:
      return "failed";
  }
}

function calculateProgress(response: GenerationJobStatusResponse): number {
  if (response.status === "complete") return 100;
  if (response.status === "pending") return 0;

  const progress = response.progress;

  if (!progress || typeof progress !== "object") {
    return 0;
  }

  const done = Number(progress.cues_done);
  const total = Number(progress.cues_total);

  if (Number.isFinite(done) && Number.isFinite(total) && total > 0) {
    return Math.max(0, Math.min(99, (done / total) * 100));
  }

  const diffusionPercent = Number(progress.diffusion_overall_pct);

  if (Number.isFinite(diffusionPercent)) {
    return Math.max(0, Math.min(99, diffusionPercent));
  }

  return 0;
}

function isUnknownOrExpiredJob(error: unknown): boolean {
  const parsed = api.parseError(error);

  return (
    parsed.code === "HTTP_404" ||
    /unknown or expired job id/i.test(parsed.error)
  );
}

export interface GenerationJobInfo {
  jobId: string;
  submittedAt: string;
  status: GenerationUiStatus;
  progress: number;
  error: string | undefined;
  lastPolledAt: string | undefined;
  queuePosition: number | undefined;
  jobsAhead: number | undefined;
  estimatedWaitingTime: number | undefined;
  generationBusy: boolean;
  currentRequest: GenerationJobCreateRequest | null;
  audioResult: GenerationAudioResult | null;
  isPolling: boolean;
}

interface GenerationStore extends GenerationJobInfo {
  createJob: (request: GenerationJobCreateRequest) => Promise<void>;
  pollJobStatus: () => Promise<void>;
  setJobId: (jobId: string, persist?: boolean) => void;
  cancelGeneration: () => void;
  reset: () => void;
  initializeStore: () => Promise<void>;
}

const initialState: GenerationJobInfo = {
  jobId: "",
  submittedAt: "",
  status: "idle",
  progress: 0,
  error: undefined,
  lastPolledAt: undefined,
  queuePosition: undefined,
  jobsAhead: undefined,
  estimatedWaitingTime: undefined,
  generationBusy: false,
  currentRequest: null,
  audioResult: null,
  isPolling: false,
};

let pollTimer: ReturnType<typeof setTimeout> | null = null;

function clearPollTimer(): void {
  if (pollTimer !== null) {
    clearTimeout(pollTimer);
    pollTimer = null;
  }
}

function scheduleNextPoll(): void {
  clearPollTimer();

  const state = useGenerationStore.getState();

  if (
    !state.jobId ||
    (state.status !== "queued" && state.status !== "processing")
  ) {
    return;
  }

  pollTimer = setTimeout(() => {
    void useGenerationStore.getState().pollJobStatus();
  }, POLL_INTERVAL_MS);
}

function applyStatusResponse(response: GenerationJobStatusResponse): void {
  const mappedStatus = mapBackendStatus(response.status);
  const state = useGenerationStore.getState();

  const estimatedWaitingTime =
    typeof response.estimated_wait_sec === "number"
      ? response.estimated_wait_sec
      : undefined;

  const commonUpdate: Partial<GenerationJobInfo> = {
    status: mappedStatus,
    progress: calculateProgress(response),
    lastPolledAt: new Date().toISOString(),
    queuePosition: response.queue_position,
    jobsAhead: response.jobs_ahead,
    estimatedWaitingTime,
    generationBusy: response.generation_busy,
    error: response.error || undefined,
  };

  if (mappedStatus === "completed") {
    const cues = response.audio_cues ?? [];

    useGenerationStore.setState({
      ...commonUpdate,
      status: "completed",
      progress: 100,
      audioResult: {
        cues,
        cueCount: response.cue_count ?? cues.length,
        totalDurationMs: state.currentRequest?.total_duration_ms ?? 0,
        completedAt: new Date().toISOString(),
      },
      error: undefined,
      isPolling: false,
    });

    clearPollTimer();
    return;
  }

  if (mappedStatus === "failed") {
    useGenerationStore.setState({
      ...commonUpdate,
      status: "failed",
      error: response.error || response.message || "Audio generation failed.",
      isPolling: false,
    });

    browserStorage.removeItem(STORAGE_KEY);
    clearPollTimer();
    return;
  }

  useGenerationStore.setState({
    ...commonUpdate,
    isPolling: false,
  });

  scheduleNextPoll();
}

export const useGenerationStore = create<GenerationStore>((set, get) => ({
  ...initialState,

  setJobId: (jobId, persist = true) => {
    set({ jobId });

    if (persist && jobId) {
      const state = get();

      persistGeneration({
        jobId,
        submittedAt: state.submittedAt || new Date().toISOString(),
        totalDurationMs: state.currentRequest?.total_duration_ms ?? 0,
      });
    }

    if (!jobId && persist) {
      browserStorage.removeItem(STORAGE_KEY);
    }
  },

  createJob: async (request) => {
    const current = get();

    if (
      current.status === "submitting" ||
      current.status === "queued" ||
      current.status === "processing"
    ) {
      return;
    }

    if (!request.cues || request.cues.length === 0) {
      set({
        status: "failed",
        error: "Add at least one audio cue before generating.",
      });
      return;
    }

    if (
      !Number.isFinite(request.total_duration_ms) ||
      request.total_duration_ms <= 0
    ) {
      set({
        status: "failed",
        error: "The total duration must be greater than zero.",
      });
      return;
    }

    clearPollTimer();

    const submittedAt = new Date().toISOString();

    set({
      ...initialState,
      status: "submitting",
      submittedAt,
      currentRequest: request,
    });

    try {
      const response = await api.createGenerationJob(request);

      set({
        jobId: response.job_id,
        status: mapBackendStatus(response.status),
        submittedAt,
        progress: 0,
        error: undefined,
        queuePosition: response.queue_position,
        jobsAhead: response.jobs_ahead,
        estimatedWaitingTime: response.estimated_wait_sec,
        generationBusy: response.generation_busy,
        currentRequest: request,
      });

      persistGeneration({
        jobId: response.job_id,
        submittedAt,
        totalDurationMs: request.total_duration_ms,
      });

      scheduleNextPoll();
    } catch (error) {
      const parsed = api.parseError(error);

      set({
        status: "failed",
        error: parsed.error,
        jobId: "",
        currentRequest: request,
        isPolling: false,
      });

      browserStorage.removeItem(STORAGE_KEY);
      clearPollTimer();
    }
  },

  pollJobStatus: async () => {
    const state = get();

    if (
      !state.jobId ||
      state.isPolling ||
      (state.status !== "queued" && state.status !== "processing")
    ) {
      return;
    }

    set({ isPolling: true });

    try {
      const response = await api.getGenerationJobStatus(state.jobId);
      applyStatusResponse(response);
    } catch (error) {
      const parsed = api.parseError(error);

      if (isUnknownOrExpiredJob(error)) {
        set({
          status: "failed",
          error:
            "This generation job is no longer available. The backend may have restarted or the job may have expired. Please submit it again.",
          isPolling: false,
          jobId: "",
        });

        browserStorage.removeItem(STORAGE_KEY);
        clearPollTimer();
        return;
      }

      // A temporary network failure should not erase the job.
      set({
        error: parsed.error,
        isPolling: false,
        lastPolledAt: new Date().toISOString(),
      });

      scheduleNextPoll();
    }
  },

  cancelGeneration: () => {
    // The backend currently has no cancellation endpoint.
    // This stops local monitoring; it does not stop GPU work.
    clearPollTimer();
    browserStorage.removeItem(STORAGE_KEY);

    set({
      ...initialState,
      status: "idle",
    });
  },

  reset: () => {
    clearPollTimer();
    browserStorage.removeItem(STORAGE_KEY);
    set({ ...initialState });
  },

  initializeStore: async () => {
    const saved = readPersistedGeneration();

    if (!saved) return;

    set({
      ...initialState,
      jobId: saved.jobId,
      submittedAt: saved.submittedAt,
      status: "queued",
    });

    // Verify the saved job with the backend immediately.
    await get().pollJobStatus();
  },
}));

// Recover an unfinished job when the preview application starts.
if (typeof window !== "undefined") {
  void useGenerationStore.getState().initializeStore();
}
