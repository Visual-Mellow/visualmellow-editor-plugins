import { ReactNode } from "react";

export interface ButtonProps {
  className?: string;
  variant?: "default" | "secondary" | "destructive" | "outline" | "ghost";
  size?: "default" | "sm" | "lg" | "icon";
  disabled?: boolean;
  onClick?: () => void;
  children: ReactNode;
  startIcon?: ReactNode;
  endIcon?: ReactNode;
  type?: "button" | "submit" | "reset";
}

export const Button = ({
  className,
  variant = "default",
  size = "default",
  disabled,
  onClick,
  children,
  startIcon,
  endIcon,
  type = "button",
}: ButtonProps) => {
  return (
    <button
      className={[
        "inline-flex items-center justify-center rounded-md border",
        "transition-colors",
        "focus-visible:outline-none",
        "focus-visible:ring-2",
        "focus-visible:ring-ring",
        "focus-visible:ring-offset-2",
        disabled && "opacity-50 cursor-not-allowed",
        variant === "default"
          ? "bg-primary text-primary-foreground hover:bg-primary/90"
          : variant === "secondary"
            ? "bg-secondary text-secondary-foreground hover:bg-secondary/90"
            : variant === "destructive"
              ? "bg-destructive text-destructive hover:bg-destructive/90"
              : variant === "outline"
                ? "border-input bg-transparent hover:bg-accent/10"
                : "bg-transparent",
        size === "default" ? "h-9 py-2 px-4" : size === "sm" ? "h-7 py-1.5 px-3" : size === "lg" ? "h-10 py-3 px-5" : "h-9 py-2",
      ].filter(Boolean).join(" ")}
      onClick={disabled ? undefined : onClick}
      disabled={disabled}
      type={type}
    >
      {startIcon}
      {children}
      {endIcon}
    </button>
  );
};