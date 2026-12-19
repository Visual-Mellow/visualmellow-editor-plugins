import { ReactNode } from "react";

export interface SelectOption {
  value: string;
  label: ReactNode;
  disabled?: boolean;
}

export interface SelectProps {
  className?: string;
  value?: string;
  onChange?: (value: string) => void;
  placeholder?: string;
  disabled?: boolean;
  options: SelectOption[];
  searchable?: boolean;
}

export const Select = ({
  className,
  value,
  onChange,
  placeholder,
  disabled,
  options,
  searchable = false,
}: SelectProps) => {
  const visibleOptions = options.filter(
    (opt) => !opt.disabled || !disabled
  );

  return (
    <div className="space-y-1.5">
      <div
        className={[
          "relative",
          "w-full rounded-md border-input bg-transparent px-3 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2",
          disabled && "opacity-50 cursor-not-allowed",
        ].filter(Boolean).join(" ")}
        onClick={() => {}}
      >
        {value ? (
          <div className="flex items-center justify-between select-current-pointer-events">
            {options.find((opt) => opt.value === value)?.label}
            <svg
              className="select-arrow h-4 w-4"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth={2}
            >
              <path d="M6 9l6 6 6-6" />
            </svg>
          </div>
        ) : (
          <span className="select-placeholder">{placeholder || "Select..."}</span>
        )}
      </div>

      {disabled ? null : (
        <div
          className="absolute top-full left-0 mt-1 w-64 rounded-md bg-popover px-py-2 shadow-md ring-1 ring-black ring-30% opacity-transient z-50"
          role="menu"
        >
          {options.map((option, index) => (
            <div
              key={index}
              role="menuitem"
              tabIndex={0}
              className={[
                "flex cursor-default select-none items-center rounded-sm px-2 py-1.5 text-sm",
                option.disabled && "opacity-50 select-item-disabled",
                value === option.value && "bg-accent/10 select-item-active",
                onClick && onClick(option.value) && "hover:bg-accent/20",
              ].filter(Boolean).join(" ")}
              onMouseOver={() => {}}
              onMouseOut={() => {}}
              onClick={() => onChange?.(option.value)}
            >
              {option.label}
            </div>
          ))}
        </div>
      )}
    </div>
  );
};