import { CheckField, NumberField, SelectField } from "~/components/form/fields";
import { Panel } from "~/components/form/panel";
import { RemoveButton, ToolButton } from "~/components/form/tool-button";
import { gradeTool } from "~/data/content";

import {
  type Category,
  type Entry,
  type neededScore,
  passingGrades,
  rawScore,
  type Term,
} from "./term-grades";

const { target: text } = gradeTool;

const targetOptions = passingGrades.map((grade) => ({
  value: String(grade),
  label: grade.toFixed(2),
}));
const listFormat = new Intl.ListFormat("en", { type: "conjunction" });

type Need = ReturnType<typeof neededScore>;

type TermPanelProps = {
  term: Term;
  categories: Category[];
  /** Only those of this term. */
  entries: Entry[];
  /** Whether the term before this one has no grade yet. */
  isWaiting: boolean;
  target: number;
  onTargetChange: (target: number) => void;
  need: Need;
  onPlan: () => void;
  onAdd: (categoryId: string) => void;
  onChange: (id: string, change: Partial<Entry>) => void;
  onRemove: (id: string) => void;
};

/** The scores of one term, and what it takes to reach a target. */
export function TermPanel({
  term,
  categories,
  entries,
  isWaiting,
  target,
  onTargetChange,
  need,
  onPlan,
  onAdd,
  onChange,
  onRemove,
}: TermPanelProps) {
  const isReachable = need !== null && need.raw <= 100;

  return (
    <Panel>
      <section aria-labelledby={`${term}-heading`}>
        <h2 id={`${term}-heading`} className="text-3xl leading-tight">
          {gradeTool.terms[term]}
        </h2>
        {categories.length === 0 ? (
          <p className="mt-4 text-lg">{gradeTool.noCategories}</p>
        ) : (
          <>
            <ul className="mt-6 grid gap-x-10 gap-y-8 md:grid-cols-2">
              {categories.map((category) => (
                <li key={category.id}>
                  <CategoryScores
                    category={category}
                    entries={entries.filter(
                      ({ categoryId }) => categoryId === category.id,
                    )}
                    onAdd={() => onAdd(category.id)}
                    onChange={onChange}
                    onRemove={onRemove}
                  />
                </li>
              ))}
            </ul>
            <div className="mt-8 flex flex-wrap items-end gap-x-6 gap-y-4 border-t-2 border-dashed border-[#a1a1aa] pt-6">
              <SelectField
                label={text.label}
                value={String(target)}
                options={targetOptions}
                onChange={(value) => onTargetChange(Number(value))}
                className="w-32"
              />
              <p
                role="status"
                className="min-w-[min(100%,16rem)] flex-1 text-lg leading-snug"
              >
                {needText(need, isWaiting)}
              </p>
              {isReachable && (
                <ToolButton onClick={onPlan}>{text.fill}</ToolButton>
              )}
            </div>
          </>
        )}
      </section>
    </Panel>
  );
}

function needText(need: Need, isWaiting: boolean) {
  if (!need) return isWaiting ? text.previous : text.done;
  const names = listFormat.format(need.open.map(({ name }) => name));
  if (need.raw > 100) return `${text.impossible} ${names}.`;
  if (need.raw === 0) return `${text.any} ${names}.`;
  // Rounded up, so the score that shows is always enough.
  const score = Math.ceil(Math.round(need.raw * 1e4) / 1e3) / 10;
  return (
    <>
      {text.need} <strong className="text-brand">{score}%</strong> {text.each}{" "}
      {names}.
    </>
  );
}

type CategoryScoresProps = {
  category: Category;
  entries: Entry[];
  onAdd: () => void;
  onChange: (id: string, change: Partial<Entry>) => void;
  onRemove: (id: string) => void;
};

function CategoryScores({
  category,
  entries,
  onAdd,
  onChange,
  onRemove,
}: CategoryScoresProps) {
  const raw = rawScore(entries, category.calcMode);

  return (
    <section aria-label={category.name}>
      <div className="flex items-baseline justify-between gap-4 border-b-2 border-[#18181b] pb-2">
        <h3 className="text-xl leading-tight">{category.name}</h3>
        <p className="font-mono text-xl">
          {raw === null ? "—" : `${raw.toFixed(1)}%`}
        </p>
      </div>
      <ul>
        {entries.map((entry) => (
          <li
            key={entry.id}
            className="mt-3 grid grid-cols-[1fr_1fr_auto] items-start gap-x-2"
          >
            <NumberField
              label={gradeTool.score}
              value={entry.score}
              onChange={(score) => onChange(entry.id, { score })}
              error={
                entry.score !== null && entry.score > entry.total
                  ? gradeTool.scoreTooHigh
                  : undefined
              }
            />
            <NumberField
              label={gradeTool.total}
              value={entry.total}
              onChange={(total) =>
                onChange(entry.id, { total: total && total > 0 ? total : 100 })
              }
            />
            <div className="pt-6.5">
              <RemoveButton
                label={gradeTool.remove}
                onClick={() => onRemove(entry.id)}
              />
            </div>
            <CheckField
              label={gradeTool.planned}
              isChecked={entry.isHypothetical ?? false}
              onChange={(isHypothetical) =>
                onChange(entry.id, { isHypothetical })
              }
              className="col-span-full"
            />
          </li>
        ))}
      </ul>
      <div className="mt-3">
        <ToolButton variant="quiet" onClick={onAdd}>
          {gradeTool.addScore}
        </ToolButton>
      </div>
    </section>
  );
}
