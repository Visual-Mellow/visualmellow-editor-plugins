export type AudioCategory = "foley" | "sound-effects" | "ambience" | "music" | "narration";

export type GenerationStatus = "idle" | "queued" | "processing" | "completed" | "failed";

export type GenerationPhase = "idle" | "queued" | "processing" | "completed" | "failed";

export type AudioFormat = "mp3" | "wav" | "aac" | "flac";

export type WaveformPeak = {
  left: number;
  right: number;
};

export type GeneratedAudio = {
  id: string;
  filename: string;
  title: string;
  category: AudioCategory;
  duration: number;
  format: AudioFormat;
  sampleRate: number;
  fileSize: number;
  waveform: WaveformPeak[];
  prompt: string;
  createdAt: string;
  status: GenerationStatus;
  progress: number;
  clipId?: string;
};

export type GenerationRequest = {
  id: string;
  prompt: string;
  duration: number;
  category: AudioCategory;
  sampleRate: number;
  outputFormat: AudioFormat;
};

export type GenerationProgress = {
  status: GenerationStatus;
  phase: GenerationPhase;
  progress: number; // 0-100
  queuePosition?: number;
  estimatedWaitingTime?: number; // in milliseconds
  currentPhaseInfo?: string;
};

export type ClipInfo = {
  id: string;
  name: string;
  start: number;
  end: number;
  selected: boolean;
};

export type ProjectInfo = {
  name: string;
  sequence: string;
  selectedClip: ClipInfo | null;
};

export type AccountState = {
  isAuthenticated: boolean;
  connectionStatus: "connected" | "disconnected" | "connecting";
  backendUrl: string;
};