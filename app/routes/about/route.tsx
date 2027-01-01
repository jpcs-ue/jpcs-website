import { PageOpening } from "~/components/layout/page-opening";
import { GridPattern } from "~/components/pixel/grid-pattern";
import { WaveDivider } from "~/components/pixel/wave-divider";
import { about } from "~/data/content";

import { Goals } from "./_component/goals";
import { Story } from "./_component/story";
import { Structure } from "./_component/structure";

export function meta() {
  return [
    { title: about.meta.title },
    { name: "description", content: about.meta.description },
  ];
}

export default function About() {
  return (
    <GridPattern>
      <PageOpening title={about.title} description={about.description} />
      <Story />
      <WaveDivider shape="drip" color="maroon" />
      <Goals />
      <WaveDivider shape="rise" />
      <Structure />
    </GridPattern>
  );
}
