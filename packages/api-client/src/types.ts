export interface HealthCheckResponse {
  status: 'healthy' | 'unhealthy';
  timestamp: string;
  version: string;
  services?: Record<string, boolean>;
}

export interface ServerStatusResponse {
  status: 'running' | 'stopped' | 'starting' | 'stopping';
  uptime: number;
  memory_usage?: number;
  cpu_usage?: number;
  active_jobs?: number;
  max_concurrent_jobs?: number;
}

export interface ApiClientConfig {
  baseUrl: string;
  timeout?: number;
  withCredentials?: boolean;
}

export interface GenerationJobCreateRequest {
  prompt: string;
  duration: number;
  category: 'foley' | 'sound-effects' | 'ambience' | 'music' | 'narration';
  sample_rate: number;
  output_format: 'wav' | 'mp3' | 'aac';
  clip_id?: string;
}

export interface GenerationJobCreateResponse {
  job_id: string;
  status: 'queued' | 'processing' | 'completed' | 'failed';
  submitted_at: string;
  estimated_ttf?: number;
}

export interface GenerationJobStatusResponse {
  job_id: string;
  status: 'queued' | 'processing' | 'completed' | 'failed';
  progress: number;
  created_at: string;
  started_at?: string;
  completed_at?: string;
  error?: string;
  estimated_waiting_time?: number;
  audio?: {
    sample_rate: number;
    duration: number;
    format: string;
    base64: string;
    filename?: string;
  };
}

export interface GenerationJobErrorResponse {
  error: string;
  code: string;
  details?: unknown;
  request_id?: string;
}