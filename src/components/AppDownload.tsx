"use client";

import { ArrowRight, ArrowUpRight, X } from "lucide-react";
import { QRCodeSVG } from "qrcode.react";
import { useId, useRef, useState } from "react";
import { appLinks, type AppKind } from "@/content/site";

type Platform = "ios" | "android";

const STORES: Record<Platform, { store: string; device: string }> = {
  ios: { store: "App Store", device: "iPhone" },
  android: { store: "Google Play", device: "Android" },
};

function AppleIcon({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} fill="currentColor" aria-hidden="true">
      <path d="M12.152 6.896c-.948 0-2.415-1.078-3.96-1.04-2.04.027-3.91 1.183-4.961 3.014-2.117 3.675-.546 9.103 1.519 12.09 1.013 1.454 2.208 3.09 3.792 3.039 1.52-.065 2.09-.987 3.935-.987 1.831 0 2.35.987 3.96.948 1.637-.026 2.676-1.48 3.676-2.948 1.156-1.688 1.636-3.325 1.662-3.415-.039-.013-3.182-1.221-3.22-4.857-.026-3.04 2.48-4.494 2.597-4.559-1.429-2.09-3.623-2.324-4.39-2.376-2-.156-3.675 1.09-4.61 1.09zM15.53 3.83c.843-1.012 1.4-2.427 1.245-3.83-1.207.052-2.662.805-3.532 1.818-.78.896-1.454 2.338-1.273 3.714 1.338.104 2.715-.688 3.559-1.701" />
    </svg>
  );
}

function PlayIcon({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} fill="currentColor" aria-hidden="true">
      <path d="M22.018 13.298l-3.919 2.218-3.515-3.493 3.543-3.521 3.891 2.202a1.49 1.49 0 0 1 0 2.594zM1.337.924a1.486 1.486 0 0 0-.112.568v21.017c0 .217.045.419.124.6l11.155-11.087L1.337.924zm12.207 10.065l3.258-3.238L3.45.195a1.466 1.466 0 0 0-.946-.179l11.04 10.973zm0 2.067l-11 10.933c.298.036.612-.016.906-.183l13.324-7.54-3.23-3.21z" />
    </svg>
  );
}

const APPS: Record<AppKind, { kicker: string; name: string }> = {
  passenger: { kicker: "Rider app", name: "Vyberide" },
  driver: { kicker: "Driver app", name: "Vyberide Driver" },
};

const Icon = ({ p, className }: { p: Platform; className?: string }) =>
  p === "ios" ? <AppleIcon className={className} /> : <PlayIcon className={className} />;

/** "Download App" button. Opens a modal with a scannable QR code for iPhone or Android. */
export function DownloadApp({
  app = "passenger",
  className = "",
  label,
}: {
  /** Which app the modal offers: the rider app (default) or the driver app. */
  app?: AppKind;
  className?: string;
  /** Pass a label to render a plain text link (e.g. in the footer) instead of the lime button. */
  label?: string;
}) {
  const dialog = useRef<HTMLDialogElement>(null);
  const [platform, setPlatform] = useState<Platform>("ios");

  function open() {
    // Preselect the visitor's platform; the switch inside the modal lets them change it.
    setPlatform(/android/i.test(navigator.userAgent) ? "android" : "ios");
    dialog.current?.showModal();
  }
  const close = () => dialog.current?.close();
  const s = STORES[platform];
  const a = APPS[app];
  const links = appLinks[app];
  const titleId = useId();

  return (
    <>
      {label ? (
        <button type="button" onClick={open} aria-haspopup="dialog" className={`text-left ${className}`}>
          {label}
        </button>
      ) : (
        <button
          type="button"
          onClick={open}
          aria-haspopup="dialog"
          className={`btn btn-accent w-full sm:w-auto ${className}`}
        >
          <span className="flex items-center gap-1.5" aria-hidden="true">
            <AppleIcon className="size-[18px]" />
            <PlayIcon className="size-4" />
          </span>
          Download App
          <ArrowRight size={18} className="btn-arrow" aria-hidden="true" />
        </button>
      )}

      <dialog
        ref={dialog}
        className="qr-dialog"
        aria-labelledby={titleId}
        onClick={(e) => e.target === e.currentTarget && close()}
      >
        <div className="relative rounded-3xl bg-white p-6 text-ink shadow-[0_40px_80px_-30px_rgba(0,0,0,.55)] sm:p-8">
          <button
            type="button"
            onClick={close}
            aria-label="Close"
            className="absolute top-4 right-4 grid size-9 place-items-center rounded-full border border-hair text-slate transition-colors hover:text-ink"
          >
            <X size={16} aria-hidden="true" />
          </button>

          <p className="label text-slate">{a.kicker}</p>
          <h2 id={titleId} className="display mt-3 pr-10 text-[1.9rem]">
            Get {a.name} for {s.device}
          </h2>

          {/* Platform switch */}
          <div role="group" aria-label="Choose your phone" className="mt-6 grid grid-cols-2 gap-1 rounded-full bg-paper p-1">
            {(["ios", "android"] as Platform[]).map((p) => (
              <button
                key={p}
                type="button"
                aria-pressed={platform === p}
                onClick={() => setPlatform(p)}
                className={`flex h-10 items-center justify-center gap-2 rounded-full text-sm font-semibold transition-colors ${
                  platform === p ? "bg-white text-ink shadow-sm" : "text-slate hover:text-ink"
                }`}
              >
                <Icon p={p} className="size-4" />
                {p === "ios" ? "iPhone" : "Android"}
              </button>
            ))}
          </div>

          {/* QR stays on white in both themes so every camera can read it */}
          <div className="mx-auto mt-6 w-fit rounded-2xl border border-hair bg-[#ffffff] p-4">
            <QRCodeSVG
              key={platform}
              value={links[platform]}
              size={196}
              level="H"
              fgColor="#002E20"
              bgColor="#FFFFFF"
              marginSize={0}
              title={`QR code linking to ${a.name} on ${s.store}`}
              imageSettings={{ src: "/brand/vyberide-icon.svg", height: 40, width: 40, excavate: true }}
            />
          </div>
          <p className="mt-5 text-center leading-relaxed text-slate">
            Point your phone&apos;s camera at the code to open {a.name} on the {s.store}.
          </p>

          <div className="mt-6 flex items-center gap-3 text-xs text-slate" aria-hidden="true">
            <span className="h-px flex-1 bg-hair" />
            or
            <span className="h-px flex-1 bg-hair" />
          </div>
          <a
            href={links[platform]}
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn-accent mt-6 w-full"
          >
            Open the {s.store} <ArrowUpRight size={18} aria-hidden="true" />
          </a>
        </div>
      </dialog>
    </>
  );
}
