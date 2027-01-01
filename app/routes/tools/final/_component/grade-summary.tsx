import { CheckField } from "~/components/form/fields";
import { PixelCard } from "~/components/pixel/pixel-card";
import { gradeTool } from "~/data/content";

import { gradeFor, type Term, type TermGrade, terms } from "./term-grades";

const { summary } = gradeTool;

type GradeSummaryProps = {
  grades: Record<Term, TermGrade>;
  countPlanned: boolean;
  onCountPlannedChange: (countPlanned: boolean) => void;
};

/** The final grade, and the grade of each term that leads to it. */
export function GradeSummary({
  grades,
  countPlanned,
  onCountPlannedChange,
}: GradeSummaryProps) {
  const final = grades.final.cumulative;

  return (
    <PixelCard
      className="bg-[#faae40] p-6 text-[#18181b] sm:p-7"
      lightColors={["#fdc65f", "#ffd95a", "#ffe98a"]}
    >
      <div className="relative">
        <h2 className="text-2xl leading-tight">{summary.title}</h2>
        <output className="block">
          <span className="mt-2 flex items-end gap-3 font-title text-6xl leading-none">
            {final === null ? "—" : gradeFor(final).toFixed(2)}
            {final !== null && <span className="text-2xl">{final}%</span>}
          </span>
          {final === null && (
            <span className="mt-2 block text-lg">{summary.empty}</span>
          )}
        </output>
        <dl className="mt-5 grid gap-3 sm:grid-cols-3 xl:grid-cols-1">
          {terms.map((term) => {
            const { percent, cumulative } = grades[term];
            return (
              <div key={term} className="border-t-2 border-[#18181b] pt-2">
                <dt className="font-mono text-lg">{gradeTool.terms[term]}</dt>
                <dd className="font-title text-2xl leading-tight">
                  {cumulative === null
                    ? "—"
                    : `${gradeFor(cumulative).toFixed(2)} (${cumulative}%)`}
                </dd>
                {term !== "prelim" && percent !== null && (
                  <dd>
                    {summary.termAlone}: {percent}%
                  </dd>
                )}
              </div>
            );
          })}
        </dl>
        <CheckField
          label={summary.countPlanned}
          isChecked={countPlanned}
          onChange={onCountPlannedChange}
          className="mt-4"
        />
      </div>
    </PixelCard>
  );
}
