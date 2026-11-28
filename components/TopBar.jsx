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

/* Original Instagram look: gradient rounded square with a white camera outline */
function InstagramIcon() {
  return (
    <svg viewBox="0 0 24 24" className="h-full w-full" aria-hidden="true">
      <defs>
        <linearGradient id="ig-grad" x1="0%" y1="100%" x2="100%" y2="0%">
          <stop offset="0%" stopColor="#FEDA75" />
          <stop offset="25%" stopColor="#FA7E1E" />
          <stop offset="50%" stopColor="#D62976" />
          <stop offset="75%" stopColor="#962FBF" />
          <stop offset="100%" stopColor="#4F5BD5" />
        </linearGradient>
      </defs>
      <rect x="0" y="0" width="24" height="24" rx="6.5" fill="url(#ig-grad)" />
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

function SocialButton({ href, label, round, children }) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={label}
      className={`block h-7 w-7 overflow-hidden ring-2 ring-white/80 transition-transform hover:scale-110 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white ${
        round ? "rounded-full" : "rounded-lg"
      }`}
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
          <SocialButton href={FACEBOOK_URL} label="Follow us on Facebook" round>
            <FacebookIcon />
          </SocialButton>
        </div>
      </div>
    </div>
  );
}