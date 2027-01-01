/**
 * Saved in the same form as on the chapter's previous website, so students
 * keep their records when this site takes over its address.
 */
export const subjectTypes = [
  "General Education",
  "Professional",
  "Physical Education",
  "NSTP",
] as const;

export type SubjectType = (typeof subjectTypes)[number];

export type Subject = {
  code: string;
  description: string;
  /** A number, or a mark like "D". Empty when there is none yet. */
  grade: string | number | null;
  units: number;
  type?: SubjectType;
  /** Planned by the student, and not an official grade. */
  isHypothetical?: boolean;
};

export type Semester = { id: string; name: string; subjects: Subject[] };
export type AcademicYear = { id: string; year: string; semesters: Semester[] };

export const gradeOptions = [
  "1.00",
  "1.25",
  "1.50",
  "1.75",
  "2.00",
  "2.25",
  "2.50",
  "2.75",
  "3.00",
  "4.00",
  "5.00",
  "D",
  "W",
  "LFR",
];

const failingMarks = ["5.00", "D", "W", "LFR"];
const noScholarshipTypes: SubjectType[] = ["Physical Education", "NSTP"];

/** The grade as it's written in `gradeOptions`, or "" when there is none. */
export function gradeLabel(grade: Subject["grade"]) {
  if (grade === null || grade === "") return "";
  const number = Number(grade);
  const label = Number.isNaN(number)
    ? String(grade).trim().toUpperCase()
    : number.toFixed(2);
  return gradeOptions.includes(label) ? label : "";
}

export function subjectType({ type, code, description }: Subject): SubjectType {
  return type ?? guessType(code, description);
}

export function guessType(code: string, description: string): SubjectType {
  const start = code.toUpperCase();
  const text = description.toLowerCase();
  if (text.includes("physical education") || /^(PE|PPF)/.test(start)) {
    return "Physical Education";
  }
  if (text.includes("nstp") || start.startsWith("STC")) return "NSTP";
  return start.startsWith("ZGE") ? "General Education" : "Professional";
}

export function hasFailed(subjects: Subject[]) {
  return subjects.some(({ grade }) => failingMarks.includes(gradeLabel(grade)));
}

/** The average of the grades weighted by units, or null without any grades. */
export function weightedAverage(
  subjects: Subject[],
  excluded: readonly SubjectType[] = [],
) {
  let sum = 0;
  let units = 0;
  for (const subject of subjects) {
    const grade = parseFloat(gradeLabel(subject.grade));
    if (Number.isNaN(grade) || !(subject.units > 0)) continue;
    if (excluded.includes(subjectType(subject))) continue;
    sum += grade * subject.units;
    units += subject.units;
  }
  const gwa =
    units === 0
      ? null
      : Math.round((sum / units + Number.EPSILON) * 1e4) / 1e4;
  return { gwa, units };
}

export type Honors = "summa" | "magna" | "cumLaude" | "none";

export function latinHonors(gwa: number, failed: boolean): Honors {
  if (failed || gwa > 1.6) return "none";
  if (gwa <= 1.2) return "summa";
  return gwa <= 1.4 ? "magna" : "cumLaude";
}

export type Scholarship = "university" | "college" | "none";

/** What the grades of a semester earn for the next one. */
export function scholarship(
  semester: Subject[],
  all: Subject[],
): Scholarship | null {
  const { gwa } = weightedAverage(semester, noScholarshipTypes);
  const { gwa: overall } = weightedAverage(all, noScholarshipTypes);
  if (gwa === null || overall === null) return null;
  if (hasFailed(all) || overall > 1.6 || gwa > 1.5) return "none";
  return gwa <= 1.25 ? "university" : "college";
}

/** From 0 for the first semester to 2 for the summer, and -1 for other names. */
function semesterOrder({ name }: Semester) {
  return ["first", "second", "summer"].findIndex((word) =>
    name.toLowerCase().includes(word),
  );
}

function newestFirst(years: AcademicYear[]) {
  const start = ({ year }: AcademicYear) => parseInt(year) || 0;
  return years
    .map((year) => ({
      ...year,
      semesters: [...year.semesters].sort(
        (a, b) => semesterOrder(b) - semesterOrder(a),
      ),
    }))
    .sort((a, b) => start(b) - start(a));
}

const isSameText = (a: string, b: string) =>
  a.trim().toLowerCase() === b.trim().toLowerCase();

/**
 * Adds imported records to the saved ones. Official grades that are already
 * there stay. Planned and missing ones are replaced.
 */
export function mergeYears(saved: AcademicYear[], imported: AcademicYear[]) {
  const years = structuredClone(saved);
  for (const newYear of imported) {
    const year = years.find((item) => isSameText(item.year, newYear.year));
    if (!year) {
      years.push(newYear);
      continue;
    }
    for (const newSemester of newYear.semesters) {
      const semester = year.semesters.find((item) =>
        isSameText(item.name, newSemester.name),
      );
      if (!semester) {
        year.semesters.push(newSemester);
        continue;
      }
      for (const subject of newSemester.subjects) {
        const index = semester.subjects.findIndex((item) =>
          isSameText(item.code, subject.code),
        );
        const current = semester.subjects[index];
        if (!current) semester.subjects.push(subject);
        else if (current.isHypothetical || !gradeLabel(current.grade)) {
          semester.subjects[index] = subject;
        }
      }
    }
  }
  return newestFirst(years);
}
