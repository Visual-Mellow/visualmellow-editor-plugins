import { ReactNode } from "react";

export interface InputProps {
  className?: string;
  type?: string;
  value?: string;
  onChange?: (value: string) => void;
  placeholder?: string;
  disabled?: boolean;
  label?: ReactNode;
  error?: string;
}

export const Input = ({
  className,
  type = "text",
  value,
  onChange,
  placeholder,
  disabled,
  label,
  error,
}: InputProps) => {
  return (
    <div className="space-y-1.5">
      {label && <label className="text-sm font-medium display-block mb-1">{label}</label>}
      <input
        className={[
          "flex h-10 rounded-md border-input bg-transparent px-3 text-sm shadow-sm transition-colors",
          disabled && "opacity-50 cursor-not-allowed",
          !disabled && "placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2",
        ].filter(Boolean).join(" ")}
        type={type}
        value={value ?? ""}
        onChange={(e) => onChange?.(e.target.value)}
        placeholder={placeholder}
        disabled={disabled}
      />
      {error && (
        <p className="text-xs text-destructive">{error}</p>
      )}
    </div>
  );
};