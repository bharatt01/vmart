"use client";

import { useRef, useState } from "react";
import Image from "next/image";
import { Reveal } from "./Motion";

/* Brand colours sampled from the logo
   red #F05038   blue #404898   ink #1B2152

   ONE-SCREEN LAYOUT
   On desktop the whole component is sized to the height of the browser window.
   If your site has a fixed header, set its height once, for example in globals.css:
     :root { --header-h: 4.5rem; }

   IMAGES
   Each department has an `images` list (up to 8 are shown, in 4 x 2 on desktop).
   Put the files in /public/departments/ and use the same names below.
   If a file is missing, a plain placeholder tile is shown instead of a broken image. */

const pics = (slug, n = 8) =>
  Array.from({ length: n }, (_, i) => `/departments/${slug}-${i + 1}.webp`);

export const departments = [
  {
    name: "Fruits & Vegetables",
    short: "Fruits & Veg",
    tagline: "From the everyday onion to the first mangoes of the season, all on one bright, cool aisle.",
    highlights: ["Fresh stock through the day", "Sorted by hand, not by hurry", "Cut and packed fruit ready to go"],
    images: pics("fruits-veg"),
  },
  {
    name: "Dairy & Eggs",
    short: "Dairy & Eggs",
    tagline: "Everything for the breakfast table and the evening chai, kept properly chilled.",
    highlights: ["Cold chain from shelf to cart", "Expiry dates checked daily", "Tray packs for big families"],
    images: pics("dairy-eggs"),
  },
  {
    name: "Atta, Rice & Dal",
    short: "Atta, Rice, Dal",
    tagline: "The monthly staples, in sizes from a small pack to a full family sack.",
    highlights: ["Small packs to 25 kg sacks", "Monthly list friendly", "Clearly labelled by size and grade"],
    images: pics("atta-rice-dal"),
  },
  {
    name: "Spices & Masalas",
    short: "Spices",
    tagline: "Whole, ground and blended, so the kitchen smells right from the first tadka.",
    highlights: ["Fresh packs, tight seals", "Trusted national and local brands", "Everything for a full tadka"],
    images: pics("spices"),
  },
  {
    name: "Snacks & Beverages",
    short: "Snacks & Drinks",
    tagline: "Tea-time, movie night or a gift for the kids, there is an aisle for it.",
    highlights: ["Festival gift packs in season", "Family-size and single-serve", "Cold drinks from the chiller"],
    images: pics("snacks"),
  },
  {
    name: "Frozen & Ready to Eat",
    short: "Frozen",
    tagline: "Dinner in ten minutes, without giving up on taste.",
    highlights: ["Deep freezers kept at the right chill", "Quick fixes for busy evenings", "Ice cream tubs for every size"],
    images: pics("frozen"),
  },
  {
    name: "Household & Care",
    short: "Household",
    tagline: "The cleaning, bathing and baby-care shelves that keep the whole house running.",
    highlights: ["Bulk packs for bigger savings", "Everything for baby in one place", "Refills and value combos"],
    images: pics("household"),
  },
  {
    name: "Crockery",
    short: "Crockery",
    tagline: "Plates, cups and glasses for everyday meals and for when guests arrive.",
    highlights: ["Single pieces and full sets", "Gift-ready sets for occasions", "Everyday and party ranges"],
    images: pics("crockery"),
  },
  {
    name: "Utensils",
    short: "Utensils",
    tagline: "Cookware, storage and tools for a kitchen that works hard every day.",
    highlights: ["Steel, non-stick and cast iron", "Everyday tools in all sizes", "Useful gifts for new homes"],
    images: pics("utensils"),
  },
  {
    name: "Stationery",
    short: "Stationery",
    tagline: "School, college and office essentials, from the first pencil to the last file.",
    highlights: ["Back-to-school lists made easy", "Single items or full packs", "Art supplies for every age"],
    images: pics("stationery"),
  },
  {
    name: "Games & Toys",
    short: "Games & Toys",
    tagline: "Indoor games, puzzles and toys for the kids, the family and the long holidays.",
    highlights: ["Gifts for every age", "Games the whole family can play", "Festival and birthday picks"],
    images: pics("games-toys"),
  },
];

/* Panel colours, chosen so white text stays readable */
const fills = ["#404898", "#CF3520", "#2E357F", "#1B2152"];

/* How many images each aisle shows (4 x 2 on desktop) */
const MAX_IMAGES = 8;

const numberWords = ["Zero", "One", "Two", "Three", "Four", "Five", "Six", "Seven", "Eight", "Nine", "Ten", "Eleven", "Twelve"];

