"use client";

import { useEffect, useState } from "react";
import { offers } from "../app/lib/data";
import { site } from "../app/lib/site";
import { Reveal } from "./Motion";
import { Grain, Eyebrow } from "./Paper";
import { Tomato, Orange, Carrot, Onion, Chilli, Leaf } from "./Produce";

const art = [Tomato, Carrot, Orange, Onion, Chilli, Leaf];
const presets = [
  { label: "Just me", n: 1 },
  { label: "Family of 4", n: 2 },
  { label: "Big family", n: 4 },
];
const KEY = "value-mart-list-v2";
const MAX = 30;

/* Store WhatsApp number: country code + number, no + or spaces. */
const STORE_WHATSAPP = "918447071001";

export default function BasketCalculator() {
  const [qty, setQty] = useState(() => Object.fromEntries(offers.map((o) => [o.name, 2])));
  const [loaded, setLoaded] = useState(false);
  const [copied, setCopied] = useState(false);

  // Remember the list on this device
  useEffect(() => {
    try {
      const saved = JSON.parse(localStorage.getItem(KEY) || "null");
      if (saved && typeof saved === "object") {
        setQty((q) => {
          const next = { ...q };
          for (const o of offers)
            if (Number.isFinite(saved[o.name])) next[o.name] = Math.min(MAX, Math.max(0, saved[o.name]));
          return next;
        });
      }
    } catch {}
    setLoaded(true);
  }, []);

  useEffect(() => {
    if (!loaded) return;
    try {
      localStorage.setItem(KEY, JSON.stringify(qty));
    } catch {}
  }, [qty, loaded]);

  const change = (name, d) =>
    setQty((q) => ({ ...q, [name]: Math.min(MAX, Math.max(0, (q[name] || 0) + d)) }));
  const applyPreset = (n) => setQty(Object.fromEntries(offers.map((o) => [o.name, n])));
  const reset = () => applyPreset(0);

  const chosen = offers.filter((o) => (qty[o.name] || 0) > 0);
  const totalUnits = chosen.reduce((s, o) => s + qty[o.name], 0);
  const activePreset = presets.find((p) => offers.every((o) => qty[o.name] === p.n))?.n;

  const listText = () =>
    [
      `Hi ${site.name}, here is my monthly shopping list:`,
      ...chosen.map((o) => `- ${o.name}${o.unit ? ` (${o.unit})` : ""} x${qty[o.name]}`),
      "",
      "Please share today's prices and availability.",
    ].join("\n");

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(listText());
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {}
  };

  return (
    <section className="relative isolate overflow-hidden bg-[#FFF8EC] text-brand-navy">
      <Grain className="opacity-[0.12]" />

      <div className="mx-auto max-w-6xl px-4 py-20 sm:px-6 md:py-28">
        <Reveal className="mb-12 max-w-2xl">
          <Eyebrow tone="red">Shopping list</Eyebrow>
          <h2 className="mt-5 font-display text-4xl font-bold leading-[1] tracking-[-0.04em] sm:text-6xl">
            Plan your month,{" "}
            <span className="bg-[linear-gradient(transparent_60%,#FFC93C_60%)] px-1">send us your list.</span>
          </h2>
          <p className="mt-5 max-w-md text-lg font-medium leading-relaxed text-brand-navy/70">
            Pick how many of each item your home uses in a month. Send the list to us on WhatsApp and we will
            reply with today&rsquo;s prices and what is in stock.
          </p>
        </Reveal>

        <div className="grid gap-8 lg:grid-cols-[1.35fr_1fr] lg:items-start">
          {/* Items */}
          <Reveal>
            <div className="mb-5 flex flex-wrap items-center gap-2">
              <span className="mr-1 text-sm font-bold text-brand-navy/60">Quick fill:</span>
              {presets.map((p) => (
                <button
                  key={p.n}
                  type="button"
                  onClick={() => applyPreset(p.n)}
                  aria-pressed={activePreset === p.n}
                  className={`rounded-full border-2 border-brand-navy px-4 py-1.5 text-sm font-bold transition-all focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E63B2E] ${
                    activePreset === p.n
                      ? "bg-brand-navy text-[#FFC93C] shadow-[3px_3px_0_0_#E63B2E]"
                      : "bg-white hover:-translate-y-0.5 hover:bg-[#FFC93C]"
                  }`}
                >
                  {p.label}
                  <span className="ml-1.5 text-xs font-semibold opacity-60">{p.n} of each</span>
                </button>
              ))}
              <button
                type="button"
                onClick={reset}
                className="ml-auto text-sm font-bold text-brand-navy/60 underline decoration-2 underline-offset-4 hover:text-[#E63B2E] focus-visible:outline-2 focus-visible:outline-[#E63B2E]"
              >
                Clear all
              </button>
            </div>

            <ul className="grid gap-4 sm:grid-cols-2">
              {offers.map((o, i) => {
                const Art = art[i % art.length];
                const n = qty[o.name] || 0;
                const active = n > 0;
                return (
                  <li
                    key={o.name}
                    className={`relative flex flex-col gap-3 rounded-2xl border-2 border-brand-navy p-4 transition-all duration-300 ${
                      active
                        ? "bg-[#FFE9A8] shadow-[5px_6px_0_0_var(--color-brand-navy)]"
                        : "bg-white shadow-[3px_4px_0_0_rgba(10,10,60,0.35)]"
                    }`}
                  >
                    <div className="flex items-start gap-3">
                      <div
                        className={`w-12 shrink-0 transition-transform duration-300 ${
                          active ? "scale-110 -rotate-6" : "opacity-70 grayscale-[0.4]"
                        }`}
                      >
                        <Art className="h-auto w-full drop-shadow-[3px_4px_0_rgba(10,10,60,0.2)]" />
                      </div>
                      <div className="min-w-0 flex-1">
                        <p className="break-words font-display text-xl font-bold leading-tight">{o.name}</p>
                        <p className="mt-0.5 text-sm font-medium text-brand-navy/60">{o.unit}</p>
                      </div>
                    </div>

                    <div className="flex items-center justify-between gap-3 border-t-2 border-dashed border-brand-navy/15 pt-3">
                      <p className="text-sm font-bold text-brand-navy/60">
                        {active ? `${n} in your list` : "Not added"}
                      </p>

                      <div className="flex shrink-0 items-center gap-1.5">
                        <button
                          type="button"
                          onClick={() => change(o.name, -1)}
                          disabled={n === 0}
                          aria-label={`Decrease ${o.name}`}
                          className="grid h-9 w-9 place-items-center rounded-lg border-2 border-brand-navy bg-white text-lg font-bold leading-none transition active:translate-y-px enabled:hover:bg-[#FFC93C] disabled:opacity-30 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E63B2E]"
                        >
                          −
                        </button>
                        <span className="w-7 text-center font-display text-lg font-bold tabular-nums" aria-live="polite">
                          {n}
                        </span>
                        <button
                          type="button"
                          onClick={() => change(o.name, 1)}
                          disabled={n >= MAX}
                          aria-label={`Increase ${o.name}`}
                          className="grid h-9 w-9 place-items-center rounded-lg border-2 border-brand-navy bg-brand-navy text-lg font-bold leading-none text-[#FFC93C] transition active:translate-y-px enabled:hover:bg-[#E63B2E] enabled:hover:text-white disabled:opacity-30 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E63B2E]"
                        >
                          +
                        </button>
                      </div>
                    </div>
                  </li>
                );
              })}
            </ul>
          </Reveal>

          {/* List panel */}
          <Reveal delay={120} className="lg:sticky lg:top-28">
            <div className="relative overflow-hidden rounded-3xl border-2 border-brand-navy bg-white shadow-[8px_9px_0_0_var(--color-brand-navy)]">
              <div className="flex items-center justify-between bg-brand-navy px-5 py-3 font-mono text-xs font-bold uppercase tracking-[0.2em] text-[#FFC93C]">
                <span>Your monthly list</span>
                <span className="opacity-70">{chosen.length} items</span>
              </div>

              <div className="px-5 pt-4">
                {chosen.length === 0 ? (
                  <p className="py-8 text-center font-medium text-brand-navy/55">
                    Add items to build your list.
                  </p>
                ) : (
                  <ul className="max-h-64 space-y-2 overflow-y-auto pr-1 font-mono text-sm">
                    {chosen.map((o) => (
                      <li key={o.name} className="flex items-baseline justify-between gap-3">
                        <span className="min-w-0 break-words">
                          {o.name}
                          {o.unit && <span className="text-brand-navy/50"> ({o.unit})</span>}
                        </span>
                        <span className="shrink-0 font-bold tabular-nums">×{qty[o.name]}</span>
                      </li>
                    ))}
                  </ul>
                )}
              </div>

              <div className="mx-5 mt-4 border-t-2 border-dashed border-brand-navy/25 pt-4">
                <div className="flex items-end justify-between">
                  <p className="text-xs font-bold uppercase tracking-[0.16em] text-brand-navy/55">Total packs</p>
                  <p className="font-display text-5xl font-bold leading-none tracking-[-0.03em] tabular-nums text-[#E63B2E]">
                    {totalUnits}
                  </p>
                </div>

                <div className="mt-5 -rotate-1 rounded-2xl border-2 border-brand-navy bg-[#1F8A4C] p-4 text-white shadow-[4px_5px_0_0_var(--color-brand-navy)]">
                  <p className="text-xs font-bold uppercase tracking-[0.16em] text-white/80">Next step</p>
                  <p className="mt-1 font-display text-xl font-bold leading-tight">
                    Send this list and we will reply with today&rsquo;s prices.
                  </p>
                </div>
              </div>

              <div className="grid gap-2.5 p-5 pt-5 sm:grid-cols-2">
                <a
                  href={
                    chosen.length
                      ? `https://wa.me/${STORE_WHATSAPP}?text=${encodeURIComponent(listText())}`
                      : undefined
                  }
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-disabled={chosen.length === 0}
                  className={`rounded-full border-2 border-brand-navy bg-[#FFC93C] px-4 py-3 text-center text-sm font-bold shadow-[3px_4px_0_0_var(--color-brand-navy)] transition-all focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E63B2E] ${
                    chosen.length ? "hover:-translate-y-0.5" : "pointer-events-none opacity-40"
                  }`}
                >
                  Send list to store
                </a>
                <button
                  type="button"
                  onClick={copy}
                  disabled={chosen.length === 0}
                  className="rounded-full border-2 border-brand-navy bg-white px-4 py-3 text-sm font-bold transition-all enabled:hover:bg-brand-navy enabled:hover:text-white disabled:opacity-40 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E63B2E]"
                >
                  {copied ? "Copied!" : "Copy my list"}
                </button>
              </div>

              <p className="border-t border-brand-navy/10 px-5 py-3 text-xs font-medium leading-relaxed text-brand-navy/50">
                Prices and availability are confirmed by the store when you send your list.
              </p>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}