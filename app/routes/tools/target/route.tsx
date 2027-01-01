import { ToolPage } from "~/components/layout/tool-page";
import { targetTool } from "~/data/content";

import { TargetCalculator } from "./_component/target-calculator";

export function meta() {
  return [
    { title: targetTool.meta.title },
    { name: "description", content: targetTool.meta.description },
  ];
}

export default function Target() {
  return (
    <ToolPage {...targetTool}>
      <TargetCalculator />
    </ToolPage>
  );
}
