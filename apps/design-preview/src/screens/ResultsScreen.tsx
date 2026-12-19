import React from "react";
import { Button, Card } from "@visualmellow/ui";
import { tokens } from "@visualmellow/design-tokens";

type AudioFormat = "wav" | "mp3" | "aac" | "flac";

interface GeneratedAudio {
  id: string;
  filename: string;
  title: string;
  category: AudioFormat;
  duration: number;
  format: AudioFormat;
  waveform: { left: number; right: number }[];
}

export function ResultsScreen({
  onNavigate,
  audio,
  onRegenerate,
  onImport,
}: {
  onNavigate: (screen: string) => void;
  audio: GeneratedAudio;
  onRegenerate: () => void;
  onImport: () => void;
}) {
  return (
    <div
      style={{
        minHeight: "100vh",
        backgroundColor: tokens.surface,
        color: tokens.text,
        padding: "20px",
        maxWidth: "420px",
        margin: "0 auto",
      }}
    >
      <header style={{
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
        marginBottom: "16px",
      }}>
        <h2 style={{ fontSize: "18px", fontWeight: "500" }}>Audio Result</h2>
        <Button variant="ghost" onClick={() => onNavigate("home")} style={{ fontSize: "11px" }}>
          ← Back
        </Button>
      </header>

      <Card style={{ padding: "16px", marginBottom: "16px" }}>
        <div style={{ display: "flex", flexDirection: "column", gap: "8" }}>
          <div style={{ width: "100%", height: "40", backgroundColor: tokens.border, borderRadius: "4" }}>
            {/* Waveform visualization */}
            {[0, 1, 2].map((i) => (
              <div
                key={i}
                style={{
                  height: "100%",
                  width: "4",
                  backgroundColor: tokens.primary,
                  marginRight: i < 2 ? "4px" : 0,
                  borderRadius: "2px 0 0 2px",
                  float: "left",
                }}
              ></div>
            ))}
          </div>
          <p style={{ fontSize: "11px", color: tokens["muted-foreground"] }}>
            {audio.title || audio.filename} • {audio.duration}s • {audio.format.toUpperCase()}
          </p>
        </div>
      </Card>

      <div style={{ display: "grid", gridTemplateColumns: "repeat(2, 1fr)", gap: "8" }}>
        <Button variant="outline" onClick={onRegenerate} style={{ fontSize: "11px" }}>
          Regenerate
        </Button>
        <Button variant="primary" onClick={onImport} style={{ fontSize: "11px" }}>
          Import into Timeline
        </Button>
      </div>
    </div>
  );
}