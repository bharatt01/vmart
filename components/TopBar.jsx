"use client";

/* Brand colours: red #F05038   ink #1B2152

   The first message is repeated at the end so the slide loops without a jump.
   Keep the first and last message the same, and keep exactly 4 lines
   (the animation below is built for 4). */
const messages = [
  "Get more exciting offers",
  "Fresh groceries, fair prices",
  "Never miss a deal",
  "Get more exciting offers",
];

export default function TopBar() {
  return (
    <div className="topbar relative overflow-hidden bg-[#F05038] text-white">
      <style>{`
        @keyframes topbar-shine {
          0%   { transform: translateX(-120%) skewX(-20deg); }
          60%, 100% { transform: translateX(700%) skewX(-20deg); }
        }
        .topbar-shine { animation: topbar-shine 6s ease-in-out infinite; }

        @keyframes topbar-slide {
          0%, 28%   { transform: translateY(0); }
          33%, 61%  { transform: translateY(-25%); }
          66%, 94%  { transform: translateY(-50%); }
          100%      { transform: translateY(-75%); }
        }
        .topbar-slide { animation: topbar-slide 9s cubic-bezier(.7,0,.3,1) infinite; }

        @media (prefers-reduced-motion: reduce) {
          .topbar-shine, .topbar-slide { animation: none; }
        }
      `}</style>

      {/* soft shine */}
      <span
        className="topbar-shine pointer-events-none absolute inset-y-0 left-0 w-1/12 bg-gradient-to-r from-transparent via-white/30 to-transparent"
        aria-hidden="true"
      />

      <div className="relative mx-auto flex h-10 max-w-6xl items-center px-4 sm:px-6">
        {/* message window: fills the whole bar and centres every line */}
        <div className="h-10 min-w-0 flex-1 overflow-hidden">
          <div className="topbar-slide">
            {messages.map((m, i) => (
              <p
                key={i}
                aria-hidden={i === messages.length - 1 || undefined}
                className="h-10 truncate text-center text-[11px] font-extrabold uppercase leading-10 tracking-[0.18em] sm:text-sm sm:tracking-[0.3em]"
              >
                {m}
              </p>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}