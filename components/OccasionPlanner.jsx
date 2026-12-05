"use client";

import { useState } from "react";
import { Reveal } from "./Motion";

/* Brand colours: red #F05038   blue #404898   ink #1B2152   yellow #FFC93C

   "Shop by occasion": pick an occasion, tick what you need, send the list on WhatsApp.
   No prices anywhere. Edit the occasions and items below to match what you stock. */

const WHATSAPP = "918447071001"; // country code + number, no + or spaces

const occasions = [
  {
    name: "Birthday party",
    line: "Snacks, sweets and everything to set the table.",
    items: ["Chips and namkeen", "Cold drinks and juices", "Chocolates and sweets", "Ice cream tubs", "Paper plates and cups", "Napkins and tissues", "Disposable glasses", "Return gifts", "Board games", "Balloons and party items"],
  },
  {
    name: "Festival",
    line: "Pooja, mithai and gifting, all in one trip.",
    items: ["Dry fruits", "Ghee and oils", "Mithai boxes", "Gift packs", "Atta, sooji and besan", "Sugar and jaggery", "Pooja items", "Steel thali sets", "Serving bowls", "Cleaning supplies"],
  },
  {
    name: "New kitchen",
    line: "Set up a kitchen from the first pan to the last spoon.",
    items: ["Pressure cooker", "Kadhai and tawa", "Frying pan and saucepan", "Containers and masala dabba", "Dinner set", "Cups and glasses", "Ladles and spatulas", "Knives and chopping board", "Dishwash and sponges", "Basic spices and staples"],
  },
  {
    name: "Back to school",
    line: "Notebooks, pens and lunch boxes sorted.",
    items: ["Notebooks and registers", "Pens and pencils", "Geometry box", "Files and folders", "Art and craft supplies", "Lunch box", "Water bottle", "Snacks for tiffin", "Chart paper", "Glue, tape and scissors"],
  },
  {
    name: "Guests at home",
    line: "Be ready when someone drops by.",
    items: ["Tea and coffee", "Biscuits and namkeen", "Fresh fruit", "Paneer and dairy", "Cold drinks", "Cup and saucer sets", "Serving trays", "Tissues and napkins", "Sweets", "Ice cream"],
  },
];

