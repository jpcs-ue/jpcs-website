import {
  CheckField,
  NumberField,
  SelectField,
  TextField,
} from "~/components/form/fields";
import { Panel } from "~/components/form/panel";
import { RemoveButton, ToolButton } from "~/components/form/tool-button";
import { createId } from "~/components/form/use-saved-state";
import { gwaTool } from "~/data/content";

import {
  type AcademicYear,
  gradeLabel,
  gradeOptions,
  scholarship,
  type Semester,
  type Subject,
  subjectType,
  type SubjectType,
  subjectTypes,
  weightedAverage,
} from "./records";

const { fields, messages } = gwaTool;

const typeOptions = subjectTypes.map((type) => ({
  value: type,
  label: gwaTool.types[type],
}));
const gradeChoices = [
  { value: "", label: fields.noGrade },
  ...gradeOptions.map((grade) => ({ value: grade, label: grade })),
];

/** One line for each subject on big screens. */
const columns =
  "lg:grid-cols-[6.5rem_minmax(0,1fr)_10.5rem_6rem_4.5rem_6.5rem_3rem] lg:gap-2";

type Update<T> = (update: (current: T) => T) => void;

type YearRecordProps = {
  year: AcademicYear;
  /** All subjects that count, of every year. */
  counted: Subject[];
  onChange: Update<AcademicYear>;
  onRemove: () => void;
};

/** A school year with its semesters, the newest first. */
export function YearRecord({
  year,
  counted,
  onChange,
  onRemove,
}: YearRecordProps) {
  const changeSemesters: Update<Semester[]> = (update) =>
    onChange((current) => ({
      ...current,
      semesters: update(current.semesters),
    }));
  const hasSubjects = year.semesters.some(({ subjects }) => subjects.length > 0);

  return (
    <Panel>
      <div className="flex flex-wrap items-end gap-3">
        <TextField
          label={fields.year}
          value={year.year}
          onChange={(value) =>
            onChange((current) => ({ ...current, year: value }))
          }
          className="w-44"
        />
        <div className="ml-auto sm:order-last">
          <RemoveButton
            label={`${gwaTool.remove} ${year.year}`}
            onClick={() => {
              if (!hasSubjects || window.confirm(messages.removeYear)) {
                onRemove();
              }
            }}
          />
        </div>
        <ToolButton
          variant="secondary"
          onClick={() =>
            changeSemesters((semesters) => [
              {
                id: createId(),
                name:
                  gwaTool.newSemesters[semesters.length] ?? gwaTool.newSemester,
                subjects: [newSubject()],
              },
              ...semesters,
            ])
          }
        >
          {gwaTool.addSemester}
        </ToolButton>
      </div>
      {year.semesters.map((semester) => (
        <SemesterRecord
          key={semester.id}
          semester={semester}
          counted={counted}
          onChange={(update) =>
            changeSemesters((semesters) =>
              semesters.map((item) =>
                item.id === semester.id ? update(item) : item,
              ),
            )
          }
          onRemove={() =>
            changeSemesters((semesters) =>
              semesters.filter(({ id }) => id !== semester.id),
            )
          }
        />
      ))}
    </Panel>
  );
}

function newSubject(): Subject {
  return {
    code: "",
    description: "",
    grade: "",
    units: 3,
    type: "Professional",
  };
}

type SemesterRecordProps = {
  semester: Semester;
  counted: Subject[];
  onChange: Update<Semester>;
  onRemove: () => void;
};

