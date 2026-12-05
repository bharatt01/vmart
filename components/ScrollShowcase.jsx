"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";

/* Brand colours: red #F05038   blue #404898   ink #1B2152   yellow #FFC93C

   Horizontal showcase: wide story cards in a row. Swipe, drag, or use the arrows.
   No prices, no quantities, no orders, no delivery.

   OPTIONAL PHOTOS: set `image` on a story, for example "/showcase/fresh.jpg".
   Leave it as null to show the coloured panel with the big number. */

const stories = [
  {
    tag: "Fresh",
    title: "Fresh on the shelf, every day.",
    text: "Fruit, vegetables and dairy are checked and restocked through the day, so what you pick up is what we would pick for our own kitchens.",
    fill: "#404898",
    word: "Fresh",
    image: null,
  },
  {
    tag: "Range",
    title: "From the daily sabzi to a new dinner set.",
    text: "Groceries, staples, kitchenware, stationery and toys under one roof. One visit can cover the whole list.",
    fill: "#CF3520",
    word: "Everything",
    image: null,
  },
  {
    tag: "Stores",
    title: "Four stores, close to home.",
    text: "Find us in Sector 82, Sector 77, Sector 88 and Sector 70 in Faridabad, open from morning to late evening.",
    fill: "#2E357F",
    word: "Nearby",
    image: null,
    cta: { href: "/visit-us", label: "Find your store" },
  },
  {
    tag: "People",
    title: "A team that is glad to see you.",
    text: "Ask for a brand, a pack size or a recipe idea. If we do not stock something yet, tell us and we will try to.",
    fill: "#1B2152",
    word: "Friendly",
    image: null,
    cta: { href: "/contact", label: "Talk to us" },
  },
];

