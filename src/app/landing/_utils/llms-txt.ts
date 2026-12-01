import {
  CHECKOUT_URL,
  CREATE_COMMAND,
  PRICE,
  SITE_NAME,
  SITE_URL,
} from "~/app/_constants/site";
import {
  FAQ,
  FEATURES,
  HERO,
  META,
  PRICING,
  PROBLEM,
  STEPS,
  WHO,
} from "~/app/landing/_constants/landing-copy";

/**
 * Builds llms.txt (https://llmstxt.org): the whole landing as plain Markdown
 * for AI assistants, from the same copy the page renders so it never drifts.
 *
 * @returns The Markdown document.
 */
export function renderLlmsTxt() {
  const checkout = CHECKOUT_URL.startsWith("http")
    ? CHECKOUT_URL
    : `${SITE_URL}/#pricing`;
  return [
    `# ${SITE_NAME}`,
    "",
    `> ${META.description}`,
    "",
    `${HERO.title} ${HERO.lead}`,
    "",
    `- Website: ${SITE_URL}/`,
    `- Buy: ${checkout}`,
    `- Create a project: \`${CREATE_COMMAND}\``,
    `- ${HERO.worksWith}: ${HERO.agentNames.join(", ")}`,
    "",
    `## ${PROBLEM.title}`,
    "",
    PROBLEM.lead,
    "",
    ...PROBLEM.items.map((item) => `- **${item.title}** ${item.body}`),
    "",
    `## ${FEATURES.title}`,
    "",
    FEATURES.lead,
    "",
    ...FEATURES.cards.flatMap((card) => [
      `### ${card.title}`,
      "",
      `${card.body} ${card.visual.label}: ${card.visual.items.join(", ")}.`,
      "",
    ]),
    `## ${WHO.title}`,
    "",
    ...WHO.items.map((item) => `- **${item.title}**: ${item.body}`),
    "",
    `## ${STEPS.title}`,
    "",
    ...STEPS.items.map(
      (step, index) =>
        `${index + 1}. **${step.title}**${step.command ? ` (\`${step.command}\`)` : ""}: ${step.body}`,
    ),
    "",
    `## Pricing`,
    "",
    `${PRICING.title} ${PRICE ? `${PRICE} ${PRICING.period}. ` : ""}${PRICING.billing}`,
    "",
    ...PRICING.features.map((feature) => `- ${feature}`),
    "",
    PRICING.note,
    "",
    `## FAQ`,
    "",
    ...FAQ.items.flatMap((item) => [
      `### ${item.question}`,
      "",
      item.answer,
      "",
    ]),
  ].join("\n");
}
