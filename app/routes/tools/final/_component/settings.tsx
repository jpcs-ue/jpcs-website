import {
  CheckField,
  NumberField,
  SelectField,
  TextField,
} from "~/components/form/fields";
import { RemoveButton, ToolButton } from "~/components/form/tool-button";
import { createId } from "~/components/form/use-saved-state";
import { gradeTool } from "~/data/content";

import { calcModes, type Category, terms } from "./term-grades";

const { settings } = gradeTool;

const modeOptions = calcModes.map((mode) => ({
  value: mode,
  label: settings.calcModes[mode],
}));

/** Without leftovers like 30.000000000000004. */
const toPercent = (share: number) => Math.round(share * 1e4) / 100;

type SettingsProps = {
  categories: Category[];
  onChange: (update: (current: Category[]) => Category[]) => void;
  onRemove: (id: string) => void;
};

/** What counts in the grade and how much. Closed at first. */
export function Settings({ categories, onChange, onRemove }: SettingsProps) {
  const total = categories.reduce((sum, { weight }) => sum + weight, 0);

  function change(id: string, values: Partial<Category>) {
    onChange((items) =>
      items.map((item) => (item.id === id ? { ...item, ...values } : item)),
    );
  }

  return (
    <details>
      <summary className="min-h-12 cursor-pointer content-center font-title text-2xl leading-tight sm:text-3xl">
        {settings.title}
      </summary>
      <p className="mt-3 text-lg">{settings.description}</p>
      <ul className="mt-6">
        {categories.map((category) => (
          <li
            key={category.id}
            className="mb-6 grid grid-cols-2 items-end gap-3 border-b border-[#d4d4d8] pb-6 md:grid-cols-[minmax(0,1fr)_6rem_12rem]"
          >
            <TextField
              label={settings.name}
              value={category.name}
              onChange={(name) => change(category.id, { name })}
              className="col-span-2 md:col-span-1"
            />
            <NumberField
              label={settings.weight}
              value={toPercent(category.weight)}
              onChange={(percent) =>
                change(category.id, {
                  weight: Math.max(0, percent ?? 0) / 100,
                })
              }
            />
            <SelectField
              label={settings.calcMode}
              value={category.calcMode}
              options={modeOptions}
              onChange={(calcMode) =>
                change(category.id, {
                  calcMode: calcMode as Category["calcMode"],
                })
              }
            />
            <fieldset className="col-span-full flex flex-wrap items-center gap-x-5">
              <legend className="float-left mr-5 font-mono text-lg leading-12">
                {settings.terms}
              </legend>
              {terms.map((term) => (
                <CheckField
                  key={term}
                  label={gradeTool.terms[term]}
                  isChecked={category.applicableTerms.includes(term)}
                  onChange={(isUsed) =>
                    change(category.id, {
                      applicableTerms: terms.filter((item) =>
                        item === term
                          ? isUsed
                          : category.applicableTerms.includes(item),
                      ),
                    })
                  }
                />
              ))}
              <span className="ml-auto">
                <RemoveButton
                  label={`${settings.remove} ${category.name}`}
                  onClick={() => onRemove(category.id)}
                />
              </span>
            </fieldset>
          </li>
        ))}
      </ul>
      <div className="flex flex-wrap items-center justify-between gap-4">
        <ToolButton
          variant="secondary"
          onClick={() =>
            onChange((items) => [
              ...items,
              {
                id: createId(),
                name: settings.newCategory,
                weight: 0.1,
                calcMode: "Average Percentage",
                applicableTerms: [...terms],
              },
            ])
          }
        >
          {settings.add}
        </ToolButton>
        <p className="font-mono text-lg">
          {settings.total}: {toPercent(total)}%
        </p>
      </div>
    </details>
  );
}
