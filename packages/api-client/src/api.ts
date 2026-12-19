import axios, {
  AxiosInstance,
  AxiosError,
  AxiosRequestConfig,
} from 'axios';

import type {
  HealthCheckResponse,
  ServerStatusResponse,
  GenerationJobCreateRequest,
  GenerationJobCreateResponse,
  GenerationJobStatusResponse,
  GenerationJobErrorResponse,
} from './types';

// API client configuration interface
export interface ApiClientConfig {
  baseUrl: string;
  timeout?: number;
  withCredentials?: boolean;
}

// Default configuration - will be overridden by app settings
const defaultConfig: ApiClientConfig = {
  baseUrl:
    import.meta.env.VITE_API_BASE_URL || 'http://localhost:8000',
  timeout: 30000,
  withCredentials: false,
};

// Create axios instance
export const apiClient: AxiosInstance = axios.create({
  baseURL: defaultConfig.baseUrl,
  timeout: defaultConfig.timeout,
  withCredentials: defaultConfig.withCredentials,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Interceptors for error handling and logging
apiClient.interceptors.response.use(
  (response) => response,
  (error: AxiosError) => {
    // Handle network errors
    if (!error.response) {
      return Promise.reject(
        new Error('Network error - unable to reach server')
      );
    }

    // Handle HTTP errors with detailed parsing
    const status = error.response.status;
    const data = error.response.data;

    // Parse known error formats
    let message = 'Request failed with status ' + status;

    if (typeof data === 'object' && data !== null) {
      const castData = data as Record<string, unknown>;
      if (
        'error' in castData &&
        typeof castData.error === 'string'
      ) {
        message = castData.error as string;
      }
      if (
        'detail' in castData &&
        typeof castData.detail === 'string'
      ) {
        message = castData.detail as string;
      }
      if (
        'message' in castData &&
        typeof castData.message === 'string'
      ) {
        message = castData.message as string;
      }
      if (
        'code' in castData &&
        typeof castData.code === 'string'
      ) {
        // code field present
      }
    }

    return Promise.reject(new Error(message));
  }
);

// API client methods
export class VisualMellowApiClient {
  private client: AxiosInstance;

  constructor(client: AxiosInstance) {
    this.client = client;
  }

  // Health check
  public async getHealth(): Promise<HealthCheckResponse> {
    const response = await this.client.get('/health');
    return response.data as HealthCheckResponse;
  }

  // Server status
  public async getServerStatus(): Promise<ServerStatusResponse> {
    const response = await this.client.get('/status');
    return response.data as ServerStatusResponse;
  }

  // Create generation job
  public async createGenerationJob(
    request: GenerationJobCreateRequest
  ): Promise<GenerationJobCreateResponse> {
    const response = await this.client.post(
      '/api/v1/generate-audio-jobs',
      request
    );
    return response.data as GenerationJobCreateResponse;
  }

  // Get generation job status
  public async getGenerationJobStatus(
    jobId: string
  ): Promise<GenerationJobStatusResponse> {
    const response = await this.client.get(
      `/api/v1/generate-audio-jobs/${jobId}`
    );
    return response.data as GenerationJobStatusResponse;
  }

  // Handle generation job error
  public parseError(error: unknown): GenerationJobErrorResponse {
    if (error instanceof Error) {
      return {
        error: error.message,
        code: 'UNKNOWN_ERROR',
      };
    }

    if (typeof error === 'object' && error !== null) {
      const castError = error as Record<string, unknown>;
      return {
        error:
          String(
            castError.error ||
              castError.message ||
              'Unknown error'
          ),
        code: String(castError.code || 'UNKNOWN'),
      };
    }

    return {
      error: String(error),
      code: 'UNKNOWN_ERROR',
    };
  }
}

export const api = new VisualMellowApiClient(apiClient);