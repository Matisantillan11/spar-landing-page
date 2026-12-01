import { PROBLEM } from "~/app/landing/_constants/landing-copy";
import IconColumns from "../icon-columns";
import Section from "../section";
import { PROBLEM_ICONS } from "./constants";

export default function Problem() {
  return (
    <Section id="problem" title={PROBLEM.title} lead={PROBLEM.lead}>
      <IconColumns
        items={PROBLEM.items.map((item, index) => ({
          ...item,
          icon: PROBLEM_ICONS[index],
        }))}
      />
    </Section>
  );
}
