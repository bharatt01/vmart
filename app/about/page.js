import Image from "next/image";
import Link from "next/link";
import PageHeader from "../../components/PageHeader";
import { Reveal } from "../../components/Motion";

export const metadata = {
  title: "About | Value Mart",
  description:
    "Value Mart is a family grocery and household store in Faridabad with four branches. Fresh, fair and friendly, every day.",
};

/* Brand colours: red #F05038   blue #404898   ink #1B2152   yellow #FFC93C

   OPTIONAL PHOTOS: put a store or team photo in /public and write its path below,
   for example "/about-store.jpg". Leave as null to show a colour panel instead.

   EDIT the sample wording. Anything about the founder, the year or real numbers
   should be replaced with your true details. */

const STORY_PHOTO = null;
const TEAM_PHOTO = null;

const ribbon = ["Fresh every morning", "Fair and honest", "Friendly faces", "Clean, bright stores", "Rooted in Faridabad", "Everything in one trip"];

const chapters = [
  {
    tag: "The idea",
    title: "A big store's choice with a neighbour's warmth",
    text: "Value Mart began with a simple thought. Families should not have to pick between a supermarket's range and a local shop's care. We wanted both, under one roof, close to home.",
  },
  {
    tag: "The first store",
    title: "Opening the shutters",
    text: "We opened with fresh produce, daily staples and a promise to keep shelves full and aisles easy to walk. Neighbours turned into regulars, and regulars into friends.",
  },
  {
    tag: "Growing with you",
    title: "More stores, because you asked",
    text: "Customers told us what they needed, and we listened. Four Value Mart stores now serve homes across Faridabad, each one built on the same promise.",
  },
  {
    tag: "Today",
    title: "Still a shop you can talk to",
    text: "We have grown, but we still know our customers by name. Ask for a brand or a pack size, and if we do not stock it yet, tell us and we will try to.",
  },
];

const numbers = [
  { n: "4", label: "Stores in Faridabad" },
  { n: "7", label: "Days a week open" },
  { n: "100%", label: "Local team" },
];

const bento = [
  { title: "Fresh, every single day", text: "Produce and dairy are checked and restocked through the day, so what is on the shelf is what we would pick for our own kitchens.", tone: "bg-[#404898] text-white", span: "lg:col-span-2 lg:row-span-2", big: true },
  { title: "Fair and honest", text: "Plain dealing and straight answers. No tricks, no confusion at the counter.", tone: "bg-[#FFC93C] text-[#1B2152]" },
  { title: "One trip, whole list", text: "Everyday needs and more, so your weekend belongs to you.", tone: "bg-white text-[#1B2152] ring-1 ring-[#1B2152]/10" },
  { title: "People first", text: "A local, friendly team that helps you find, carry and choose, and is glad to see you again.", tone: "bg-[#F05038] text-[#1B2152]" },
  { title: "Easy to shop", text: "Wide aisles, clear signs and tidy shelves in every store.", tone: "bg-[#1B2152] text-white" },
];

const steps = [
  { title: "Walk in", text: "Bright, clean stores with clear signs, so you always know where to go." },
  { title: "Pick what you need", text: "Take your time. Our team is happy to help you find a brand, a size or a recipe idea." },
  { title: "Check out quickly", text: "Extra hands at the billing counters in busy hours. Pay by UPI, card or cash." },
  { title: "Tell us what is missing", text: "Ask for something new and we will do our best to bring it in." },
];

const stores = [
  { id: "main", sector: "82", place: "Tigaon Road, near Paranayam Residency" },
  { id: "store-2", sector: "77", place: "KLJ Society, Greater, Block A" },
  { id: "store-3", sector: "88", place: "RPS Central Mall, RPS City (basement)" },
  { id: "store-4", sector: "70", place: "Royal Heritage Society" },
];

const faqs = [
  { q: "What is Value Mart?", a: "A family grocery and household store in Faridabad, with four branches. We stock everyday groceries and household needs, all in one place." },
  { q: "Where are your stores?", a: "In Sector 82, Sector 77, Sector 88 and Sector 70, Faridabad. Addresses, timings and directions are on our Visit Us page." },
  { q: "Can I ask for a product you do not stock?", a: "Yes. Tell any team member or call the store. If enough customers ask, we do our best to bring it in." },
  { q: "Do you deliver?", a: "Please ask at your nearest store about delivery in your area." },
  { q: "How can I pay?", a: "We accept UPI, cards and cash at every billing counter." },
];

