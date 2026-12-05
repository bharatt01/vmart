"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { Reveal } from "./Motion";

/* Brand colours: red #F05038   blue #404898   ink #1B2152   yellow #FFC93C

   Cutaway store: a drawn building with six rooms. The lights switch on room by room,
   and visitors can tap any room. Pure SVG and CSS, no photos needed.
   No prices, no quantities, no orders, no delivery.

   Optional: pass href="/departments" to show a button under the text. */

const rooms = [
  { key: "fresh", name: "Fresh", title: "Fruit and vegetables, picked fresh.", text: "Seasonal fruit, leafy greens and the everyday sabzi, checked and restocked through the day." },
  { key: "dairy", name: "Dairy", title: "Chilled and ready for breakfast.", text: "Milk, curd, paneer, butter and eggs, kept properly cold from shelf to trolley." },
  { key: "staples", name: "Staples", title: "The monthly list, sorted.", text: "Atta, rice, dal, oils and spices in the pack sizes a family actually uses." },
  { key: "snacks", name: "Snacks", title: "Tea-time and treat-time.", text: "Biscuits, namkeen, chocolates, juices, tea and coffee for every mood and every guest." },
  { key: "kitchen", name: "Kitchen", title: "Set the table, stock the kitchen.", text: "Crockery, glasses, cookware and tools, from an everyday plate to a full dinner set." },
  { key: "play", name: "School and play", title: "Notebooks, pens and playtime.", text: "Stationery, art supplies, indoor games and toys for the whole family." },
];

/* The small drawing inside each room. Items sit on a shelf. */
function Scene({ k }) {
  const shelf = <rect x="8" y="68" width="104" height="5" rx="2.5" fill="#1B2152" opacity="0.85" />;
  switch (k) {
    case "fresh":
      return (
        <g>
          {shelf}
          <circle cx="28" cy="56" r="12" fill="#E8412B" />
          <path d="M28 44c-2-5 1-8 5-8-1 4-2 6-5 8z" fill="#2E8B4F" />
          <circle cx="56" cy="57" r="11" fill="#F28C0F" />
          <path d="M44 66c4-18 16-18 20 0z" fill="#3FA55F" transform="translate(30 -2)" />
          <ellipse cx="92" cy="58" rx="8" ry="10" fill="#E8412B" transform="rotate(20 92 58)" />
        </g>
      );
    case "dairy":
      return (
        <g>
          {shelf}
          <rect x="16" y="38" width="22" height="30" rx="3" fill="#fff" />
          <path d="M16 38l5-8h12l5 8z" fill="#404898" />
          <rect x="20" y="48" width="14" height="8" rx="2" fill="#404898" opacity="0.25" />
          <rect x="50" y="42" width="14" height="26" rx="5" fill="#EAF2FF" />
          <rect x="53" y="34" width="8" height="9" rx="2" fill="#404898" />
          <ellipse cx="86" cy="62" rx="7" ry="9" fill="#FFE9A8" />
          <ellipse cx="100" cy="64" rx="6" ry="8" fill="#F5D27A" />
        </g>
      );
    case "staples":
      return (
        <g>
          {shelf}
          <path d="M14 68c-2-20 2-30 12-32s16 12 14 32z" fill="#D9A55B" />
          <path d="M22 36c2-4 8-4 10 0" fill="none" stroke="#1B2152" strokeWidth="2" opacity="0.5" />
          <rect x="50" y="40" width="22" height="28" rx="4" fill="#fff" />
          <rect x="50" y="36" width="22" height="7" rx="2" fill="#F05038" />
          <rect x="82" y="46" width="24" height="22" rx="4" fill="#F28C0F" />
          <rect x="86" y="52" width="16" height="6" rx="2" fill="#fff" opacity="0.7" />
        </g>
      );
    case "snacks":
      return (
        <g>
          {shelf}
          <path d="M14 68V40l4-4 4 4 4-4 4 4 4-4 4 4v28z" fill="#F05038" />
          <circle cx="28" cy="54" r="5" fill="#FFC93C" />
          <path d="M52 68V44h20v24z" fill="#404898" />
          <rect x="52" y="40" width="20" height="5" fill="#FFC93C" />
          <path d="M84 68l-2-26h22l-2 26z" fill="#fff" />
          <rect x="82" y="38" width="24" height="5" rx="2" fill="#CF3520" />
        </g>
      );
    case "kitchen":
      return (
        <g>
          {shelf}
          <rect x="12" y="46" width="30" height="22" rx="4" fill="#9AA3C7" />
          <rect x="6" y="50" width="8" height="5" rx="2" fill="#9AA3C7" />
          <rect x="40" y="50" width="8" height="5" rx="2" fill="#9AA3C7" />
          <rect x="14" y="42" width="26" height="5" rx="2" fill="#C9D0EA" />
          <ellipse cx="68" cy="64" rx="14" ry="4" fill="#fff" />
          <ellipse cx="68" cy="58" rx="14" ry="4" fill="#EEF0FA" />
          <path d="M90 68l-2-24h16l-2 24z" fill="#BFE3F5" opacity="0.9" />
        </g>
      );
    default:
      return (
        <g>
          {shelf}
          <rect x="12" y="40" width="9" height="28" fill="#404898" />
          <rect x="22" y="44" width="9" height="24" fill="#F05038" />
          <rect x="32" y="38" width="9" height="30" fill="#FFC93C" />
          <rect x="56" y="50" width="18" height="18" rx="2" fill="#2E8B4F" />
          <rect x="62" y="44" width="18" height="18" rx="2" fill="#F28C0F" />
          <circle cx="98" cy="58" r="10" fill="#E8412B" />
          <circle cx="98" cy="58" r="4" fill="#fff" />
        </g>
      );
  }
}

