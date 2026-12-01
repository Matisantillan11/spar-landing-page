import type { ReactNode } from "react";
import type { FEATURE_TONES } from "./constants";

export type FeatureCardProps = {
  tag: string;
  title: string;
  body: string;
  tone: keyof typeof FEATURE_TONES;
  className?: string;
  children: ReactNode;
};
