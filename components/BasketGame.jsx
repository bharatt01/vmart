"use client";

import { useState } from "react";
import Link from "next/link";
import { Reveal } from "./Motion";

/* Brand colours: red #F05038   blue #404898   ink #1B2152   yellow #FFC93C

   Shopping list builder: tap or drag items to tick them, then copy or share the list
   and visit a store. No quantities, no prices, no orders and no delivery.
   Edit the items below (emoji + name) to match what you stock. */

const FULL = 12; // number of ticked items that counts as a "full list"

const shelves = [
  { name: "Fresh", items: [["🍅", "Tomatoes"], ["🥕", "Carrots"], ["🧅", "Onions"], ["🍌", "Bananas"], ["🍎", "Apples"], ["🥬", "Leafy greens"]] },
  { name: "Dairy & staples", items: [["🥛", "Milk"], ["🥚", "Eggs"], ["🧈", "Butter and ghee"], ["🍚", "Rice"], ["🌾", "Atta"], ["🫘", "Dal"]] },
  { name: "Treats & drinks", items: [["🍪", "Biscuits"], ["🧃", "Juices"], ["🍫", "Chocolates"], ["☕", "Tea and coffee"], ["🍿", "Snacks"], ["🍦", "Ice cream"]] },
  { name: "Home & more", items: [["🧼", "Cleaning"], ["🍽️", "Crockery"], ["🍳", "Cookware"], ["✏️", "Stationery"], ["🧸", "Toys and games"], ["🧻", "Tissues"]] },
];

const levels = [
  { at: 0, label: "Your list is empty", hint: "Tap or drag items to start." },
  { at: 1, label: "Good start", hint: "What else do you need?" },
  { at: 5, label: "Getting there", hint: "Looks like a proper shop now." },
  { at: 9, label: "Weekly shop", hint: "That covers most of the week." },
  { at: FULL, label: "List complete!", hint: "Take it along and visit your nearest store." },
];