function Arrow({ className = "h-5 w-5" }) {
  return (
    <svg viewBox="0 0 24 24" className={`${className} fill-none stroke-current stroke-[2.4]`} aria-hidden="true">
      <path d="M5 12h14M13 6l6 6-6 6" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

export default function OccasionPlanner() {
  const [active, setActive] = useState(0);
  const [off, setOff] = useState({}); // keys of unticked items: "occasionIndex:item"
  const [copied, setCopied] = useState(false);

  const occ = occasions[active];
  const isOn = (item) => !off[`${active}:${item}`];
  const toggle = (item) => setOff((o) => ({ ...o, [`${active}:${item}`]: !o[`${active}:${item}`] }));
  const chosen = occ.items.filter(isOn);

  const setAll = (value) =>
    setOff((o) => {
      const next = { ...o };
      occ.items.forEach((it) => (next[`${active}:${it}`] = !value));
      return next;
    });

  const listText = () =>
    [`Hi Value Mart, my list for: ${occ.name}`, ...chosen.map((it) => `- ${it}`), "", "Please let me know what is available."].join("\n");

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(listText());
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {}
  };

  return (
    <section className="relative overflow-hidden bg-[#FFF8F3] text-[#1B2152]">
      <span className="pointer-events-none absolute -left-24 top-10 h-72 w-72 rounded-full bg-[#FFC93C]/30 blur-3xl" aria-hidden="true" />

      <div className="relative mx-auto grid max-w-6xl gap-10 px-4 py-20 sm:px-6 md:py-28 lg:grid-cols-12 lg:gap-14">
        {/* left: heading and occasion picker */}
        <div className="lg:col-span-5">
          <Reveal>
            <p className="flex items-center gap-3 text-sm font-bold uppercase tracking-[0.2em] text-[#CF3520]">
              <span className="h-px w-8 bg-current" aria-hidden="true" />
              Plan your trip
            </p>
            <h2 className="mt-5 font-display text-4xl font-bold leading-[1.02] tracking-[-0.04em] sm:text-5xl lg:text-6xl">
              What are you{" "}
              <span className="bg-[linear-gradient(transparent_62%,#FFC93C_62%)] px-1">shopping for?</span>
            </h2>
            <p className="mt-5 max-w-sm text-lg leading-relaxed text-[#1B2152]/75">
              Pick an occasion and get a ready checklist. Tick what you need and send it to us on WhatsApp.
            </p>
          </Reveal>

          <div role="radiogroup" aria-label="Choose an occasion" className="mt-8 flex flex-wrap gap-2.5 lg:flex-col lg:gap-3">
            {occasions.map((o, i) => {
              const on = i === active;
              return (
                <button
                  key={o.name}
                  type="button"
                  role="radio"
                  aria-checked={on}
                  onClick={() => setActive(i)}
                  className={`group flex min-h-12 items-center justify-between gap-4 rounded-full border-2 px-5 py-2.5 text-left font-display text-lg font-bold tracking-[-0.02em] transition focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#1B2152] lg:rounded-2xl lg:py-3.5 ${
                    on
                      ? "border-[#1B2152] bg-[#1B2152] text-white shadow-[4px_5px_0_0_#F05038]"
                      : "border-[#1B2152]/15 bg-white hover:border-[#1B2152]/40"
                  }`}
                >
                  <span className="flex items-center gap-3">
                    <span className={`text-sm ${on ? "text-[#FFC93C]" : "text-[#CF3520]"}`}>{String(i + 1).padStart(2, "0")}</span>
                    {o.name}
                  </span>
                  <Arrow className={`hidden h-4 w-4 transition-transform lg:block ${on ? "translate-x-0 text-[#FFC93C]" : "-translate-x-1 opacity-0 group-hover:translate-x-0 group-hover:opacity-100"}`} />
                </button>
              );
            })}
          </div>
        </div>

        {/* right: checklist */}
        <Reveal delay={100} className="lg:col-span-7">
          <div className="overflow-hidden rounded-[2rem] bg-white shadow-2xl shadow-[#1B2152]/10 ring-1 ring-[#1B2152]/10">
            <div className="relative bg-[#1B2152] px-6 py-6 text-white sm:px-8">
              <span className="absolute right-0 top-6 h-2.5 w-14 bg-[#F05038]" aria-hidden="true" />
              <p className="text-sm font-bold uppercase tracking-[0.18em] text-[#FFC93C]">Your checklist</p>
              <h3 className="mt-1 font-display text-3xl font-bold tracking-[-0.03em]">{occ.name}</h3>
              <p className="mt-1 text-base text-white/75">{occ.line}</p>
            </div>

            <div className="px-6 py-6 sm:px-8">
              <div className="mb-4 flex items-center justify-between gap-3 text-sm font-semibold">
                <span className="text-[#1B2152]/70">
                  {chosen.length} of {occ.items.length} selected
                </span>
                <span className="flex gap-4">
                  <button type="button" onClick={() => setAll(true)} className="text-[#404898] underline underline-offset-4 hover:text-[#F05038]">
                    Select all
                  </button>
                  <button type="button" onClick={() => setAll(false)} className="text-[#1B2152]/60 underline underline-offset-4 hover:text-[#F05038]">
                    Clear
                  </button>
                </span>
              </div>

              <div className="mb-5 h-1.5 overflow-hidden rounded-full bg-[#EEF0FA]" aria-hidden="true">
                <div className="h-full rounded-full bg-[#F05038] transition-[width] duration-300" style={{ width: `${(chosen.length / occ.items.length) * 100}%` }} />
              </div>

              <ul className="grid gap-2.5 sm:grid-cols-2">
                {occ.items.map((it) => {
                  const on = isOn(it);
                  return (
                    <li key={it}>
                      <label
                        className={`flex min-h-12 cursor-pointer items-center gap-3 rounded-xl border px-4 py-2.5 text-base font-medium transition has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-offset-2 has-[:focus-visible]:outline-[#1B2152] ${
                          on ? "border-[#1B2152]/25 bg-[#FFF8F3]" : "border-[#1B2152]/10 bg-white text-[#1B2152]/50"
                        }`}
                      >
                        <input type="checkbox" checked={on} onChange={() => toggle(it)} className="peer sr-only" />
                        <span
                          className={`grid h-6 w-6 shrink-0 place-items-center rounded-md border-2 transition ${
                            on ? "border-[#F05038] bg-[#F05038]" : "border-[#1B2152]/25 bg-white"
                          }`}
                          aria-hidden="true"
                        >
                          {on && (
                            <svg viewBox="0 0 24 24" className="h-4 w-4 fill-none stroke-[#1B2152] stroke-[3.5]">
                              <path d="M5 12.5l4.5 4.5L19 7.5" strokeLinecap="round" strokeLinejoin="round" />
                            </svg>
                          )}
                        </span>
                        <span className={on ? "" : "line-through"}>{it}</span>
                      </label>
                    </li>
                  );
                })}
              </ul>

              <div className="mt-7 flex flex-col gap-3 sm:flex-row">
                <a
                  href={chosen.length ? `https://wa.me/${WHATSAPP}?text=${encodeURIComponent(listText())}` : undefined}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-disabled={chosen.length === 0}
                  className={`inline-flex min-h-12 flex-1 items-center justify-center gap-2 rounded-full bg-[#F05038] px-6 text-base font-bold text-[#1B2152] transition-colors focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#1B2152] ${
                    chosen.length ? "hover:bg-[#1B2152] hover:text-white" : "pointer-events-none opacity-40"
                  }`}
                >
                  Send list on WhatsApp
                  <Arrow />
                </a>
                <button
                  type="button"
                  onClick={copy}
                  disabled={chosen.length === 0}
                  className="inline-flex min-h-12 items-center justify-center rounded-full border border-[#1B2152]/25 px-6 text-base font-bold transition-colors enabled:hover:border-[#1B2152] disabled:opacity-40 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#1B2152]"
                >
                  {copied ? "Copied!" : "Copy list"}
                </button>
              </div>
              <p className="mt-4 text-sm text-[#1B2152]/55">We will reply with what is in stock at your nearest store.</p>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}