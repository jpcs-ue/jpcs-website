import { type ChangeEvent, useState } from "react";

import { Panel } from "~/components/form/panel";
import { ToolButton, toolButtonStyles } from "~/components/form/tool-button";
import { createId, useSavedState } from "~/components/form/use-saved-state";
import { gwaTool } from "~/data/content";

import { readRecords } from "./read-records";
import { type AcademicYear, mergeYears } from "./records";
import { Summary } from "./summary";
import { YearRecord } from "./year-record";

const { messages } = gwaTool;
const noYears: AcademicYear[] = [];

/** The next school year after the newest one, like "2026-2027". */
function newYearName(years: AcademicYear[]) {
  const starts = years.map(({ year }) => parseInt(year) || 0);
  const newest = Math.max(0, ...starts);
  const now = new Date();
  // School years start around August.
  const current = now.getFullYear() - (now.getMonth() < 7 ? 1 : 0);
  const start = newest > 0 ? newest + 1 : current;
  return `${start}-${start + 1}`;
}

/** The records of a student, with their GWA and what it earns. */
export function AcademicHub() {
  const [years, setYears] = useSavedState("jpcs-ue-academic-years", noYears);
  const [countPlanned, setCountPlanned] = useState(true);
  const [message, setMessage] = useState("");
  const [isImporting, setIsImporting] = useState(false);

  const counted = years
    .flatMap(({ semesters }) => semesters)
    .flatMap(({ subjects }) => subjects)
    .filter(({ isHypothetical }) => countPlanned || !isHypothetical);

  async function importFile(event: ChangeEvent<HTMLInputElement>) {
    const input = event.target;
    const file = input.files?.[0];
    if (!file) return;

    setIsImporting(true);
    setMessage("");
    try {
      const imported = await readRecords(file);
      if (imported.length > 0) {
        setYears((current) => mergeYears(current, imported));
      }
      setMessage(imported.length > 0 ? messages.imported : messages.noRecords);
    } catch {
      setMessage(messages.unreadable);
    }
    setIsImporting(false);
    // So the same file can be chosen again.
    input.value = "";
  }

  return (
    <div className="grid items-start gap-8 xl:grid-cols-[19rem_minmax(0,1fr)]">
      <div className="xl:sticky xl:top-28">
        <Summary
          subjects={counted}
          countPlanned={countPlanned}
          onCountPlannedChange={setCountPlanned}
        />
      </div>
      <div className="grid gap-8">
        <Panel>
          <h2 className="text-3xl leading-tight">{gwaTool.recordsTitle}</h2>
          <div className="mt-5 flex flex-wrap gap-3">
            <label className={toolButtonStyles()}>
              {isImporting ? gwaTool.importing : gwaTool.import}
              <input
                type="file"
                accept=".xlsx,.xls"
                disabled={isImporting}
                onChange={importFile}
                className="sr-only"
              />
            </label>
            <ToolButton
              variant="secondary"
              onClick={() =>
                setYears((current) => [
                  { id: createId(), year: newYearName(current), semesters: [] },
                  ...current,
                ])
              }
            >
              {gwaTool.addYear}
            </ToolButton>
            {years.length > 0 && (
              <ToolButton
                variant="quiet"
                onClick={() => {
                  if (!window.confirm(messages.clear)) return;
                  setYears(() => noYears);
                  setMessage("");
                }}
              >
                {gwaTool.clear}
              </ToolButton>
            )}
          </div>
          <p role="status" className="mt-4 text-lg empty:hidden">
            {message || (years.length === 0 ? gwaTool.empty : "")}
          </p>
        </Panel>
        {years.map((year) => (
          <YearRecord
            key={year.id}
            year={year}
            counted={counted}
            onChange={(update) =>
              setYears((current) =>
                current.map((item) => (item.id === year.id ? update(item) : item)),
              )
            }
            onRemove={() =>
              setYears((current) => current.filter(({ id }) => id !== year.id))
            }
          />
        ))}
      </div>
    </div>
  );
}