function SemesterRecord({
  semester,
  counted,
  onChange,
  onRemove,
}: SemesterRecordProps) {
  const { name, subjects } = semester;
  const countedHere = subjects.filter((subject) => counted.includes(subject));
  const { gwa } = weightedAverage(countedHere, ["NSTP"]);
  const award = scholarship(countedHere, counted);
  const changeSubjects: Update<Subject[]> = (update) =>
    onChange((current) => ({ ...current, subjects: update(current.subjects) }));

  return (
    <section
      aria-label={name}
      className="mt-8 border-t-2 border-dashed border-[#a1a1aa] pt-6"
    >
      <div className="flex flex-wrap items-end gap-x-6 gap-y-3">
        <TextField
          label={fields.semester}
          value={name}
          onChange={(value) =>
            onChange((current) => ({ ...current, name: value }))
          }
          className="w-52"
        />
        {gwa !== null && (
          <p className="order-last w-full font-mono text-lg leading-tight sm:order-none sm:w-auto sm:pb-3">
            {gwaTool.semester.gwa} {gwa.toFixed(4)}
            {award && (
              <span
                className={`block ${award === "none" ? "text-muted" : "text-brand"}`}
              >
                {gwaTool.semester.scholarship[award]}
              </span>
            )}
          </p>
        )}
        <div className="ml-auto">
          <RemoveButton
            label={`${gwaTool.remove} ${name}`}
            onClick={() => {
              if (
                subjects.length === 0 ||
                window.confirm(messages.removeSemester)
              ) {
                onRemove();
              }
            }}
          />
        </div>
      </div>
      {/* The fields have their own labels for screen readers. */}
      <div
        aria-hidden="true"
        className={`mt-5 hidden font-mono text-lg lg:grid ${columns}`}
      >
        <span>{fields.code}</span>
        <span>{fields.description}</span>
        <span>{fields.type}</span>
        <span>{fields.grade}</span>
        <span>{fields.units}</span>
      </div>
      <ul className="mt-5 lg:mt-1">
        {subjects.map((subject, index) => (
          // Saved subjects have no id, and they never change places.
          <li key={index}>
            <SubjectRow
              subject={subject}
              onChange={(change) =>
                changeSubjects((items) =>
                  items.map((item, place) =>
                    place === index ? { ...item, ...change } : item,
                  ),
                )
              }
              onRemove={() =>
                changeSubjects((items) =>
                  items.filter((_, place) => place !== index),
                )
              }
            />
          </li>
        ))}
      </ul>
      <div className="mt-4">
        <ToolButton
          variant="quiet"
          onClick={() => changeSubjects((items) => [...items, newSubject()])}
        >
          {gwaTool.addSubject}
        </ToolButton>
      </div>
    </section>
  );
}

type SubjectRowProps = {
  subject: Subject;
  onChange: (change: Partial<Subject>) => void;
  onRemove: () => void;
};

function SubjectRow({ subject, onChange, onRemove }: SubjectRowProps) {
  return (
    <div
      className={`mb-5 grid grid-cols-6 items-end gap-3 border-b border-[#d4d4d8] pb-5 lg:mb-2 lg:border-0 lg:pb-0 ${columns}`}
    >
      <TextField
        isInTable
        label={fields.code}
        value={subject.code}
        onChange={(code) => onChange({ code })}
        className="col-span-2 lg:col-span-1"
      />
      <TextField
        isInTable
        label={fields.description}
        value={subject.description}
        onChange={(description) => onChange({ description })}
        className="col-span-4 lg:col-span-1"
      />
      <SelectField
        isInTable
        label={fields.type}
        value={subjectType(subject)}
        options={typeOptions}
        onChange={(type) => onChange({ type: type as SubjectType })}
        className="col-span-6 sm:col-span-2 lg:col-span-1"
      />
      <SelectField
        isInTable
        label={fields.grade}
        value={gradeLabel(subject.grade)}
        options={gradeChoices}
        onChange={(grade) => onChange({ grade })}
        className="col-span-3 sm:col-span-2 lg:col-span-1"
      />
      <NumberField
        isInTable
        label={fields.units}
        value={subject.units}
        onChange={(units) => onChange({ units: units ?? 0 })}
        className="col-span-3 sm:col-span-2 lg:col-span-1"
      />
      <CheckField
        label={fields.planned}
        isChecked={subject.isHypothetical ?? false}
        onChange={(isHypothetical) => onChange({ isHypothetical })}
        className="col-span-4 lg:col-span-1"
      />
      <div className="col-span-2 justify-self-end lg:col-span-1">
        <RemoveButton
          label={`${gwaTool.remove} ${subject.code || fields.description}`}
          onClick={onRemove}
        />
      </div>
    </div>
  );
}
