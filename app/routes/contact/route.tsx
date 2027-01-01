import { PageOpening } from "~/components/layout/page-opening";
import { GridPattern } from "~/components/pixel/grid-pattern";
import { WaveDivider } from "~/components/pixel/wave-divider";
import { contact } from "~/data/content";
import { pageMeta } from "~/seo/page-meta";

import type { Route } from "./+types/route";
import { Channels } from "./_component/channels";
import { Details } from "./_component/details";
import { Updates } from "./_component/updates";

export function meta(args: Route.MetaArgs) {
  return pageMeta(contact.meta, args);
}

export default function Contact() {
  return (
    <GridPattern>
      <PageOpening title={contact.title} description={contact.description} />
      <Details />
      <WaveDivider shape="drip" color="maroon" />
      <Channels />
      <WaveDivider shape="rise" color="orange" />
      <Updates />
    </GridPattern>
  );
}
