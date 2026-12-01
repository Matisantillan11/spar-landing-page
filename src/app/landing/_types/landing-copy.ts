export type LandingItem = { title: string; body: string };

export type LandingStep = { title: string; command?: string; body: string };

export type LandingQuestion = { question: string; answer: string };

export type LandingAudience = LandingItem & {
  icon: "terminal" | "rocket" | "layers";
};

export type LandingFeature = LandingItem & {
  tag: string;
  tone: "one" | "two" | "three" | "four";
  /** Bento width on large screens: 7 of 12 columns, or 5. */
  span: "wide" | "narrow";
  visual: {
    kind: "pills" | "checks" | "swatches";
    label: string;
    items: string[];
  };
};
