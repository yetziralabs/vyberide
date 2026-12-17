import { DownloadApp } from "./AppDownload";

/*
 * Hero background: a stylised night map of Lagos.
 * Mainland (Yaba) → Third Mainland Bridge → Ikoyi → Victoria Island → Lekki.
 * Geography is simplified for mood, not navigation.
 */

// Land masses (water is the background colour)
const MAINLAND =
  "M0 0 H1000 V118 C905 132 812 108 712 138 C612 166 548 150 498 186 C452 220 452 300 432 360 C416 410 388 442 336 458 C262 480 160 474 92 504 C52 520 22 532 0 538 Z";
const ISLAND = // Lagos Island + Ikoyi
  "M452 456 C470 440 492 446 506 434 C530 422 560 430 582 428 C606 426 640 440 648 462 C654 480 640 486 628 498 C606 516 572 512 548 522 C520 532 486 520 466 512 C444 502 436 474 452 456 Z";
const PENINSULA = // Victoria Island + Lekki
  "M556 548 C580 536 600 540 626 526 C660 510 704 508 744 494 C790 478 820 460 860 452 C902 444 950 436 1000 430 V560 C950 562 914 574 872 576 C830 580 806 592 770 596 C720 602 676 600 640 608 C606 614 576 610 562 598 C544 584 540 560 556 548 Z";
const APAPA = "M0 604 C80 592 180 562 262 562 C322 562 362 582 384 612 L384 700 L0 700 Z";

// Gbagada → Third Mainland Bridge → Ikoyi → Falomo → Lekki
const ROUTE =
  "M440 186 L500 178 Q516 178 514 196 C506 272 474 344 478 446 Q480 468 502 476 L588 488 Q614 492 612 516 L609 538 Q607 556 632 552 L770 518";

// Deterministic "city lights" so server and client render identically.
function lights() {
  let s = 11;
  const r = () => ((s = (s * 9301 + 49297) % 233280) / 233280);
  return Array.from({ length: 420 }, () => ({
    x: r() * 1000,
    y: r() * 700,
    o: 0.08 + r() * 0.34,
    big: r() > 0.93,
  }));
}

const MONO = "var(--font-mono), ui-monospace, monospace";
const SANS = "var(--font-sans), system-ui, sans-serif";

function Place({ x, y, children, size = 9.5 }: { x: number; y: number; children: string; size?: number }) {
  return (
    <text x={x} y={y} fill="#93ABA1" fillOpacity=".42" fontFamily={MONO} fontSize={size} letterSpacing="2.4">
      {children}
    </text>
  );
}

