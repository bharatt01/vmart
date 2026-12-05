import Link from "next/link";
import { Reveal } from "./Motion";

/* Brand colours: red #F05038   blue #404898   ink #1B2152   yellow #FFC93C
   Put this below <DepartmentsAisles /> on the category page. No prices anywhere. */

const WHATSAPP = "918447071001"; // country code + number, no + or spaces

const points = [
  { icon: "M5 19c0-8 5-14 14-14 0 9-6 14-14 14zM5 19c3-3 6-6 9-8", title: "Fresh every day", text: "Produce and dairy restocked through the day." },
  { icon: "M12 21s-7-6.2-7-11.5A7 7 0 0 1 19 9.5C19 14.8 12 21 12 21zM12 12a2.5 2.5 0 1 0 0-5 2.5 2.5 0 0 0 0 5z", title: "Four stores", text: "Sectors 82, 77, 88 and 70 in Faridabad." },
  { icon: "M3 7h18v10H3zM3 11h18M7 15h3", title: "Easy payments", text: "UPI, cards and cash at every counter." },
  { icon: "M12 20s-7-4.5-7-10a4 4 0 0 1 7-2.5A4 4 0 0 1 19 10c0 5.5-7 10-7 10z", title: "Friendly help", text: "Ask any team member and we will guide you." },
];

const stores = [
  { id: "main", sector: "82" },
  { id: "store-2", sector: "77" },
  { id: "store-3", sector: "88" },
  { id: "store-4", sector: "70" },
];

function Arrow({ className = "h-5 w-5" }) {
  return (
    <svg viewBox="0 0 24 24" className={`${className} fill-none stroke-current stroke-[2.4]`} aria-hidden="true">
      <path d="M5 12h14M13 6l6 6-6 6" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

export default function CategoryExtras() {
  const msg = encodeURIComponent("Hi Value Mart, I am looking for a product. Can you help?");

  return (
    <>
      {/* trust strip */}
      <section className="border-y border-[#1B2152]/10 bg-white text-[#1B2152]">
        <ul className="mx-auto grid max-w-6xl gap-px px-4 sm:grid-cols-2 sm:px-6 lg:grid-cols-4">
          {points.map((p, i) => (
            <Reveal key={p.title} delay={i * 60}>
              <li className="flex items-start gap-4 py-7 lg:px-6 lg:first:pl-0">
                <span className="grid h-12 w-12 shrink-0 place-items-center rounded-2xl bg-[#1B2152] text-[#FFC93C]">
                  <svg viewBox="0 0 24 24" className="h-6 w-6 fill-none stroke-current stroke-[1.8]" aria-hidden="true">
                    <path d={p.icon} strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                </span>
                <div>
                  <h3 className="font-display text-lg font-bold tracking-[-0.02em]">{p.title}</h3>
                  <p className="mt-0.5 text-base leading-snug text-[#1B2152]/70">{p.text}</p>
                </div>
              </li>
            </Reveal>
          ))}
        </ul>
      </section>

      {/* ask us band */}
      <section className="bg-[#FFF8F3] px-4 py-16 sm:px-6 md:py-24">
        <div className="relative mx-auto max-w-6xl overflow-hidden rounded-[2.5rem] bg-[#1B2152] px-7 py-14 text-white sm:px-12 md:py-16">
          <span className="pointer-events-none absolute -right-16 -top-16 h-64 w-64 rounded-full bg-[#F05038]/30 blur-2xl" aria-hidden="true" />
          <span className="absolute right-0 top-10 h-2.5 w-16 bg-[#F05038]" aria-hidden="true" />

          <div className="relative grid gap-10 lg:grid-cols-12 lg:items-center">
            <div className="lg:col-span-7">
              <p className="flex items-center gap-3 text-sm font-bold uppercase tracking-[0.2em] text-[#FFC93C]">
                <span className="h-px w-8 bg-current" aria-hidden="true" />
                Not on the shelf?
              </p>
              <h2 className="mt-4 font-display text-4xl font-bold leading-[1.05] tracking-[-0.04em] sm:text-5xl">
                Can&rsquo;t find it? <span className="text-[#FFC93C]">Just ask us.</span>
              </h2>
              <p className="mt-4 max-w-lg text-lg leading-relaxed text-white/75">
                Tell us the brand or product you are looking for. If we do not stock it yet, we will try to bring it in.
              </p>
              <div className="mt-8 flex flex-col gap-3 sm:flex-row">
                <a
                  href={`https://wa.me/${WHATSAPP}?text=${msg}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-12 items-center justify-center gap-2 rounded-full bg-[#F05038] px-7 text-base font-bold text-[#1B2152] transition-colors hover:bg-white focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white"
                >
                  Ask on WhatsApp
                  <Arrow />
                </a>
                <Link
                  href="/contact"
                  className="inline-flex min-h-12 items-center justify-center rounded-full border border-white/30 px-7 text-base font-bold transition-colors hover:border-white focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white"
                >
                  Contact us
                </Link>
              </div>
            </div>

            <div className="lg:col-span-5">
              <p className="text-sm font-bold uppercase tracking-[0.18em] text-white/60">Or visit your nearest store</p>
              <ul className="mt-4 grid grid-cols-2 gap-3">
                {stores.map((s) => (
                  <li key={s.id}>
                    <Link
                      href="/contact"
                      className="group flex items-center justify-between rounded-2xl bg-white/[0.07] px-4 py-4 ring-1 ring-white/10 transition hover:bg-white/[0.14] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FFC93C]"
                    >
                      <span>
                        <span className="block text-sm text-white/65">Sector</span>
                        <span className="font-display text-3xl font-bold leading-none tracking-[-0.03em]">{s.sector}</span>
                      </span>
                      <Arrow className="h-4 w-4 text-[#FFC93C] transition-transform group-hover:translate-x-1" />
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}