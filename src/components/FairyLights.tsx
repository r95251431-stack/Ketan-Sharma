const BULB_STYLES = [
  'bg-red-400 shadow-[0_0_12px_#f87171]',
  'bg-emerald-400 shadow-[0_0_12px_#4ade80]',
  'bg-amber-400 shadow-[0_0_12px_#fbbf24]',
  'bg-amber-200 shadow-[0_0_12px_#fde68a]',
];

const BULB_DELAYS = ['0s', '0.35s', '0.7s', '1.05s'];

export function FairyLights() {
  return (
    <div
      className="pointer-events-none fixed inset-x-0 top-0 z-10 flex justify-around px-2"
      aria-hidden="true"
    >
      <div className="absolute inset-x-0 top-[7px] h-[2px] bg-amber-50/20" />
      {Array.from({ length: 14 }).map((_, index) => (
        <span
          key={index}
          className={`animate-pulse-light mt-[7px] h-[18px] w-[11px] rounded-full ${BULB_STYLES[index % 4]}`}
          style={{ animationDelay: BULB_DELAYS[index % 4] }}
        />
      ))}
    </div>
  );
}
