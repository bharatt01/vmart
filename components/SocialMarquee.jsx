"use client";

/* Brand colours: red #F05038   ink #1B2152
   Replace the two URLs below with your real profile links. */

const INSTAGRAM_URL = "https://www.instagram.com/YOUR-HANDLE";
const FACEBOOK_URL = "https://www.facebook.com/YOUR-PAGE";

function InstagramIcon() {
  return (
    <svg viewBox="0 0 24 24" className="h-5 w-5 fill-none stroke-current stroke-2" aria-hidden="true">
      <rect x="3" y="3" width="18" height="18" rx="5" />
      <circle cx="12" cy="12" r="4" />
      <circle cx="17.5" cy="6.5" r="0.9" fill="currentColor" stroke="none" />
    </svg>
  );
}

function FacebookIcon() {
  return (
    <svg viewBox="0 0 24 24" className="h-5 w-5 fill-none stroke-current stroke-2" aria-hidden="true">
      <path d="M14 8h3V4h-3a4 4 0 0 0-4 4v2H7v4h3v8h4v-8h3l1-4h-4V8a1 1 0 0 1 1-1z" strokeLinejoin="round" />
    </svg>
  );
}

const Star = () => (
  <svg viewBox="0 0 24 24" className="h-6 w-6 shrink-0 fill-[#F05038]" aria-hidden="true">
    <path d="M12 2l2.4 7.2L22 12l-7.6 2.8L12 22l-2.4-7.2L2 12l7.6-2.8z" />
  </svg>
);

function Group({ hidden = false }) {
  const tab = hidden ? -1 : undefined;
  const link =
    "inline-flex items-center gap-3 text-[#F05038] transition-colors hover:text-white focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white";
  const badge =
    "grid h-9 w-9 shrink-0 place-items-center rounded-full bg-[#F05038] text-[#1B2152]";

  return (
    <div className="flex shrink-0 items-center gap-8 pr-8 sm:gap-10 sm:pr-10" aria-hidden={hidden || undefined}>
      {[0, 1, 2].map((n) => (
        <div key={n} className="flex items-center gap-8 sm:gap-10">
          <span>Follow us on</span>

          <a href={INSTAGRAM_URL} target="_blank" rel="noopener noreferrer" tabIndex={tab} className={link}>
            <span className={badge}><InstagramIcon /></span>
            Instagram
          </a>

          <Star />
          <span>and</span>

          <a href={FACEBOOK_URL} target="_blank" rel="noopener noreferrer" tabIndex={tab} className={link}>
            <span className={badge}><FacebookIcon /></span>
            Facebook
          </a>

          <Star />
          <span className="outline-text">For more exciting offers</span>
          <Star />
        </div>
      ))}
    </div>
  );
}

export default function SocialMarquee() {
  return (
    <section
      aria-label="Follow us on Instagram and Facebook"
      className="social-marquee overflow-hidden bg-[#1B2152] py-4 text-white sm:py-5"
    >
      <style>{`
        @keyframes social-scroll {
          from { transform: translateX(0); }
          to   { transform: translateX(-100%); }
        }
        .social-track > div { animation: social-scroll 45s linear infinite; }
        .social-marquee:hover .social-track > div,
        .social-marquee:focus-within .social-track > div { animation-play-state: paused; }
        .outline-text { color: transparent; -webkit-text-stroke: 1.5px #fff; }
        @media (prefers-reduced-motion: reduce) {
          .social-track > div { animation: none; }
        }
      `}</style>

      <div className="social-track flex w-max items-center font-display text-2xl font-bold uppercase tracking-tight sm:text-3xl">
        <Group />
        <Group hidden />
      </div>
    </section>
  );
}