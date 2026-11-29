"use client";

import Image from "next/image";
import Link from "next/link";
import { departments } from "../app/lib/data";
import { Reveal } from "./Motion";

/* Brand colours sampled from the logo
   red #F05038   blue #404898   ink #1B2152

   Home page departments: stacking cards that slide over each other as you scroll down.
   Uses name, items and image from departments in app/lib/data.js.
   Works with any number of departments.
   Optional: pass href="/departments" to show a "See all departments" button at the end.

   HEADER_OFFSET is the height of your sticky header + top bar (about 7rem).
   If cards hide under your header, increase it. If there is too much gap, reduce it. */

const HEADER_OFFSET = 7; // rem
const STEP = 0.9; // rem each stacked card peeks out below the previous one
const fills = ["#404898", "#CF3520", "#2E357F", "#F05038", "#1B2152"];

function Arrow({ className = "h-5 w-5" }) {
  return (
    <svg viewBox="0 0 24 24" className={`${className} fill-none stroke-current stroke-[2.5]`} aria-hidden="true">
      <path d="M5 12h14M13 6l6 6-6 6" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

function Card({ d, i }) {
  const num = String(i + 1).padStart(2, "0");
  const flip = i % 2 === 1;
  const fill = fills[i % fills.length];

  return (
    <div className="sticky pb-6 lg:pb-10" style={{ top: `${HEADER_OFFSET + i * STEP}rem` }}>
      <article
        tabIndex={0}
        className="group relative grid h-[30rem] grid-rows-[11rem_1fr] overflow-hidden rounded-[2rem] text-white shadow-2xl shadow-black/30 ring-1 ring-white/10 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#FFC93C] sm:h-[32rem] sm:grid-rows-[13rem_1fr] lg:h-[28rem] lg:grid-cols-2 lg:grid-rows-1"
        style={{ backgroundColor: fill }}
      >
        {/* photo */}
        <div className={`relative overflow-hidden ${flip ? "lg:order-2" : ""}`}>
          {d.image ? (
            <Image
              src={d.image}
              alt=""
              fill
              sizes="(min-width: 1024px) 560px, 100vw"
              className="object-cover motion-safe:transition-transform motion-safe:duration-700 group-hover:scale-105"
            />
          ) : (
            <span
              className="absolute inset-0 grid place-items-center font-display text-[10rem] font-bold leading-none text-white/25"
              aria-hidden="true"
            >
              {d.name.charAt(0)}
            </span>
          )}
          <div className="absolute inset-0 bg-gradient-to-t from-black/25 to-transparent lg:hidden" aria-hidden="true" />
        </div>

        {/* text */}
        <div className="relative flex flex-col justify-between p-6 sm:p-8 lg:p-12">
          <span className="absolute left-0 top-8 h-2.5 w-14 bg-[#FFC93C] lg:top-12" aria-hidden="true" />

          <span
            className="select-none pt-4 font-display text-6xl font-extrabold leading-none text-transparent sm:text-7xl lg:pt-6 lg:text-8xl"
            style={{ WebkitTextStroke: "2px rgba(255,255,255,0.8)" }}
            aria-hidden="true"
          >
            {num}
          </span>

          <div>
            <h3 className="font-display text-3xl font-bold leading-[1.02] tracking-[-0.035em] sm:text-4xl lg:text-5xl">
              {d.name}
            </h3>
            <p className="mt-3 line-clamp-3 max-w-md text-base leading-relaxed text-white/85 sm:text-lg">{d.items}</p>
            <span
              className="mt-5 grid h-12 w-12 place-items-center rounded-full bg-white text-[#1B2152] motion-safe:transition-all motion-safe:duration-300 group-hover:translate-x-2 group-hover:bg-[#FFC93C]"
              aria-hidden="true"
            >
              <Arrow />
            </span>
          </div>
        </div>
      </article>
    </div>
  );
}

export default function DepartmentsMosaic({ heading = true, href }) {
  return (
    <section className="relative bg-[#1B2152] py-16 text-white md:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        {heading && (
          <Reveal className="mb-10 md:mb-14">
            <p className="inline-flex items-center gap-2 rounded-full bg-white/10 px-4 py-1.5 text-sm font-bold">
              <span className="h-2 w-2 rounded-full bg-[#F05038]" aria-hidden="true" />
              {departments.length} departments
            </p>
            <h2 className="mt-4 max-w-3xl font-display text-4xl font-bold leading-[1.02] tracking-[-0.035em] sm:text-5xl lg:text-6xl">
              Everything your home needs, <span className="text-[#FFC93C]">under one roof.</span>
            </h2>
            <p className="mt-4 max-w-md text-lg leading-relaxed text-white/75">Keep scrolling to walk through every aisle.</p>
          </Reveal>
        )}

        {/* the cards: each one sticks while the next slides over it */}
        <div>
          {departments.map((d, i) => (
            <Card key={d.name} d={d} i={i} />
          ))}
        </div>

        {href && (
          <div className="mt-6 flex justify-center">
            <Link
              href={href}
              className="inline-flex min-h-12 items-center gap-2 rounded-full bg-[#F05038] px-7 text-base font-bold text-[#1B2152] transition-colors hover:bg-white focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white"
            >
              See all departments
              <Arrow />
            </Link>
          </div>
        )}
      </div>
    </section>
  );
}