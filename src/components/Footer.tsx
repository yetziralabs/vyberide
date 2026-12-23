import { contact, footerLinks, type FooterLink } from "@/content/site";
import { DownloadApp } from "./AppDownload";
import { Logo } from "./Logo";

function FooterItem({ label, href }: FooterLink) {
  const link = "transition-colors hover:text-paper";
  if (href === "app") return <DownloadApp label={label} className={link} />;
  if (href === "driver-app") return <DownloadApp app="driver" label={label} className={link} />;
  if (href === null)
    return (
      <span className="inline-flex items-center gap-2 text-paper/40">
        {label}
        <span className="rounded-full border border-white/10 px-1.5 py-px font-mono text-[0.6rem] tracking-wider uppercase">
          Soon
        </span>
      </span>
    );
  const external = href.startsWith("http");
  return (
    <a className={link} href={href} {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}>
      {label}
    </a>
  );
}

/** Brand marks for the "Connect With Us" column, keyed by link label. */
const SOCIAL_ICONS: Record<string, React.ReactNode> = {
  Instagram: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
      <rect x="2.5" y="2.5" width="19" height="19" rx="5.5" />
      <circle cx="12" cy="12" r="4.2" />
      <circle cx="17.4" cy="6.6" r=".6" fill="currentColor" />
    </svg>
  ),
  Facebook: (
    <svg viewBox="0 0 24 24" fill="currentColor">
      <path d="M13.5 21.5v-7.7h2.6l.4-3h-3V8.9c0-.9.3-1.5 1.5-1.5h1.6V4.7a21 21 0 0 0-2.3-.1c-2.3 0-3.9 1.4-3.9 4v2.2H7.8v3h2.6v7.7h3.1Z" />
    </svg>
  ),
  LinkedIn: (
    <svg viewBox="0 0 24 24" fill="currentColor">
      <path d="M6.9 8.9H3.6V20h3.3V8.9ZM5.25 3.5a1.9 1.9 0 1 0 0 3.8 1.9 1.9 0 0 0 0-3.8ZM20.4 13.6c0-3-1.6-4.9-4.2-4.9-1.5 0-2.5.8-3 1.6V8.9H10V20h3.3v-5.5c0-1.5.3-2.9 2.1-2.9s1.8 1.7 1.8 3V20h3.2v-6.4Z" />
    </svg>
  ),
  X: (
    <svg viewBox="0 0 24 24" fill="currentColor">
      <path d="M17.75 3h3.07l-6.7 7.66L22 21h-6.17l-4.83-6.32L5.47 21H2.4l7.17-8.2L2 3h6.33l4.37 5.77L17.75 3Zm-1.08 16.18h1.7L7.4 4.73H5.58l11.09 14.45Z" />
    </svg>
  ),
};

function SocialLinks({ links }: { links: FooterLink[] }) {
  return (
    <ul className="mt-5 flex flex-wrap gap-2.5 lg:gap-2">
      {links.map((l) =>
        l.href ? (
          <li key={l.label}>
            <a
              href={l.href}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`Vyberide on ${l.label}`}
              title={l.label}
              className="grid size-11 place-items-center rounded-full border lg:size-9 border-white/15 text-paper/75 transition-[color,border-color,background-color,transform] duration-300 hover:border-accent hover:bg-accent hover:text-night active:scale-95"
            >
              <span className="size-[18px] lg:size-4 [&>svg]:size-full" aria-hidden="true">
                {SOCIAL_ICONS[l.label] ?? l.label.slice(0, 1)}
              </span>
            </a>
          </li>
        ) : null,
      )}
    </ul>
  );
}

export function Footer() {
  const year = 2026;
  return (
    <footer className="bg-night pt-20 pb-24 text-paper md:pt-28 md:pb-28">
      <div className="mx-auto max-w-[1280px] px-5 md:px-8">
        <div className="grid gap-14 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <Logo />
            <p className="display mt-8 max-w-[24rem] text-[clamp(1.8rem,3.4vw,2.6rem)] text-paper/90">
              Electric Rides. A Cleaner Tomorrow.
            </p>
          </div>

          <nav
            aria-label="Footer"
            className="grid grid-cols-2 gap-x-8 gap-y-12 text-[0.95rem] sm:grid-cols-4 lg:col-span-8"
          >
            {footerLinks.map((col) => (
              <div key={col.title}>
                <p className="label text-mist">{col.title}</p>
                {col.title === "Connect With Us" ? (
                  <>
                    <SocialLinks links={col.links} />
                    {contact.phone && (
                      <a
                        href={`tel:${contact.phone.replace(/\s/g, "")}`}
                        className="mt-5 inline-block whitespace-nowrap text-paper/75 transition-colors hover:text-paper"
                      >
                        {contact.phone}
                      </a>
                    )}
                  </>
                ) : (
                  <ul className="mt-5 grid gap-3 text-paper/75">
                    {col.links.map((l) => (
                      <li key={l.label}>
                        <FooterItem {...l} />
                      </li>
                    ))}
                  </ul>
                )}
              </div>
            ))}
          </nav>
        </div>

        <div className="mt-16 flex flex-col gap-3 border-t border-white/10 pt-8 text-sm text-mist sm:flex-row sm:items-center sm:justify-between">
          <p>© {year} Vyberide. All rights reserved.</p>
          <p>
            Powered by <span className="font-medium text-white">Intelliserve</span>
          </p>
        </div>
      </div>
    </footer>
  );
}
