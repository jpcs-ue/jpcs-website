import { PageOpening } from "~/components/layout/page-opening";
import { GridPattern } from "~/components/pixel/grid-pattern";
import { WaveDivider } from "~/components/pixel/wave-divider";
import { tools } from "~/data/content";
import { pageMeta } from "~/seo/page-meta";

import type { Route } from "./+types/route";
import { AcademicTools } from "./_component/academic-tools";
import { UpcomingTools } from "./_component/upcoming-tools";

export function meta(args: Route.MetaArgs) {
  return pageMeta(tools.meta, args);
}

export default function Tools() {
  return (
    <GridPattern>
      <PageOpening title={tools.title} description={tools.description} />
      <AcademicTools />
      <WaveDivider shape="drip" color="maroon" />
      <UpcomingTools />
    </GridPattern>
  );
}
