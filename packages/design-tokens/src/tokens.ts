export type ColorToken =
  | "--ds-primary"
  | "--ds-surface"
  | "--ds-border"
  | "--ds-text"
  | "--ds-muted-foreground"
  | "--ds-success"
  | "--ds-warning"
  | "--ds-destructive"
  | "--ds-brand-a"
  | "--ds-brand-b";

export interface DesignTokens {
  primary: string;
  surface: string;
  border: string;
  text: string;
  "muted-foreground": string;
  success: string;
  warning: string;
  destructive: string;
  brand_a: string;
  brand_b: string;
}

// Dark theme tokens inspired by VisualMellow design system
export const tokens: DesignTokens = {
  primary: "hsl(210 98% 20%)",
  surface: "hsl(0 0% 8%)",
  border: "hsl(210 20% 18%)",
  text: "hsl(0 0% 98%)",
  "muted-foreground": "hsl(210 20% 55%)",
  success: "hsl(142 71% 43%)",
  warning: "hsl(43 96% 56%)",
  destructive: "hsl(0 84% 60%)",
  brand_a: "hsl(185 73% 45%)",
  brand_b: "hsl(342 85% 55%)",
};