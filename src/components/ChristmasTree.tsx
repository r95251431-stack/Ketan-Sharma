export function ChristmasTree() {
  return (
    <div
      className="relative mx-auto my-3 flex w-[160px] flex-col items-center select-none"
      aria-hidden="true"
    >
      <div className="animate-star-glow z-30 -mb-2 text-[1.75rem] leading-none text-[var(--accent)] [text-shadow:0_0_18px_var(--accent)]">
        ★
      </div>

      {/* Tier 1 */}
      <div className="relative z-20 h-0 w-0 border-r-[36px] border-b-[46px] border-l-[36px] border-r-transparent border-b-emerald-700 border-l-transparent drop-shadow-[0_6px_8px_rgba(0,0,0,0.35)]">
        <span className="absolute top-[22px] -left-[12px] h-2 w-2 rounded-full bg-red-500 shadow-[0_0_6px_#ef4444]" />
        <span className="absolute top-[30px] left-[8px] h-2 w-2 rounded-full bg-yellow-300 shadow-[0_0_6px_#fde047]" />
      </div>

      {/* Tier 2 */}
      <div className="relative z-10 -mt-4 h-0 w-0 border-r-[52px] border-b-[56px] border-l-[52px] border-r-transparent border-b-emerald-800 border-l-transparent drop-shadow-[0_6px_8px_rgba(0,0,0,0.35)]">
        <span className="absolute top-[36px] -left-[24px] h-2 w-2 rounded-full bg-sky-300 shadow-[0_0_6px_#7dd3fc]" />
        <span className="absolute top-[26px] left-[16px] h-2 w-2 rounded-full bg-rose-400 shadow-[0_0_6px_#fb7185]" />
      </div>

      {/* Tier 3 */}
      <div className="relative z-0 -mt-5 h-0 w-0 border-r-[72px] border-b-[68px] border-l-[72px] border-r-transparent border-b-emerald-900 border-l-transparent drop-shadow-[0_6px_8px_rgba(0,0,0,0.35)]">
        <span className="absolute top-[36px] -left-[28px] h-2 w-2 rounded-full bg-yellow-300 shadow-[0_0_6px_#fde047]" />
        <span className="absolute top-[42px] left-[18px] h-2 w-2 rounded-full bg-red-500 shadow-[0_0_6px_#ef4444]" />
      </div>

      {/* Trunk */}
      <div className="h-5 w-6 rounded-b-[5px] bg-[#5c2d16]" />
    </div>
  );
}
