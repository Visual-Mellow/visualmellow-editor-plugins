import { useState } from "react";
import { Button, Card, Input, Select } from "@visualmellow/ui";
import { tokens } from "@visualmellow/design-tokens";
import type { GenerationJobCreateRequest } from "../../../../packages/api-client/src";

interface GenerateScreenProps {
  onNavigate: (screen: string) => void;
  onGenerate: (request: GenerationJobCreateRequest) => Promise<void>;
  isSubmitting: boolean;
  error?: string;
}

export function GenerateScreen({
  onNavigate,
  onGenerate,
  isSubmitting,
  error,
}: GenerateScreenProps) {
  const [description, setDescription] = useState("");
  const [duration, setDuration] = useState("10");
  const [audioType, setAudioType] = useState("SFX");

  const handleGenerate = async () => {
    const cleanDescription = description.trim();
    const durationSeconds = Number(duration);

    if (!cleanDescription || !Number.isFinite(durationSeconds)) return;
    if (durationSeconds <= 0 || durationSeconds > 600) return;

    const request: GenerationJobCreateRequest = {
      total_duration_ms: Math.round(durationSeconds * 1000),
      cues: [
        {
          id: 1,
          audio_type: audioType,
          start_time_ms: 0,
          duration_ms: Math.round(durationSeconds * 1000),
          audio_class: cleanDescription,
          weight_db: -6,
          fade_ms: 500,
        },
      ],
    };

    await onGenerate(request);
  };

  return (
    <div
      style={{
        minHeight: "100vh",
        backgroundColor: tokens.surface,
        color: tokens.text,
        padding: 20,
        maxWidth: 420,
        margin: "0 auto",
      }}
    >
      <header
        style={{
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          marginBottom: 20,
        }}
      >
        <h2 style={{ fontSize: 18, fontWeight: 600 }}>Generate Audio</h2>
        <Button variant="ghost" onClick={() => onNavigate("home")}>
          ← Back
        </Button>
      </header>

      <Card style={{ padding: 16 }}>
        <div style={{ display: "grid", gap: 16 }}>
          <div>
            <label style={{ display: "block", fontSize: 12, marginBottom: 8 }}>
              Describe the audio you want
            </label>
            <Input
              value={description}
              onChange={setDescription}
              placeholder="e.g. Heavy rain falling on a metal rooftop"
              disabled={isSubmitting}
            />
            <p
              style={{
                fontSize: 10,
                color: tokens["muted-foreground"],
                marginTop: 6,
              }}
            >
              Be descriptive. Include the environment, texture and character of
              the sound.
            </p>
          </div>

          <div>
            <label style={{ display: "block", fontSize: 12, marginBottom: 8 }}>
              Audio type
            </label>
            <Select
              value={audioType}
              onChange={setAudioType}
              disabled={isSubmitting}
            >
              <option value="SFX">Sound effect</option>
              <option value="AMBIENCE">Ambience</option>
              <option value="MUSIC">Background music</option>
              <option value="NARRATOR">Narration</option>
              <option value="MOVIE_BGM">Movie background music</option>
            </Select>
          </div>

          <div>
            <label style={{ display: "block", fontSize: 12, marginBottom: 8 }}>
              Duration (seconds)
            </label>
            <Input
              type="number"
              value={duration}
              onChange={setDuration}
              disabled={isSubmitting}
            />
            <p
              style={{
                fontSize: 10,
                color: tokens["muted-foreground"],
                marginTop: 6,
              }}
            >
              Maximum duration for this preview request: 600 seconds.
            </p>
          </div>

          {error && (
            <div
              style={{
                padding: 10,
                borderRadius: 6,
                background: "rgba(220, 60, 60, 0.12)",
                color: tokens.destructive,
                fontSize: 12,
              }}
            >
              {error}
            </div>
          )}

          <Button
            variant="primary"
            disabled={
              isSubmitting ||
              !description.trim() ||
              !Number.isFinite(Number(duration)) ||
              Number(duration) <= 0 ||
              Number(duration) > 600
            }
            onClick={() => void handleGenerate()}
            style={{ width: "100%" }}
          >
            {isSubmitting ? "Submitting..." : "Generate Audio"}
          </Button>
        </div>
      </Card>
    </div>
  );
}
