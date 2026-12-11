import { useMemo } from 'react';

interface FlakeSpec {
  id: number;
  left: string;
  size: string;
  opacity: string;
  duration: string;
  delay: string;
}

export function Snowfall() {
  const flakes = useMemo<FlakeSpec[]>(() => {
    return Array.from({ length: 36 }).map((_, idx) => {
      // Deterministic pseudo-random distribution so rendering stays pure
      const seedA = ((idx * 37 + 13) % 100) / 100;
      const seedB = ((idx * 53 + 7) % 100) / 100;
      const seedC = ((idx * 71 + 29) % 100) / 100;
      const durationVal = 6.5 + seedB * 6.5;

      return {
        id: idx,
        left: `${(seedA * 100).toFixed(2)}vw`,
        size: `${Math.round(10 + seedC * 12)}px`,
        opacity: (0.35 + seedB * 0.55).toFixed(2),
        duration: `${durationVal.toFixed(2)}s`,
        delay: `${(-seedA * durationVal).toFixed(2)}s`,
      };
    });
  }, []);

  return (
    <div
      className="pointer-events-none fixed inset-0 z-0 overflow-hidden"
      aria-hidden="true"
    >
      {flakes.map((flake) => (
        <span
          key={flake.id}
          className="animate-snow-drift absolute -top-4 select-none text-amber-50"
          style={{
            left: flake.left,
            fontSize: flake.size,
            opacity: flake.opacity,
            animationDuration: flake.duration,
            animationDelay: flake.delay,
          }}
        >
          ❄
        </span>
      ))}
    </div>
  );
}
