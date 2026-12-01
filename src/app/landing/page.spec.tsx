import { render, screen, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import axe from "axe-core";
import { FAQ, HERO, NAV } from "./_constants/landing-copy";
import { renderHead } from "./_utils/head";
import { renderLlmsTxt } from "./_utils/llms-txt";
import { getStructuredData, serializeJsonLd } from "./_utils/structured-data";
import LandingPage from "./page";

describe("Landing page", () => {
  it("has one h1, one main and a skip link to it as the first focusable element", async () => {
    render(<LandingPage />);
    expect(screen.getAllByRole("heading", { level: 1 })).toHaveLength(1);
    expect(screen.getByRole("main")).toHaveAttribute("id", "main");
    await userEvent.tab();
    expect(screen.getByRole("link", { name: NAV.skipLink })).toHaveFocus();
  });

  it("never skips a heading level", () => {
    const { container } = render(<LandingPage />);
    const levels = [...container.querySelectorAll("h1,h2,h3,h4,h5,h6")].map(
      (h) => Number(h.tagName[1]),
    );
    levels.forEach((level, i) => {
      if (i > 0) expect(level - levels[i - 1]).toBeLessThanOrEqual(1);
    });
  });

  it("links every nav item to a section that exists", () => {
    const { container } = render(<LandingPage />);
    const nav = screen.getByRole("navigation", { name: NAV.label });
    for (const link of within(nav).getAllByRole("link")) {
      const href = link.getAttribute("href")!;
      if (href.startsWith("#"))
        expect(container.querySelector(href)).not.toBeNull();
    }
  });

  it("copies the create command and announces it", async () => {
    const user = userEvent.setup();
    render(<LandingPage />);
    await user.click(screen.getByRole("button", { name: HERO.copy }));
    expect(await navigator.clipboard.readText()).toBe(
      "npm create spar@latest my-app",
    );
    expect(screen.getByRole("status")).toHaveTextContent(HERO.copied);
  });

  // Keyboard toggling is native to <summary> (jsdom lacks it); `pnpm audit:a11y` checks it in Chromium.
  it("opens an FAQ answer", async () => {
    const user = userEvent.setup();
    render(<LandingPage />);
    const summary = screen.getByText(FAQ.items[0].question);
    await user.click(summary);
    expect(summary.closest("details")).toHaveAttribute("open");
  });

  it("has no axe violations", async () => {
    const { container } = render(<LandingPage />);
    // jsdom can't compute colors; contrast is checked in a real browser by `pnpm audit:a11y`.
    const result = await axe.run(container, {
      rules: { "color-contrast": { enabled: false } },
    });
    expect(result.violations.map((v) => `${v.id}: ${v.help}`)).toEqual([]);
  });
});

describe("SEO and LLM output", () => {
  it("renders title, description, canonical, OG and escaped JSON-LD", () => {
    const head = renderHead();
    expect(head).toMatch(/<title>Spar — .+<\/title>/);
    expect(head).toContain('rel="canonical"');
    expect(head).toContain('property="og:image"');
    expect(head).toContain('type="application/ld+json"');
    expect(serializeJsonLd({ a: "</script>" })).not.toContain("</script>");
  });

  it("describes the product and every FAQ in structured data", () => {
    const graph = getStructuredData()["@graph"];
    expect(graph.map((node) => node["@type"])).toEqual([
      "WebSite",
      "SoftwareApplication",
      "FAQPage",
    ]);
    const faq = graph[2] as { mainEntity: unknown[] };
    expect(faq.mainEntity).toHaveLength(FAQ.items.length);
  });

  it("puts the whole pitch in llms.txt", () => {
    const text = renderLlmsTxt();
    expect(text.startsWith("# Spar\n\n> ")).toBe(true);
    for (const item of FAQ.items) expect(text).toContain(item.question);
    expect(text).toContain("npm create spar@latest my-app");
  });
});
