import type { CSSProperties, ReactNode } from "react";

export interface InputProps {
  className?: string;
  style?: CSSProperties;
  type?: string;
  value?: string;
  onChange?: (value: string) => void;
  placeholder?: string;
  disabled?: boolean;
  label?: ReactNode;
  error?: string;
}

export const Input = ({
  style,
  type = "text",
  value,
  onChange,
  placeholder,
  disabled = false,
  label,
  error,
}: InputProps) => (
  <div style={{ display: "grid", gap: 6 }}>
    {label && <label style={{ fontSize: 12, fontWeight: 500 }}>{label}</label>}

    <input
      type={type}
      value={value ?? ""}
      onChange={(event) => onChange?.(event.target.value)}
      placeholder={placeholder}
      disabled={disabled}
      style={{
        width: "100%",
        minWidth: 0,
        minHeight: 38,
        padding: "9px 11px",
        color: "#f5f5f5",
        background: "#141619",
        border: "1px solid #3a424b",
        borderRadius: 6,
        outline: "none",
        opacity: disabled ? 0.5 : 1,
        ...style,
      }}
    />

    {error && (
      <p style={{ fontSize: 11, color: "#e05c5c", margin: 0 }}>{error}</p>
    )}
  </div>
);
