import { ReactNode } from "react";

export interface ProgressStep {
  label: string;
  completed: boolean;
}

export interface ProgressBarProps {
  className?: string;
  percent: number;
  label?: ReactNode;
  steps?: ProgressStep[];
}

export const ProgressBar = ({
  className,
  percent,
  label,
  steps,
}: ProgressBarProps) => {
  const stepPercent = 100 / (steps?.length || 1);

  return (
    <div className="space-y-3">
      {steps && steps.map((step, index) => (
        <div
          key={index}
          className={[
            "flex items-center justify-between",
            "text-xs",
            step.completed
              ? "text-success"
              : "text-muted-foreground",
          ].filter(Boolean).join(" ")}
        >
          <span>{step.label}</span>
          <span>
            {step.completed ? "✓" : index < Math.round(percent / stepPercent) ? "▶" : ""}
          </span>
        </div>
      ))}

      <div className="w-full rounded-full h-1.5 bg-border overflow-hidden">
        <div
          className={[
            "h-full rounded-full transition-colors",
            "bg-primary",
            percent > 0 && `width=${percent}%`,
          ].filter(Boolean).join(" ")}
        ></div>
      </div>

      {label && <p className="text-sm">{label}</p>}
    </div>
  );
};