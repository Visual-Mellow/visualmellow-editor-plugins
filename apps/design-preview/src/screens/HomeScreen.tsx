import React, { useRef } from "react";
import { Button, Card, Input } from "@visualmellow/ui";
import { tokens } from "@visualmellow/design-tokens";

const CategoryButton = ({
  category,
  selected,
  onSelect,
}: {
  category: "foley" | "sound-effects" | "ambience" | "music" | "narration";
  selected: boolean;
  onSelect: (cat: "foley" | "sound-effects" | "ambience" | "music" | "narration") => void;
}) => (
  <Button
    variant={selected ? "default" : "outline"}
    size="icon"
    onClick={() => onSelect(category)}
    className="flex flex-col items-center justify-center gap-1"
  >
    {category === "foley" && "🎵"}
    {category === "sound-effects" && "🔊"}
    {category === "ambience" && "🌫️"}
    {category === "music" && "🎵"}
    {category === "narration" && "🎤"}
    <span className="text-[10px]">{category}</span>
  </Button>
);

export function HomeScreen({
  onNavigate,
  project,
  onRefresh,
}: {
  onNavigate: (screen: string) => void;
  project: {
    name: string;
    sequence: string;
    selectedClip: { id: string; name: string; start: number; end: number } | null;
  };
  onRefresh: () => void;
}) {
  const recentlyGenerated = useRef([
    {
      id: "1",
      filename: "generated-001.wav",
      title: "Ambience City Night",
      category: "ambience",
      duration: 15,
    },
    {
      id: "2",
      filename: "generated-002.wav",
      title: "Foley Footsteps Grass",
      category: "foley",
      duration: 8,
    },
  ]);

  return (
    <div
      style={{
        minHeight: "100vh",
        backgroundColor: tokens.surface,
        color: tokens.text,
      }}
    >
      <div style={{
        maxWidth: "420px",
        margin: "0 auto",
        padding: "20px",
      }}>
        <header style={{
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          marginBottom: "16px",
        }}>
          <div style={{
            display: "flex",
            alignItems: "center",
            gap: "8px",
          }}>
            <Button variant="ghost" size="icon" onClick={onRefresh}>
              ⟳
            </Button>
            <h1 style={{ fontSize: "18px", fontWeight: "600" }}>VisualMellow</h1>
          </div>
          <div>
            <p style={{ fontSize: "12px", color: tokens["muted-foreground"] }}>
              Project: {project.name}
            </p>
            <p style={{ fontSize: "12px", color: tokens["muted-foreground"] }}>
              Sequence: {project.sequence}
            </p>
          </div>
        </header>

        <div style={{ display: "grid", gap: "12", marginBottom: "16" }}>
          {/* Quick Actions */}
          <Card style={{ padding: "12px" }}>
            <h3 style={{ fontSize: "11px", fontWeight: "500", marginBottom: "8" }}>Quick Actions</h3>
            <div style={{ display: "grid", gap: "6" }}>
              <Button variant="outline" onClick={() => onNavigate("generate")} style={{ fontSize: "11px" }}>
                Generate Audio
              </Button>
              <Button variant="outline" onClick={() => onNavigate("library")} style={{ fontSize: "11px" }}>
                Audio Library
              </Button>
            </div>
          </Card>

          {/* Active Sequence / Clip Info */}
          <Card style={{ padding: "12px" }}>
            <h3 style={{ fontSize: "11px", fontWeight: "500", marginBottom: "8" }}>Active Clip</h3>
            <p style={{ fontSize: "11px", color: tokens["muted-foreground"] }}>
              {project.selectedClip ? `Selected: ${project.selectedClip.name}` : "No clip selected"}
            </p>
            {project.selectedClip && (
              <p style={{ fontSize: "10px", color: tokens["muted-foreground"] }}>
                {project.selectedClip.start}s - {project.selectedClip.end}s
              </p>
            )}
          </Card>
        </div>

        {/* Recently Generated */}
        <Card style={{ padding: "12px" }}>
          <h3 style={{ fontSize: "11px", fontWeight: "500", marginBottom: "8" }}>Recently Generated</h3>
          <div style={{ height: "120px", overflow: "auto", gap: "8" }}>
            {recentlyGenerated.current.map((audio) => (
              <div
                key={audio.id}
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: "8",
                  fontSize: "11px",
                }}
              >
                <span style={{ width: "30px", height: "30px", borderRadius: "4px", backgroundColor: tokens.border, display: "flex", alignItems: "center", justifyContent: "center" }}>
                  {audio.category === "foley" && "🎵"}
                  {audio.category === "sound-effects" && "🔊"}
                  {audio.category === "ambience" && "🌫️"}
                  {audio.category === "music" && "🎵"}
                  {audio.category === "narration" && "🎤"}
                </span>
                <span>{audio.title || audio.filename}</span>
                <span style={{ color: tokens["muted-foreground"] }}>{audio.category}</span>
              </div>
            ))}
            {!recentlyGenerated.current.length && (
              <p style={{ color: tokens["muted-foreground"] }}>No recordings yet</p>
            )}
          </div>
        </Card>
      </div>
    </div>
  );
}