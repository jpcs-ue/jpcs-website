/**
 * Saved in the same form as on the chapter's previous website, so students
 * keep their scores when this site takes over its address.
 */
export const terms = ["prelim", "midterm", "final"] as const;
export type Term = (typeof terms)[number];

export const calcModes = ["Average Percentage", "Total Score"] as const;

export type Category = {
  id: string;
  name: string;
  /** Share of the grade, from 0 to 1. */
  weight: number;
  calcMode: (typeof calcModes)[number];
  applicableTerms: Term[];
};

export type Entry = {
  id: string;
  /** Empty until the student fills it in. */
  score: number | null;
  total: number;
  categoryId: string;
  term: Term;
  /** Planned by the student, and not an official score. */
  isHypothetical?: boolean;
};

/** The lowest percentage for each grade. */
const scale = [
  { percent: 98, grade: 1 },
  { percent: 95, grade: 1.25 },
  { percent: 92, grade: 1.5 },
  { percent: 89, grade: 1.75 },
  { percent: 86, grade: 2 },
  { percent: 83, grade: 2.25 },
  { percent: 80, grade: 2.5 },
  { percent: 77, grade: 2.75 },
  { percent: 75, grade: 3 },
  { percent: 70, grade: 4 },
  { percent: 0, grade: 5 },
];

/** The grades that can be a target. */
export const passingGrades = scale
  .map(({ grade }) => grade)
  .filter((grade) => grade <= 3);

export function gradeFor(percent: number) {
  return scale.find((step) => percent >= step.percent)?.grade ?? 5;
}

function percentFor(grade: number) {
  return scale.filter((step) => step.grade <= grade).at(-1)?.percent ?? 75;
}

/** The small addition keeps halves from rounding down, like 74.49999. */
const round = (value: number) => Math.round(value + 1e-9);

/** Half of the raw score counts, on top of 50. */
const transmute = (raw: number) => raw / 2 + 50;

const isCounted = ({ score, total }: Entry) => score !== null && total > 0;

/** The raw score of a category from 0 to 100, or null without any scores. */
export function rawScore(
  entries: Entry[],
  calcMode: Category["calcMode"],
): number | null {
  const counted = entries.filter(isCounted);
  if (counted.length === 0) return null;
  const sum = (values: number[]) => values.reduce((a, b) => a + b, 0);

  return calcMode === "Total Score"
    ? (sum(counted.map(({ score }) => score ?? 0)) /
        sum(counted.map(({ total }) => total))) *
        100
    : sum(counted.map(({ score, total }) => ((score ?? 0) / total) * 100)) /
        counted.length;
}

/** Splits the weight of a term into what has scores and what doesn't. */
function weighTerm(categories: Category[], entries: Entry[], term: Term) {
  let earned = 0;
  let scoredWeight = 0;
  const open: Category[] = [];

  for (const category of categories) {
    if (!category.applicableTerms.includes(term) || category.weight <= 0) {
      continue;
    }
    const raw = rawScore(
      entries.filter(
        (entry) => entry.term === term && entry.categoryId === category.id,
      ),
      category.calcMode,
    );
    if (raw === null) {
      open.push(category);
    } else {
      earned += transmute(raw) * category.weight;
      scoredWeight += category.weight;
    }
  }
  const openWeight = open.reduce((sum, { weight }) => sum + weight, 0);
  return { earned, scoredWeight, open, openWeight };
}

export type TermGrade = {
  /** Of this term alone, from the categories that have scores. */
  percent: number | null;
  /** With the terms before it, or null if one of them has no scores. */
  cumulative: number | null;
};

export function termGrades(categories: Category[], entries: Entry[]) {
  let previous: number | null = null;
  const grades = {} as Record<Term, TermGrade>;

  for (const term of terms) {
    const { earned, scoredWeight } = weighTerm(categories, entries, term);
    const percent = scoredWeight > 0 ? round(earned / scoredWeight) : null;
    let cumulative = percent;
    if (term !== "prelim" && percent !== null) {
      cumulative = previous === null ? null : round((previous + 2 * percent) / 3);
    }
    grades[term] = { percent, cumulative };
    previous = cumulative;
  }
  return grades;
}

type Need = {
  /** Categories without an official score. */
  open: Category[];
  /** The raw score from 0 to 100 that each of them needs. Above 100 is out of reach. */
  raw: number;
};

/**
 * What the categories without an official score need for a target grade. Null
 * if there are none, or if the term before it has no grade.
 */
export function neededScore(
  categories: Category[],
  entries: Entry[],
  term: Term,
  target: number,
  grades: Record<Term, TermGrade>,
): Need | null {
  const official = entries.filter((entry) => !entry.isHypothetical);
  const { earned, scoredWeight, open, openWeight } = weighTerm(
    categories,
    official,
    term,
  );
  if (open.length === 0) return null;

  let percent = percentFor(target);
  if (term !== "prelim") {
    const previous = grades[term === "midterm" ? "prelim" : "midterm"];
    if (previous.cumulative === null) return null;
    percent = (3 * percent - previous.cumulative) / 2;
  }
  const transmuted =
    (percent * (scoredWeight + openWeight) - earned) / openWeight;
  return { open, raw: Math.max(0, (transmuted - 50) * 2) };
}

/** Plans the needed score in each category that has no official one. */
export function planScores(
  entries: Entry[],
  term: Term,
  { open, raw }: Need,
  createId: () => string,
): Entry[] {
  // Rounded first, so 90.00000001 doesn't become 91.
  const scoreOf = (total: number) =>
    Math.ceil(Math.round(raw * total * 1e4) / 1e6);
  const isOpen = (entry: Entry) =>
    entry.term === term && open.some(({ id }) => id === entry.categoryId);

  return [
    ...entries.map((entry) =>
      isOpen(entry)
        ? { ...entry, score: scoreOf(entry.total), isHypothetical: true }
        : entry,
    ),
    ...open
      .filter(
        ({ id }) =>
          !entries.some((entry) => isOpen(entry) && entry.categoryId === id),
      )
      .map(({ id }) => ({
        id: createId(),
        score: scoreOf(100),
        total: 100,
        categoryId: id,
        term,
        isHypothetical: true,
      })),
  ];
}