function Arrow({ className = "h-5 w-5" }) {
  return (
    <svg viewBox="0 0 24 24" className={`${className} fill-none stroke-current stroke-[2.5]`} aria-hidden="true">
      <path d="M5 12h14M13 6l6 6-6 6" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

function PhotoSlot({ src, alt, tone, label, className = "" }) {
  return (
    <div className={`relative overflow-hidden ${className}`} style={{ backgroundColor: tone }}>
      {src ? (
        <Image src={src} alt={alt} fill sizes="(min-width: 1024px) 40vw, 100vw" className="object-cover" />
      ) : (
        <span
          className="absolute inset-0 grid place-items-center px-4 text-center font-display text-3xl font-extrabold leading-tight text-white/25 sm:text-4xl"
          aria-hidden="true"
        >
          {label}
        </span>
      )}
    </div>
  );
}

export default function Page() {
  return (
    <>
      <style>{`
        @keyframes about-marquee { from { transform: translateX(0); } to { transform: translateX(-50%); } }
        .about-marquee { animation: about-marquee 30s linear infinite; }
        @media (prefers-reduced-motion: reduce) { .about-marquee { animation: none; } }
      `}</style>

      <PageHeader title="About Value Mart" />

      {/* ---------- hero statement ---------- */}
      <section className="relative overflow-hidden bg-[#FFF8F3] text-[#1B2152]">
        <span className="pointer-events-none absolute -right-24 top-10 h-80 w-80 rounded-full bg-[#FFC93C]/50 blur-2xl" aria-hidden="true" />
        <span className="pointer-events-none absolute -left-20 bottom-0 h-72 w-72 rounded-full bg-[#F05038]/20 blur-2xl" aria-hidden="true" />

        <div className="relative mx-auto max-w-6xl px-4 py-20 sm:px-6 md:py-28">
          <Reveal>
            <p className="inline-flex items-center gap-2 rounded-full bg-[#1B2152] px-4 py-1.5 text-sm font-bold text-white">
              <span className="h-2 w-2 rounded-full bg-[#F05038]" aria-hidden="true" />
              Faridabad&rsquo;s family grocery store
            </p>
            <h2 className="mt-6 font-display text-6xl font-extrabold leading-[0.92] tracking-[-0.05em] sm:text-8xl lg:text-[9rem]">
              Fresh.
              <span className="block text-[#F05038]">Fair.</span>
              <span className="block bg-[linear-gradient(transparent_62%,#FFC93C_62%)] pr-4">Friendly.</span>
            </h2>
          </Reveal>

          <Reveal delay={120}>
            <div className="mt-12 grid gap-8 lg:grid-cols-12">
              <p className="text-xl leading-relaxed text-[#1B2152]/85 sm:text-2xl lg:col-span-7">
                Value Mart is a family-run grocery and household store with the choice of a big supermarket and
                the heart of a neighbourhood shop. We are small enough to know our customers by name.
              </p>
              <p className="text-lg leading-relaxed text-[#1B2152]/70 lg:col-span-5">
                Every store is built around one idea: shopping for your home should feel easy, friendly and worth
                your time.
              </p>
            </div>
          </Reveal>
        </div>
      </section>

      {/* ---------- scrolling ribbon ---------- */}
      <section className="overflow-hidden bg-[#F05038] py-5 text-[#1B2152]" aria-hidden="true">
        <div className="about-marquee flex w-max whitespace-nowrap">
          {[0, 1].map((k) => (
            <div key={k} className="flex items-center">
              {ribbon.map((w) => (
                <span key={w + k} className="flex items-center font-display text-2xl font-extrabold uppercase tracking-[-0.01em] sm:text-4xl">
                  <span className="px-6 sm:px-10">{w}</span>
                  <span className="text-white">&#10040;</span>
                </span>
              ))}
            </div>
          ))}
        </div>
      </section>

      {/* ---------- story ---------- */}
      <section className="bg-[#1B2152] text-white">
        <div className="mx-auto grid max-w-6xl gap-12 px-4 py-20 sm:px-6 md:py-28 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-5">
            <div className="lg:sticky lg:top-32">
              <Reveal>
                <p className="text-sm font-bold uppercase tracking-[0.2em] text-[#FFC93C]">Our story</p>
                <h2 className="mt-4 font-display text-4xl font-bold leading-[1.02] tracking-[-0.04em] sm:text-5xl lg:text-6xl">
                  From one idea to <span className="text-[#FFC93C]">four stores.</span>
                </h2>
                <p className="mt-5 max-w-sm text-lg leading-relaxed text-white/75">
                  Here is how Value Mart grew alongside the families we serve.
                </p>
              </Reveal>
              <Reveal delay={100}>
                <PhotoSlot
                  src={STORY_PHOTO}
                  alt="Inside a Value Mart store"
                  tone="#404898"
                  label="Add a store photo"
                  className="mt-8 aspect-[4/3] rounded-[2rem] ring-1 ring-white/15"
                />
              </Reveal>
            </div>
          </div>

          <ol className="space-y-6 lg:col-span-7">
            {chapters.map((c, i) => (
              <Reveal key={c.title} delay={i * 60}>
                <li className="relative overflow-hidden rounded-[1.75rem] bg-white/[0.06] p-7 ring-1 ring-white/10 sm:p-9">
                  <span
                    className="pointer-events-none absolute -right-2 -top-4 select-none font-display text-[8rem] font-extrabold leading-none text-transparent"
                    style={{ WebkitTextStroke: "2px rgba(255,255,255,0.12)" }}
                    aria-hidden="true"
                  >
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <p className="relative text-sm font-bold uppercase tracking-[0.18em] text-[#F5826F]">{c.tag}</p>
                  <h3 className="relative mt-2 max-w-md font-display text-2xl font-bold leading-tight tracking-[-0.02em] sm:text-3xl">{c.title}</h3>
                  <p className="relative mt-3 max-w-xl text-lg leading-relaxed text-white/80">{c.text}</p>
                </li>
              </Reveal>
            ))}
          </ol>
        </div>
      </section>

      {/* ---------- numbers ---------- */}
      <section className="bg-[#FFC93C] text-[#1B2152]">
        <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6 md:py-20">
          <ul className="grid gap-10 sm:grid-cols-3">
            {numbers.map((s, i) => (
              <Reveal key={s.label} delay={i * 80}>
                <li className={`text-center ${i > 0 ? "sm:border-l-2 sm:border-[#1B2152]/20" : ""}`}>
                  <p className="font-display text-7xl font-extrabold leading-none tracking-[-0.05em] sm:text-8xl">{s.n}</p>
                  <p className="mt-2 text-lg font-bold">{s.label}</p>
                </li>
              </Reveal>
            ))}
          </ul>
        </div>
      </section>

      {/* ---------- promises bento ---------- */}
      <section className="bg-[#EEF0FA] text-[#1B2152]">
        <div className="mx-auto max-w-6xl px-4 py-20 sm:px-6 md:py-28">
          <Reveal className="mb-12 max-w-2xl md:mb-14">
            <p className="text-sm font-bold uppercase tracking-[0.2em] text-[#CF3520]">What we stand for</p>
            <h2 className="mt-3 font-display text-4xl font-bold leading-[1.02] tracking-[-0.04em] sm:text-5xl lg:text-6xl">
              Five promises we keep <span className="bg-[linear-gradient(transparent_62%,#FFC93C_62%)] px-1">every day.</span>
            </h2>
          </Reveal>

          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {bento.map((b, i) => (
              <Reveal key={b.title} delay={(i % 4) * 70} className={b.span || ""}>
                <div
                  className={`flex h-full flex-col justify-between rounded-[1.75rem] p-6 motion-safe:transition-transform motion-safe:duration-300 hover:-translate-y-1.5 sm:p-8 ${b.tone} ${
                    b.big ? "min-h-[20rem]" : "min-h-[12rem]"
                  }`}
                >
                  <span className="font-display text-sm font-bold opacity-70">{String(i + 1).padStart(2, "0")}</span>
                  <div className="mt-8">
                    <h3
                      className={`font-display font-bold leading-[1.05] tracking-[-0.03em] ${
                        b.big ? "text-4xl sm:text-5xl" : "text-2xl"
                      }`}
                    >
                      {b.title}
                    </h3>
                    <p className={`mt-3 leading-snug opacity-90 ${b.big ? "max-w-md text-lg" : "text-base"}`}>{b.text}</p>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ---------- how shopping works + team photo ---------- */}
      <section className="bg-[#FFF8F3] text-[#1B2152]">
        <div className="mx-auto grid max-w-6xl items-center gap-12 px-4 py-20 sm:px-6 md:py-28 lg:grid-cols-2 lg:gap-16">
          <Reveal>
            <PhotoSlot
              src={TEAM_PHOTO}
              alt="The Value Mart team"
              tone="#F05038"
              label="Add a team photo"
              className="aspect-[4/5] rounded-[2.5rem] shadow-2xl shadow-[#1B2152]/20"
            />
          </Reveal>

          <div>
            <Reveal>
              <p className="text-sm font-bold uppercase tracking-[0.2em] text-[#CF3520]">The Value Mart way</p>
              <h2 className="mt-3 font-display text-4xl font-bold leading-[1.02] tracking-[-0.04em] sm:text-5xl">
                Shopping that feels <span className="text-[#404898]">easy.</span>
              </h2>
            </Reveal>

            <ol className="mt-8 space-y-3">
              {steps.map((s, i) => (
                <Reveal key={s.title} delay={i * 70}>
                  <li className="flex gap-4 rounded-2xl bg-white p-5 ring-1 ring-[#1B2152]/10">
                    <span className="grid h-11 w-11 shrink-0 place-items-center rounded-full bg-[#1B2152] font-display text-lg font-bold text-[#FFC93C]">
                      {i + 1}
                    </span>
                    <div>
                      <h3 className="font-display text-xl font-bold tracking-[-0.02em]">{s.title}</h3>
                      <p className="mt-1 text-base leading-snug text-[#1B2152]/75">{s.text}</p>
                    </div>
                  </li>
                </Reveal>
              ))}
            </ol>
          </div>
        </div>
      </section>

      {/* ---------- community band ---------- */}
      <section className="relative overflow-hidden bg-[#404898] text-white">
        <span className="pointer-events-none absolute -right-24 -top-24 h-80 w-80 rounded-full bg-white/10" aria-hidden="true" />
        <span className="pointer-events-none absolute -bottom-28 left-8 h-72 w-72 rounded-full bg-[#F05038]/30" aria-hidden="true" />
        <div className="relative mx-auto max-w-4xl px-4 py-20 text-center sm:px-6 md:py-28">
          <p className="font-display text-7xl leading-none text-[#FFC93C]">&ldquo;</p>
          <h2 className="font-display text-3xl font-bold leading-[1.1] tracking-[-0.03em] sm:text-5xl">
            We want every visit to feel easy, friendly and worth your time.
          </h2>
          <p className="mx-auto mt-6 max-w-2xl text-lg leading-relaxed text-white/80">
            Our team lives in the same neighbourhoods we serve. Shopping with us supports a local business that
            listens, learns and grows with its community.
          </p>
          <p className="mt-6 font-bold text-[#FFC93C]">The Value Mart family</p>
        </div>
      </section>

      {/* ---------- stores ---------- */}
      <section className="bg-[#1B2152] text-white">
        <div className="mx-auto max-w-6xl px-4 py-20 sm:px-6 md:py-28">
          <Reveal className="mb-12 flex flex-col gap-5 md:mb-14 md:flex-row md:items-end md:justify-between">
            <h2 className="max-w-xl font-display text-4xl font-bold leading-[1.02] tracking-[-0.04em] sm:text-5xl lg:text-6xl">
              Find us <span className="text-[#FFC93C]">close to home.</span>
            </h2>
            <Link
              href="/visit-us"
              className="inline-flex min-h-12 items-center gap-2 self-start rounded-full bg-[#F05038] px-6 text-base font-bold text-[#1B2152] transition-colors hover:bg-white focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white md:self-auto"
            >
              All store details
              <Arrow />
            </Link>
          </Reveal>

          <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {stores.map((s, i) => (
              <Reveal key={s.id} delay={i * 70}>
                <li>
                  <Link
                    href={`/visit-us#${s.id}`}
                    className="group relative flex h-full min-h-[16rem] flex-col overflow-hidden rounded-[1.75rem] bg-white/[0.06] p-6 ring-1 ring-white/10 transition hover:-translate-y-1.5 hover:bg-white/[0.1] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#FFC93C]"
                  >
                    <span
                      className="pointer-events-none absolute -bottom-6 -right-2 select-none font-display text-[9rem] font-extrabold leading-none text-transparent"
                      style={{ WebkitTextStroke: "2px rgba(255,201,60,0.35)" }}
                      aria-hidden="true"
                    >
                      {s.sector}
                    </span>
                    <span className="h-1.5 w-10 rounded-full bg-[#F05038]" aria-hidden="true" />
                    <p className="mt-4 text-base font-semibold text-white/70">Store Sector</p>
                    <p className="font-display text-5xl font-bold leading-none tracking-[-0.03em]">{s.sector}</p>
                    <p className="relative mt-3 max-w-[12rem] text-base leading-snug text-white/80">{s.place}</p>
                    <span className="relative mt-auto inline-flex items-center gap-2 pt-5 font-bold text-[#FFC93C]">
                      See location
                      <Arrow className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                    </span>
                  </Link>
                </li>
              </Reveal>
            ))}
          </ul>
        </div>
      </section>

      {/* ---------- FAQ ---------- */}
      <section className="bg-[#FFF8F3] text-[#1B2152]">
        <div className="mx-auto grid max-w-6xl gap-10 px-4 py-20 sm:px-6 md:py-28 lg:grid-cols-12 lg:gap-14">
          <Reveal className="lg:col-span-4">
            <h2 className="font-display text-4xl font-bold leading-[1.02] tracking-[-0.04em] sm:text-5xl">Good to know</h2>
            <p className="mt-4 text-lg leading-relaxed text-[#1B2152]/75">
              Quick answers to what customers ask us most. For anything else, just walk in or call.
            </p>
          </Reveal>

          <div className="lg:col-span-8">
            <div className="divide-y divide-[#1B2152]/15 border-y border-[#1B2152]/15">
              {faqs.map((f) => (
                <details key={f.q} className="group py-5">
                  <summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-display text-xl font-bold tracking-[-0.02em] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#1B2152] [&::-webkit-details-marker]:hidden">
                    {f.q}
                    <span className="grid h-9 w-9 shrink-0 place-items-center rounded-full bg-[#FFC93C] text-xl leading-none transition-transform group-open:rotate-45" aria-hidden="true">
                      +
                    </span>
                  </summary>
                  <p className="mt-3 max-w-2xl text-lg leading-relaxed text-[#1B2152]/80">{f.a}</p>
                </details>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ---------- closing call to action ---------- */}
      <section className="bg-[#F05038] text-[#1B2152]">
        <div className="mx-auto flex max-w-6xl flex-col items-start gap-6 px-4 py-16 sm:px-6 md:flex-row md:items-center md:justify-between md:py-20">
          <h2 className="max-w-xl font-display text-4xl font-bold leading-[1.02] tracking-[-0.04em] sm:text-5xl lg:text-6xl">
            Come say hello. We would love to meet you.
          </h2>
          <div className="flex flex-col gap-3 sm:flex-row">
            <Link
              href="/visit-us"
              className="inline-flex min-h-12 items-center justify-center gap-2 rounded-full bg-[#1B2152] px-7 text-base font-bold text-white transition-colors hover:bg-white hover:text-[#1B2152] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#1B2152]"
            >
              Find your store
              <Arrow />
            </Link>
            <Link
              href="/contact"
              className="inline-flex min-h-12 items-center justify-center rounded-full border-2 border-[#1B2152] px-7 text-base font-bold transition-colors hover:bg-[#1B2152] hover:text-white focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#1B2152]"
            >
              Contact us
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}