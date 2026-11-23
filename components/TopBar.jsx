"use client";

/* Brand colours: red #F05038   ink #1B2152
   Replace the two URLs below with your real profile links. */

const INSTAGRAM_URL = "https://www.instagram.com/valuemart.fbd";
const FACEBOOK_URL = "https://www.facebook.com/profile.php?id=61595647127562";

/* The first message is repeated at the end so the slide loops without a jump. */
const messages = [
  "Follow us on Instagram & Facebook",
  "Get more exciting offers",
  "Never miss a deal",
  "Follow us on Instagram & Facebook",
];

function InstagramIcon() {
  return (
    <svg viewBox="0 0 24 24" className="h-4 w-4 fill-none stroke-current stroke-2" aria-hidden="true">
      <rect x="3" y="3" width="18" height="18" rx="5" />
      <circle cx="12" cy="12" r="4" />
      <circle cx="17.5" cy="6.5" r="0.9" fill="currentColor" stroke="none" />
    </svg>
  );
}

function FacebookIcon() {
  return (
    <svg viewBox="0 0 24 24" className="h-4 w-4 fill-none stroke-current stroke-2" aria-hidden="true">
      <path d="M14 8h3V4h-3a4 4 0 0 0-4 4v2H7v4h3v8h4v-8h3l1-4h-4V8a1 1 0 0 1 1-1z" strokeLinejoin="round" />
    </svg>
  );
}

function SocialButton({ href, label, children }) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={label}
      className="grid h-7 w-7 place-items-center rounded-full bg-[#1B2152] text-white transition-transform hover:scale-110 hover:bg-white hover:text-[#F05038] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
    >
      {children}
    </a>
  );
}

export default function TopBar() {
  return (
    <div className="topbar relative overflow-hidden bg-[#F05038] text-white">
      <style>{`
        @keyframes topbar-shine {
          0%   { transform: translateX(-120%) skewX(-20deg); }
          60%, 100% { transform: translateX(700%) skewX(-20deg); }
        }
        .topbar-shine { animation: topbar-shine 6s ease-in-out infinite; }

        @keyframes topbar-slide {
          0%, 28%   { transform: translateY(0); }
          33%, 61%  { transform: translateY(-25%); }
          66%, 94%  { transform: translateY(-50%); }
          100%      { transform: translateY(-75%); }
        }
        .topbar-slide { animation: topbar-slide 9s cubic-bezier(.7,0,.3,1) infinite; }

        @media (prefers-reduced-motion: reduce) {
          .topbar-shine, .topbar-slide { animation: none; }
        }
      `}</style>

      {/* soft shine */}
      <span
        className="topbar-shine pointer-events-none absolute inset-y-0 left-0 w-1/12 bg-gradient-to-r from-transparent via-white/30 to-transparent"
        aria-hidden="true"
      />

      <div className="relative mx-auto flex h-10 max-w-6xl items-center gap-3 px-4 sm:px-6">
        {/* spacer keeps the message truly centred against the icons */}
        <div className="hidden w-[4.25rem] sm:block" aria-hidden="true" />

        {/* message window: fills the space and centres every line */}
        <div className="h-10 min-w-0 flex-1 overflow-hidden">
          <div className="topbar-slide">
            {messages.map((m, i) => (
              <p
                key={i}
                aria-hidden={i === messages.length - 1 || undefined}
                className="h-10 truncate text-center text-[11px] font-extrabold uppercase leading-10 tracking-[0.18em] sm:text-sm sm:tracking-[0.3em]"
              >
                {m}
              </p>
            ))}
          </div>
        </div>

        <div className="flex w-[4.25rem] shrink-0 items-center justify-end gap-2">
          <SocialButton href={INSTAGRAM_URL} label="Follow us on Instagram">
            <InstagramIcon />
          </SocialButton>
          <SocialButton href={FACEBOOK_URL} label="Follow us on Facebook">
            <FacebookIcon />
          </SocialButton>
        </div>
      </div>
    </div>
  );
}