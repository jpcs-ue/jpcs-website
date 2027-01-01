import { useState } from "react";

import { CheckField } from "~/components/form/fields";
import { PixelCard } from "~/components/pixel/pixel-card";
import { gwaTool } from "~/data/content";

import {
  hasFailed,
  latinHonors,
  type Subject,
  type SubjectType,
  weightedAverage,
} from "./records";

const { summary } = gwaTool;

type SummaryProps = {
  subjects: Subject[];
  countPlanned: boolean;
  onCountPlannedChange: (countPlanned: boolean) => void;
};

/** The GWA with its Latin honors, and what counts in it. */
export function Summary({
  subjects,
  countPlanned,
  onCountPlannedChange,
}: SummaryProps) {
  const [countPe, setCountPe] = useState(true);
  const [countNstp, setCountNstp] = useState(false);
  const excluded: SubjectType[] = [];
  if (!countPe) excluded.push("Physical Education");
  if (!countNstp) excluded.push("NSTP");
  const { gwa, units } = weightedAverage(subjects, excluded);

  return (
    <PixelCard
      className="bg-[#faae40] p-6 text-[#18181b] sm:p-7"
      lightColors={["#fdc65f", "#ffd95a", "#ffe98a"]}
    >
      <div className="relative grid gap-6 sm:grid-cols-2 xl:grid-cols-1">
        <div>
          <h2 className="text-2xl leading-tight">{summary.title}</h2>
          <output className="block">
            <span className="mt-2 block font-title text-6xl leading-none">
              {gwa?.toFixed(4) ?? "—"}
            </span>
            <span className="mt-2 block text-lg">
              {units} {summary.units}
            </span>
            <span className="mt-5 block font-mono text-lg">
              {summary.honorsTitle}
            </span>
            <span className="block font-title text-2xl leading-tight">
              {gwa === null
                ? summary.empty
                : summary.honors[latinHonors(gwa, hasFailed(subjects))]}
            </span>
          </output>
        </div>
        <fieldset>
          <legend className="font-mono text-lg">{summary.countTitle}</legend>
          <CheckField
            label={summary.countPlanned}
            isChecked={countPlanned}
            onChange={onCountPlannedChange}
          />
          <CheckField
            label={summary.countPe}
            isChecked={countPe}
            onChange={setCountPe}
          />
          <CheckField
            label={summary.countNstp}
            isChecked={countNstp}
            onChange={setCountNstp}
          />
        </fieldset>
      </div>
    </PixelCard>
  );
}
