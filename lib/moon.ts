export interface MoonPhase {
  /** Share of the disc that is lit, 0 to 1. */
  illumination: number;
  waxing: boolean;
  name: string;
}

const rad = Math.PI / 180;

/**
 * The moon at 21:00 in Istanbul on a calendar day (YYYY-MM-DD).
 * Truncated series from Meeus, Astronomical Algorithms, chapter 48.
 */
export function moonOn(day: string): MoonPhase {
  const time = Date.parse(`${day}T18:00:00Z`);
  const t = (time / 86400000 + 2440587.5 - 2451545) / 36525;

  const elongation = 297.8501921 + 445267.1114034 * t;
  const d = elongation * rad;
  const sun = (357.5291092 + 35999.0502909 * t) * rad;
  const moon = (134.9633964 + 477198.8675055 * t) * rad;

  const correction =
    6.289 * Math.sin(moon) -
    2.1 * Math.sin(sun) +
    1.274 * Math.sin(2 * d - moon) +
    0.658 * Math.sin(2 * d) +
    0.214 * Math.sin(2 * moon) +
    0.11 * Math.sin(d);

  const angle = (((elongation + correction) % 360) + 360) % 360;

  return {
    illumination: (1 - Math.cos(angle * rad)) / 2,
    waxing: angle < 180,
    name: phaseName(angle),
  };
}

// Principal phases cover about a day either side of the exact moment.
function phaseName(angle: number): string {
  const near = (target: number) => Math.abs(angle - target) <= 8;
  if (near(0) || near(360)) return "New moon";
  if (near(90)) return "First quarter moon";
  if (near(180)) return "Full moon";
  if (near(270)) return "Last quarter moon";
  if (angle < 90) return "Waxing crescent moon";
  if (angle < 180) return "Waxing gibbous moon";
  if (angle < 270) return "Waning gibbous moon";
  return "Waning crescent moon";
}
