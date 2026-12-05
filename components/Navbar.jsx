"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import Image from "next/image";
import { site } from "../app/lib/site";
import TopBar from "./TopBar";

const blockColors = ["bg-[#FFC93C]", "bg-[#E63B2E] text-white", "bg-[#1F8A4C] text-white", "bg-[#F28C0F]", "bg-[#FFE3A1]"];

const INSTAGRAM_URL = "https://www.instagram.com/valuemart.fbd";
const FACEBOOK_URL = "https://www.facebook.com/profile.php?id=61595647127562";
const YOUTUBE_URL = "https://www.youtube.com/channel/UCQxWILh8tL1odL7HNAr7KQA"; // replace with your real channel link

/* Colourful call icon: green circle with a white phone handset */
function CallIcon() {
  return (
    <svg viewBox="0 0 24 24" className="h-full w-full" aria-hidden="true">
      <circle cx="12" cy="12" r="12" fill="#25A244" />
      <path
        d="M17.3 14.9c-.9-.1-1.5-.3-2.1-.5-.3-.1-.6 0-.8.2l-.9.9a8.4 8.4 0 0 1-3.7-3.7l.9-.9c.2-.2.3-.5.2-.8-.2-.6-.4-1.2-.5-2.1 0-.4-.3-.6-.7-.6H7.5c-.4 0-.7.3-.7.7 0 5.4 4.4 9.8 9.8 9.8.4 0 .7-.3.7-.7v-1.5c0-.4-.3-.6-.7-.6z"
        fill="#fff"
        transform="translate(1.2 1.2) scale(0.9)"
      />
    </svg>
  );
}

/* Original Instagram look: gradient rounded square with a white camera outline.
   The gradient id is unique to this file so it never clashes with other icons on the page. */
