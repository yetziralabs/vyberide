import { contact } from "@/content/site";

export type FormKind = "driver" | "contact";

/**
 * Where each form posts to.
 * - contact: NEXT_PUBLIC_CONTACT_ENDPOINT, or FormSubmit (formsubmit.co) relaying
 *   to contact.email in src/content/site.ts. FormSubmit emails the owner once to
 *   confirm the address before the first message is delivered.
 * - driver: NEXT_PUBLIC_FORM_ENDPOINT.
 */
function endpointFor(kind: FormKind): string | undefined {
  if (kind === "contact") {
    if (process.env.NEXT_PUBLIC_CONTACT_ENDPOINT) return process.env.NEXT_PUBLIC_CONTACT_ENDPOINT;
    if (contact.email) return `https://formsubmit.co/ajax/${encodeURIComponent(contact.email)}`;
    return undefined;
  }
  return process.env.NEXT_PUBLIC_FORM_ENDPOINT;
}

export type SubmitResult = { ok: true } | { ok: false; message: string };

/**
 * Sends a form submission.
 *
 * Set NEXT_PUBLIC_FORM_ENDPOINT to a real endpoint (Formspree, a CRM webhook,
 * or your own API) before launch. Without it, submissions are simulated so the
 * full UX can be reviewed — nothing is stored.
 *
 * QA tip: add `?formdemo=error` to the URL to simulate a server failure.
 */
export async function submitForm(kind: FormKind, data: Record<string, string>): Promise<SubmitResult> {
  const endpoint = endpointFor(kind);
  const forceError =
    typeof window !== "undefined" && new URLSearchParams(window.location.search).get("formdemo") === "error";

  if (!endpoint || forceError) {
    await new Promise((r) => setTimeout(r, 900));
    if (forceError) return { ok: false, message: "We couldn't send your details just now." };
    // Never pretend a contact message was sent on the live site.
    if (kind === "contact" && process.env.NODE_ENV === "production")
      return { ok: false, message: "Our contact form isn't connected yet." };
    if (process.env.NODE_ENV !== "production") console.info(`[demo] ${kind} submission`, data);
    return { ok: true };
  }

  try {
    const res = await fetch(endpoint, {
      method: "POST",
      headers: { "Content-Type": "application/json", Accept: "application/json" },
      body: JSON.stringify(
        kind === "contact"
          ? { _subject: `Vyberide website: ${data.topic || "New message"}`, _template: "table", _captcha: "false", ...data }
          : { form: kind, ...data },
      ),
    });
    if (!res.ok) return { ok: false, message: "We couldn't send your details just now." };
    return { ok: true };
  } catch {
    return { ok: false, message: "It looks like your connection dropped." };
  }
}

export const isEmail = (v: string) => /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v.trim());

/** Accepts 0803 123 4567, 08031234567, +234 803 123 4567, 2348031234567. */
export const isNgPhone = (v: string) => {
  const d = v.replace(/[\s\-().]/g, "");
  return /^(\+?234|0)[789][01]\d{8}$/.test(d);
};
