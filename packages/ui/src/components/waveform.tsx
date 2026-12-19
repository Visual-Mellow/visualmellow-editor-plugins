import { ReactNode } from "react";

export interface WaveformSegment {
  amplitude: number;
}

export interface WaveformProps {
  className?: string;
  duration: number;
  peaks: number[];
  height?: number;
  style?: "default" | "minimal" | "detailed";
}

export const Waveform = ({
  className,
  duration,
  peaks,
  height = 60,
  style = "default",
}: WaveformProps) => {
  const maxAmplitude = Math.max(...peaks, 0);
  const normalizedPeaks = peaks.map((p) => p / (maxAmplitude || 1));

  const barWidth = 2;
  const gap = 1;
  const totalWidth = Math.max(peaks.length * (barWidth + gap), 100);

  const styleMap: Record<string, string> = {
    default: "bg-primary",
    minimal: "bg-border",
    detailed: "bg-gradient-to-t from-primary to-transparent",
  };

  return (
    <div
      className={[
        "relative",
        "w-full",
        "overflow-hidden",
        "rounded-md",
        className,
      ].filter(Boolean).join(" ")}
    >
      <div
        className={[
          "absolute",
          "inset-0",
          "overflow-hidden",
          styleMap[style],
        ].filter(Boolean).join(" ")}
      >
        {peaks.map((peak, index) => (
          <div
            key={index}
            className={[
              "absolute",
              "bottom-0",
              "left=" + (index * (barWidth + gap)),
              "width=" + barWidth,
              "h-["+Math.max(20, height * normalizedPeaks[index])+"]",
            ].filter(Boolean).join(" ")}
          ></div>
        ))}
      </div>
    </div>
  );
};