import { Button, Card } from "@visualmellow/ui";
import { tokens } from "@visualmellow/design-tokens";
import type { GeneratedAudioCue } from "../../../../packages/api-client/src";

interface ResultsScreenProps {
  onNavigate: (screen: string) => void;
  cues: GeneratedAudioCue[];
  onRegenerate: () => void;
  onImport: () => void;
}

function getCueName(cue: GeneratedAudioCue, index: number): string {
  const audioCue = cue.audio_cue as Record<string, unknown>;

  const name =
    audioCue.audio_class ||
    audioCue.story ||
    audioCue.cue_id;

  return typeof name === "string" && name.trim()
    ? name
    : `Generated audio ${index + 1}`;
}

export function ResultsScreen({
  onNavigate,
  cues,
  onRegenerate,
  onImport,
}: ResultsScreenProps) {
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
          marginBottom: 16,
        }}
      >
        <h2 style={{ fontSize: 18, fontWeight: 600 }}>Audio Results</h2>
        <Button variant="ghost" onClick={() => onNavigate("home")}>
          ← Home
        </Button>
      </header>

      {cues.length === 0 ? (
        <Card style={{ padding: 16 }}>
          <p style={{ fontSize: 12, color: tokens["muted-foreground"] }}>
            No generated audio is available in this session.
          </p>
        </Card>
      ) : (
        <div style={{ display: "grid", gap: 12 }}>
          {cues.map((cue, index) => {
            const filename = `visualmellow-cue-${index + 1}.wav`;
            const audioUrl = cue.audio_base64
              ? `data:audio/wav;base64,${cue.audio_base64}`
              : undefined;

            return (
              <Card key={index} style={{ padding: 14 }}>
                <div style={{ display: "grid", gap: 10 }}>
                  <div>
                    <p style={{ fontSize: 12, fontWeight: 600 }}>
                      {getCueName(cue, index)}
                    </p>
                    <p
                      style={{
                        fontSize: 10,
                        color: tokens["muted-foreground"],
                        marginTop: 4,
                      }}
                    >
                      {(cue.duration_ms / 1000).toFixed(2)} seconds · WAV
                    </p>
                  </div>

                  {audioUrl ? (
                    <>
                      <audio
                        controls
                        preload="none"
                        src={audioUrl}
                        style={{ width: "100%", height: 36 }}
                      />
                      <a
                        href={audioUrl}
                        download={filename}
                        style={{
                          display: "block",
                          textAlign: "center",
                          padding: "9px 12px",
                          border: `1px solid ${tokens.border}`,
                          borderRadius: 6,
                          color: tokens.text,
                          fontSize: 11,
                          textDecoration: "none",
                        }}
                      >
                        Download WAV
                      </a>
                    </>
                  ) : (
                    <p style={{ fontSize: 11, color: tokens.destructive }}>
                      The backend returned no audio data for this cue.
                    </p>
                  )}
                </div>
              </Card>
            );
          })}
        </div>
      )}

      <div
        style={{
          display: "grid",
          gridTemplateColumns: "1fr 1fr",
          gap: 8,
          marginTop: 16,
        }}
      >
        <Button variant="outline" onClick={onRegenerate}>
          Generate Again
        </Button>
        <Button variant="primary" onClick={onImport}>
          Import to Timeline
        </Button>
      </div>

      <p
        style={{
          fontSize: 10,
          color: tokens["muted-foreground"],
          marginTop: 12,
          lineHeight: 1.5,
        }}
      >
        Timeline insertion is not connected yet. Download the WAV files to use
        them manually for now.
      </p>
    </div>
  );
}
