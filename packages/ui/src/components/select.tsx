import type { CSSProperties, ReactNode } from "react";

export interface SelectOption {
  value: string;
  label: ReactNode;
  disabled?: boolean;
}

export interface SelectProps {
  className?: string;
  style?: CSSProperties;
  value?: string;
  onChange?: (value: string) => void;
  placeholder?: string;
  disabled?: boolean;
  options?: SelectOption[];
  children?: ReactNode;
  searchable?: boolean;
}

export const Select = ({
  style,
  value,
  onChange,
  placeholder,
  disabled = false,
  options,
  children,
}: SelectProps) => (
  <select
    value={value ?? ""}
    onChange={(event) => onChange?.(event.target.value)}
    disabled={disabled}
    style={{
      width: "100%",
      minHeight: 38,
      padding: "8px 10px",
      color: "#f5f5f5",
      background: "#141619",
      border: "1px solid #3a424b",
      borderRadius: 6,
      outline: "none",
      opacity: disabled ? 0.5 : 1,
      ...style,
    }}
  >
    {placeholder && <option value="">{placeholder}</option>}

    {options?.map((option) => (
      <option
        key={option.value}
        value={option.value}
        disabled={option.disabled}
      >
        {option.label}
      </option>
    ))}

    {children}
  </select>
);
