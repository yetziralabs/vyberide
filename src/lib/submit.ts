export type FormKind = "driver";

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
  const endpoint = process.env.NEXT_PUBLIC_FORM_ENDPOINT;
  const forceError =
    typeof window !== "undefined" && new URLSearchParams(window.location.search).get("formdemo") === "error";

  if (!endpoint || forceError) {
    await new Promise((r) => setTimeout(r, 900));
    if (forceError) return { ok: false, message: "We couldn't send your details just now." };
    if (process.env.NODE_ENV !== "production") console.info(`[demo] ${kind} submission`, data);
    return { ok: true };
  }

  try {
    const res = await fetch(endpoint, {
      method: "POST",
      headers: { "Content-Type": "application/json", Accept: "application/json" },
      body: JSON.stringify({ form: kind, ...data }),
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
