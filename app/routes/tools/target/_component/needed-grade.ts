type Plan = {
  currentGwa: number;
  completedUnits: number;
  targetGwa: number;
  remainingUnits: number;
};

/** The average grade that the remaining units need, or null if it's unknown. */
export function neededGrade(plan: { [Key in keyof Plan]: number | null }) {
  const { currentGwa, completedUnits, targetGwa, remainingUnits } = plan;
  if (
    !isGrade(currentGwa) ||
    !isGrade(targetGwa) ||
    completedUnits === null ||
    completedUnits < 0 ||
    remainingUnits === null ||
    remainingUnits <= 0
  ) {
    return null;
  }

  const needed =
    (targetGwa * (completedUnits + remainingUnits) -
      currentGwa * completedUnits) /
    remainingUnits;
  return Math.round(needed * 1e4) / 1e4;
}

export function isGrade(value: number | null): value is number {
  return value !== null && value >= 1 && value <= 5;
}
