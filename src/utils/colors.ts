type RGBA = {
  r: number;
  g: number;
  b: number;
  a: number;
};

const HEX_FALLBACK_DARK = '#111827';
const HEX_FALLBACK_LIGHT = '#ffffff';

function clamp(value: number, min: number, max: number): number {
  return Math.min(max, Math.max(min, value));
}

function parseHexColor(input: string): RGBA | null {
  const hex = input.trim();
  if (!hex.startsWith('#')) return null;

  if (hex.length === 4) {
    return {
      r: parseInt(hex[1] + hex[1], 16),
      g: parseInt(hex[2] + hex[2], 16),
      b: parseInt(hex[3] + hex[3], 16),
      a: 1
    };
  }

  if (hex.length === 7) {
    return {
      r: parseInt(hex.slice(1, 3), 16),
      g: parseInt(hex.slice(3, 5), 16),
      b: parseInt(hex.slice(5, 7), 16),
      a: 1
    };
  }

  return null;
}

function parseRgbColor(input: string): RGBA | null {
  const match = input
    .trim()
    .match(/^rgba?\((\d{1,3})\s*,\s*(\d{1,3})\s*,\s*(\d{1,3})(?:\s*,\s*([\d.]+))?\)$/i);

  if (!match) return null;

  return {
    r: clamp(parseInt(match[1], 10), 0, 255),
    g: clamp(parseInt(match[2], 10), 0, 255),
    b: clamp(parseInt(match[3], 10), 0, 255),
    a: clamp(match[4] ? parseFloat(match[4]) : 1, 0, 1)
  };
}

function parseColor(input: string): RGBA | null {
  if (!input) return null;
  return parseHexColor(input) ?? parseRgbColor(input);
}

function compositeColor(foreground: RGBA, background: RGBA): RGBA {
  if (foreground.a >= 1) {
    return { ...foreground, a: 1 };
  }

  const alpha = foreground.a + background.a * (1 - foreground.a);
  if (alpha <= 0) return { r: 0, g: 0, b: 0, a: 0 };

  return {
    r: Math.round((foreground.r * foreground.a + background.r * background.a * (1 - foreground.a)) / alpha),
    g: Math.round((foreground.g * foreground.a + background.g * background.a * (1 - foreground.a)) / alpha),
    b: Math.round((foreground.b * foreground.a + background.b * background.a * (1 - foreground.a)) / alpha),
    a: alpha
  };
}

function toLinearChannel(channel: number): number {
  const c = channel / 255;
  return c <= 0.03928 ? c / 12.92 : Math.pow((c + 0.055) / 1.055, 2.4);
}

function relativeLuminance(color: RGBA): number {
  const r = toLinearChannel(color.r);
  const g = toLinearChannel(color.g);
  const b = toLinearChannel(color.b);
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
}

function contrastRatio(a: RGBA, b: RGBA): number {
  const l1 = relativeLuminance(a);
  const l2 = relativeLuminance(b);
  const lighter = Math.max(l1, l2);
  const darker = Math.min(l1, l2);
  return (lighter + 0.05) / (darker + 0.05);
}

function rgbToHex(color: RGBA): string {
  const toHex = (value: number) => value.toString(16).padStart(2, '0');
  return `#${toHex(clamp(Math.round(color.r), 0, 255))}${toHex(clamp(Math.round(color.g), 0, 255))}${toHex(clamp(Math.round(color.b), 0, 255))}`;
}

function mixColors(a: RGBA, b: RGBA, t: number): RGBA {
  const ratio = clamp(t, 0, 1);
  return {
    r: Math.round(a.r + (b.r - a.r) * ratio),
    g: Math.round(a.g + (b.g - a.g) * ratio),
    b: Math.round(a.b + (b.b - a.b) * ratio),
    a: 1
  };
}

function makeOpaque(color: RGBA, behind: RGBA): RGBA {
  return color.a < 1 ? compositeColor(color, behind) : { ...color, a: 1 };
}

