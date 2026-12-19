import React from "react";
import { Button, Card } from "@visualmellow/ui";
import { tokens } from "@visualmellow/design-tokens";

type GenerationPhase = "idle" | "queued" | "processing" | "completed" | "failed";
type GenerationStatus = "idle" | "queued" | "processing" | "completed" | "failed";

const phaseLabels: Record<GenerationPhase, string> = {
  idle: "Idle",
  queued: "Queued",
  processing: "Processing",
  completed: "Completed",
  failed: "Failed",
};

const phaseColors: Record<GenerationPhase, string> = {
  idle: "text-[--ds-muted-foreground]",
  queued: "text-warning",
  processing: "text-primary",
  completed: "text-success",
  failed: "text-destructive",
};

export function ProgressScreen({
  onNavigate,
  onCancel,
  generationState,
}: {
  onNavigate: (screen: string) => void;
  onCancel: () => void;
  generationState: {
    status: GenerationStatus;
    phase: GenerationPhase;
    progress: number;
    queuePosition?: number;
    estimatedWaitingTime?: number;
    currentPhaseInfo?: string;
  };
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
        <h2 style={{ fontSize: "18px", fontWeight: "500" }}>Generation Status</h2>
        <Button variant="ghost" onClick={() => onNavigate("home")} style={{ fontSize: "11px" }}>
          ← Back
        </Button>
      </header>

      <Card style={{ padding: "16px" }}>
        <div style={{ fontSize: "12px" }}>
          <p style={{ fontWeight: "500", color: phaseColors[generationState.status] }}>
            Status: {phaseLabels[generationState.status]}
          </p>
          <p style={{ fontSize: "11px", color: tokens["muted-foreground"] }}>
            Phase: {generationState.phase}
          </p>
          {generationState.queuePosition !== undefined && (
            <p style={{ fontSize: "11px", color: tokens["muted-foreground"] }}>
              Queue position: {generationState.queuePosition}
            </p>
          )}
          {generationState.estimatedWaitingTime !== undefined && (
            <p style={{ fontSize: "11px", color: tokens["muted-foreground"] }}>
              Estimated waiting time: {Math.round(generationState.estimatedWaitingTime / 1000)}s
            </p>
          )}
        </div>

        {generationState.status === "failed" && (
          <div style={{ marginTop: "12", padding: "8", backgroundColor: tokens["surface"], borderRadius: "4" }}>
            <p style={{ fontSize: "11px", color: tokens.destructive }}>Generation failed</p>
            <Button variant="outline" size="sm" onClick={onCancel} style={{ fontSize: "10px" }}>
              Retry
            </Button>
          </div>
        )}

        {generationState.status === "completed" && (
          <Button
            variant="primary"
            size="sm"
            onClick={() => onNavigate("results")}
            style={{ marginTop: "8", width: "100%" }}
          >
            View Results
          </Button>
        )}

        <Button
          variant="ghost"
          size="sm"
          onClick={onCancel}
          style={{ marginTop: "8", width: "100%" }}
        >
          {generationState.status !== "completed" ? "Cancel" : "Close"}
        </Button>
      </Card>
    </div>
  );
}