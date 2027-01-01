import { ToolPage } from "~/components/layout/tool-page";
import { gradeTool } from "~/data/content";
import { pageMeta, toolData } from "~/seo/page-meta";

import type { Route } from "./+types/route";
import { GradeCalculator } from "./_component/grade-calculator";

export function meta(args: Route.MetaArgs) {
  return pageMeta(gradeTool.meta, args, toolData("/tools/final", gradeTool));
}

export default function Final() {
  return (
    <ToolPage {...gradeTool}>
      <GradeCalculator />
    </ToolPage>
  );
}