function Room({ r, lit, onPick }) {
  return (
    <button
      type="button"
      onClick={onPick}
      aria-pressed={lit}
      aria-label={`${r.name} section${lit ? ", lights on" : ""}`}
      className={`group relative aspect-[4/3] overflow-hidden rounded-xl text-left transition-all duration-500 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FFC93C] ${
        lit
          ? "bg-gradient-to-b from-[#FFF3C4] to-[#FFE08A] shadow-[0_0_34px_6px_rgba(255,201,60,0.45)]"
          : "bg-[#2A3270] hover:bg-[#343E86]"
      }`}
    >
      {/* hanging lamp */}
      <span className="absolute left-1/2 top-0 h-3 w-px -translate-x-1/2 bg-white/40" aria-hidden="true" />
      <span
        className={`absolute left-1/2 top-3 h-3 w-5 -translate-x-1/2 rounded-b-full transition-colors duration-500 ${
          lit ? "bg-white shadow-[0_0_14px_4px_rgba(255,255,255,0.9)]" : "bg-white/25"
        }`}
        aria-hidden="true"
      />

      <svg viewBox="0 0 120 90" className={`absolute inset-0 h-full w-full transition-opacity duration-500 ${lit ? "opacity-100" : "opacity-35"}`} aria-hidden="true">
        <Scene k={r.key} />
      </svg>

      <span
        className={`absolute inset-x-0 bottom-0 px-2.5 pb-1.5 pt-4 text-xs font-bold uppercase tracking-[0.12em] transition-colors duration-500 sm:text-sm ${
          lit ? "bg-gradient-to-t from-[#1B2152]/80 to-transparent text-white" : "text-white/50"
        }`}
      >
        {r.name}
      </span>
    </button>
  );
}

