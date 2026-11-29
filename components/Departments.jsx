"use client";

import Image from "next/image";
import Link from "next/link";
import { departments } from "../app/lib/data";
import { Reveal } from "./Motion";

/* Brand colours sampled from the logo
   red #F05038   blue #404898   ink #1B2152

   Home page departments: coloured cards with the product image popping out of the top.
   Uses name, items and image from departments in app/lib/data.js.
   Works with any number of departments.

   Optional: pass href="/departments" to show a "See all departments" button. */

const fills = ["#404898", "#CF3520", "#2E357F", "#1B2152", "#F05038"];

function Card({ d, i }) {
  const fill = fills[i % fills.length];
  const tilt = i % 2 ? "rotate-3" : "-rotate-3";

  return (
    <article
      tabIndex={0}
      className="group relative mt-16 rounded-[1.75rem] px-5 pb-6 pt-28 text-white shadow-lg shadow-[#1B2152]/15 motion-safe:transition-transform motion-safe:duration-300 hover:-translate-y-2 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#1B2152] sm:pt-32"
      style={{ backgroundColor: fill }}
    >
      {/* soft circle behind the product */}
      <span
        className="absolute left-1/2 top-0 h-32 w-32 -translate-x-1/2 -translate-y-6 rounded-full bg-white/15 sm:h-36 sm:w-36"
        aria-hidden="true"
      />

      {/* product image pops out of the card */}
      <div
        className={`absolute inset-x-3 -top-14 h-40 motion-safe:transition-transform motion-safe:duration-500 sm:h-44 group-hover:-translate-y-2 group-hover:scale-105 group-hover:${tilt}`}
      >
        {d.image ? (
          <Image
            src={d.image}
            alt=""
            fill
            sizes="(min-width: 1024px) 22vw, 46vw"
            className="object-contain drop-shadow-[0_12px_14px_rgba(0,0,0,0.3)]"
          />
        ) : (
          <span
            className="grid h-full place-items-center font-display text-8xl font-bold text-white/40"
            aria-hidden="true"
          >
            {d.name.charAt(0)}
          </span>
        )}
      </div>

      {/* name and items */}
      <h3 className="font-display text-xl font-bold leading-tight tracking-[-0.02em] sm:text-2xl">{d.name}</h3>
      <p className="mt-1.5 line-clamp-2 text-sm leading-snug text-white/85 sm:text-base">{d.items}</p>

      {/* yellow underline that grows on hover */}
      <span
        className="mt-4 block h-1 w-10 rounded-full bg-[#FFC93C] motion-safe:transition-all motion-safe:duration-300 group-hover:w-full"
        aria-hidden="true"
      />
    </article>
  );
}

export default function DepartmentsMosaic({ heading = true, href }) {
  return (
    <section className="bg-[#FFF8F3] text-[#1B2152]">
      <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 md:py-24">
        {heading && (
          <Reveal className="mb-6 flex flex-col gap-5 md:mb-10 md:flex-row md:items-end md:justify-between">
            <div>
              <p className="inline-flex items-center gap-2 rounded-full bg-[#1B2152] px-4 py-1.5 text-sm font-bold text-white">
                <span className="h-2 w-2 rounded-full bg-[#F05038]" aria-hidden="true" />
                {departments.length} departments
              </p>
              <h2 className="mt-4 max-w-2xl font-display text-4xl font-bold leading-[1.02] tracking-[-0.035em] sm:text-5xl lg:text-6xl">
                Everything your home needs,{" "}
                <span className="bg-[linear-gradient(transparent_62%,#FFC93C_62%)] px-1">under one roof.</span>
              </h2>
            </div>

            <div className="flex flex-col items-start gap-4 md:items-end">
              <p className="max-w-xs text-lg leading-relaxed text-[#1B2152]/75 md:text-right">
                From the daily sabzi to kitchenware and toys.
              </p>
              {href && (
                <Link
                  href={href}
                  className="inline-flex min-h-12 items-center gap-2 rounded-full bg-[#F05038] px-6 text-base font-bold text-[#1B2152] transition-colors hover:bg-[#1B2152] hover:text-white focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#1B2152]"
                >
                  See all departments
                  <svg viewBox="0 0 24 24" className="h-5 w-5 fill-none stroke-current stroke-2" aria-hidden="true">
                    <path d="M5 12h14M13 6l6 6-6 6" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                </Link>
              )}
            </div>
          </Reveal>
        )}

        <div className="grid grid-cols-2 gap-x-4 gap-y-6 sm:gap-x-6 lg:grid-cols-4">
          {departments.map((d, i) => (
            <Reveal key={d.name} delay={(i % 4) * 80}>
              <Card d={d} i={i} />
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}