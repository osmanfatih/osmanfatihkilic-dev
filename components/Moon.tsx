import { moonOn } from "@/lib/moon";

/** The moon as seen from Istanbul on the evening of `day`. */
export default function Moon({ day, className = "" }: { day: string; className?: string }) {
  const { illumination, waxing, name } = moonOn(day);
  const terminator = Math.abs(1 - 2 * illumination) * 48;
  const sweep = illumination < 0.5 ? 0 : 1;

  return (
    <svg viewBox="-50 -50 100 100" role="img" aria-label={name} className={`moon ${className}`}>
      <title>{name}</title>
      <circle r="48" className="moon-dark" />
      <path
        className="moon-lit"
        transform={waxing ? undefined : "scale(-1 1)"}
        d={`M0 -48A48 48 0 0 1 0 48A${terminator.toFixed(2)} 48 0 0 ${sweep} 0 -48Z`}
      />
    </svg>
  );
}