type ReadableColorOptions = {
  minRatio?: number;
  candidates?: string[];
  fallback?: string;
  backgroundBehind?: string;
};

/**
 * Picks a readable foreground color against a background using WCAG contrast ratio.
 * If none of the candidates hit the threshold, it nudges the best candidate toward
 * light or dark until the target ratio is met.
 */
export function getReadableTextColor(
  backgroundColor: string,
  options: ReadableColorOptions = {}
): string {
  const minRatio = options.minRatio ?? 4.5;
  const fallback = options.fallback ?? HEX_FALLBACK_DARK;
  const behind = parseColor(options.backgroundBehind ?? HEX_FALLBACK_LIGHT) ?? parseColor(HEX_FALLBACK_LIGHT)!;

  const parsedBackground = parseColor(backgroundColor) ?? parseColor(options.backgroundBehind ?? '') ?? parseColor(HEX_FALLBACK_LIGHT)!;
  const opaqueBackground = makeOpaque(parsedBackground, behind);

  const candidates = [
    ...(options.candidates ?? []),
    HEX_FALLBACK_DARK,
    HEX_FALLBACK_LIGHT
  ];

  let bestColor = parseColor(fallback) ?? parseColor(HEX_FALLBACK_DARK)!;
  let bestRatio = 0;

  for (const candidate of candidates) {
    const parsedCandidate = parseColor(candidate);
    if (!parsedCandidate) continue;

    const opaqueCandidate = makeOpaque(parsedCandidate, opaqueBackground);
    const ratio = contrastRatio(opaqueBackground, opaqueCandidate);

    if (ratio > bestRatio) {
      bestRatio = ratio;
      bestColor = opaqueCandidate;
    }
  }

  if (bestRatio >= minRatio) {
    return rgbToHex(bestColor);
  }

  const backgroundLum = relativeLuminance(opaqueBackground);
  const target = backgroundLum > 0.5
    ? ({ r: 0, g: 0, b: 0, a: 1 } as RGBA)
    : ({ r: 255, g: 255, b: 255, a: 1 } as RGBA);

  let low = 0;
  let high = 1;
  let adjusted = bestColor;

  for (let i = 0; i < 12; i++) {
    const mid = (low + high) / 2;
    const mixed = mixColors(bestColor, target, mid);
    const ratio = contrastRatio(opaqueBackground, mixed);

    if (ratio >= minRatio) {
      adjusted = mixed;
      high = mid;
    } else {
      low = mid;
    }
  }

  return rgbToHex(adjusted);
}

/**
 * Produces a secondary/supporting text color that remains readable against the same background.
 */
export function getSupportingTextColor(
  backgroundColor: string,
  primaryTextColor: string,
  options: { minRatio?: number; backgroundBehind?: string; softenBy?: number } = {}
): string {
  const minRatio = options.minRatio ?? 3;
  const softenBy = clamp(options.softenBy ?? 0.28, 0, 0.85);

  const behind = parseColor(options.backgroundBehind ?? HEX_FALLBACK_LIGHT) ?? parseColor(HEX_FALLBACK_LIGHT)!;
  const parsedBackground = parseColor(backgroundColor) ?? behind;
  const opaqueBackground = makeOpaque(parsedBackground, behind);

  const primary = parseColor(primaryTextColor) ?? parseColor(HEX_FALLBACK_DARK)!;
  const softened = mixColors(primary, opaqueBackground, softenBy);
  const softenedRatio = contrastRatio(opaqueBackground, softened);

  if (softenedRatio >= minRatio) {
    return rgbToHex(softened);
  }

  return getReadableTextColor(backgroundColor, {
    minRatio,
    candidates: [primaryTextColor],
    backgroundBehind: options.backgroundBehind,
    fallback: primaryTextColor
  });
}

/**
 * Backward-compatible helper used in schedule cards.
 */
export function getContrastColor(backgroundColor: string): string {
  return getReadableTextColor(backgroundColor, { minRatio: 4.5 });
}