function Arrow({ className = "h-5 w-5" }) {
  return (
    <svg viewBox="0 0 24 24" className={`${className} fill-none stroke-current stroke-[2.4]`} aria-hidden="true">
      <path d="M5 12h14M13 6l6 6-6 6" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

export default function BasketGame() {
  const [list, setList] = useState({}); // name -> emoji
  const [pop, setPop] = useState(0);
  const [over, setOver] = useState(false);
  const [copied, setCopied] = useState(false);

  const entries = Object.entries(list);
  const total = entries.length;
  const level = [...levels].reverse().find((l) => total >= l.at);
  const pct = Math.min(100, (total / FULL) * 100);

  const add = (emoji, name) => {
    setList((l) => (l[name] ? l : { ...l, [name]: emoji }));
    setPop((p) => p + 1);
  };
  const remove = (name) =>
    setList((l) => {
      const next = { ...l };
      delete next[name];
      return next;
    });
  const toggle = (emoji, name) => (list[name] ? remove(name) : add(emoji, name));

  const onDrop = (e) => {
    e.preventDefault();
    setOver(false);
    try {
      const { emoji, name } = JSON.parse(e.dataTransfer.getData("text/plain"));
      add(emoji, name);
    } catch {}
  };

  const listText = () =>
    ["My Value Mart shopping list:", ...entries.map(([name]) => `- ${name}`)].join("\n");

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(listText());
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {}
  };

  return (
    <section className="relative overflow-hidden bg-[#FFF8F3] text-[#1B2152]">
      <style>{`
        @keyframes bg-pop { 0% { transform: scale(1); } 40% { transform: scale(1.12) rotate(-3deg); } 100% { transform: scale(1); } }
        .bg-pop { animation: bg-pop .4s ease; }
        @keyframes bg-in { from { opacity: 0; transform: translateY(-14px) scale(.8); } to { opacity: 1; transform: none; } }
        .bg-in { animation: bg-in .3s ease; }
        @media (prefers-reduced-motion: reduce) { .bg-pop, .bg-in { animation: none; } }
      `}</style>

      <span className="pointer-events-none absolute -right-24 top-10 h-72 w-72 rounded-full bg-[#FFC93C]/30 blur-3xl" aria-hidden="true" />

      <div className="relative mx-auto max-w-6xl px-4 py-20 sm:px-6 md:py-28">
        <Reveal className="mb-12 max-w-2xl md:mb-14">
          <p className="flex items-center gap-3 text-sm font-bold uppercase tracking-[0.2em] text-[#CF3520]">
            <span className="h-px w-8 bg-current" aria-hidden="true" />
            Shopping list
          </p>
          <h2 className="mt-5 font-display text-4xl font-bold leading-[1.02] tracking-[-0.04em] sm:text-5xl lg:text-6xl">
            Plan your list,{" "}
            <span className="bg-[linear-gradient(transparent_62%,#FFC93C_62%)] px-1">then visit us.</span>
          </h2>
          <p className="mt-5 max-w-lg text-lg leading-relaxed text-[#1B2152]/75">
            Tap or drag what you need to build a quick shopping list. Take it with you when you visit your
            nearest Value Mart.
          </p>
        </Reveal>

        <div className="grid gap-8 lg:grid-cols-12 lg:items-start lg:gap-10">
          {/* shelves */}
          <div className="space-y-6 lg:col-span-7">
            {shelves.map((shelf) => (
              <Reveal key={shelf.name}>
                <div>
                  <p className="mb-3 flex items-center gap-3 text-sm font-bold uppercase tracking-[0.18em] text-[#1B2152]/60">
                    {shelf.name}
                    <span className="h-px flex-1 bg-[#1B2152]/10" aria-hidden="true" />
                  </p>
                  <ul className="grid grid-cols-3 gap-3 sm:grid-cols-6 lg:grid-cols-3 xl:grid-cols-6">
                    {shelf.items.map(([emoji, name]) => {
                      const on = Boolean(list[name]);
                      return (
                        <li key={name}>
                          <button
                            type="button"
                            draggable
                            onDragStart={(e) => e.dataTransfer.setData("text/plain", JSON.stringify({ emoji, name }))}
                            onClick={() => toggle(emoji, name)}
                            aria-pressed={on}
                            aria-label={`${name}, ${on ? "on your list" : "not on your list"}`}
                            className={`group relative flex w-full flex-col items-center gap-1 rounded-2xl border-2 px-2 py-4 text-center transition active:scale-95 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1B2152] ${
                              on
                                ? "border-[#1B2152] bg-[#FFE9A8] shadow-[3px_4px_0_0_#1B2152]"
                                : "border-[#1B2152]/10 bg-white hover:-translate-y-1 hover:border-[#1B2152]/40 hover:shadow-lg"
                            }`}
                          >
                            <span className="text-4xl transition-transform group-hover:scale-110 sm:text-5xl" aria-hidden="true">{emoji}</span>
                            <span className="text-sm font-semibold leading-tight">{name}</span>
                            {on && (
                              <span className="absolute -right-2 -top-2 grid h-7 w-7 place-items-center rounded-full bg-[#F05038] ring-2 ring-white" aria-hidden="true">
                                <svg viewBox="0 0 24 24" className="h-4 w-4 fill-none stroke-[#1B2152] stroke-[3.5]">
                                  <path d="M5 12.5l4.5 4.5L19 7.5" strokeLinecap="round" strokeLinejoin="round" />
                                </svg>
                              </span>
                            )}
                          </button>
                        </li>
                      );
                    })}
                  </ul>
                </div>
              </Reveal>
            ))}
          </div>

          {/* list panel */}
          <div className="lg:sticky lg:top-32 lg:col-span-5">
            <div
              onDragOver={(e) => { e.preventDefault(); setOver(true); }}
              onDragLeave={() => setOver(false)}
              onDrop={onDrop}
              className={`overflow-hidden rounded-[2rem] bg-white shadow-2xl shadow-[#1B2152]/10 ring-2 transition ${
                over ? "ring-[#F05038]" : "ring-[#1B2152]/10"
              }`}
            >
              <div className="relative bg-[#1B2152] px-6 py-6 text-white">
                <span className="absolute right-0 top-6 h-2.5 w-14 bg-[#F05038]" aria-hidden="true" />
                <div className="flex items-center gap-4">
                  <span key={pop} className={`text-5xl ${pop ? "bg-pop" : ""}`} aria-hidden="true">🧺</span>
                  <div>
                    <p className="font-display text-2xl font-bold leading-tight tracking-[-0.02em]" aria-live="polite">{level.label}</p>
                    <p className="text-sm text-white/70">{level.hint}</p>
                  </div>
                </div>

                <div className="mt-5 h-2.5 overflow-hidden rounded-full bg-white/15" aria-hidden="true">
                  <div className="h-full rounded-full bg-[#FFC93C] transition-[width] duration-500" style={{ width: `${pct}%` }} />
                </div>
                <div className="mt-2 flex justify-between text-xs font-semibold text-white/60">
                  <span>{total} {total === 1 ? "item" : "items"} on your list</span>
                </div>
              </div>

              <div className="px-6 py-5">
                {total === 0 ? (
                  <div className="grid min-h-[11rem] place-items-center rounded-2xl border-2 border-dashed border-[#1B2152]/20 px-4 text-center">
                    <p className="text-base font-medium text-[#1B2152]/55">
                      Drop items here
                      <br />
                      <span className="text-sm">or just tap them on the shelves</span>
                    </p>
                  </div>
                ) : (
                  <ul className="max-h-72 space-y-2 overflow-y-auto pr-1">
                    {entries.map(([name, emoji]) => (
                      <li key={name} className="bg-in flex items-center gap-3 rounded-xl bg-[#FFF8F3] px-3 py-2">
                        <span className="text-2xl" aria-hidden="true">{emoji}</span>
                        <span className="flex-1 text-base font-semibold">{name}</span>
                        <button
                          type="button"
                          onClick={() => remove(name)}
                          aria-label={`Remove ${name} from your list`}
                          className="grid h-8 w-8 place-items-center rounded-lg border border-[#1B2152]/25 text-lg font-bold leading-none hover:bg-[#FFC93C] focus-visible:outline-2 focus-visible:outline-[#1B2152]"
                        >
                          ×
                        </button>
                      </li>
                    ))}
                  </ul>
                )}

                <div className="mt-5 flex flex-col gap-3 sm:flex-row">
                  <button
                    type="button"
                    onClick={copy}
                    disabled={total === 0}
                    className="inline-flex min-h-12 flex-1 items-center justify-center rounded-full bg-[#F05038] px-6 text-base font-bold text-[#1B2152] transition-colors enabled:hover:bg-[#1B2152] enabled:hover:text-white disabled:opacity-40 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#1B2152]"
                  >
                    {copied ? "Copied!" : "Copy my list"}
                  </button>
                  <a
                    href={total ? `https://wa.me/?text=${encodeURIComponent(listText())}` : undefined}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-disabled={total === 0}
                    className={`inline-flex min-h-12 items-center justify-center rounded-full border border-[#1B2152]/25 px-5 text-base font-bold transition-colors focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#1B2152] ${
                      total ? "hover:border-[#1B2152]" : "pointer-events-none opacity-40"
                    }`}
                  >
                    Share list
                  </a>
                </div>

                <Link
                  href="/visit-us"
                  className="mt-5 inline-flex items-center gap-2 font-bold text-[#404898] hover:text-[#F05038] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#1B2152]"
                >
                  Find your nearest store
                  <Arrow className="h-4 w-4" />
                </Link>

                {total > 0 && (
                  <button
                    type="button"
                    onClick={() => setList({})}
                    className="mt-3 block text-sm font-semibold text-[#1B2152]/55 underline underline-offset-4 hover:text-[#F05038]"
                  >
                    Clear my list
                  </button>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}