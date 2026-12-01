import { FEATURES } from "~/app/landing/_constants/landing-copy";
import FeatureCard from "../feature-card";
import Section from "../section";
import { FEATURE_SPANS } from "./constants";
import { renderVisual } from "./utils";

export default function Features() {
  return (
    <Section id="features" title={FEATURES.title} lead={FEATURES.lead}>
      <div className="grid gap-4 lg:grid-cols-12">
        {FEATURES.cards.map((card) => (
          <FeatureCard
            key={card.tag}
            tag={card.tag}
            title={card.title}
            body={card.body}
            tone={card.tone}
            className={FEATURE_SPANS[card.span]}
          >
            {renderVisual(card.visual)}
          </FeatureCard>
        ))}
      </div>
    </Section>
  );
}
