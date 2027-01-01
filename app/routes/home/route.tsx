import { WaveDivider } from "~/components/pixel/wave-divider";
import { home } from "~/data/content";

import { Campaigns } from "./_component/campaigns/campaigns";
import { Chapter } from "./_component/chapter/chapter";
import { Gallery } from "./_component/gallery/gallery";
import { GridPattern } from "./_component/page-effects/grid-pattern";
import { Hero } from "./_component/hero/hero";
import { SmoothScroll } from "./_component/page-effects/smooth-scroll";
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
    <>
      <SmoothScroll />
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
    </>
  );
}
