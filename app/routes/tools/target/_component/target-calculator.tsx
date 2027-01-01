import { useScroll } from "motion/react";
import { useRef } from "react";

import { NumberField } from "~/components/form/fields";
import { Panel } from "~/components/form/panel";
import { ToolButton } from "~/components/form/tool-button";
import { useSavedState } from "~/components/form/use-saved-state";
import { drawings } from "~/components/pixel/drawings";
import { PixelCard } from "~/components/pixel/pixel-card";
import { PixelDrawing } from "~/components/pixel/pixel-drawing";
import { targetTool } from "~/data/content";

import { isGrade, neededGrade } from "./needed-grade";

const { fields, errors, results } = targetTool;

/** Saved as text, like on the chapter's previous website. */
function useSavedNumber(key: string) {
  const [text, setText] = useSavedState(key, "");
  const number = parseFloat(text);
  return [
    Number.isNaN(number) ? null : number,
    (value: number | null) => setText(() => String(value ?? "")),
  ] as const;
}

export function TargetCalculator() {
  const [currentGwa, setCurrentGwa] = useSavedNumber(
    "jpcs-ue-target-current-gwa",
  );
  const [completedUnits, setCompletedUnits] = useSavedNumber(
    "jpcs-ue-target-completed-units",
  );
  const [targetGwa, setTargetGwa] = useSavedNumber("jpcs-ue-target-target-gwa");
  const [remainingUnits, setRemainingUnits] = useSavedNumber(
    "jpcs-ue-target-remaining-units",
  );
  const needed = neededGrade({
    currentGwa,
    completedUnits,
    targetGwa,
    remainingUnits,
  });
  const gradeError = (grade: number | null) =>
    grade === null || isGrade(grade) ? undefined : errors.grade;

  return (
    <div className="grid gap-8 lg:grid-cols-2 lg:gap-12">
      <Panel>
        <h2 className="text-3xl leading-tight">{targetTool.formTitle}</h2>
        <div className="mt-6 mb-8 grid gap-6 sm:grid-cols-2">
          <NumberField
            label={fields.currentGwa.label}
            placeholder={fields.currentGwa.hint}
            value={currentGwa}
            onChange={setCurrentGwa}
            error={gradeError(currentGwa)}
          />
          <NumberField
            label={fields.completedUnits.label}
            placeholder={fields.completedUnits.hint}
            value={completedUnits}
            onChange={setCompletedUnits}
            error={
              completedUnits !== null && completedUnits < 0
                ? errors.completedUnits
                : undefined
            }
          />
          <NumberField
            label={fields.targetGwa.label}
            placeholder={fields.targetGwa.hint}
            value={targetGwa}
            onChange={setTargetGwa}
            error={gradeError(targetGwa)}
          />
          <NumberField
            label={fields.remainingUnits.label}
            placeholder={fields.remainingUnits.hint}
            value={remainingUnits}
            onChange={setRemainingUnits}
            error={
              remainingUnits !== null && remainingUnits <= 0
                ? errors.remainingUnits
                : undefined
            }
          />
        </div>
        <ToolButton
          variant="quiet"
          onClick={() => {
            setCurrentGwa(null);
            setCompletedUnits(null);
            setTargetGwa(null);
            setRemainingUnits(null);
          }}
        >
          {targetTool.reset}
        </ToolButton>
      </Panel>
      <Result needed={needed} />
    </div>
  );
}

function Result({ needed }: { needed: number | null }) {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start 0.95", "start 0.5"],
  });
  let message = results.possible;
  if (needed === null) message = results.empty;
  else if (needed < 1) message = results.impossible;
  else if (needed >= 3) message = results.easy;

  return (
    <div ref={ref}>
      <PixelCard
        className="flex flex-col items-center justify-center p-8 text-center text-[#18181b] bg-[#faae40]"
        lightColors={["#fdc65f", "#ffd95a", "#ffe98a"]}
      >
        <PixelDrawing
          drawing={drawings.target}
          progress={scrollYProgress}
          className="relative h-24 md:h-30"
        />
        <h2 className="relative mt-6 text-2xl leading-tight">
          {targetTool.resultTitle}
        </h2>
        <output className="relative block">
          <span className="my-3 block font-title text-6xl leading-none sm:text-7xl">
            {needed === null || needed < 1 ? "—" : needed.toFixed(4)}
          </span>
          <span className="mx-auto block max-w-sm text-lg leading-relaxed">
            {message}
          </span>
        </output>
      </PixelCard>
    </div>
  );
}
