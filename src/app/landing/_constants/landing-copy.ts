import type {
  LandingAudience,
  LandingFeature,
  LandingItem,
  LandingQuestion,
  LandingStep,
} from "~/app/landing/_types/landing-copy";

export const META = {
  title: "Spar — The Next.js boilerplate built for AI coding agents",
  description:
    "Spar is an agentic-first Next.js boilerplate: written rules your AI agent follows, a tested design system, and checks that catch what it gets wrong.",
};

export const NAV = {
  label: "Main",
  skipLink: "Skip to content",
  links: [
    { href: "#features", label: "Features" },
    { href: "#how-it-works", label: "How it works" },
    { href: "#pricing", label: "Pricing" },
    { href: "#faq", label: "FAQ" },
  ],
  cta: "Get Spar",
};

export const HERO = {
  eyebrow: "Agentic-first Next.js boilerplate",
  title: "Your agent writes the code. Spar writes the rules.",
  lead: "A Next.js 16 starter with the conventions, guides and checks AI coding agents need to ship production work: consistent, accessible, indexable and secure from the first prompt.",
  primary: "Get Spar",
  secondary: "See what’s inside",
  worksWith: "Works with",
  agentNames: ["Claude Code", "Codex", "Cursor", "and more"],
  commandLabel: "Create a project",
  copy: "Copy command",
  copied: "Command copied to clipboard.",
  copyFailed: "Couldn’t copy. Select the command to copy it.",
};

export const SESSION = {
  label: "Illustration of an agent session in a Spar project",
  title: "my-app — agent session",
  prompt: "Add a public pricing page",
  steps: [
    { mark: "read", text: "Project rules" },
    { mark: "read", text: "SEO and accessibility guides" },
    { mark: "write", text: "Pricing page" },
    { mark: "write", text: "Plan card component" },
    { mark: "update", text: "Sitemap" },
  ],
  checks: ["types", "lint", "format", "test", "build"],
  done: "All checks passed. Ready for review.",
};

export const PROBLEM: { title: string; lead: string; items: LandingItem[] } = {
  title: "Fast code isn’t finished code.",
  lead: "An agent can write a feature in minutes. Without written rules, it also invents a folder structure, skips labels and focus states, forgets metadata and trusts client input. Then you spend the time you saved on review.",
  items: [
    {
      title: "It guesses your conventions.",
      body: "Every session starts from zero, so every feature picks a slightly different pattern.",
    },
    {
      title: "It ships what looks right.",
      body: "Missing labels, skipped heading levels and unvalidated input all pass a quick glance.",
    },
    {
      title: "You become the linter.",
      body: "Each pull request needs a human to catch the same mistakes again.",
    },
  ],
};

export const FEATURES: {
  title: string;
  lead: string;
  passLabel: string;
  cards: LandingFeature[];
} = {
  title: "Everything your agent needs to get it right.",
  lead: "Clear rules, real checks and your brand, on a stack that’s ready to ship.",
  passLabel: "AA",
  cards: [
    {
      tag: "Agent layer",
      title: "Rules your agent reads before it writes.",
      body: "A written playbook for every part of your product, so each feature meets the same standard, whoever writes it.",
      tone: "one",
      span: "wide",
      visual: {
        kind: "pills",
        label: "Covered from day one",
        items: [
          "Architecture",
          "Design system",
          "Accessibility",
          "SEO",
          "Security",
          "Git workflow",
        ],
      },
    },
    {
      tag: "Checks",
      title: "Done means the checks pass.",
      body: "Not when the agent says so. Every change is verified before it reaches you, and an accessibility issue blocks a release just like a bug.",
      tone: "two",
      span: "narrow",
      visual: {
        kind: "checks",
        label: "Verified on every change",
        items: [
          "Type safety",
          "Code quality",
          "Tests",
          "Accessibility",
          "Production build",
        ],
      },
    },
    {
      tag: "Brand",
      title: "Your brand, in one step.",
      body: "Share your logo, website or brand guidelines. Spar turns them into a complete, accessible design system.",
      tone: "three",
      span: "narrow",
      visual: {
        kind: "swatches",
        label: "Example palette with contrast checks",
        items: ["Background", "Foreground", "Primary", "Muted", "Border"],
      },
    },
    {
      tag: "Updates",
      title: "Updates that keep your edits.",
      body: "Spar keeps improving, and your project improves with it, without losing a line of your work.",
      tone: "four",
      span: "wide",
      visual: {
        kind: "checks",
        label: "What an update does",
        items: [
          "Brings in every improvement with one command",
          "Keeps every change you made",
          "Flags overlaps for you to review, never forces them",
        ],
      },
    },
    {
      tag: "Stack",
      title: "A stack you’d pick anyway, already wired.",
      body: "Modern, proven tools, connected and ready. Add your keys and ship.",
      tone: "two",
      span: "wide",
      visual: {
        kind: "pills",
        label: "Built on",
        items: [
          "Next.js",
          "React",
          "TypeScript",
          "Tailwind CSS",
          "Radix UI",
          "tRPC",
          "Sentry",
          "PostHog",
          "Vitest",
          "Storybook",
        ],
      },
    },
    {
      tag: "Agent tools",
      title: "Ready for how agents work.",
      body: "Built-in skills and agent tools, set up from the very first session.",
      tone: "one",
      span: "narrow",
      visual: {
        kind: "pills",
        label: "Included",
        items: [
          "Brand setup",
          "Draft pull requests",
          "Live library docs",
          "Component registry",
        ],
      },
    },
  ],
};

