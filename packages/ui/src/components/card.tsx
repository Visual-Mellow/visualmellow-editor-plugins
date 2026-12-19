import { ReactNode } from "react";

export interface CardProps {
  className?: string;
  children: ReactNode;
}

export const Card = ({
  className,
  children,
}: CardProps) => {
  return (
    <div className={[
      "rounded-md border-bg",
      "overflow-hidden",
      className,
    ].filter(Boolean).join(" ")}
    >
      {children}
    </div>
  );
};