function LagosMap() {
  const pts = lights();
  return (
    <svg
      viewBox="0 0 1000 700"
      className="h-full w-full"
      preserveAspectRatio="xMidYMid slice"
      aria-hidden="true"
      focusable="false"
    >
      <defs>
        <clipPath id="land">
          <path d={MAINLAND} />
          <path d={ISLAND} />
          <path d={PENINSULA} />
          <path d={APAPA} />
        </clipPath>
        <pattern id="blocks-a" width="18" height="18" patternUnits="userSpaceOnUse" patternTransform="rotate(-9)">
          <path d="M18 0H0V18" fill="none" stroke="#93ABA1" strokeOpacity=".09" strokeWidth=".8" />
        </pattern>
        <pattern id="blocks-b" width="14" height="14" patternUnits="userSpaceOnUse" patternTransform="rotate(14)">
          <path d="M14 0H0V14" fill="none" stroke="#93ABA1" strokeOpacity=".1" strokeWidth=".7" />
        </pattern>
        <radialGradient id="glow" cx="62%" cy="58%" r="50%">
          <stop offset="0" stopColor="#6FC514" stopOpacity=".13" />
          <stop offset="1" stopColor="#6FC514" stopOpacity="0" />
        </radialGradient>
        <filter id="blur" x="-20%" y="-20%" width="140%" height="140%">
          <feGaussianBlur stdDeviation="7" />
        </filter>
      </defs>

      {/* water */}
      <rect width="1000" height="700" fill="#021611" />
      {/* swell lines in the lagoon and the Atlantic */}
      <g fill="none" stroke="#93ABA1" strokeOpacity=".07" strokeDasharray="1 7" strokeLinecap="round">
        <path d="M560 230 C680 200 820 190 1000 170" />
        <path d="M580 280 C700 250 840 240 1000 222" />
        <path d="M600 330 C720 305 860 292 1000 278" />
        <path d="M440 650 C600 640 800 628 1000 612" />
        <path d="M420 684 C600 676 800 664 1000 650" />
      </g>

      {/* land */}
      <g fill="#062a20">
        <path d={MAINLAND} />
        <path d={ISLAND} />
        <path d={PENINSULA} />
        <path d={APAPA} />
      </g>
      {/* street blocks + lights, kept on land */}
      <g clipPath="url(#land)">
        <rect width="1000" height="560" fill="url(#blocks-a)" />
        <rect y="420" width="1000" height="280" fill="url(#blocks-b)" />
        {pts.map((p, i) => (
          <circle key={i} cx={p.x} cy={p.y} r={p.big ? 1.6 : 0.9} fill="#F3F6F2" opacity={p.o} />
        ))}
      </g>
      {/* coastlines */}
      <g fill="none" stroke="#93ABA1" strokeOpacity=".22" strokeWidth="1">
        <path d={MAINLAND} />
        <path d={ISLAND} />
        <path d={PENINSULA} />
        <path d={APAPA} />
      </g>

      {/* arterial roads */}
      <g fill="none" stroke="#93ABA1" strokeOpacity=".2" strokeWidth="1.3" strokeLinecap="round">
        <path d="M0 300 H362" />
        <path d="M0 196 C140 200 300 186 440 186" />
        <path d="M292 300 L362 300 Q392 300 404 272 L440 186" />
        <path d="M292 0 V470" />
        <path d="M150 40 C170 200 140 340 160 480" />
        <path d="M600 0 C590 60 610 110 600 150" />
        <path d="M0 80 C300 92 620 60 1000 70" />
        <path d="M632 552 C760 520 880 486 1000 470" />
        <path d="M470 500 C520 470 580 468 630 470" />
        <path d="M0 560 C120 546 240 520 330 470" />
      </g>
      {/* bridges */}
      <g fill="none" stroke="#93ABA1" strokeOpacity=".38" strokeWidth="1.6" strokeLinecap="round">
        <path d="M514 196 C506 272 474 344 478 446" />
        <path d="M384 446 L452 474" />
        <path d="M612 516 L609 538" />
        <path d="M640 474 C680 470 712 484 730 498" />
      </g>

      {/* place names */}
      <Place x={56} y={146}>IKEJA</Place>
      <Place x={214} y={336}>YABA</Place>
      <Place x={660} y={250} size={10.5}>LAGOS LAGOON</Place>
      <Place x={528} y={430}>IKOYI</Place>
      <Place x={446} y={548}>LAGOS ISLAND</Place>
      <Place x={584} y={590}>VICTORIA ISLAND</Place>
      <Place x={862} y={520}>LEKKI</Place>
      <Place x={700} y={650} size={10.5}>ATLANTIC OCEAN</Place>
      <text
        x={0}
        y={0}
        transform="translate(522 300) rotate(-80)"
        fill="#93ABA1"
        fillOpacity=".34"
        fontFamily={MONO}
        fontSize="7.5"
        letterSpacing="2"
      >
        THIRD MAINLAND BRIDGE
      </text>

      <rect width="1000" height="700" fill="url(#glow)" />

      {/* route */}
      <path d={ROUTE} fill="none" stroke="#6FC514" strokeOpacity=".5" strokeWidth="9" filter="url(#blur)" className="fade-pin" />
      <path
        d={ROUTE}
        pathLength={1}
        className="hero-route"
        fill="none"
        stroke="#6FC514"
        strokeWidth="2.6"
        strokeLinecap="round"
        strokeLinejoin="round"
      />

      {/* pickup */}
      <circle cx="440" cy="186" r="7" fill="#03211a" stroke="#F3F6F2" strokeWidth="2" />
      <g className="fade-pin map-chip">
        <rect x="386" y="140" width="116" height="26" rx="13" fill="#0a3b2c" stroke="#F3F6F2" strokeOpacity=".14" />
        <text x="444" y="157" textAnchor="middle" fill="#F3F6F2" fillOpacity=".85" fontFamily={SANS} fontSize="11" fontWeight="600">
          Pickup · Gbagada
        </text>
      </g>

      {/* destination + trip card */}
      <g className="fade-pin">
        <circle cx="770" cy="518" r="16" fill="#6FC514" opacity=".16" className="map-pulse" />
        <circle cx="770" cy="518" r="6.5" fill="#6FC514" />
      </g>
      <g className="map-card">
        <rect x="690" y="398" width="200" height="86" rx="16" fill="#072b22" fillOpacity=".94" stroke="#F3F6F2" strokeOpacity=".14" />
        <text x="708" y="424" fill="#93ABA1" fontFamily={MONO} fontSize="8.5" letterSpacing="1.8">
          ARRIVING · LEKKI PHASE 1
        </text>
        <text x="708" y="452" fill="#F3F6F2" fontFamily={SANS} fontSize="20" fontWeight="700" letterSpacing="-.4">
          4 min
        </text>
        <circle cx="712" cy="469" r="3" fill="#6FC514" />
        <text x="721" y="472.5" fill="#F3F6F2" fillOpacity=".7" fontFamily={SANS} fontSize="10">
          Electric cabin · quiet ride
        </text>
        <path d="M770 484 V500" stroke="#F3F6F2" strokeOpacity=".2" strokeDasharray="2 3" />
      </g>

      {/* the car */}
      <g className="hero-car" style={{ offsetPath: `path("${ROUTE}")` }}>
        <circle r="11" fill="#6FC514" opacity=".22" />
        <circle r="4.5" fill="#F3F6F2" />
      </g>
    </svg>
  );
}