export const WHO: { title: string; items: LandingAudience[] } = {
  title: "Who is Spar for?",
  items: [
    {
      icon: "terminal",
      title: "Developers who pair with agents",
      body: "Hand off whole features, not snippets, and review work that already follows your rules.",
    },
    {
      icon: "rocket",
      title: "Founders starting a SaaS",
      body: "Begin on a foundation that’s typed, tested and accessible, so moving fast today doesn’t mean a rewrite later.",
    },
    {
      icon: "layers",
      title: "Studios and agencies",
      body: "Start every client project from the same playbook. One subscription covers unlimited projects.",
    },
  ],
};

export const STEPS: { title: string; items: LandingStep[] } = {
  title: "From checkout to your first feature.",
  items: [
    {
      title: "Create",
      command: "npm create spar@latest my-app",
      body: "Run one command with your license key. Your project is created, configured and installed, ready to open.",
    },
    {
      title: "Make it yours",
      command: "/brand-setup",
      body: "Share your logo, website or brand guidelines with your agent. Spar turns them into your design system.",
    },
    {
      title: "Build",
      body: "Describe what you want. Your agent follows the rules and checks its own work before handing it to you.",
    },
  ],
};

export const PRICING = {
  title: "One plan. Unlimited projects.",
  lead: "A monthly subscription to the boilerplate and everything it learns next.",
  plan: "Spar",
  period: "per month",
  billing: "Billed monthly. Cancel any time.",
  features: [
    "Unlimited projects, for you or your clients",
    "Every new version while you’re subscribed",
    "The full agent layer: guides, skills and tools",
    "Ship your products commercially, closed or open source",
    "Keep every project you created if you cancel",
  ],
  cta: "Get Spar",
  note: "You can’t resell or redistribute Spar itself, as a starter kit, template or code generator.",
};

export const FAQ: { title: string; items: LandingQuestion[] } = {
  title: "Questions, answered.",
  items: [
    {
      question: "Is Spar a template or a framework?",
      answer:
        "A template you own. Spar puts the code straight into your project, so there’s no lock-in. Every file is yours to change.",
    },
    {
      question: "Does it include auth, a database or payments?",
      answer:
        "No. Spar doesn’t choose those providers for you. Its security rules guide your agent to add whichever you pick, safely.",
    },
    {
      question: "Which agents does it work with?",
      answer:
        "Any coding agent that reads project instructions, including Claude Code, Codex and Cursor. The built-in skills run in Claude Code.",
    },
    {
      question: "Can I use it for client work?",
      answer:
        "Yes. Create as many projects as you need, for yourself or for clients, and ship them commercially. What you can’t do is resell or share Spar itself.",
    },
    {
      question: "What happens if I cancel?",
      answer:
        "Your projects keep working and stay yours to ship. You stop receiving new versions and can’t create new projects until you subscribe again.",
    },
    {
      question: "How do updates work?",
      answer:
        "Run one command. Spar brings in what’s new, keeps what you changed, and flags anything you both touched so you decide.",
    },
    {
      question: "Which package managers does it support?",
      answer: "npm, pnpm and yarn. Spar adapts to the one you use.",
    },
  ],
};

export const CLOSING = {
  title: "Give your agent a better place to start.",
  body: "One command to create the project. One skill to make it yours. Then build.",
  cta: "Get Spar",
};

export const FOOTER = {
  tagline: "The Next.js boilerplate built for AI coding agents.",
  llms: "llms.txt",
  rights: "All rights reserved.",
};
