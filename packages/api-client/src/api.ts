import axios, { type AxiosError, type AxiosInstance } from "axios";

import type {
  ApiClientConfig,
  GenerationJobCreateRequest,
  GenerationJobCreateResponse,
  GenerationJobErrorResponse,
  GenerationJobStatusResponse,
  HealthCheckResponse,
  ServerStatusResponse,
} from "./types";

const viteEnv = (
  import.meta as ImportMeta & {
    env?: Record<string, string | undefined>;
  }
).env;

const defaultConfig: ApiClientConfig = {
  baseUrl:
    viteEnv?.VITE_BACKGROUNDMELLOW_API_URL ||
    viteEnv?.VITE_API_BASE_URL ||
    "http://localhost:8001",
  timeout: 30_000,
  withCredentials: false,
};

export class VisualMellowApiClient {
  private readonly client: AxiosInstance;

  constructor(config: Partial<ApiClientConfig> = {}) {
    const finalConfig = {
      ...defaultConfig,
      ...config,
    };

    this.client = axios.create({
      baseURL: finalConfig.baseUrl.replace(/\/+$/, ""),
      timeout: finalConfig.timeout,
      withCredentials: finalConfig.withCredentials,
      headers: {
        "Content-Type": "application/json",
      },
    });
  }

  async getHealth(): Promise<HealthCheckResponse> {
    const response =
      await this.client.get<HealthCheckResponse>("/api/v1/health");

    return response.data;
  }

  async getServerStatus(): Promise<ServerStatusResponse> {
    const response = await this.client.get<ServerStatusResponse>(
      "/api/v1/server-status",
    );

    return response.data;
  }

  async createGenerationJob(
    request: GenerationJobCreateRequest,
  ): Promise<GenerationJobCreateResponse> {
    const response = await this.client.post<GenerationJobCreateResponse>(
      "/api/v1/generate-audio-jobs",
      request,
    );

    return response.data;
  }

  async getGenerationJobStatus(
    jobId: string,
  ): Promise<GenerationJobStatusResponse> {
    if (!jobId.trim()) {
      throw new Error("A valid generation job ID is required.");
    }

    const response = await this.client.get<GenerationJobStatusResponse>(
      `/api/v1/generate-audio-jobs/${encodeURIComponent(jobId)}`,
    );

    return response.data;
  }

  parseError(error: unknown): GenerationJobErrorResponse {
    if (axios.isAxiosError(error)) {
      const axiosError = error as AxiosError<{
        detail?: string;
        error?: string;
        message?: string;
      }>;

      const responseData = axiosError.response?.data;

      const message =
        responseData?.detail ||
        responseData?.error ||
        responseData?.message ||
        axiosError.message ||
        "Unable to communicate with the VisualMellow server.";

      return {
        error: message,
        code: axiosError.response
          ? `HTTP_${axiosError.response.status}`
          : "NETWORK_ERROR",
        details: responseData,
      };
    }

    if (error instanceof Error) {
      return {
        error: error.message,
        code: "UNKNOWN_ERROR",
      };
    }

    return {
      error: String(error || "An unknown error occurred."),
      code: "UNKNOWN_ERROR",
    };
  }
}

export const api = new VisualMellowApiClient();

export const apiClient = api;