/* One image tile. Falls back to a plain placeholder if the file is missing. */
function Tile({ src, alt }) {
  const [failed, setFailed] = useState(false);

  return (
    <div className="relative aspect-square min-h-0 overflow-hidden rounded-2xl bg-[#EEF0FA] ring-1 ring-[#1B2152]/10 lg:aspect-auto">
      {src && !failed ? (
        <Image
          src={src}
          alt={alt}
          fill
          sizes="(min-width: 1024px) 18vw, (min-width: 640px) 22vw, 46vw"
          className="object-cover motion-safe:transition-transform motion-safe:duration-500 hover:scale-105"
          onError={() => setFailed(true)}
        />
      ) : (
        <div className="absolute inset-0 grid place-items-center" aria-hidden="true">
          <svg viewBox="0 0 24 24" className="h-8 w-8 fill-none stroke-[#404898]/35 stroke-[1.6]">
            <rect x="3" y="4" width="18" height="16" rx="3" />
            <circle cx="9" cy="10" r="1.8" />
            <path d="M4 18l5-5 4 4 3-3 4 4" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </div>
      )}
    </div>
  );
}

function Panel({ d, i }) {
  const num = String(i + 1).padStart(2, "0");
  const fill = fills[i % fills.length];
  const images = (d.images || []).slice(0, MAX_IMAGES);
  const tiles = Array.from({ length: MAX_IMAGES }, (_, k) => images[k] || null);

  return (
    <div className="mt-6 grid gap-4 motion-safe:animate-[aisleIn_.45s_ease] lg:mt-7 lg:min-h-0 lg:flex-1 lg:grid-cols-12 lg:gap-5">
      {/* ------------ aisle card: name, story, highlights ------------ */}
      <div
        className="relative flex flex-col justify-between overflow-hidden rounded-[1.75rem] p-6 text-white sm:p-7 lg:col-span-4 lg:min-h-0 lg:rounded-[2rem]"
        style={{ backgroundColor: fill }}
      >
        {d.image ? (
          <>
            <Image src={d.image} alt="" fill sizes="(min-width: 1024px) 33vw, 100vw" className="object-cover" />
            <div className="absolute inset-0 bg-gradient-to-t from-[#1B2152]/95 via-[#1B2152]/55 to-[#1B2152]/20" aria-hidden="true" />
          </>
        ) : (
          <span
            className="pointer-events-none absolute -bottom-10 -right-4 select-none font-display text-[12rem] font-bold leading-none tracking-[-0.06em] text-white/[0.13]"
            aria-hidden="true"
          >
            {num}
          </span>
        )}

        {/* red ribbon tab, a nod to the logo */}
        <div className="absolute left-0 top-6 z-10 h-2.5 w-16 bg-[#F05038]" aria-hidden="true" />

        <div className="relative pt-5">
          <p className="text-base font-semibold text-white/80">Aisle {num}</p>
          <h3 className="mt-1 font-display text-3xl font-bold leading-[1.02] tracking-[-0.035em] sm:text-4xl">{d.name}</h3>
          <p className="mt-3 text-base leading-relaxed text-white/90 sm:text-lg">{d.tagline}</p>
        </div>

        <ul className="relative mt-5 hidden space-y-2 lg:block">
          {d.highlights.map((h) => (
            <li key={h} className="flex items-start gap-2.5 text-base leading-snug text-white/95">
              <svg viewBox="0 0 24 24" className="mt-0.5 h-5 w-5 shrink-0 fill-none stroke-[#F5826F] stroke-[3]" aria-hidden="true">
                <path d="M5 12.5l4.5 4.5L19 7.5" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
              {h}
            </li>
          ))}
        </ul>
      </div>

      {/* ------------ images only: 2 columns on phones, 4 x 2 on larger screens ------------ */}
      <div className="grid grid-cols-2 gap-3 sm:grid-cols-4 lg:col-span-8 lg:min-h-0 lg:grid-rows-2">
        {tiles.map((src, k) => (
          <Tile key={k} src={src} alt={`${d.name} ${k + 1}`} />
        ))}
      </div>
    </div>
  );
}

