import type { ReactNode } from "react";

export type SectionProps = {
  id: string;
  title: string;
  lead?: string;
  children: ReactNode;
};
