import { WHO } from "~/app/landing/_constants/landing-copy";
import IconColumns from "../icon-columns";
import Section from "../section";

export default function Who() {
  return (
    <Section id="who" title={WHO.title}>
      <IconColumns items={WHO.items} />
    </Section>
  );
}
