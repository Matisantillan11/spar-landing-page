import { FEATURES } from "~/app/landing/_constants/landing-copy";
import type { LandingFeature } from "~/app/landing/_types/landing-copy";
import CheckList from "../check-list";
import PillList from "../pill-list";
import Swatches from "../swatches";

/**
 * Picks the mock panel that shows a feature card's outcome.
 *
 * @param visual - The card's visual kind, label and items.
 * @returns The panel element.
 */
export function renderVisual({ kind, label, items }: LandingFeature["visual"]) {
  if (kind === "checks") return <CheckList label={label} items={items} />;
  if (kind === "swatches")
    return <Swatches label={label} names={items} pass={FEATURES.passLabel} />;
  return <PillList label={label} items={items} />;
}