function Arrow({ className = "h-5 w-5" }) {
  return (
    <svg viewBox="0 0 24 24" className={`${className} fill-none stroke-current stroke-[2.4]`} aria-hidden="true">
      <path d="M5 12h14M13 6l6 6-6 6" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

export default function StoreCutaway({ href }) {
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);

  /* lights move on by themselves until the visitor takes over */
  useEffect(() => {
    if (paused) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const t = setInterval(() => setActive((a) => (a + 1) % rooms.length), 3200);
    return () => clearInterval(t);
  }, [paused]);

  const pick = (i) => {
    setActive(i);
    setPaused(true);
  };
  const r = rooms[active];

  return (
    <section className="relative overflow-hidden bg-[#FFF8F3] text-[#1B2152]">
      <span className="pointer-events-none absolute -left-24 top-10 h-72 w-72 rounded-full bg-[#FFC93C]/30 blur-3xl" aria-hidden="true" />

      <div className="relative mx-auto grid max-w-6xl items-center gap-12 px-4 py-20 sm:px-6 md:py-28 lg:grid-cols-12 lg:gap-14">
        {/* text */}
        <div className="lg:col-span-5">
          <Reveal>
            <p className="flex items-center gap-3 text-sm font-bold uppercase tracking-[0.2em] text-[#CF3520]">
              <span className="h-px w-8 bg-current" aria-hidden="true" />
              Under one roof
            </p>
            <h2 className="mt-5 font-display text-4xl font-bold leading-[1.02] tracking-[-0.04em] sm:text-5xl lg:text-6xl">
              Step inside,{" "}
              <span className="bg-[linear-gradient(transparent_62%,#FFC93C_62%)] px-1">everything is here.</span>
            </h2>
            <p className="mt-5 max-w-md text-lg leading-relaxed text-[#1B2152]/75">
              One visit covers the whole list. Tap a room to switch on the lights and see what is inside.
            </p>
          </Reveal>

          <div className="mt-8 rounded-[1.75rem] bg-[#1B2152] p-6 text-white shadow-xl shadow-[#1B2152]/20 sm:p-8" aria-live="polite">
            <p className="text-sm font-bold uppercase tracking-[0.18em] text-[#FFC93C]">
              {String(active + 1).padStart(2, "0")} &middot; {r.name}
            </p>
            <h3 className="mt-2 font-display text-2xl font-bold leading-tight tracking-[-0.02em] sm:text-3xl">{r.title}</h3>
            <p className="mt-3 text-base leading-relaxed text-white/80 sm:text-lg">{r.text}</p>

            <div className="mt-6 flex items-center gap-2" aria-hidden="true">
              {rooms.map((x, i) => (
                <span key={x.key} className={`h-1.5 rounded-full transition-all duration-300 ${i === active ? "w-8 bg-[#F05038]" : "w-3 bg-white/25"}`} />
              ))}
            </div>
          </div>

          {href && (
            <Link
              href={href}
              className="mt-6 inline-flex min-h-12 items-center gap-2 rounded-full bg-[#F05038] px-7 text-base font-bold text-[#1B2152] transition-colors hover:bg-[#1B2152] hover:text-white focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#1B2152]"
            >
              See all departments
              <Arrow />
            </Link>
          )}
        </div>

        {/* the building */}
        <Reveal delay={100} className="lg:col-span-7">
          <div className="mx-auto max-w-xl lg:max-w-none">
            {/* sign */}
            <div className="mx-auto w-fit rounded-t-2xl bg-[#1B2152] px-8 pb-2 pt-3 text-center shadow-lg">
              <p className="font-display text-xl font-extrabold uppercase tracking-[0.14em] text-[#FFC93C] sm:text-2xl">
                Value <span className="text-[#F05038]">Mart</span>
              </p>
            </div>

            {/* awning */}
            <div
              className="h-10 rounded-t-xl border-b-4 border-[#B8341F] shadow-md sm:h-12"
              style={{ backgroundImage: "repeating-linear-gradient(90deg,#F05038 0 32px,#ffffff 32px 64px)" }}
              aria-hidden="true"
            />

            {/* rooms */}
            <div className="grid grid-cols-2 gap-2 bg-[#1B2152] p-2.5 sm:grid-cols-3 sm:gap-2.5 sm:p-3">
              {rooms.map((room, i) => (
                <Room key={room.key} r={room} lit={i === active} onPick={() => pick(i)} />
              ))}
            </div>

            {/* ground */}
            <div className="flex items-center justify-between rounded-b-2xl bg-[#404898] px-5 py-3 text-sm font-semibold text-white sm:px-8">
              <span>Sector 82 &middot; 77 &middot; 88 &middot; 70</span>
              <span className="text-[#FFC93C]">Faridabad</span>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}