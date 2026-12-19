import React, { useState } from "react";
import { Button, Card, Input, Select } from "@visualmellow/ui";
import { tokens } from "@visualmellow/design-tokens";

type AudioCategory = "foley" | "sound-effects" | "ambience" | "music" | "narration";

interface GeneratedAudio {
  id: string;
  filename: string;
  title: string;
  category: AudioCategory;
  duration: number;
  format: AudioFormat;
}

type AudioFormat = "wav" | "mp3" | "aac" | "flac";

export function LibraryScreen({
  onNavigate,
  audios,
  onSearch,
  onFilter,
}: {
  onNavigate: (screen: string) => void;
  audios: GeneratedAudio[];
  onSearch: (query: string) => void;
  onFilter: (category: AudioCategory | null) => void;
}) {
  const [searchQuery, setSearchQuery] = useState("");
  const [filterCategory, setFilterCategory] = useState<AudioCategory | null>(null);

  const filteredAudios = audios.filter((audio) => {
    const matchesSearch = audio.title?.toLowerCase().includes(searchQuery.toLowerCase()) ||
      audio.filename?.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesCategory = !filterCategory || audio.category === filterCategory;
    return matchesSearch && matchesCategory;
  });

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
        <h2 style={{ fontSize: "18px", fontWeight: "500" }}>Audio Library</h2>
        <Button variant="ghost" onClick={() => onNavigate("home")} style={{ fontSize: "11px" }}>
          ← Back
        </Button>
      </header>

      <div style={{ marginBottom: "16px" }}>
        <Input
          placeholder="Search audio..."
          value={searchQuery}
          onChange={(v) => {
            setSearchQuery(v);
            onSearch(v);
          }}
          style={{ fontSize: "11px" }}
        />
        <Select
          placeholder="Filter by category"
          value={filterCategory || ""}
          onChange={(v) => {
            const cat = v ? (v as AudioCategory) : null;
            setFilterCategory(cat);
            onFilter(cat);
          }}
          style={{ fontSize: "11px" }}
        >
          <option value="">All</option>
          <option value="foley">Foley</option>
          <option value="sound-effects">Sound Effects</option>
          <option value="ambience">Ambience</option>
          <option value="music">Music</option>
          <option value="narration">Narration</option>
        </Select>
      </div>

      <div style={{ display: "grid", gap: "8" }}>
        {filteredAudios.length === 0 && (
          <p style={{ color: tokens["muted-foreground"], textAlign: "center", padding: "20px" }}>
            No audio assets yet
          </p>
        )}

        {filteredAudios.map((audio) => (
          <Card
            key={audio.id}
            style={{
              padding: "12px",
              display: "flex",
              flexDirection: "column",
              gap: "4",
            }}
          >
            <div style={{ width: "100%", height: "30", backgroundColor: tokens.border, borderRadius: "4" }}>
              {[0, 1].map((i) => (
                <div
                  key={i}
                  style={{
                    height: "100%",
                    width: "4",
                    backgroundColor: tokens.primary,
                    marginRight: i < 1 ? "4px" : 0,
                    borderRadius: "2px 0 0 2px",
                    float: "left",
                  }}
                ></div>
              ))}
            </div>
            <p style={{ fontSize: "11px", fontWeight: "500" }}>{audio.title || audio.filename}</p>
            <p style={{ fontSize: "10px", color: tokens["muted-foreground"] }}>
              {audio.duration}s • {audio.format.toUpperCase()} • {audio.category}
            </p>
          </Card>
        ))}
      </div>
    </div>
  );
}