function Arrow({ dir = "right", className = "h-5 w-5" }) {
  return (
    <svg viewBox="0 0 24 24" className={`${className} fill-none stroke-current stroke-[2.4]`} aria-hidden="true">
      <path d={dir === "right" ? "M5 12h14M13 6l6 6-6 6" : "M19 12H5M11 6l-6 6 6 6"} strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

function Visual({ s, i }) {
  return (
    <div className="relative h-60 overflow-hidden sm:h-72" style={{ backgroundColor: s.fill }}>
      {s.image ? (
        <>
          <Image src={s.image} alt="" fill sizes="(min-width: 1024px) 40rem, 85vw" className="object-cover" draggable={false} />
          <div className="absolute inset-0 bg-gradient-to-t from-[#1B2152]/85 via-[#1B2152]/20 to-transparent" aria-hidden="true" />
        </>
      ) : (
        <>
          <span
            className="pointer-events-none absolute -right-4 -top-8 select-none font-display text-[13rem] font-extrabold leading-none text-transparent"
            style={{ WebkitTextStroke: "2px rgba(255,255,255,0.18)" }}
            aria-hidden="true"
          >
            {String(i + 1).padStart(2, "0")}
          </span>
          <span className="pointer-events-none absolute -bottom-16 -left-16 h-56 w-56 rounded-full bg-white/10" aria-hidden="true" />
        </>
      )}
      <span className="absolute left-0 top-8 h-2.5 w-16 bg-[#F05038]" aria-hidden="true" />
      <p className="absolute inset-x-0 bottom-0 p-6 font-display text-5xl font-extrabold leading-none tracking-[-0.04em] text-white sm:p-8 sm:text-6xl">
        {s.word}
      </p>
    </div>
  );
}

export default function ScrollShowcase() {
  const track = useRef(null);
  const drag = useRef({ down: false, x: 0, left: 0, moved: false });
  const [dragging, setDragging] = useState(false);
  const [progress, setProgress] = useState(0);
  const [atStart, setAtStart] = useState(true);
  const [atEnd, setAtEnd] = useState(false);

  const update = () => {
    const el = track.current;
    if (!el) return;
    const max = el.scrollWidth - el.clientWidth;
    setProgress(max > 0 ? el.scrollLeft / max : 0);
    setAtStart(el.scrollLeft < 8);
    setAtEnd(el.scrollLeft > max - 8);
  };

  useEffect(() => {
    update();
    window.addEventListener("resize", update);
    return () => window.removeEventListener("resize", update);
  }, []);

  const step = (dir) => {
    const el = track.current;
    if (!el || !el.firstElementChild) return;
    const card = el.firstElementChild.getBoundingClientRect().width + 20;
    el.scrollBy({ left: dir * card, behavior: "smooth" });
  };

  /* mouse drag to scroll (touch and trackpad already scroll natively) */
  const onPointerDown = (e) => {
    if (e.pointerType !== "mouse") return;
    const el = track.current;
    drag.current = { down: true, x: e.clientX, left: el.scrollLeft, moved: false };
  };
  const onPointerMove = (e) => {
    const d = drag.current;
    if (!d.down) return;
    const dx = e.clientX - d.x;
    if (Math.abs(dx) > 5) {
      d.moved = true;
      if (!dragging) setDragging(true);
    }
    if (d.moved) track.current.scrollLeft = d.left - dx;
  };
  const endDrag = () => {
    drag.current.down = false;
    setDragging(false);
  };
  const onClickCapture = (e) => {
    if (drag.current.moved) {
      e.preventDefault();
      e.stopPropagation();
      drag.current.moved = false;
    }
  };

  const btn =
    "grid h-12 w-12 place-items-center rounded-full border-2 border-[#1B2152]/25 text-[#1B2152] transition enabled:hover:border-[#1B2152] enabled:hover:bg-[#1B2152] enabled:hover:text-white disabled:opacity-30 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1B2152]";

  return (
    <section className="bg-[#FFF8F3] py-20 text-[#1B2152] md:py-28">
      <div className="mx-auto flex max-w-6xl flex-col gap-6 px-4 sm:px-6 md:flex-row md:items-end md:justify-between">
        <div>
          <p className="flex items-center gap-3 text-sm font-bold uppercase tracking-[0.2em] text-[#CF3520]">
            <span className="h-px w-8 bg-current" aria-hidden="true" />
            Why Value Mart
          </p>
          <h2 className="mt-5 max-w-3xl font-display text-4xl font-bold leading-[1.02] tracking-[-0.04em] sm:text-5xl lg:text-6xl">
            Big-store choice,{" "}
            <span className="bg-[linear-gradient(transparent_62%,#FFC93C_62%)] px-1">small-store heart.</span>
          </h2>
        </div>

        <div className="flex items-center gap-3">
          <button type="button" onClick={() => step(-1)} disabled={atStart} aria-label="Previous" className={btn}>
            <Arrow dir="left" />
          </button>
          <button type="button" onClick={() => step(1)} disabled={atEnd} aria-label="Next" className={btn}>
            <Arrow />
          </button>
        </div>
      </div>

      {/* horizontal track: starts aligned with the page content, bleeds off the right edge */}
      <div
        ref={track}
        onScroll={update}
        onPointerDown={onPointerDown}
        onPointerMove={onPointerMove}
        onPointerUp={endDrag}
        onPointerLeave={endDrag}
        onClickCapture={onClickCapture}
        className={`mt-12 flex gap-5 overflow-x-auto pb-6 pl-4 pr-4 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden sm:pl-6 sm:pr-6 lg:pl-[max(1.5rem,calc((100vw-72rem)/2+1.5rem))] lg:pr-[max(1.5rem,calc((100vw-72rem)/2+1.5rem))] ${
          dragging ? "cursor-grabbing select-none" : "cursor-grab snap-x snap-mandatory scroll-smooth"
        }`}
        style={{ scrollPaddingLeft: "1rem" }}
      >
        {stories.map((s, i) => (
          <article
            key={s.tag}
            className="flex w-[85vw] shrink-0 snap-start flex-col overflow-hidden rounded-[2rem] bg-white shadow-xl shadow-[#1B2152]/10 ring-1 ring-[#1B2152]/10 sm:w-[30rem] lg:w-[34rem]"
          >
            <Visual s={s} i={i} />

            <div className="flex flex-1 flex-col p-6 sm:p-8">
              <p className="text-sm font-bold uppercase tracking-[0.18em] text-[#CF3520]">
                {String(i + 1).padStart(2, "0")} &middot; {s.tag}
              </p>
              <h3 className="mt-3 font-display text-2xl font-bold leading-[1.1] tracking-[-0.03em] sm:text-3xl">{s.title}</h3>
              <p className="mt-3 text-base leading-relaxed text-[#1B2152]/75 sm:text-lg">{s.text}</p>

              {s.cta && (
                <Link
                  href={s.cta.href}
                  draggable={false}
                  className="mt-6 inline-flex min-h-12 w-fit items-center gap-2 rounded-full bg-[#1B2152] px-7 text-base font-bold text-white transition-colors hover:bg-[#F05038] hover:text-[#1B2152] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#1B2152] sm:mt-auto"
                >
                  {s.cta.label}
                  <Arrow />
                </Link>
              )}
            </div>
          </article>
        ))}
      </div>

      {/* progress bar */}
      <div className="mx-auto mt-2 max-w-6xl px-4 sm:px-6">
        <div className="h-1 overflow-hidden rounded-full bg-[#1B2152]/10" role="presentation">
          <div
            className="h-full rounded-full bg-[#F05038] transition-[width] duration-200"
            style={{ width: `${Math.max(14, progress * 100)}%` }}
          />
        </div>
      </div>
    </section>
  );
}