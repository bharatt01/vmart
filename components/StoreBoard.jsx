"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { Reveal } from "./Motion";

/* Brand colours: red #F05038   blue #404898   ink #1B2152   yellow #FFC93C

   Live store board: shows which stores are open right now (India time) with a countdown.
   open / close are 24-hour numbers, e.g. 8 = 8:00 am, 22.5 = 10:30 pm.
   The ids match the Visit Us page, so each row links to the right store. */

const stores = [
  { id: "main", sector: "82", place: "Tigaon Road, Paranayam Residency", open: 8, close: 22 },
  { id: "store-2", sector: "77", place: "KLJ Society, Greater, Block A", open: 8, close: 22.5 },
  { id: "store-3", sector: "88", place: "RPS Central Mall, RPS City", open: 8, close: 22 },
  { id: "store-4", sector: "70", place: "Royal Heritage Society", open: 8, close: 22.5 },
];

function fmt(h) {
  const hour = Math.floor(h);
  const min = Math.round((h - hour) * 60);
  const suffix = hour >= 12 ? "pm" : "am";
  const h12 = hour % 12 === 0 ? 12 : hour % 12;
  return `${h12}:${String(min).padStart(2, "0")} ${suffix}`;
}

function span(mins) {
  const h = Math.floor(mins / 60);
  const m = Math.round(mins % 60);
  return h > 0 ? `${h}h ${m}m` : `${m}m`;
}

/* current India time as hours (e.g. 19.5 = 7:30 pm). null until mounted, so server and browser match */
function useNow() {
  const [now, setNow] = useState(null);
  useEffect(() => {
    const tick = () => {
      const parts = new Intl.DateTimeFormat("en-GB", {
        hour: "numeric",
        minute: "numeric",
        hourCycle: "h23",
        timeZone: "Asia/Kolkata",
      }).formatToParts(new Date());
      const h = Number(parts.find((p) => p.type === "hour").value) % 24;
      const m = Number(parts.find((p) => p.type === "minute").value);
      setNow(h + m / 60);
    };
    tick();
    const t = setInterval(tick, 30000);
    return () => clearInterval(t);
  }, []);
  return now;
}

