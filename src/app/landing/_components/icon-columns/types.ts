import type { DoodleName } from "../doodle/types";

export type IconColumnsItem = {
  icon: DoodleName;
  title: string;
  body: string;
};

export type IconColumnsProps = { items: IconColumnsItem[] };
