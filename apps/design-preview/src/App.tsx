import { useEffect, useState } from "react";

import { HomeScreen } from "./screens/HomeScreen";
import { GenerateScreen } from "./screens/GenerateScreen";
import { ProgressScreen } from "./screens/ProgressScreen";
import { ResultsScreen } from "./screens/ResultsScreen";
import { LibraryScreen } from "./screens/LibraryScreen";
import { SettingsScreen } from "./screens/SettingsScreen";

import { useGenerationStore } from "./store/generationStore";

type Screen =
  | "home"
  | "generate"
  | "progress"
  | "results"
  | "library"
  | "settings";

type LibraryAudio = {
  id: string;
  filename: string;
  title: string;
  category: "foley" | "sound-effects" | "ambience" | "music" | "narration";
  duration: number;
  format: "wav" | "mp3" | "aac" | "flac";
};

export default function App() {
  const [screen, setScreen] = useState<Screen>("home");

  const status = useGenerationStore((state) => state.status);
  const progress = useGenerationStore((state) => state.progress);
  const jobId = useGenerationStore((state) => state.jobId);
  const error = useGenerationStore((state) => state.error);
  const queuePosition = useGenerationStore((state) => state.queuePosition);
  const estimatedWaitingTime = useGenerationStore(
    (state) => state.estimatedWaitingTime
  );
  const audioResult = useGenerationStore((state) => state.audioResult);
  const createJob = useGenerationStore((state) => state.createJob);
  const cancelGeneration = useGenerationStore(
    (state) => state.cancelGeneration
  );
  const initializeStore = useGenerationStore(
    (state) => state.initializeStore
  );

  useEffect(() => {
    if (status === "completed" && screen === "progress") {
      setScreen("results");
    }
  }, [status, screen]);

  const handleGenerate = async (
    request: Parameters<typeof createJob>[0]
  ) => {
    setScreen("progress");
    await createJob(request);
  };

  const handleCancel = () => {
    cancelGeneration();
    setScreen("home");
  };

  const handleImport = () => {
    window.alert(
      "Timeline insertion is not connected yet. Download the generated WAV file and import it manually."
    );
  };

  const previewStatus =
    status === "submitting" ? "queued" : status;

  const libraryAudios: LibraryAudio[] = [];

  if (screen === "home") {
    return (
      <HomeScreen
        onNavigate={(next) => setScreen(next as Screen)}
        onRefresh={() => void initializeStore()}
        project={{
          name: "Untitled Project",
          sequence: "No active sequence",
          selectedClip: null,
        }}
      />
    );
  }

  if (screen === "generate") {
    return (
      <GenerateScreen
        onNavigate={(next) => setScreen(next as Screen)}
        onGenerate={handleGenerate}
        isSubmitting={status === "submitting"}
        error={error}
      />
    );
  }

  if (screen === "progress") {
    return (
      <ProgressScreen
        onNavigate={(next) => setScreen(next as Screen)}
        onCancel={handleCancel}
        generationState={{
          status: previewStatus,
          phase:
            status === "submitting"
              ? "queued"
              : previewStatus,
          progress,
          queuePosition,
          estimatedWaitingTime:
            estimatedWaitingTime !== undefined
              ? estimatedWaitingTime * 1000
              : undefined,
          currentPhaseInfo: jobId
            ? `Job ID: ${jobId}`
            : "Preparing generation request",
        }}
      />
    );
  }

  if (screen === "results") {
    return (
      <ResultsScreen
        onNavigate={(next) => setScreen(next as Screen)}
        cues={audioResult?.cues ?? []}
        onRegenerate={() => setScreen("generate")}
        onImport={handleImport}
      />
    );
  }

  if (screen === "library") {
    return (
      <LibraryScreen
        onNavigate={(next) => setScreen(next as Screen)}
        audios={libraryAudios}
        onSearch={() => {}}
        onFilter={() => {}}
      />
    );
  }

  return <SettingsScreen onNavigate={(next) => setScreen(next as Screen)} />;
}
