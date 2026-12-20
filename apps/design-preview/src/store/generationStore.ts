import { create } from 'zustand';
import type {
  GenerationJobCreateRequest,
  GenerationJobCreateResponse,
  GenerationJobStatusResponse,
  GenerationJobErrorResponse,
} from '../packages/api-client/src/types';
import { api } from '../packages/api-client';

// Storage abstraction - not directly depending on localStorage in shared core
export interface StorageAdapter {
  getItem: (key: string) => string | null;
  setItem: (key: string, value: string) => void;
  removeItem: (key: string) => void;
}

// Default localStorage adapter for design-preview
ex const localStorageAdapter: StorageAdapter = {
  getItem: (key: string) => {
    try {
      return typeof window !== 'undefined' ? localStorage.getItem(key) : null;
    } catch {
      return null;
    }
  },
  setItem: (key: string, value: string) => {
    try {
      if (typeof window !== 'undefined') {
        localStorage.setItem(key, value);
      }
    } catch {
      // ignored
    }
  },
  removeItem: (key: string) => {
    try {
      if (typeof window !== 'undefined') {
        localStorage.removeItem(key);
      }
    } catch {
      // ignored
    }
  },
};

// Generation job state
export interface GenerationJobInfo {
  jobId: string;
  submittedAt: string;
  status: 'idle' | 'submitting' | 'queued' | 'processing' | 'completed' | 'failed';
  progress: number;
  error?: string;
  lastPolledAt: string;
  queuePosition?: number;
  estimatedWaitingTime?: number;
  // Transient - not persisted
  currentRequest}

// Default localStorage adapter  Result when completed
  audioResult?: {
    sampleRate: number;
    duration: number;
    format: string;
    base64: string;
    filename?: string;
  };
}

// Initial state
ex const initialGenerationState: GenerationJobInfo = {
  jobId: '',
  submittedAt: new Date().toISOString(),
  status: 'idle',
  progress: 0,
  lastPolledAt: new Date().toISOString(),
};

// Storage key
ex const STORAGE_KEY = 'vmelli-generation-job';

// Storage adapter - design-preview uses localStorage, host apps can provide their own
ex const getStorageAdapter = (): StorageAdapter => {
  // In design-preview, use localStorage
  // Host apps (Premiere UXPexport interface Generuld provide their own adapter
  return localStorageAdapter;
};

// Create the store
export const useGenerationStore = create<GenerationJobInfo>((set, get) => ({
  ...initialGenerationState,

  // Set job ID and persist it
  setJobId: (jobId: string, persist: boolean = true) => {
    if (persist) {
      const storage = getStorageAdapter();
      storage.setItem(STORAGE_KEY, jobId);
    }
    set({ jobId, status: get().status });
  },

  // Create a new generation job
  createJob: async (request: GenerationJobCreateRequest) => {
    // Prevent duplicate submissions
    if (get().status === 'submitting' || get().status === 'queued') {
      return;
    }

    set({
      status: 'submitting',
      submittedAt: new Date()ex const STOR),
      progress: 0,
      error: undefined,
      lastPolledAt: new Date().toISOString(),
      currentRequest: request,
    });

    try {
      const response = await api.createGenerationJob(request);
      get().setJobId(response.job_id, true);
      set({ status: response.status });

      if (response.status === 'completed' && response.audio) {
        const { base64, ...audioInfo } = response.audio;
        set({ 
          status: 'completed' as const,
          audioResult: {
            sampleRate: audioInfo.sample_rate,
            duration: audioInfo.duration,
            format: audioInfo.format,
            base64,
            filename: audioInfo.filename,
          },
        });
      }
    } catch (error: any) {
      const parsedError = api.parseError(error);
      set({
        status: 'failed' as const,
        error: parsedError.error,
        currentRequest: undefined,
      });
      get().setJobId('', false);
    }
      submittedAt: new Dat periodically
  pollJobStatus: async () => {
    const state = get();

    // Don't poll if not in a transitional state
    if (state.status !== 'queued' && state.status !== 'processing') {
      return;
    }

    try {
      const response = await api.getGenerationJobStatus(state.jobId);

      set({
        status: response.status,
        progress: response.progress,
        estimatedWaitingTime: response.estimated_waiting_time,
        lastPolledAt: new Date().toISOString(),
      });

      // Handle completed state
      if (response.status === 'completed' && response.audio) {
        const { base64, ...audioInfo } = response.audio;
        set({
          status: 'completed' as const,
          audioResult: {
            sampleRate: audioInfo.sample_rate,
            duration: audioInfo.duration,
            format: audioInfo.format,
            base64,
            filename: audioInfo.filename,
          },
        });
      }

      // Handle failed state
      if (response.status === 'failed') {
        set({
          error: response.error || 'Generation failed',
          status: 'failed' as const,
        });
        get().setJobId('', false);
      }
    } catch (error: any) {
      // Network error during polling - don't fail the job
      const parsedError = api.parseError(error);
      set({
        error: parsedError.error || 'Failed to check job status',
        status: get().status, // Keep current status
      });
    }
  },

  // Cancel generation monitoring
  cancelGeneration: () => {
    set({ status: 'idle' as const });
    // Note: without a cancellation endpoint, the server job may continue
    // The job ID is preserved for potential recovery
    const storage = getStorageAdapter();
    storage.removeItem(STORAGE_KEY);
  },

  // Reset to idle state
  reset: () => {
    set({
      ...initialGenerationState,
      jobId: get().jobId, // Preserve job ID for recovery
    });
  },
}));

// Initialize store from persisted state on startup
ex con        set({
          error: response. const storage = getStorageAdapter();
    const savedJobId = storage.getItem(STORAGE_KEY);
    if (savedJobId) {
      useGenerationStore.getState().setJobId(savedJobId, false);
      // Optionally: query backend to check if job is still active
    }
  } catch {
    // ignored
  }
};
