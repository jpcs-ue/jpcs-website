import { ToolPage } from "~/components/layout/tool-page";
import { gwaTool } from "~/data/content";
import { pageMeta, toolData } from "~/seo/page-meta";

import type { Route } from "./+types/route";
import { AcademicHub } from "./_component/academic-hub";

export function meta(args: Route.MetaArgs) {
  return pageMeta(gwaTool.meta, args, toolData("/tools/gwa", gwaTool));
}

export default function Gwa() {
  return (
    <ToolPage {...gwaTool}>
      <AcademicHub />
    </ToolPage>
  );
}
