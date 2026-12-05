"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";

/* Brand colours sampled from the logo
   red   #F05038   blue  #404898   ink  #1B2152   mist  #F2F3FA   price  #CF3520 */

const HERO_SRC = "/herobanner.png";
const HERO_ALT = "Fresh vegetables and fruit arranged on a grocery shelf";
const HERO_VIDEO = "/herovideo.mp4";

/* The ids must match the ids on the Visit Us / Contact pages (main, store-2, store-3, store-4).
   open / close are 24h hours in IST (21.5 = 9:30 pm). */
const stores = [
  { id: "main",    name: "Value Mart Sector 82", area: "Sector 82", open: 8, close: 22,   phone: "918447071001" },
  { id: "store-2", name: "Value Mart Sector 77", area: "Sector 77", open: 8, close: 22.5,   phone: "918447071001" },
  { id: "store-3", name: "Value Mart Sector 88", area: "Sector 88", open: 8, close: 22, phone: "918447071001" },
  { id: "store-4", name: "Value Mart Sector 70", area: "Sector 70", open: 8, close: 22.5, phone: "918447071001" },
];

function fmt(h) {
  const hour = Math.floor(h);
  const min = Math.round((h - hour) * 60);
  const suffix = hour >= 12 ? "pm" : "am";
  const h12 = hour % 12 === 0 ? 12 : hour % 12;
  return min === 0 ? `${h12} ${suffix}` : `${h12}:${String(min).padStart(2, "0")} ${suffix}`;
}

function useStatus(open, close) {
  const [isOpen, setIsOpen] = useState(null);
  useEffect(() => {
    const compute = () => {
      const parts = new Intl.DateTimeFormat("en-GB", {
        hour: "numeric",
        minute: "numeric",
        hourCycle: "h23",
        timeZone: "Asia/Kolkata",
      }).formatToParts(new Date());
      const h = Number(parts.find((p) => p.type === "hour").value) % 24;
      const m = Number(parts.find((p) => p.type === "minute").value);
      const now = h + m / 60;
      setIsOpen(now >= open && now < close);
    };
    compute();
    const t = setInterval(compute, 60000);
    return () => clearInterval(t);
  }, [open, close]);
  return isOpen;
}

const focusDark =
  "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#404898]";
const focusLight =
  "focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white";

