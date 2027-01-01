import { ToolPage } from "~/components/layout/tool-page";
import { gwaTool } from "~/data/content";

import { AcademicHub } from "./_component/academic-hub";

export function meta() {
  return [
    { title: gwaTool.meta.title },
    { name: "description", content: gwaTool.meta.description },
  ];
}

export default function Gwa() {
  return (
    <ToolPage {...gwaTool}>
      <AcademicHub />
    </ToolPage>
  );
}
