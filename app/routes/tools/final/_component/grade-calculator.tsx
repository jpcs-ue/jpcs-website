import { useState } from "react";

import { Panel } from "~/components/form/panel";
import { ToolButton } from "~/components/form/tool-button";
import { createId, useSavedState } from "~/components/form/use-saved-state";
import { gradeTool } from "~/data/content";

import { GradeSummary } from "./grade-summary";
import { Settings } from "./settings";
import {
  type Category,
  type Entry,
  neededScore,
  planScores,
  type Term,
  termGrades,
  terms,
} from "./term-grades";
import { TermPanel } from "./term-panel";

const { categories: names } = gradeTool;

const allTerms: Term[] = [...terms];
const defaultCategories: Category[] = [
  {
    id: "1",
    name: names.activities,
    weight: 0.2,
    calcMode: "Average Percentage",
    applicableTerms: allTerms,
  },
  {
    id: "2",
    name: names.quizzes,
    weight: 0.2,
    calcMode: "Average Percentage",
    applicableTerms: allTerms,
  },
  {
    id: "3",
    name: names.labs,
    weight: 0.2,
    calcMode: "Average Percentage",
    applicableTerms: allTerms,
  },
  {
    id: "4",
    name: names.exam,
    weight: 0.3,
    calcMode: "Total Score",
    applicableTerms: allTerms,
  },
  {
    id: "5",
    name: names.attendance,
    weight: 0.1,
    calcMode: "Average Percentage",
    applicableTerms: ["final"],
  },
];
const noEntries: Entry[] = [];
const defaultTargets: Record<Term, number> = {
  prelim: 1.5,
  midterm: 1.5,
  final: 1.5,
};

/** The scores of a subject in each term, with the grade they add up to. */
export function GradeCalculator() {
  const [categories, setCategories] = useSavedState(
    "jpcs-ue-final-categories",
    defaultCategories,
  );
  const [entries, setEntries] = useSavedState(
    "jpcs-ue-final-entries",
    noEntries,
  );
  const [targets, setTargets] = useSavedState(
    "jpcs-ue-target-grades",
    defaultTargets,
  );
  const [countPlanned, setCountPlanned] = useState(true);

  const counted = countPlanned
    ? entries
    : entries.filter((entry) => !entry.isHypothetical);
  const grades = termGrades(categories, counted);

  return (
    <div className="grid items-start gap-8 xl:grid-cols-[19rem_minmax(0,1fr)]">
      <div className="xl:sticky xl:top-28">
        <GradeSummary
          grades={grades}
          countPlanned={countPlanned}
          onCountPlannedChange={setCountPlanned}
        />
      </div>
      <div className="grid gap-8">
        <Panel>
          <Settings
            categories={categories}
            onChange={setCategories}
            onRemove={(id) => {
              if (
                entries.some(({ categoryId }) => categoryId === id) &&
                !window.confirm(gradeTool.settings.removeCategory)
              ) {
                return;
              }
              setCategories((items) => items.filter((item) => item.id !== id));
              setEntries((items) =>
                items.filter(({ categoryId }) => categoryId !== id),
              );
            }}
          />
        </Panel>
        {terms.map((term) => {
          const target = targets[term] ?? defaultTargets[term];
          const need = neededScore(categories, entries, term, target, grades);
          return (
            <TermPanel
              key={term}
              term={term}
              categories={categories.filter(({ applicableTerms }) =>
                applicableTerms.includes(term),
              )}
              entries={entries.filter((entry) => entry.term === term)}
              isWaiting={
                (term === "midterm" && grades.prelim.cumulative === null) ||
                (term === "final" && grades.midterm.cumulative === null)
              }
              target={target}
              onTargetChange={(grade) =>
                setTargets((current) => ({ ...current, [term]: grade }))
              }
              need={need}
              onPlan={() => {
                if (!need) return;
                setEntries((items) => planScores(items, term, need, createId));
                setCountPlanned(true);
              }}
              onAdd={(categoryId) =>
                setEntries((items) => [
                  ...items,
                  { id: createId(), score: null, total: 100, categoryId, term },
                ])
              }
              onChange={(id, change) =>
                setEntries((items) =>
                  items.map((item) =>
                    item.id === id ? { ...item, ...change } : item,
                  ),
                )
              }
              onRemove={(id) =>
                setEntries((items) => items.filter((item) => item.id !== id))
              }
            />
          );
        })}
        {entries.length > 0 && (
          <div>
            <ToolButton
              variant="quiet"
              onClick={() => {
                if (window.confirm(gradeTool.clearQuestion)) {
                  setEntries(() => noEntries);
                }
              }}
            >
              {gradeTool.clear}
            </ToolButton>
          </div>
        )}
      </div>
    </div>
  );
}