/* One store card. Clicking it opens the Contact page with that store selected. */
function StoreLink({ s, index }) {
  const isOpen = useStatus(s.open, s.close);
  return (
    <Link
      href={`/contact?store=${s.id}#stores`}
      className={`group flex flex-col rounded-2xl border-2 border-[#E3E6F4] bg-[#F7F8FD] p-4 transition hover:-translate-y-1 hover:border-[#404898] hover:bg-white hover:shadow-lg sm:p-5 ${focusDark}`}
    >
      <div className="flex items-center justify-between">
        <span className="grid h-10 w-10 place-items-center rounded-full bg-[#404898] font-display text-lg font-bold text-white">
          {index + 1}
        </span>
        <span
          className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-xs font-bold sm:text-sm ${
            isOpen === null
              ? "bg-[#1B2152]/10 text-[#1B2152]/60"
              : isOpen
              ? "bg-[#E4F5EA] text-[#14532D]"
              : "bg-[#FDE8E5] text-[#7A1F12]"
          }`}
        >
          <span
            className={`h-2 w-2 rounded-full ${
              isOpen === null ? "bg-[#1B2152]/30" : isOpen ? "bg-[#1E9E52]" : "bg-[#CF3520]"
            }`}
            aria-hidden="true"
          />
          {isOpen === null ? "Timings" : isOpen ? "Open" : "Closed"}
        </span>
      </div>

      <p className="mt-4 font-display text-xl font-bold leading-tight tracking-[-0.02em] sm:text-2xl">{s.name}</p>
      <p className="mt-0.5 text-base text-[#1B2152]/70">{s.area}, Faridabad</p>
      <p className="mt-2 text-sm font-medium text-[#1B2152]/70">
        {fmt(s.open)} to {fmt(s.close)}
      </p>

      <span className="mt-4 inline-flex items-center gap-1.5 border-t border-[#1B2152]/10 pt-3 text-base font-bold text-[#404898] sm:mt-auto">
        Contact store
        <svg
          viewBox="0 0 24 24"
          className="h-4 w-4 fill-none stroke-current stroke-2 transition-transform group-hover:translate-x-1"
          aria-hidden="true"
        >
          <path d="M5 12h14M13 6l6 6-6 6" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      </span>
    </Link>
  );
}

export default function HeroBanner() {
  const [imgFailed, setImgFailed] = useState(false);
  const [videoFailed, setVideoFailed] = useState(false);

  const whatsapp = `https://wa.me/${stores[0].phone}?text=${encodeURIComponent(
    "Hi, I have a question about Value Mart."
  )}`;

  return (
    <section className="bg-[#F2F3FA] text-[#1B2152]">
      {/* ------------------------------ Banner ------------------------------ */}
      <div className="relative isolate min-h-[24rem] overflow-hidden bg-[#404898] md:min-h-[28rem]">
        {!videoFailed ? (
          <video
            className="absolute inset-0 -z-20 h-full w-full object-cover object-[70%_30%] md:object-[center_30%]"
            autoPlay
            muted
            loop
            playsInline
            preload="metadata"
            poster={HERO_SRC}
            aria-hidden="true"
          >
            <source src={HERO_VIDEO} type="video/mp4" onError={() => setVideoFailed(true)} />
          </video>
        ) : (
          !imgFailed && (
            <Image
              src={HERO_SRC}
              alt={HERO_ALT}
              fill
              priority
              sizes="100vw"
              className="-z-20 object-cover object-[70%_center] md:object-center"
              onError={() => setImgFailed(true)}
            />
          )
        )}

        {/* Light overall tint */}
        <div className="absolute inset-0 -z-10 bg-[#1B2152]/20" aria-hidden="true" />

        {/* Stronger fade behind the text only */}
        <div
          className="absolute inset-0 -z-10 bg-gradient-to-b from-[#1B2152]/60 via-[#1B2152]/30 to-[#1B2152]/10 md:bg-gradient-to-r md:from-[#1B2152]/75 md:via-[#1B2152]/35 md:to-transparent"
          aria-hidden="true"
        />

        <div className="mx-auto flex min-h-[inherit] max-w-6xl flex-col justify-center px-4 pb-28 pt-14 sm:px-6 md:pb-32">
          <div className="max-w-xl">
            <h1 className="font-display text-7xl font-bold leading-[1.02] tracking-[-0.035em] text-white [text-shadow:0_2px_16px_rgba(0,0,0,0.45)]">
              Fresh groceries, fair prices, every day.
            </h1>

            <p className="mt-5 max-w-md text-lg leading-relaxed text-white [text-shadow:0_1px_10px_rgba(0,0,0,0.5)]">
              Walk in, pick what you need and pay the price on the shelf.
            </p>
          </div>
        </div>
      </div>

      {/* ------------------------- Store bar (overlaps banner) ------------------------- */}
      <div id="stores" className="relative z-20 mx-auto -mt-12 max-w-6xl px-4 pb-10 sm:-mt-16 sm:px-6">
        <div className="rounded-3xl bg-white p-5 shadow-xl shadow-[#1B2152]/15 sm:p-8">
          <div>
            <h2 className="font-display text-2xl font-bold tracking-[-0.03em] sm:text-3xl">
              Find your nearest store
            </h2>
            <p className="mt-1 text-base text-[#1B2152]/70">
              Tap a store to see its contact details and timings.
            </p>
          </div>

          <nav aria-label="Our stores" className="mt-6 grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-4">
            {stores.map((s, i) => (
              <StoreLink key={s.id} s={s} index={i} />
            ))}
          </nav>
        </div>
      </div>

      {/* ------------------------- WhatsApp button ------------------------- */}
      <a
        href={whatsapp}
        target="_blank"
        rel="noopener noreferrer"
        className={`fixed bottom-5 right-5 z-50 inline-flex min-h-12 items-center gap-2 rounded-full bg-[#12805C] px-5 text-base font-bold text-white shadow-lg transition hover:-translate-y-0.5 ${focusLight}`}
      >
        <svg viewBox="0 0 24 24" className="h-5 w-5 fill-current" aria-hidden="true">
          <path d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2Zm5.2 14.1c-.2.6-1.2 1.2-1.7 1.2-.5.1-1 .2-3.3-.7-2.8-1.2-4.6-4-4.7-4.2-.1-.2-1.1-1.5-1.1-2.8s.7-2 1-2.3c.2-.3.5-.3.7-.3h.5c.2 0 .4 0 .6.5l.8 2c.1.2.1.3 0 .5l-.3.4-.4.4c-.1.2-.3.3-.1.6.2.3.8 1.3 1.7 2.1 1.1 1 2 1.3 2.3 1.4.3.1.4.1.6-.1l.8-1c.2-.3.4-.2.6-.1l1.9.9c.3.1.5.2.5.3.1.2.1.8-.1 1.2Z" />
        </svg>
        Order on WhatsApp
      </a>
    </section>
  );
}