export type GenerationJobStatus = "pending" | "running" | "complete" | "failed";

export interface ApiClientConfig {
  baseUrl: string;
  timeout?: number;
  withCredentials?: boolean;
}

/**
 * Matches backend/Variable/dataclases.py -> CueRequest.
 * The backend accepts both AudioCue and NarratorCue fields.
 */
export interface GenerationCueRequest {
  id?: number;
  audio_type?: string;
  start_time_ms?: number;
  duration_ms?: number;
  audio_class?: string | null;
  weight_db?: number | null;
  fade_ms?: number | null;
  story?: string | null;
  narrator_description?: string | null;

  cue_id?: string | null;
  retrieval_query?: string | null;
  mood_arc_label?: string | null;
  bpm_hint?: number | null;
  key_feel?: string | null;
  instrumentation_hint?: string | null;
  energy_trajectory?: string | null;
  end_time_ms?: number | null;
  fade_in_ms?: number | null;
  fade_out_ms?: number | null;
  ducking_priority?: number | null;
  energy_keyframes?: Array<Record<string, unknown>> | null;
  fallback_chain?: string[] | null;
  source?: string | null;
  retrieval_score?: number | null;
  time_stretch?: boolean | null;
}

export interface GenerationJobCreateRequest {
  cues: GenerationCueRequest[];
  total_duration_ms: number;
}

export interface GenerationJobCreateResponse {
  job_id: string;
  status: GenerationJobStatus;
  message: string;
  jobs_ahead: number;
  queue_position: number;
  estimated_wait_sec: number;
  generation_busy: boolean;
}

export interface GeneratedAudioCue {
  audio_cue: Record<string, unknown>;
  audio_base64: string;
  duration_ms: number;
}

export interface GenerationJobStatusResponse {
  job_id: string;
  status: GenerationJobStatus;
  error: string | null;
  audio_cues: GeneratedAudioCue[] | null;
  cue_count: number | null;
  progress: Record<string, unknown> | null;
  message: string | null;
  jobs_ahead: number;
  queue_position: number;
  estimated_wait_sec: number;
  generation_busy: boolean;
}

export interface GenerationLaneStatus {
  lane: string;
  busy: boolean;
  queue_depth: number;
  running_count: number;
  pending_count: number;
  running_job_id: string | null;
  estimated_wait_sec: number;
  message: string;
}

export interface AnalysisLaneStatus {
  lane: string;
  busy: boolean;
  queue_depth: number;
  running_count: number;
  pending_count: number;
  running_job_id: string | null;
  estimated_wait_sec: number;
  message: string;
}

export interface HealthCheckResponse {
  status: string;
  timestamp: string;
}

export interface ServerStatusResponse {
  status: string;
  generation: GenerationLaneStatus;
  analysis: AnalysisLaneStatus;
  timestamp: string;
  generation_busy: boolean;
  estimated_wait_sec: number;
  message: string;
}

export interface GenerationJobErrorResponse {
  error: string;
  code: string;
  details?: unknown;
}