export default function DepartmentsAisles({ heading = true }) {
  const [active, setActive] = useState(0);
  const refs = useRef([]);
  const count = departments.length;
  const last = count - 1;

  function onKeyDown(e, i) {
    let next = null;
    if (e.key === "ArrowRight") next = i === last ? 0 : i + 1;
    if (e.key === "ArrowLeft") next = i === 0 ? last : i - 1;
    if (e.key === "Home") next = 0;
    if (e.key === "End") next = last;
    if (next === null) return;
    e.preventDefault();
    setActive(next);
    refs.current[next]?.focus();
    refs.current[next]?.scrollIntoView({ behavior: "smooth", inline: "center", block: "nearest" });
  }

  return (
    <section className="bg-[#FFF8F3] text-[#1B2152]">
      {/* On desktop this box is exactly one screen tall (minus your header), so nothing needs scrolling. */}
      <div className="mx-auto flex max-w-6xl flex-col px-4 py-8 sm:px-6 lg:h-[calc(100svh-var(--header-h,4.5rem))] lg:min-h-[40rem] lg:py-7">
        {heading && (
          <Reveal className="mb-6 flex flex-col gap-2 lg:mb-7 lg:flex-row lg:items-end lg:justify-between">
            <h2 className="font-display text-3xl font-bold leading-[1.02] tracking-[-0.035em] sm:text-4xl lg:text-5xl">
              {numberWords[count] || count} aisles. Your whole list.
            </h2>
            <p className="max-w-xs text-base leading-relaxed text-[#1B2152]/75 lg:pb-1 lg:text-lg">
              Follow the signs to the aisle you need.
            </p>
          </Reveal>
        )}

        {/* ------------ aisle signs ------------ */}
        <div className="-mx-4 shrink-0 overflow-x-auto px-4 pb-2 [scrollbar-width:thin] sm:-mx-6 sm:px-6 lg:mx-0 lg:overflow-visible lg:px-0 lg:pb-0">
          <div
            role="tablist"
            aria-label="Store departments"
            className="relative flex min-w-max gap-2 pt-5 lg:grid lg:min-w-0 lg:grid-cols-6 lg:gap-2.5 lg:pt-0"
          >
            {/* the rail the signs hang from (phones only) */}
            <div className="absolute inset-x-0 top-0 h-1.5 rounded-full bg-[#1B2152] lg:hidden" aria-hidden="true" />

            {departments.map((d, i) => {
              const isActive = i === active;
              return (
                <button
                  key={d.name}
                  ref={(el) => (refs.current[i] = el)}
                  type="button"
                  role="tab"
                  id={`aisle-tab-${i}`}
                  aria-selected={isActive}
                  aria-controls="aisle-panel"
                  tabIndex={isActive ? 0 : -1}
                  onClick={() => setActive(i)}
                  onKeyDown={(e) => onKeyDown(e, i)}
                  className="group relative w-32 shrink-0 text-left focus-visible:outline-none lg:w-auto"
                >
                  {/* the two strings (phones only) */}
                  <span className="absolute -top-5 left-4 h-5 w-0.5 bg-[#1B2152]/50 lg:hidden" aria-hidden="true" />
                  <span className="absolute -top-5 right-4 h-5 w-0.5 bg-[#1B2152]/50 lg:hidden" aria-hidden="true" />

                  <span
                    className={`relative flex h-full min-h-[4.25rem] flex-col justify-between rounded-xl border-2 px-3 py-2.5 motion-safe:transition-all motion-safe:duration-300 group-focus-visible:outline-2 group-focus-visible:outline-offset-4 group-focus-visible:outline-[#1B2152] lg:min-h-0 lg:flex-row lg:items-center lg:justify-start lg:gap-2.5 lg:py-2 ${
                      isActive
                        ? "translate-y-0.5 border-[#1B2152] bg-[#1B2152] text-white shadow-lg"
                        : "border-[#1B2152]/15 bg-white text-[#1B2152] group-hover:-translate-y-0.5 group-hover:border-[#1B2152]/40"
                    }`}
                  >
                    <span className={`text-sm font-bold ${isActive ? "text-[#F5826F]" : "text-[#CF3520]"}`}>
                      {String(i + 1).padStart(2, "0")}
                    </span>
                    <span className="mt-1 min-w-0 font-display text-base font-bold leading-tight tracking-[-0.02em] lg:mt-0 lg:text-[0.95rem]">
                      {d.short}
                    </span>
                    {isActive && <span className="absolute inset-x-3 bottom-0 h-1 rounded-t-full bg-[#F05038]" aria-hidden="true" />}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        {/* ------------ aisle panel (fills the rest of the screen) ------------ */}
        <div
          id="aisle-panel"
          role="tabpanel"
          aria-labelledby={`aisle-tab-${active}`}
          tabIndex={0}
          className="flex flex-col focus-visible:outline-none lg:min-h-0 lg:flex-1"
        >
          <Panel key={active} d={departments[active]} i={active} />
        </div>
      </div>

      <style>{`@keyframes aisleIn{from{opacity:0;transform:translateY(10px)}to{opacity:1;transform:none}}`}</style>
    </section>
  );
}