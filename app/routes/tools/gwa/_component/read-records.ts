import { createId } from "~/components/form/use-saved-state";

import { type AcademicYear, guessType, type Semester } from "./records";

export const MAX_FILE_MEGABYTES = 10;

/** How Excel files start, for .xlsx and for .xls. */
const signatures = [
  [0x50, 0x4b, 0x03, 0x04],
  [0xd0, 0xcf, 0x11, 0xe0],
];

/**
 * Reads the grades file of the student portal. Each semester starts with a row
 * like "FIRST SEMESTER S.Y. 2024-2025", with its subjects below it.
 */
export async function readRecords(file: File): Promise<AcademicYear[]> {
  if (file.size > MAX_FILE_MEGABYTES * 1024 * 1024) throw new Error("Too big");

  const data = await file.arrayBuffer();
  const start = new Uint8Array(data.slice(0, 4));
  const isExcel = signatures.some((signature) =>
    signature.every((byte, index) => start[index] === byte),
  );
  if (!isExcel) throw new Error("Not an Excel file");

  // Only loads when it's needed, because it's big.
  const { read, utils } = await import("xlsx");
  const workbook = read(data);
  const rows = utils.sheet_to_json<unknown[]>(
    workbook.Sheets[workbook.SheetNames[0]],
    { header: 1 },
  );
  return parseRows(rows);
}

export function parseRows(rows: unknown[][]) {
  const years: AcademicYear[] = [];
  let semester: Semester | undefined;

  for (const row of rows) {
    const [code, description, grade] = [1, 2, 3].map((column) =>
      String(row[column] ?? "").trim(),
    );

    if (!code) {
      const heading = parseHeading(description);
      if (!heading) continue;
      let year = years.find((item) => item.year === heading.year);
      if (!year) {
        year = { id: createId(), year: heading.year, semesters: [] };
        years.push(year);
      }
      semester = { id: createId(), name: heading.name, subjects: [] };
      year.semesters.push(semester);
    } else if (semester) {
      semester.subjects.push({
        code,
        description,
        grade,
        units: parseInt(String(row[5] ?? "")) || 0,
        type: guessType(code, description),
      });
    }
  }
  return years;
}

function parseHeading(text: string) {
  const name = text.match(/FIRST SEMESTER|SECOND SEMESTER|SUMMER/i)?.[0];
  if (!name) return;
  const schoolYear = text.match(/S\.Y\.\s*(\d{4}-\d{4})/i)?.[1];
  const summer = Number(text.match(/SUMMER\s*(\d{4})/i)?.[1]);
  const year = schoolYear ?? (summer ? `${summer - 1}-${summer}` : undefined);
  if (!year) return;
  return { year, name: name[0].toUpperCase() + name.slice(1).toLowerCase() };
}
