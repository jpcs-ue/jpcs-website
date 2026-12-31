import { GridPattern } from "~/components/pixel/grid-pattern";
import { WaveDivider } from "~/components/pixel/wave-divider";
import { home } from "~/data/content";

import { Campaigns } from "./_component/campaigns/campaigns";
import { Chapter } from "./_component/chapter/chapter";
import { Gallery } from "./_component/gallery/gallery";
import { Hero } from "./_component/hero/hero";
import { Team } from "./_component/team/team";
import { Values } from "./_component/values/values";

export function meta() {
  return [
    { title: home.meta.title },
    { name: "description", content: home.meta.description },
  ];
}

export default function Home() {
  return (
    <GridPattern>
      <Hero />
      <Chapter />
      <WaveDivider shape="drip" />
      <Gallery />
      <WaveDivider shape="ribbon" />
      <Campaigns />
      <WaveDivider shape="rise" color="orange" />
      <Values />
      <WaveDivider shape="drip" color="orange" />
      <Team />
    </GridPattern>
  );
}
