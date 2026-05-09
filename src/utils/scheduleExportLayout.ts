export type ExportSurfaceKind = 'wallpaper' | 'square' | 'standard' | 'custom';

export interface ScheduleExportLayoutInput {
  width: number;
  height: number;
  kind: ExportSurfaceKind;
  activeDayCount: number;
  startHour: number;
  endHour: number;
}

export interface ScheduleGridExportLayout {
  dayColumnMinWidth: number;
  timeColumnWidth: number;
  headerFontSize: number;
  timeFontSize: number;
  subjectFontSize: number;
  roomFontSize: number;
  cellHeight: number;
}

export interface ScheduleExportLayoutResult {
  framePaddingX: number;
  framePaddingTop: number;
  framePaddingBottom: number;
  headerHeight: number;
  footerHeight: number;
  contentWidth: number;
  contentHeight: number;
  scheduleNaturalWidth: number;
  scheduleNaturalHeight: number;
  scheduleScale: number;
  scheduleRenderWidth: number;
  scheduleRenderHeight: number;
  translateX: number;
  translateY: number;
  compressedRows: boolean;
  lowReadability: boolean;
  canFit: boolean;
  canFitCompact: boolean;
  compactRecommended: boolean;
  grid: ScheduleGridExportLayout;
}

const DIMENSION_MIN = 220;
const MIN_SCALE_FOR_EXPORT = 0.78;
const MIN_SCALE_FOR_COMPACT_EXPORT = 0.66;
const MIN_SUBJECT_FONT = 8;
const MIN_SUBJECT_FONT_COMPACT = 7;
const BASE_SUBJECT_FONT = 10;

const TOKENS = {
  wallpaper: {
    framePaddingX: 24,
    framePaddingTop: 8,
    framePaddingBottom: 28,
    headerHeight: 230,
    footerHeight: 86,
    baseCellHeight: 76,
    baseDayColumnWidth: 112,
    baseTimeColumnWidth: 60,
  },
  standard: {
    framePaddingX: 40,
    framePaddingTop: 24,
    framePaddingBottom: 40,
    headerHeight: 140,
    footerHeight: 86,
    baseCellHeight: 84,
    baseDayColumnWidth: 120,
    baseTimeColumnWidth: 64,
  }
} as const;

function clamp(value: number, min: number, max: number): number {
  return Math.min(max, Math.max(min, value));
}

function getSlotCount(startHour: number, endHour: number): number {
  return Math.max(1, (endHour - startHour) * 2 + 1);
}

export function buildScheduleExportLayout(input: ScheduleExportLayoutInput): ScheduleExportLayoutResult {
  const isWallpaper = input.kind === 'wallpaper';
  const t = isWallpaper ? TOKENS.wallpaper : TOKENS.standard;

  const dayCount = Math.max(1, input.activeDayCount);
  const slotCount = getSlotCount(input.startHour, input.endHour);

  const contentWidth = Math.max(DIMENSION_MIN, input.width - t.framePaddingX * 2);
  const contentHeight = Math.max(
    DIMENSION_MIN,
    input.height - t.headerHeight - t.footerHeight - t.framePaddingTop - t.framePaddingBottom
  );

  const minDayColumnWidth = 68;
  const minTimeColumnWidth = 52;

  let dayColumnMinWidth: number = t.baseDayColumnWidth;
  let timeColumnWidth: number = t.baseTimeColumnWidth;

  const preferredWidth = timeColumnWidth + dayCount * dayColumnMinWidth;
  if (preferredWidth > contentWidth) {
    dayColumnMinWidth = Math.max(
      minDayColumnWidth,
      Math.floor((contentWidth - timeColumnWidth) / dayCount)
    );
  }

  const widthAfterDayCompression = timeColumnWidth + dayCount * dayColumnMinWidth;
  if (widthAfterDayCompression > contentWidth) {
    timeColumnWidth = clamp(contentWidth - dayCount * dayColumnMinWidth, minTimeColumnWidth, t.baseTimeColumnWidth);
  }

  const scheduleNaturalWidth = Math.max(
    minTimeColumnWidth + dayCount * minDayColumnWidth,
    timeColumnWidth + dayCount * dayColumnMinWidth
  );

  const headerRowHeight = 34;
  const minCellHeight = 28;
  const compressedCellHeight = Math.floor((contentHeight - headerRowHeight) / slotCount);
  const cellHeight = clamp(compressedCellHeight, minCellHeight, t.baseCellHeight);
  const scheduleNaturalHeight = headerRowHeight + slotCount * cellHeight;

  const widthScale = contentWidth / scheduleNaturalWidth;
  const heightScale = contentHeight / scheduleNaturalHeight;
  const scheduleScale = Math.min(widthScale, heightScale, 1);

  const scheduleRenderWidth = scheduleNaturalWidth * scheduleScale;
  const scheduleRenderHeight = scheduleNaturalHeight * scheduleScale;

  const translateX = (contentWidth - scheduleRenderWidth) / 2;
  const translateY = (contentHeight - scheduleRenderHeight) / 2;

  const cellDensityScale = clamp(cellHeight / t.baseCellHeight, 0.72, 1);

  const headerFontSize = Math.round(11 * cellDensityScale);
  const timeFontSize = Math.round(10 * cellDensityScale);
  const subjectFontSize = Math.round(BASE_SUBJECT_FONT * cellDensityScale);
  const roomFontSize = Math.round(8 * cellDensityScale);

  const effectiveSubjectSize = subjectFontSize * scheduleScale;

  const lowReadability = effectiveSubjectSize < 9 || cellHeight * scheduleScale < 25;
  const compressedRows = cellHeight < t.baseCellHeight;
  const compactRecommended = lowReadability || scheduleScale < 0.88;

  const canFit = (
    Number.isFinite(scheduleScale) &&
    scheduleScale > 0 &&
    scheduleScale >= MIN_SCALE_FOR_EXPORT &&
    effectiveSubjectSize >= MIN_SUBJECT_FONT &&
    translateX >= 0 &&
    translateY >= 0
  );

  const canFitCompact = (
    Number.isFinite(scheduleScale) &&
    scheduleScale > 0 &&
    scheduleScale >= MIN_SCALE_FOR_COMPACT_EXPORT &&
    effectiveSubjectSize >= MIN_SUBJECT_FONT_COMPACT &&
    translateX >= 0 &&
    translateY >= 0
  );

  return {
    framePaddingX: t.framePaddingX,
    framePaddingTop: t.framePaddingTop,
    framePaddingBottom: t.framePaddingBottom,
    headerHeight: t.headerHeight,
    footerHeight: t.footerHeight,
    contentWidth,
    contentHeight,
    scheduleNaturalWidth,
    scheduleNaturalHeight,
    scheduleScale,
    scheduleRenderWidth,
    scheduleRenderHeight,
    translateX,
    translateY,
    compressedRows,
    lowReadability,
    canFit,
    canFitCompact,
    compactRecommended,
    grid: {
      dayColumnMinWidth,
      timeColumnWidth,
      headerFontSize,
      timeFontSize,
      subjectFontSize,
      roomFontSize,
      cellHeight,
    }
  };
}
