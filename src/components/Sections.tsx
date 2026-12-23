import { Check, Plus } from "lucide-react";
import { contact, driverPoints, driverRecruitmentOpen, driverRequirements, faqs, pillars, safety, steps } from "@/content/site";
import { ContactForm, DriverForm } from "./Forms";

const wrap = "mx-auto max-w-[1280px] px-5 md:px-8";

/* ---------------- Pillars ---------------- */
export function Pillars() {
  return (
    <section aria-labelledby="pillars-h" className="bg-paper py-24 md:py-36">
      <div className={wrap}>
        <div className="grid gap-10 md:grid-cols-12">
          <p className="label text-slate md:col-span-3 md:pt-3" data-reveal>
            Why Vyberide
          </p>
          <h2
            id="pillars-h"
            className="display text-[clamp(2.2rem,5.2vw,4.4rem)] text-ink md:col-span-9"
            data-reveal
          >
            Ride-hailing, rebuilt around how the trip <span className="text-accent-ink">actually feels.</span>
          </h2>
        </div>

        <ol className="mt-16 grid border-t border-hair md:mt-24 md:grid-cols-3">
          {pillars.map((p, i) => (
            <li
              key={p.n}
              data-reveal
              style={{ "--d": `${i * 90}ms` } as React.CSSProperties}
              className={`border-b border-hair py-8 md:border-b-0 md:py-10 ${i > 0 ? "md:border-l md:pl-8" : ""} md:pr-8`}
            >
              <span className="label text-accent-ink">{p.n}</span>
              <h3 className="mt-5 font-display text-2xl font-bold tracking-tight text-ink">{p.title}</h3>
              <p className="mt-3 max-w-[26rem] leading-relaxed text-slate">{p.body}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

/* ---------------- How it works ---------------- */
function RequestUI() {
  return (
    <div className="rounded-2xl border border-hair bg-white p-4 shadow-[0_20px_40px_-24px_rgba(0,46,32,.25)]">
      <div className="flex items-center gap-3 rounded-xl bg-paper px-3.5 py-3">
        <span className="size-2.5 rounded-full border-2 border-ink" />
        <span className="text-sm text-slate">Your location</span>
      </div>
      <div className="ml-[1.1rem] h-3 w-px bg-hair" />
      <div className="flex items-center gap-3 rounded-xl border border-accent/50 px-3.5 py-3">
        <span className="size-2.5 rounded-full bg-accent" />
        <span className="text-sm font-medium text-ink">Where to?</span>
        <span className="ml-auto h-4 w-px animate-pulse bg-ink" />
      </div>
    </div>
  );
}
function ConnectUI() {
  return (
    <div className="rounded-2xl border border-hair bg-white p-4 shadow-[0_20px_40px_-24px_rgba(0,46,32,.25)]">
      <div className="flex items-center gap-3">
        <div className="grid size-11 place-items-center rounded-full bg-navy font-display text-sm font-bold text-paper">
          AO
        </div>
        <div>
          <p className="text-sm font-semibold text-ink">Driver matched</p>
          <p className="text-xs text-slate">Electric sedan · Plate shown in app</p>
        </div>
      </div>
      <div className="mt-4 flex items-center justify-between rounded-xl bg-paper px-3.5 py-2.5">
        <span className="label text-slate">Arriving</span>
        <span className="font-mono text-sm font-medium text-ink">4 min</span>
      </div>
    </div>
  );
}
function MoveUI() {
  return (
    <div className="rounded-2xl border border-hair bg-white p-4 shadow-[0_20px_40px_-24px_rgba(0,46,32,.25)]">
      <div className="flex items-center justify-between">
        <span className="text-sm font-semibold text-ink">On your way</span>
        <span className="label text-slate">Live</span>
      </div>
      <div className="relative mt-4 h-1.5 rounded-full bg-paper">
        <div className="absolute inset-y-0 left-0 w-[62%] rounded-full bg-accent" />
        <div className="absolute top-1/2 left-[62%] size-3.5 -translate-x-1/2 -translate-y-1/2 rounded-full border-2 border-white bg-accent shadow" />
      </div>
      <div className="mt-3 flex justify-between text-xs text-slate">
        <span>Pickup</span>
        <span>Destination</span>
      </div>
    </div>
  );
}

export function HowItWorks() {
  const ui = [RequestUI, ConnectUI, MoveUI];
  return (
    <section id="how" aria-labelledby="how-h" className="bg-white py-24 md:py-36">
      <div className={wrap}>
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div>
            <p className="label text-slate" data-reveal>
              How it works
            </p>
            <h2 id="how-h" className="display mt-5 text-[clamp(2.2rem,5.2vw,4.4rem)] text-ink" data-reveal>
              Three stops. <br className="hidden sm:block" />
              No surprises.
            </h2>
          </div>
          <p className="label text-slate/80 md:pb-3" data-reveal>
            Illustrative app preview
          </p>
        </div>

        <div className="relative mt-16 md:mt-24" data-inview>
          {/* route line: horizontal on desktop, vertical on mobile */}
          <span aria-hidden="true" className="route-bar route-bar-x absolute top-[7px] left-2 right-0 hidden h-0.5 bg-accent md:block" />
          <span aria-hidden="true" className="route-bar route-bar-y absolute top-2 bottom-0 left-[7px] w-0.5 bg-accent md:hidden" />

          <ol className="grid gap-14 md:grid-cols-3 md:gap-10">
            {steps.map((s, i) => {
              const UI = ui[i];
              return (
                <li key={s.n} className="relative pl-10 md:pl-0" data-reveal style={{ "--d": `${300 + i * 350}ms` } as React.CSSProperties}>
                  <span
                    className={`absolute top-0 left-0 grid size-4 place-items-center rounded-full ${
                      i === 2 ? "bg-accent" : "border-2 border-accent bg-white"
                    } md:relative`}
                    aria-hidden="true"
                  />
                  <div className="md:mt-8">
                    <span className="label text-accent-ink">{s.n}</span>
                    <h3 className="mt-3 font-display text-3xl font-bold tracking-tight text-ink">{s.title}</h3>
                    <p className="mt-3 max-w-[22rem] leading-relaxed text-slate">{s.body}</p>
                    <div className="mt-8 max-w-[22rem]">
                      <UI />
                    </div>
                  </div>
                </li>
              );
            })}
          </ol>
        </div>
      </div>
    </section>
  );
}

/* ---------------- The quiet ride (EV) ---------------- */
function QuietWave() {
  // A noisy waveform (the city) that resolves into a calm line (the cabin).
  let d = "M0 100";
  for (let x = 4; x <= 520; x += 4) {
    const amp = Math.max(0, 1 - x / 520) ** 1.6 * 70;
    const y = 100 + Math.sin(x * 0.19) * amp * (0.55 + 0.45 * Math.sin(x * 0.047 + 1.3));
    d += ` L${x} ${y.toFixed(1)}`;
  }
  d += " L1000 100";
  return (
    <svg viewBox="0 0 1000 200" className="h-auto w-full" aria-hidden="true">
      <path d={d} pathLength={1} className="wave-noise" fill="none" stroke="#93ABA1" strokeOpacity=".55" strokeWidth="1.6" />
      <path d="M520 100 H1000" stroke="#6FC514" strokeWidth="2.4" strokeLinecap="round" className="wave-noise" pathLength={1} />
      <circle cx="1000" cy="100" r="0" fill="#6FC514" />
    </svg>
  );
}

export function QuietRide() {
  return (
    <section id="electric" aria-labelledby="ev-h" className="overflow-hidden bg-night py-24 text-paper md:py-36">
      <div className={wrap}>
        <div className="grid gap-12 md:grid-cols-12">
          <div className="md:col-span-7">
            <p className="label text-mist" data-reveal>
              Electric-first
            </p>
            <h2 id="ev-h" className="display mt-5 text-[clamp(2.6rem,6.4vw,5.6rem)]" data-reveal>
              Lagos is loud.
              <br />
              <span className="text-mist">Your ride doesn&apos;t have to be.</span>
            </h2>
          </div>
          <p className="self-end text-lg leading-relaxed text-paper/70 md:col-span-5" data-reveal>
            Electric vehicles are at the centre of how we&apos;re building Vyberide. No engine noise, no idling
            vibration, no fumes at the kerb — just a calmer space between where you are and where you&apos;re going.
          </p>
        </div>

        <figure className="mt-16 md:mt-24" data-inview>
          <div className="flex justify-between text-mist">
            <span className="label">Outside: the city</span>
            <span className="label text-accent">Inside: the cabin</span>
          </div>
          <div className="mt-6 -mx-5 md:mx-0">
            <QuietWave />
          </div>
          <figcaption className="sr-only">An illustration of noisy sound waves settling into a calm, flat line.</figcaption>
        </figure>

        <dl className="mt-16 grid gap-px overflow-hidden rounded-2xl border border-white/10 bg-white/10 md:mt-24 md:grid-cols-3">
          {[
            ["Quieter cabins", "Electric drivetrains are near-silent, so conversations, calls and rest come easier."],
            ["Nothing at the kerb", "Electric vehicles have no tailpipe, so there's nothing to breathe in while you wait."],
            ["Our fleet, in the open", "We'll publish the vehicles and charging approach for the pilot before launch."],
          ].map(([t, b], i) => (
            <div key={t} className="bg-night p-7 md:p-9" data-reveal style={{ "--d": `${i * 90}ms` } as React.CSSProperties}>
              <dt className="font-display text-xl font-bold tracking-tight">{t}</dt>
              <dd className="mt-3 leading-relaxed text-paper/65">{b}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}

/* ---------------- Safety ---------------- */
export function Safety() {
  return (
    <section id="safety" aria-labelledby="safety-h" className="bg-paper py-24 md:py-36">
      <div className={`${wrap} grid gap-14 md:grid-cols-12`}>
        <div className="md:col-span-5">
          <div className="md:sticky md:top-28">
            <p className="label text-slate" data-reveal>
              Safety &amp; trust
            </p>
            <h2 id="safety-h" className="display mt-5 text-[clamp(2.2rem,4.2vw,3.5rem)] text-ink" data-reveal>
              Calm comes from knowing what happens next.
            </h2>
            <p className="mt-6 max-w-[28rem] leading-relaxed text-slate" data-reveal>
              Here&apos;s what we&apos;re building in from day one. Each commitment is labelled with where it stands
              today, and we&apos;ll publish exactly how each one works before the first ride.
            </p>
          </div>
        </div>
        <ul className="border-t border-hair md:col-span-7">
          {safety.map((s, i) => (
            <li
              key={s.title}
              className="grid gap-3 border-b border-hair py-8 sm:grid-cols-[3rem_1fr_auto] sm:gap-6 md:py-10"
              data-reveal
              style={{ "--d": `${i * 80}ms` } as React.CSSProperties}
            >
              <span className="label pt-1.5 text-accent-ink">0{i + 1}</span>
              <div>
                <h3 className="font-display text-2xl font-bold tracking-tight text-ink">{s.title}</h3>
                <p className="mt-2 max-w-[30rem] leading-relaxed text-slate">{s.body}</p>
              </div>
              <span className="label h-fit w-fit rounded-full border border-hair bg-white px-3 py-1.5 text-slate">
                {s.tag}
              </span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

/* ---------------- Drive ---------------- */
export function Drive() {
  return (
    <section id="drive" aria-labelledby="drive-h" className="bg-navy py-24 text-paper md:py-36">
      <div className={`${wrap} grid gap-16 lg:grid-cols-12`}>
        <div className="lg:col-span-6">
          <p className="label text-mist" data-reveal>
            Drive with Vyberide
          </p>
          <h2 id="drive-h" className="display mt-5 text-[clamp(2.6rem,6vw,5.2rem)]" data-reveal>
            Drive a new <span className="text-accent">direction.</span>
          </h2>
          <ul className="mt-12 grid gap-8">
            {driverPoints.map((p, i) => (
              <li key={p.title} className="grid grid-cols-[2.5rem_1fr]" data-reveal style={{ "--d": `${i * 80}ms` } as React.CSSProperties}>
                <span className="label pt-1.5 text-accent">0{i + 1}</span>
                <div>
                  <h3 className="font-display text-xl font-bold tracking-tight">{p.title}</h3>
                  <p className="mt-2 leading-relaxed text-paper/65">{p.body}</p>
                </div>
              </li>
            ))}
          </ul>

          <div className="mt-12 rounded-2xl border border-white/10 p-6 md:p-7" data-reveal>
            <p className="label text-mist">What you&apos;ll likely need</p>
            <ul className="mt-5 grid gap-3">
              {driverRequirements.map((r) => (
                <li key={r} className="flex gap-3 text-paper/85">
                  <Check size={18} className="mt-0.5 flex-none text-accent" aria-hidden="true" />
                  {r}
                </li>
              ))}
            </ul>
            <p className="mt-5 text-sm text-mist">The final list is confirmed during onboarding.</p>
          </div>
        </div>

        <div className="lg:order-first lg:col-span-6 lg:pr-6">
          <div className="rounded-3xl bg-night p-6 shadow-[0_40px_80px_-40px_rgba(0,0,0,.6)] sm:p-9 lg:sticky lg:top-28" data-reveal>
            {driverRecruitmentOpen ? (
              <>
                <h3 className="font-display text-2xl font-bold tracking-tight">Register your interest</h3>
                <p className="mt-2 text-paper/65">Takes about a minute. We&apos;ll follow up with next steps.</p>
                <DriverForm />
              </>
            ) : (
              <>
                <h3 className="font-display text-2xl font-bold tracking-tight">Driver sign-ups are paused</h3>
                <p className="mt-3 text-paper/70">
                  We&apos;re not taking new driver registrations right now. Please check back soon.
                </p>
              </>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}

/* ---------------- FAQ ---------------- */
export function Faq() {
  return (
    <section id="faq" aria-labelledby="faq-h" className="bg-paper py-24 md:py-36">
      <div className={`${wrap} grid gap-12 md:grid-cols-12`}>
        <div className="md:col-span-4">
          <p className="label text-slate">FAQ</p>
          <h2 id="faq-h" className="display mt-5 text-[clamp(2.2rem,4.6vw,3.6rem)] text-ink">
            Frequently Asked Questions
          </h2>
          <p className="mt-5 max-w-[22rem] leading-relaxed text-slate">
            If it isn&apos;t confirmed yet, we&apos;ll say so.
          </p>
        </div>
        <div className="faq border-t border-ink/15 md:col-span-8">
          {faqs.map((f, i) => (
            <details key={f.q} className="group border-b border-ink/15">
              <summary className="flex items-center justify-between gap-6 py-6 font-display text-lg font-semibold tracking-tight text-ink md:text-xl">
                <span className="flex gap-4">
                  <span className="pt-[0.3em] font-mono text-xs font-medium tracking-normal text-accent-ink">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  {f.q}
                </span>
                <Plus size={20} className="faq-icon flex-none text-accent-ink" aria-hidden="true" />
              </summary>
              <p className="max-w-[40rem] pb-7 pl-8 leading-relaxed text-slate">{f.a}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}

export function Contact() {
  return (
    <section id="contact" aria-labelledby="contact-h" className="bg-white py-24 md:py-36">
      <div className={`${wrap} grid gap-12 md:grid-cols-12`}>
        <div className="md:col-span-5" data-reveal>
          <p className="label text-slate">Contact</p>
          <h2 id="contact-h" className="display mt-5 text-[clamp(2.2rem,4.6vw,3.6rem)] text-ink">
            Get in touch.
          </h2>
          <p className="mt-5 max-w-[26rem] leading-relaxed text-slate">
            Questions about rides, payments or driving with Vyberide? Send us a message and our team will reply by email.
          </p>
          {contact.phone && (
            <p className="mt-8 text-sm text-slate">
              Prefer to call?{" "}
              <a
                href={`tel:${contact.phone.replace(/\s/g, "")}`}
                className="font-medium whitespace-nowrap text-ink underline underline-offset-4 hover:text-accent-ink"
              >
                {contact.phone}
              </a>
            </p>
          )}
          {contact.email && (
            <p className="mt-3 text-sm text-slate">
              Prefer email?{" "}
              <a href={`mailto:${contact.email}`} className="font-medium text-ink underline underline-offset-4 hover:text-accent-ink">
                {contact.email}
              </a>
            </p>
          )}
        </div>
        <div className="rounded-3xl border border-hair bg-paper/60 p-6 md:col-span-7 md:p-10" data-reveal>
          <h3 className="font-display text-xl font-semibold tracking-tight text-ink">Send us a message</h3>
          <ContactForm />
        </div>
      </div>
    </section>
  );
}