export function Hero() {
  return (
    <section id="top" className="relative isolate overflow-hidden bg-night text-paper">
      <div className="absolute inset-0 -z-10 opacity-55 md:left-[24%] md:opacity-100">
        <LagosMap />
      </div>
      {/* atmosphere: fade the map into the headline, the header and the next section */}
      <div className="pointer-events-none absolute inset-0 -z-10" aria-hidden="true">
        <div className="absolute inset-0 bg-night/30 md:hidden" />
        <div className="absolute inset-0 hidden bg-gradient-to-r from-night from-[24%] via-night/60 via-[40%] to-transparent to-[62%] md:block" />
        <div className="absolute inset-x-0 top-0 h-40 bg-gradient-to-b from-night to-transparent" />
        <div className="absolute inset-x-0 bottom-0 h-56 bg-gradient-to-t from-night to-transparent" />
        <div className="hero-grain absolute inset-0" />
      </div>

      <div className="mx-auto flex min-h-[100svh] max-w-[1280px] flex-col justify-center px-5 pb-16 pt-28 md:px-8 md:pb-20 md:pt-36">
        <div className="intro max-w-[52rem]">
          <p className="label flex items-center gap-3 text-mist">
            <span className="h-px w-8 bg-accent" aria-hidden="true" />
            Electric-first ride-hailing · Lagos
          </p>
          <h1 className="display mt-6 text-[clamp(3.1rem,8.2vw,6.6rem)]">
            Move better.
            <br />
            <span className="text-accent">Move quietly.</span>
          </h1>
          <p className="mt-7 max-w-[34rem] text-[1.075rem] leading-relaxed text-paper/75 md:text-lg">
            Experience convenient, reliable, and eco-friendly rides with Vyberide. Get where you need to go
            while making a positive difference for the environment.
          </p>
          {/* Wrapper keeps the modal out of the .intro stagger (which animates direct children) */}
          <div className="mt-9">
            <DownloadApp />
          </div>
        </div>
      </div>
    </section>
  );
}