function InstagramIcon() {
  return (
    <svg viewBox="0 0 24 24" className="h-full w-full" aria-hidden="true">
      <defs>
        <linearGradient id="nav-ig-grad" x1="0%" y1="100%" x2="100%" y2="0%">
          <stop offset="0%" stopColor="#FEDA75" />
          <stop offset="25%" stopColor="#FA7E1E" />
          <stop offset="50%" stopColor="#D62976" />
          <stop offset="75%" stopColor="#962FBF" />
          <stop offset="100%" stopColor="#4F5BD5" />
        </linearGradient>
      </defs>
      <rect x="0" y="0" width="24" height="24" rx="6.5" fill="url(#nav-ig-grad)" />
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

/* Original YouTube look: red rounded square with a white play triangle */
function YouTubeIcon() {
  return (
    <svg viewBox="0 0 24 24" className="h-full w-full" aria-hidden="true">
      <rect x="0" y="0" width="24" height="24" rx="6.5" fill="#FF0000" />
      <path d="M9.5 7.6v8.8l7.2-4.4-7.2-4.4z" fill="#fff" />
    </svg>
  );
}

const socials = [
  { label: "Instagram", href: INSTAGRAM_URL, Icon: InstagramIcon, round: false },
  { label: "Facebook", href: FACEBOOK_URL, Icon: FacebookIcon, round: true },
  { label: "YouTube", href: YOUTUBE_URL, Icon: YouTubeIcon, round: false },
];

export default function Navbar() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  // Collapse the info strip once the page is scrolled
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Close the mobile menu on navigation and on Escape
  useEffect(() => setOpen(false), [pathname]);
  useEffect(() => {
    const onKey = (e) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  const isActive = (href) => (href === "/" ? pathname === "/" : pathname.startsWith(href));
  const tel = `tel:${site.phone.replace(/\s/g, "")}`;

  return (
    <>
      <header className="sticky top-0 z-50">
        {/* Info strip */}
        <TopBar />

        {/* Main bar */}
        <div
          className={`border-b-2 border-brand-navy bg-white transition-shadow duration-300 ${
            scrolled ? "shadow-[0_5px_0_0_#FFC93C]" : ""
          }`}
        >
          <nav aria-label="Main" className="mx-auto flex h-[4.5rem] max-w-6xl items-center justify-between gap-6 px-4 sm:px-6">
           <Link
  href="/"
  aria-label={`${site.name} home`}
  className="flex shrink-0 items-center gap-2.5 rounded focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#E63B2E]"
>
  <Image src="/logo.png" alt="" width={816} height={227} priority className="h-11 w-auto" />
  <span className="hidden font-display text-xl font-extrabold leading-none tracking-[-0.03em] text-brand-navy min-[400px]:block sm:text-2xl">
    Value <span className="text-[#F05038]">Mart</span>
  </span>
</Link>

            {/* Desktop links */}
            <ul className="hidden items-center gap-1 md:flex">
              {site.nav.map((item) => {
                const active = isActive(item.href);
                return (
                  <li key={item.href}>
                    <Link
                      href={item.href}
                      aria-current={active ? "page" : undefined}
                      className={`group relative isolate block rounded-full px-4 py-2 font-display text-[1.02rem] font-bold tracking-tight transition-all duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E63B2E] ${
                        active
                          ? "bg-brand-navy text-[#FFC93C] shadow-[3px_3px_0_0_#E63B2E]"
                          : "text-brand-navy hover:-translate-y-0.5"
                      }`}
                    >
                      {item.label}
                      {!active && (
                        <span
                          className="absolute inset-x-2 bottom-1.5 -z-10 h-3 origin-left scale-x-0 rounded-sm bg-[#FFC93C] transition-transform duration-300 ease-out group-hover:scale-x-100"
                          aria-hidden="true"
                        />
                      )}
                    </Link>
                  </li>
                );
              })}
            </ul>

            <div className="flex items-center gap-2.5">
              {/* Call, colourful (desktop) */}
              <a
                href={tel}
                aria-label={`Call ${site.phone}`}
                className="hidden h-10 w-10 overflow-hidden rounded-full shadow-sm transition-transform hover:-translate-y-0.5 hover:scale-105 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E63B2E] lg:block"
              >
                <CallIcon />
              </a>

              {/* Instagram, Facebook and YouTube, original colours (desktop) */}
              {socials.map(({ label, href, Icon, round }) => (
                <a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`${label} (opens in a new tab)`}
                  className={`hidden h-10 w-10 overflow-hidden shadow-sm transition-transform hover:-translate-y-0.5 hover:scale-105 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E63B2E] lg:block ${
                    round ? "rounded-full" : "rounded-xl"
                  }`}
                >
                  <Icon />
                </a>
              ))}

              {/* Mobile toggle */}
              <button
                type="button"
                onClick={() => setOpen((v) => !v)}
                aria-expanded={open}
                aria-controls="mobile-menu"
                aria-label={open ? "Close menu" : "Open menu"}
                className="grid h-11 w-11 place-items-center rounded-xl border-2 border-brand-navy bg-[#FFC93C] text-brand-navy shadow-[3px_3px_0_0_var(--color-brand-navy)] transition-all active:translate-x-0.5 active:translate-y-0.5 active:shadow-none focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E63B2E] md:hidden"
              >
                <svg width="22" height="22" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                  {open ? (
                    <path d="M6 6l12 12M18 6L6 18" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" />
                  ) : (
                    <path d="M4 7h16M4 12h16M4 17h10" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" />
                  )}
                </svg>
              </button>
            </div>
          </nav>
        </div>

        {/* Mobile menu */}
        <div
          id="mobile-menu"
          hidden={!open}
          className="max-h-[calc(100svh-4.5rem)] overflow-y-auto border-b-2 border-brand-navy bg-[#FFF8EC] shadow-[0_8px_0_0_#FFC93C] md:hidden"
        >
          <ul className="mx-auto max-w-6xl px-4 py-3 sm:px-6">
            {site.nav.map((item, i) => {
              const active = isActive(item.href);
              return (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    aria-current={active ? "page" : undefined}
                    className="group flex items-center gap-4 border-b-2 border-brand-navy/10 py-4"
                  >
                    <span
                      className={`grid h-10 w-10 shrink-0 place-items-center rounded-xl border-2 border-brand-navy font-display text-sm font-bold text-brand-navy shadow-[2px_3px_0_0_var(--color-brand-navy)] ${
                        blockColors[i % blockColors.length]
                      }`}
                    >
                      {String(i + 1).padStart(2, "0")}
                    </span>
                    <span
                      className={`flex-1 font-display text-3xl font-bold tracking-tight ${
                        active ? "text-[#E63B2E]" : "text-brand-navy"
                      }`}
                    >
                      {item.label}
                    </span>
                    <span
                      className="text-2xl text-brand-navy transition-transform group-active:translate-x-1"
                      aria-hidden="true"
                    >
                      →
                    </span>
                  </Link>
                </li>
              );
            })}
            <li className="grid gap-3 py-5">
              <Link
                href="/contact#visit"
                className="rounded-full border-2 border-brand-navy bg-[#FFC93C] py-3.5 text-center font-bold text-brand-navy shadow-[4px_5px_0_0_var(--color-brand-navy)]"
              >
                Find our store
              </Link>

              {/* Call, colourful (mobile menu) */}
              <a
                href={tel}
                className="inline-flex items-center justify-center gap-2.5 rounded-full border-2 border-brand-navy bg-white py-2.5 text-center font-bold text-brand-navy"
              >
                <span className="block h-8 w-8 overflow-hidden rounded-full">
                  <CallIcon />
                </span>
                Call {site.phone}
              </a>

              {/* Instagram, Facebook and YouTube, original colours (mobile menu) */}
              <div className="flex justify-center gap-4 pt-1">
                {socials.map(({ label, href, Icon, round }) => (
                  <a
                    key={label}
                    href={href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`${label} (opens in a new tab)`}
                    className={`block h-12 w-12 overflow-hidden shadow-md transition active:scale-95 ${
                      round ? "rounded-full" : "rounded-xl"
                    }`}
                  >
                    <Icon />
                  </a>
                ))}
              </div>
            </li>
          </ul>
        </div>
      </header>

      <div
        className={`overflow-hidden bg-[#E63B2E] text-white transition-[max-height] duration-300 ${
          scrolled ? "max-h-0" : "max-h-10"
        }`}
      >
        <div className="mx-auto flex h-10 max-w-6xl items-center justify-between px-4 text-sm font-semibold sm:px-6">
          <p className="flex items-center gap-2">
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#FFC93C] opacity-80" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-[#FFC93C]" />
            </span>
            {site.hours}
          </p>
          <div className="hidden items-center gap-5 sm:flex">
            <span className="text-white/85">{site.address}</span>
            <span className="h-4 w-px bg-white/40" aria-hidden="true" />
            <a href={tel} className="font-bold text-[#FFC93C] hover:underline focus-visible:underline">
              {site.phone}
            </a>
          </div>
        </div>
      </div>
    </>
  );
}