import { ToolPage } from "~/components/layout/tool-page";
import { targetTool } from "~/data/content";
import { pageMeta, toolData } from "~/seo/page-meta";

import type { Route } from "./+types/route";
import { TargetCalculator } from "./_component/target-calculator";

export function meta(args: Route.MetaArgs) {
  return pageMeta(targetTool.meta, args, toolData("/tools/target", targetTool));
}

export default function Target() {
  return (
    <ToolPage {...targetTool}>
      <TargetCalculator />
    </ToolPage>
  );
}
