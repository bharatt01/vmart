import Link from "next/link";
import { Tomato, Orange, Leaf, Carrot, Onion, Chilli } from "./Produce";
import { site } from "../app/lib/site";

const tel = `tel:${site.phone.replace(/\s/g, "")}`;
const row = [Tomato, Leaf, Orange, Chilli, Carrot, Onion, Tomato, Leaf];

const INSTAGRAM_URL = "https://www.instagram.com/valuemart.fbd";
const FACEBOOK_URL = "https://www.facebook.com/profile.php?id=61595647127562";

/* Store addresses (same as the Visit Us page) */
const stores = [
  {
    name: "Store Sector 82",
    address: "Tigaon Road, Opposite Puri, Paranayam Residency, Sector 82, Faridabad, Haryana 121007",
  },
  {
    name: "Store Sector 77",
    address: "KLJ Society, Greater, Block A, Sector 77, Faridabad, Haryana 121006",
  },
  {
    name: "Store Sector 88",
    address: "Basement, RPS Central Mall, RPS City, Sector 88, Faridabad, Haryana 121014",
  },
  {
    name: "Store Sector 70",
    address: "Shop No. 5, 6, 7, 8, Royal Heritage Society, Sector 70, Faridabad, Haryana 121004",
  },
];

/* Original Instagram look: gradient rounded square with a white camera outline */
function InstagramIcon() {
  return (
    <svg viewBox="0 0 24 24" className="h-full w-full" aria-hidden="true">
      <defs>
        <linearGradient id="foot-ig-grad" x1="0%" y1="100%" x2="100%" y2="0%">
          <stop offset="0%" stopColor="#FEDA75" />
          <stop offset="25%" stopColor="#FA7E1E" />
          <stop offset="50%" stopColor="#D62976" />
          <stop offset="75%" stopColor="#962FBF" />
          <stop offset="100%" stopColor="#4F5BD5" />
        </linearGradient>
      </defs>
      <rect x="0" y="0" width="24" height="24" rx="6.5" fill="url(#foot-ig-grad)" />
      <rect x="5" y="5" width="14" height="14" rx="4" fill="none" stroke="#fff" strokeWidth="1.8" />
      <circle cx="12" cy="12" r="3.3" fill="none" stroke="#fff" strokeWidth="1.8" />
      <circle cx="16.4" cy="7.6" r="1" fill="#fff" />
    </svg>
  );
}

/* Original Facebook look: blue circle with a white "f" */
function FacebookIcon() {
  return (
    <svg viewBox="0 0 24 24" className="h-full w-full" aria-hidden="true">
      <circle cx="12" cy="12" r="12" fill="#1877F2" />
      <path
        d="M16.67 15.47l.53-3.47h-3.33v-2.25c0-.95.47-1.88 1.96-1.88h1.51V4.9s-1.37-.23-2.68-.23c-2.74 0-4.53 1.66-4.53 4.67V12H6.8v3.47h3.33V24h3.74v-8.53z"
        fill="#fff"
      />
    </svg>
  );
}

export default function Footer() {
  return (
    <footer className="relative isolate overflow-hidden bg-brand-navy text-white">
      {/* Shelf of produce sitting on the top edge */}
      <div className="pointer-events-none absolute inset-x-0 top-0 -z-0 flex -translate-y-1/2 justify-around px-4" aria-hidden="true">
        {row.map((C, i) => (
          <C
            key={i}
            className={`h-auto w-12 sm:w-16 md:w-20 ${i % 2 ? "rotate-12" : "-rotate-12"} ${i > 4 ? "hidden md:block" : ""}`}
          />
        ))}
      </div>

      {/* Giant faint wordmark */}
      <div
        className="pointer-events-none absolute -bottom-8 left-1/2 -z-10 -translate-x-1/2 select-none whitespace-nowrap font-display font-extrabold leading-none tracking-[-0.05em] text-transparent"
        style={{ fontSize: "clamp(5rem, 17vw, 15rem)", WebkitTextStroke: "2px rgba(255,201,60,0.16)" }}
        aria-hidden="true"
      >
        {site.name}
      </div>

      <div className="mx-auto grid max-w-6xl gap-12 px-4 pb-24 pt-24 sm:px-6 md:grid-cols-[1.1fr_0.7fr_1.5fr] md:pb-32 md:pt-28">
        <div>
          <p className="font-display text-3xl font-bold tracking-tight text-[#FFC93C]">{site.name}</p>
          <p className="mt-4 max-w-xs leading-relaxed text-white/70">
            Fresh vegetables, staples, dairy and everything for the home.
          </p>
        </div>

        <nav aria-label="Footer">
          <p className="text-xs font-bold uppercase tracking-[0.2em] text-white/50">Explore Us</p>
          <ul className="mt-4 space-y-2.5">
            {site.nav.map((item) => (
              <li key={item.href}>
                <Link href={item.href} className="font-medium text-white/85 transition hover:text-[#FFC93C] focus-visible:underline">
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div className="space-y-10">
          {/* Visit us: store addresses */}
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-white/50">Visit us</p>
            <ul className="mt-4 space-y-4">
              {stores.map((s) => (
                <li key={s.name}>
                  <p className="font-display text-base font-bold text-[#FFC93C]">{s.name}</p>
                  <address className="mt-0.5 text-sm not-italic leading-relaxed text-white/80">
                    {s.address}
                  </address>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact us: phone and social */}
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-white/50">Contact us</p>
            <p className="mt-4">
              <a
                href={tel}
                className="font-semibold text-[#FFC93C] underline decoration-2 underline-offset-4 hover:text-white"
              >
                {site.phone}
              </a>
            </p>

            <div className="mt-4 flex items-center gap-3">
              <a
                href={INSTAGRAM_URL}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Instagram (opens in a new tab)"
                className="block h-10 w-10 overflow-hidden rounded-xl shadow-md transition-transform hover:-translate-y-0.5 hover:scale-105 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
              >
                <InstagramIcon />
              </a>
              <a
                href={FACEBOOK_URL}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Facebook (opens in a new tab)"
                className="block h-10 w-10 overflow-hidden rounded-full shadow-md transition-transform hover:-translate-y-0.5 hover:scale-105 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
              >
                <FacebookIcon />
              </a>
            </div>
          </div>
        </div>
      </div>

      <div className="border-t border-white/10">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-2 px-4 py-5 text-sm text-white/50 sm:px-6">
          <p>© {new Date().getFullYear()} {site.name}. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}