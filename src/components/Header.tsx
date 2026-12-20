"use client";

import { Menu, X } from "lucide-react";
import { useEffect, useState } from "react";
import Link from "next/link";
import { Logo } from "./Logo";

const nav = [
  { href: "/#how", label: "How it works" },
  { href: "/#electric", label: "Electric" },
  { href: "/#safety", label: "Safety" },
  { href: "/#drive", label: "Drive" },
  { href: "/#faq", label: "FAQ" },
  { href: "/#contact", label: "Contact" },
];

export function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-[background-color,border-color,backdrop-filter] duration-500 ${
        scrolled || open
          ? "border-b border-white/8 bg-night/85 backdrop-blur-xl"
          : "border-b border-transparent"
      }`}
    >
      <div className="mx-auto flex h-16 max-w-[1280px] items-center justify-between px-5 text-paper md:h-[4.5rem] md:px-8">
        <Link href="/#top" aria-label="Vyberide home" onClick={() => setOpen(false)}>
          <Logo />
        </Link>

        <nav aria-label="Main" className="hidden lg:block">
          <ul className="flex items-center gap-8 text-[0.925rem] text-paper/75">
            {nav.map((n) => (
              <li key={n.href}>
                <Link href={n.href} className="transition-colors hover:text-paper">
                  {n.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div className="flex items-center gap-2">
          <Link href="/#drive" className="btn btn-accent !min-h-10 !px-4 text-sm">
            Drive with us
          </Link>
          <button
            type="button"
            className="grid size-10 place-items-center rounded-full border border-white/15 lg:hidden"
            aria-expanded={open}
            aria-controls="mobile-nav"
            aria-label={open ? "Close menu" : "Open menu"}
            onClick={() => setOpen((v) => !v)}
          >
            {open ? <X size={18} /> : <Menu size={18} />}
          </button>
        </div>
      </div>

      <div
        id="mobile-nav"
        hidden={!open}
        className="h-[calc(100dvh-4rem)] overflow-y-auto border-t border-white/8 bg-night px-5 pb-10 pt-6 lg:hidden"
      >
        <ul className="flex flex-col">
          {nav.map((n) => (
            <li key={n.href} className="border-b border-white/8">
              <a
                href={n.href}
                onClick={() => setOpen(false)}
                className="display flex items-center justify-between py-5 text-3xl text-paper"
              >
                {n.label}
              </a>
            </li>
          ))}
        </ul>
        <div className="mt-8">
          <Link href="/#drive" onClick={() => setOpen(false)} className="btn btn-accent w-full">
            Drive with Vyberide
          </Link>
        </div>
      </div>
    </header>
  );
}
