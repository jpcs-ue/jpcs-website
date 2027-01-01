import { ToolPage } from "~/components/layout/tool-page";
import { gradeTool } from "~/data/content";

import { GradeCalculator } from "./_component/grade-calculator";

export function meta() {
  return [
    { title: gradeTool.meta.title },
    { name: "description", content: gradeTool.meta.description },
  ];
}

export default function Final() {
  return (
    <ToolPage {...gradeTool}>
      <GradeCalculator />
    </ToolPage>
  );
}
