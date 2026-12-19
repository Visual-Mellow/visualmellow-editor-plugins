import React from "react";
import { Button, Card, Input, Select } from "@visualmellow/ui";
import { tokens } from "@visualmellow/design-tokens";

export function SettingsScreen({
  onNavigate,
}: {
  onNavigate: (screen: string) => void;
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
        <h2 style={{ fontSize: "18px", fontWeight: "500" }}>Settings</h2>
        <Button variant="ghost" onClick={() => onNavigate("home")} style={{ fontSize: "11px" }}>
          ← Back
        </Button>
      </header>

      <div style={{ display: "grid", gap: "16" }}>
        <Card style={{ padding: "16px" }}>
          <h3 style={{ fontSize: "11px", fontWeight: "500", marginBottom: "8" }}>Account</h3>
          <p style={{ fontSize: "11px", color: tokens["muted-foreground"] }}>
            Connection status: <span style={{ color: tokens.brand_a }}>Mock connected</span>
          </p>
          <Button variant="ghost" onClick={() => onNavigate("home")} style={{ fontSize: "10px", width: "100%" }}>
            Manage Account
          </Button>
        </Card>

        <Card style={{ padding: "16px" }}>
          <h3 style={{ fontSize: "11px", fontWeight: "500", marginBottom: "8" }}>Default Audio Settings</h3>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(2, 1fr)", gap: "8" }}>
            <Select
              placeholder="Sample rate"
              value="44100"
              onChange={() => {}}
              style={{ fontSize: "10px" }}
            >
              <option value="44100">44.1kHz</option>
              <option value="48000">48kHz</option>
            </Select>

            <Select
              placeholder="Format"
              value="wav"
              onChange={() => {}}
              style={{ fontSize: "10px" }}
            >
              <option value="wav">WAV</option>
              <option value="mp3">MP3</option>
            </Select>
          </div>
        </Card>

        <Card style={{ padding: "16px" }}>
          <h3 style={{ fontSize: "11px", fontWeight: "500", marginBottom: "8" }}>Plugin Preferences</h3>
          <p style={{ fontSize: "11px", color: tokens["muted-foreground"] }}>
            Panel width: <span style={{ color: tokens.brand_a }}>360px (typical)</span>
          </p>
        </Card>
      </div>
    </div>
  );
}