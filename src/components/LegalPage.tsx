import type { ReactNode } from "react";
import { BackToTop } from "./BackToTop";
import { Footer } from "./Footer";
import { Header } from "./Header";

/** Content building blocks for a legal page section. */
export type Block =
  | { p: string }
  | { h: string }
  | { ul: string[] }
  | { dl: { term: string; desc: string }[] };

export type LegalSection = { id: string; title: string; blocks: Block[] };

/** Shows a value, or a highlighted "[placeholder]" while it's still to be filled in (see site.ts). */
export function Fill({ value, placeholder }: { value: string; placeholder: string }) {
  if (value) return <>{value}</>;
  return <mark className="rounded bg-pending/25 px-1.5 py-0.5 font-medium text-ink">[{placeholder}]</mark>;
}

function Blocks({ blocks }: { blocks: Block[] }) {
  return (
    <>
      {blocks.map((b, i) => {
        if ("p" in b) return <p key={i}>{b.p}</p>;
        if ("h" in b)
          return (
            <h3 key={i} className="!mt-9 font-display text-lg font-bold tracking-tight text-ink">
              {b.h}
            </h3>
          );
        if ("ul" in b)
          return (
            <ul key={i} className="grid gap-2.5">
              {b.ul.map((item) => (
                <li key={item} className="flex gap-3">
                  <span className="mt-[0.7em] size-1.5 flex-none rounded-full bg-accent" aria-hidden="true" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          );
        return (
          <dl key={i} className="grid gap-px overflow-hidden rounded-2xl border border-hair bg-hair">
            {b.dl.map((d) => (
              <div key={d.term} className="grid gap-1 bg-white p-5 sm:grid-cols-[11rem_1fr] sm:gap-6">
                <dt className="font-semibold text-ink">{d.term}</dt>
                <dd>{d.desc}</dd>
              </div>
            ))}
          </dl>
        );
      })}
    </>
  );
}

const num = (n: number) => String(n).padStart(2, "0");

function Heading({ id, n, children }: { id: string; n: number; children: ReactNode }) {
  return (
    <h2 id={id} className="display flex gap-4 text-[clamp(1.5rem,2.6vw,2rem)] text-ink">
      <span className="pt-[0.35em] font-mono text-sm font-medium tracking-normal text-accent-ink">{num(n)}</span>
      {children}
    </h2>
  );
}

/**
 * Shared layout for legal pages (Privacy, Cookies, Terms): dark title band, sticky
 * contents list on desktop, numbered sections and a closing "Contact Us" card.
 */
export function LegalPage({
  title,
  effectiveDate,
  lastUpdated,
  sections,
  contactTitle = "Contact Us",
  contactTeam = "Vyberide Privacy Team",
  contactIntro,
  contact,
  closing,
}: {
  title: string;
  effectiveDate: string;
  lastUpdated: string;
  sections: LegalSection[];
  contactTitle?: string;
  contactTeam?: string;
  contactIntro: string;
  /** Rows of the contact card, e.g. Email / Website / Address. */
  contact: { label: string; value: ReactNode }[];
  closing: ReactNode;
}) {
  const toc = [...sections.map((s) => ({ id: s.id, title: s.title })), { id: "contact", title: contactTitle }];

  return (
    <>
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[60] focus:rounded-full focus:bg-accent focus:px-4 focus:py-2 focus:text-night"
      >
        Skip to content
      </a>
      <Header />
      <main id="main">
        {/* Title band */}
        <section className="bg-night text-paper">
          <div className="mx-auto max-w-[1280px] px-5 pt-36 pb-16 md:px-8 md:pt-44 md:pb-20">
            <p className="label flex items-center gap-3 text-mist">
              <span className="h-px w-8 bg-accent" aria-hidden="true" />
              Legal
            </p>
            <h1 className="display mt-6 text-[clamp(2.8rem,7vw,5.4rem)]">{title}</h1>
            <dl className="mt-10 flex flex-wrap gap-x-12 gap-y-4 text-sm">
              {[
                ["Effective date", effectiveDate],
                ["Last updated", lastUpdated],
              ].map(([label, value]) => (
                <div key={label}>
                  <dt className="label text-mist">{label}</dt>
                  <dd className="mt-2 text-paper/85">{value || <span className="text-pending">[Insert Date]</span>}</dd>
                </div>
              ))}
            </dl>
          </div>
        </section>

        {/* Policy */}
        <section className="bg-paper py-16 md:py-24">
          <div className="mx-auto grid max-w-[1280px] gap-12 px-5 md:px-8 lg:grid-cols-12">
            <nav aria-label="On this page" className="lg:col-span-3">
              <div className="lg:sticky lg:top-28">
                <p className="label text-slate">On this page</p>
                <ol className="mt-5 grid gap-2.5 text-[0.95rem] text-slate">
                  {toc.map((t, i) => (
                    <li key={t.id}>
                      <a href={`#${t.id}`} className="group flex gap-3 transition-colors hover:text-ink">
                        <span className="w-5 flex-none font-mono text-xs leading-6 text-slate/70 group-hover:text-accent-ink">
                          {num(i + 1)}
                        </span>
                        {t.title}
                      </a>
                    </li>
                  ))}
                </ol>
              </div>
            </nav>

            <article className="max-w-[44rem] lg:col-span-8 lg:col-start-5">
              {sections.map((s, i) => (
                <section
                  key={s.id}
                  id={s.id}
                  aria-labelledby={`${s.id}-h`}
                  className="scroll-mt-28 border-t border-hair pt-10 pb-12 first:border-t-0 first:pt-0"
                >
                  <Heading id={`${s.id}-h`} n={i + 1}>
                    {s.title}
                  </Heading>
                  <div className="mt-6 grid gap-5 text-[1.03rem] leading-relaxed text-slate">
                    <Blocks blocks={s.blocks} />
                  </div>
                </section>
              ))}

              <section id="contact" aria-labelledby="contact-h" className="scroll-mt-28 border-t border-hair pt-10">
                <Heading id="contact-h" n={sections.length + 1}>
                  {contactTitle}
                </Heading>
                <p className="mt-6 text-[1.03rem] leading-relaxed text-slate">{contactIntro}</p>
                <div className="mt-6 rounded-3xl bg-white p-6 ring-1 ring-hair sm:p-8">
                  <p className="font-display text-lg font-bold text-ink">{contactTeam}</p>
                  <dl className="mt-5 grid gap-4 text-[0.98rem] sm:grid-cols-[7rem_1fr]">
                    {contact.map((c) => (
                      <div key={c.label} className="contents">
                        <dt className="label pt-1 text-slate">{c.label}</dt>
                        <dd className="text-ink">{c.value}</dd>
                      </div>
                    ))}
                  </dl>
                </div>
                <p className="display mt-14 text-[clamp(1.4rem,2.4vw,1.8rem)] text-ink">{closing}</p>
              </section>
            </article>
          </div>
        </section>
      </main>
      <Footer />
      <BackToTop />
    </>
  );
}

/** Email row value: a mailto link once set, otherwise the highlighted placeholder. */
export function EmailValue({ email, placeholder }: { email: string; placeholder: string }) {
  return email ? (
    <a href={`mailto:${email}`} className="underline underline-offset-2">
      {email}
    </a>
  ) : (
    <Fill value="" placeholder={placeholder} />
  );
}
