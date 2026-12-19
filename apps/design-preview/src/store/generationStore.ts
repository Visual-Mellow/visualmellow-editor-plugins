import { create } from 'zustand';
import type {
  GenerationJobCreateRequest,
  GenerationJobCreateResponse,
  GenerationJobStatusResponse,
  GenerationJobErrorResponse,
} from '../packages/api-client/src/types';
import { api } from '../packages/api-client';

const STORAGE_KEY = 'vmelli-generation-job-id';

export interface GenerationState {
  status: 'idle' | 'queued' | 'processing' | 'completed' | 'failed';
  jobId?: string;
  progress: number;
  error?: string;
  estimatedWaitingTime?: number;
  isGenerating: boolean;
  showError: boolean;
}

const initialState: GenerationState = {
  status: 'idle',
  progress: 0,
  isGenerating: false,
  showError: false,
};

export const useGenerationStore = create<GenerationState>((set, get) => ({
  ...initialState,

  setJobId: (jobId: string | undefined) => {
    if (jobId) {
      try {
        localStorage.setItem(STORAGE_KEY, jobId);
      } catch {}
    } else {
      try {
        localStorage.removeItem(STORAGE_KEY);
      } catch {}
    }
    set({ jobId, status: get().status });
  },

  createJob: async (request: GenerationJobCreateRequest) => {
    set({ isGenerating: true, status: 'queued', progress: 0, error: undefined, currentRequest: request });

    try {
      const response = await api.createGenerationJob(request);
      get().setJobId(response.job_id);
      set({ status: response.status });

      if (response.status === 'completed' && response.audio) {
        // Audio available immediately
      }
    } catch (error: any) {
      const parsedError = api.parseError(error);
      set({ error: parsedError.error, status: 'failed' as const, isGenerating: false });
      get().setJobId(undefined);
    }
  },

  pollJobStatus: async () => {
    const state = get();

    if (state.status !== 'queued' && state.status !== 'processing') {
      return;
    }

    try {
      const response = await api.getGenerationJobStatus(state.jobId!);

      set({ status: response.status, progress: response.progress, estimatedWaitingTime: response.estimated_waiting_time });

      if (response.status === 'completed' && response.audio) {
        set({ status: 'completed' as const, isGenerating: false });
        const { base64, ...audioInfo } = response.audio;
      }

      if (response.status === 'failed') {
        set({ error: response.error || 'Generation failed', status: 'failed' as const, isGenerating: false });
        get().setJobId(undefined);
      }
    } catch (error: any) {
      const parsedError = api.parseError(error);
      set({ error: parsedError.error || 'Failed to check job status', status: get().status, isGenerating: false });
    }
  },

  cancelGeneration: () => {
    set({ isGenerating: false });
    // Note: without a cancellation endpoint, the server job may continue
    // The job ID is preserved for potential recovery
  },

  reset: () => {
    set(initialState);
  },
}));

export const initializeStore = () => {
  try {
    const savedId = localStorage.getItem(STORAGE_KEY);
    if (savedId) {
      useGenerationStore.getState().setJobId(savedId);
    }
  } catch {}
};