function Arrow({ className = "h-5 w-5" }) {
  return (
    <svg viewBox="0 0 24 24" className={`${className} fill-none stroke-current stroke-[2.4]`} aria-hidden="true">
      <path d="M5 12h14M13 6l6 6-6 6" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

function Row({ s, now, i }) {
  const known = now !== null;
  const isOpen = known && now >= s.open && now < s.close;
  const minsLeft = known ? Math.round((s.close - now) * 60) : 0;
  const minsToOpen = known ? Math.round((s.open - now) * 60) : 0;
  const progress = known && isOpen ? ((now - s.open) / (s.close - s.open)) * 100 : 0;

  let note = `${fmt(s.open)} to ${fmt(s.close)}`;
  if (known) {
    if (isOpen) note = minsLeft <= 60 ? `Closing soon, ${span(minsLeft)} left` : `Closes in ${span(minsLeft)}`;
    else if (minsToOpen > 0) note = `Opens in ${span(minsToOpen)}`;
    else note = `Opens tomorrow at ${fmt(s.open)}`;
  }

  return (
    <li>
      <Link
        href={`/visit-us#${s.id}`}
        className="group relative grid items-center gap-x-6 gap-y-3 border-b border-white/10 px-5 py-6 transition-colors hover:bg-white/[0.06] focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-[#FFC93C] sm:px-8 md:grid-cols-[5.5rem_1fr_13rem_14rem_2rem]"
      >
        {/* sector number */}
        <div className="flex items-baseline gap-2 md:block">
          <span className="font-display text-5xl font-extrabold leading-none tracking-[-0.04em] text-[#FFC93C] sm:text-6xl">{s.sector}</span>
          <span className="text-xs font-bold uppercase tracking-[0.18em] text-white/55 md:mt-1 md:block">Sector</span>
        </div>

        {/* name */}
        <div>
          <p className="font-display text-xl font-bold leading-tight tracking-[-0.02em]">Value Mart Sector {s.sector}</p>
          <p className="mt-0.5 text-base text-white/65">{s.place}</p>
        </div>

        {/* status */}
        <div>
          <span
            className={`inline-flex items-center gap-2 rounded-full px-3.5 py-1.5 text-sm font-bold ${
              !known ? "bg-white/10 text-white/70" : isOpen ? "bg-[#1E9E52]/20 text-[#7CE0A3]" : "bg-[#F05038]/20 text-[#FFA595]"
            }`}
          >
            <span className="relative flex h-2.5 w-2.5" aria-hidden="true">
              {isOpen && <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#1E9E52] opacity-70" />}
              <span className={`relative inline-flex h-2.5 w-2.5 rounded-full ${!known ? "bg-white/40" : isOpen ? "bg-[#1E9E52]" : "bg-[#F05038]"}`} />
            </span>
            {!known ? "Checking" : isOpen ? "Open now" : "Closed"}
          </span>
          <p className="mt-2 text-sm font-medium text-white/70">{note}</p>
        </div>

        {/* hours + progress */}
        <div>
          <p className="font-display text-lg font-bold tracking-[-0.01em]">
            {fmt(s.open)} <span className="text-white/40">to</span> {fmt(s.close)}
          </p>
          <div className="mt-2 h-1.5 overflow-hidden rounded-full bg-white/10" aria-hidden="true">
            <div className="h-full rounded-full bg-[#F05038] transition-[width] duration-700" style={{ width: `${progress}%` }} />
          </div>
        </div>

        <Arrow className="hidden h-5 w-5 text-[#FFC93C] transition-transform group-hover:translate-x-1.5 md:block" />
        <span className="sr-only">View store details</span>
      </Link>
    </li>
  );
}

export default function StoreBoard() {
  const now = useNow();
  const openCount = now === null ? null : stores.filter((s) => now >= s.open && now < s.close).length;

  return (
    <section className="relative overflow-hidden bg-[#1B2152] text-white">
      <span className="pointer-events-none absolute -left-24 top-0 h-80 w-80 rounded-full bg-[#404898]/50 blur-3xl" aria-hidden="true" />
      <span className="pointer-events-none absolute -right-24 bottom-0 h-72 w-72 rounded-full bg-[#F05038]/20 blur-3xl" aria-hidden="true" />

      <div className="relative mx-auto max-w-6xl px-4 py-20 sm:px-6 md:py-28">
        <Reveal className="mb-10 flex flex-col gap-6 md:mb-14 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="flex items-center gap-3 text-sm font-bold uppercase tracking-[0.2em] text-[#FFC93C]">
              <span className="h-px w-8 bg-current" aria-hidden="true" />
              Live store board
            </p>
            <h2 className="mt-5 max-w-2xl font-display text-4xl font-bold leading-[1.02] tracking-[-0.04em] sm:text-5xl lg:text-6xl">
              Which store is <span className="text-[#FFC93C]">open right now?</span>
            </h2>
          </div>

          <div className="flex items-center gap-4 rounded-2xl bg-white/[0.07] px-5 py-4 ring-1 ring-white/10" aria-live="polite">
            <span className="font-display text-5xl font-extrabold leading-none tracking-[-0.04em] text-[#F05038]">
              {openCount === null ? "-" : openCount}
            </span>
            <span className="text-base font-semibold leading-snug text-white/80">
              of {stores.length} stores
              <br />
              open now
            </span>
          </div>
        </Reveal>

        <Reveal delay={80}>
          <ul className="overflow-hidden rounded-[2rem] border border-white/15 bg-white/[0.04] backdrop-blur-sm [&>li:last-child>a]:border-b-0">
            {stores.map((s, i) => (
              <Row key={s.id} s={s} now={now} i={i} />
            ))}
          </ul>
          <p className="mt-4 text-sm text-white/55">Times shown in India time. Tap a store for its address, map and phone number.</p>
        </Reveal>
      </div>
    </section>
  );
}