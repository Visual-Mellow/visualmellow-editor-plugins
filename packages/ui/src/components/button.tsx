import type { CSSProperties, ReactNode } from "react";

export interface ButtonProps {
  className?: string;
  style?: CSSProperties;
  variant?: "default" | "primary" | "secondary" | "destructive" | "outline" | "ghost";
  size?: "default" | "sm" | "lg" | "icon";
  disabled?: boolean;
  onClick?: () => void;
  children: ReactNode;
  startIcon?: ReactNode;
  endIcon?: ReactNode;
  type?: "button" | "submit" | "reset";
}

export const Button = ({
  style,
  variant = "default",
  size = "default",
  disabled = false,
  onClick,
  children,
  startIcon,
  endIcon,
  type = "button",
}: ButtonProps) => {
  const colors = {
    default: { background: "#176b78", color: "#ffffff", border: "#176b78" },
    primary: { background: "#176b78", color: "#ffffff", border: "#176b78" },
    secondary: { background: "#30363d", color: "#ffffff", border: "#30363d" },
    destructive: { background: "#a83f45", color: "#ffffff", border: "#a83f45" },
    outline: { background: "transparent", color: "#f5f5f5", border: "#454d56" },
    ghost: { background: "transparent", color: "#d5dbe1", border: "transparent" },
  }[variant];

  const dimensions = {
    sm: { minHeight: 28, padding: "5px 10px", fontSize: 11 },
    default: { minHeight: 36, padding: "8px 14px", fontSize: 12 },
    lg: { minHeight: 42, padding: "10px 18px", fontSize: 13 },
    icon: { width: 36, height: 36, padding: 4, fontSize: 14 },
  }[size];

  return (
    <button
      type={type}
      disabled={disabled}
      onClick={onClick}
      style={{
        display: "inline-flex",
        alignItems: "center",
        justifyContent: "center",
        gap: 7,
        border: `1px solid ${colors.border}`,
        borderRadius: 6,
        background: colors.background,
        color: colors.color,
        fontWeight: 600,
        cursor: disabled ? "not-allowed" : "pointer",
        opacity: disabled ? 0.5 : 1,
        transition: "opacity 120ms ease",
        ...dimensions,
        ...style,
      }}
    >
      {startIcon}
      {children}
      {endIcon}
    </button>
  );
};
