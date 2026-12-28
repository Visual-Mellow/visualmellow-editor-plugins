import type { CSSProperties, ReactNode } from "react";

export interface CardProps {
  className?: string;
  style?: CSSProperties;
  children: ReactNode;
}

export const Card = ({ style, children }: CardProps) => (
  <div
    style={{
      background: "#1b1f23",
      border: "1px solid #30363d",
      borderRadius: 8,
      overflow: "hidden",
      ...style,
    }}
  >
    {children}
  </div>
);
