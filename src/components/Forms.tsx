"use client";

import { AlertCircle, ArrowRight, CheckCircle2, RotateCcw } from "lucide-react";
import { useEffect, useId, useRef, useState } from "react";
import { type FormKind, isEmail, isNgPhone, submitForm } from "@/lib/submit";

type Field = {
  name: string;
  label: string;
  type: "text" | "email" | "tel" | "select" | "textarea" | "radio";
  required?: boolean;
  placeholder?: string;
  autoComplete?: string;
  inputMode?: "text" | "email" | "tel";
  options?: string[];
  hint?: string;
  half?: boolean;
  /** Noun used in the "required" message, e.g. "area" -> "Please enter your area." */
  noun?: string;
};

type Theme = "dark" | "light";

function validate(f: Field, raw: string): string | null {
  const v = raw.trim();
  if (!v) {
    if (!f.required) return null;
    const noun = f.noun ?? f.label.toLowerCase().replace(" (optional)", "");
    return f.type === "select" || f.type === "radio" ? `Please choose your ${noun}.` : `Please enter your ${noun}.`;
  }
  if (f.type === "email" && !isEmail(v)) return "That email doesn't look right — check for typos.";
  if (f.type === "tel" && !isNgPhone(v)) return "Use a Nigerian number, e.g. 0803 123 4567 or +234 803 123 4567.";
  if (f.name === "name" && v.length < 2) return "Please enter your full name.";
  return null;
}

const draftKey = (k: FormKind) => `vyberide-draft-${k}`;

function LeadForm({
  kind,
  fields,
  submitLabel,
  successTitle,
  successBody,
  theme = "dark",
  consentText = "I agree that Vyberide can contact me about this enquiry and launch updates. We only use your details for this, never sell them, and you can ask us to delete them at any time.",
  resetLabel = "Submit another response",
}: {
  kind: FormKind;
  fields: Field[];
  submitLabel: string;
  successTitle: string;
  successBody: string;
  theme?: Theme;
  consentText?: string;
  resetLabel?: string;
}) {
  const uid = useId();
  const empty = Object.fromEntries(fields.map((f) => [f.name, ""]));
  const [values, setValues] = useState<Record<string, string>>(empty);
  const [consent, setConsent] = useState(false);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [touched, setTouched] = useState<Record<string, boolean>>({});
  const [state, setState] = useState<"idle" | "sending" | "done" | "error">("idle");
  const [serverMsg, setServerMsg] = useState("");
  const formRef = useRef<HTMLFormElement>(null);
  const successRef = useRef<HTMLDivElement>(null);
  const sending = useRef(false);

  // Restore an unsent draft (e.g. after a dropped connection or reload).
  useEffect(() => {
    try {
      const saved = sessionStorage.getItem(draftKey(kind));
      if (saved) setValues((v) => ({ ...v, ...JSON.parse(saved) }));
    } catch {}
  }, [kind]);

  useEffect(() => {
    if (state === "done") successRef.current?.focus();
  }, [state]);

  const dark = theme === "dark";
  const inputCls = `field-input ${dark ? "field-dark" : "field-light"}`;
  const labelCls = `mb-2 block text-sm font-medium ${dark ? "text-paper/85" : "text-ink"}`;
  const errCls = `mt-2 flex items-start gap-1.5 text-sm ${dark ? "text-danger-light" : "text-danger"}`;
  const hintCls = `mt-2 text-sm ${dark ? "text-mist" : "text-slate"}`;

  function update(name: string, val: string) {
    const next = { ...values, [name]: val };
    setValues(next);
    try {
      sessionStorage.setItem(draftKey(kind), JSON.stringify(next));
    } catch {}
    if (touched[name]) {
      const f = fields.find((x) => x.name === name)!;
      const e = validate(f, val);
      setErrors((prev) => {
        const n = { ...prev };
        if (e) n[name] = e;
        else delete n[name];
        return n;
      });
    }
  }

  function blur(f: Field) {
    setTouched((t) => ({ ...t, [f.name]: true }));
    const e = validate(f, values[f.name]);
    setErrors((prev) => {
      const n = { ...prev };
      if (e) n[f.name] = e;
      else delete n[f.name];
      return n;
    });
  }

  async function send() {
    if (sending.current) return; // guard against double submits
    sending.current = true;
    setState("sending");
    const honeypot = (formRef.current?.elements.namedItem("company_website") as HTMLInputElement | null)?.value;
    if (honeypot) {
      setState("done");
      return;
    }
    const res = await submitForm(kind, { ...values, consent: "yes" });
    sending.current = false;
    if (res.ok) {
      try {
        sessionStorage.removeItem(draftKey(kind));
      } catch {}
      setState("done");
    } else {
      setServerMsg(res.message);
      setState("error");
    }
  }

  function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    const errs: Record<string, string> = {};
    fields.forEach((f) => {
      const msg = validate(f, values[f.name]);
      if (msg) errs[f.name] = msg;
    });
    if (!consent) errs.consent = "Please confirm you're happy for us to contact you.";
    setErrors(errs);
    setTouched(Object.fromEntries([...fields.map((f) => [f.name, true]), ["consent", true]]));
    const first = Object.keys(errs)[0];
    if (first) {
      const el = formRef.current?.querySelector<HTMLElement>(`[data-field="${first}"]`);
      el?.focus();
      return;
    }
    send();
  }

  if (state === "done") {
    return (
      <div ref={successRef} tabIndex={-1} role="status" className="py-6 outline-none">
        <CheckCircle2 size={36} className="text-ok" aria-hidden="true" />
        <h3 className={`mt-5 font-display text-2xl font-bold tracking-tight ${dark ? "text-paper" : "text-ink"}`}>
          {successTitle}
        </h3>
        <p className={`mt-3 leading-relaxed ${dark ? "text-paper/70" : "text-slate"}`}>{successBody}</p>
        <button
          type="button"
          className={`btn mt-7 ${dark ? "btn-ghost-dark" : "btn-ghost-light"}`}
          onClick={() => {
            setValues(empty);
            setConsent(false);
            setTouched({});
            setErrors({});
            setState("idle");
          }}
        >
          {resetLabel}
        </button>
      </div>
    );
  }

  return (
    <form ref={formRef} noValidate onSubmit={onSubmit} className="mt-7 grid grid-cols-2 gap-x-4 gap-y-5" aria-busy={state === "sending"}>
      {fields.map((f) => {
        const id = `${uid}-${f.name}`;
        const err = touched[f.name] ? errors[f.name] : undefined;
        const describedBy = [err ? `${id}-err` : "", f.hint ? `${id}-hint` : ""].filter(Boolean).join(" ") || undefined;
        const common = {
          id,
          name: f.name,
          "data-field": f.name,
          required: f.required,
          "aria-invalid": err ? true : undefined,
          "aria-describedby": describedBy,
          value: values[f.name],
          onBlur: () => blur(f),
        };
        const span = f.half ? "col-span-2 sm:col-span-1" : "col-span-2";

        if (f.type === "radio") {
          return (
            <fieldset key={f.name} className={span} aria-describedby={describedBy}>
              <legend className={labelCls}>{f.label}</legend>
              <div className="grid gap-2 sm:grid-cols-3">
                {f.options!.map((o, i) => {
                  const checked = values[f.name] === o;
                  return (
                    <label
                      key={o}
                      className={`flex min-h-12 cursor-pointer items-center gap-3 rounded-xl border px-3.5 py-2.5 text-sm transition-colors ${
                        checked
                          ? "border-accent bg-accent/10 text-paper"
                          : err
                            ? "border-danger-light/70 text-paper/80"
                            : "border-white/14 text-paper/80 hover:border-white/30"
                      }`}
                    >
                      <input
                        type="radio"
                        name={f.name}
                        value={o}
                        checked={checked}
                        data-field={i === 0 ? f.name : undefined}
                        onChange={() => {
                          setTouched((t) => ({ ...t, [f.name]: true }));
                          update(f.name, o);
                          setErrors((p) => {
                            const n = { ...p };
                            delete n[f.name];
                            return n;
                          });
                        }}
                        className="size-4 accent-[#6FC514]"
                      />
                      {o}
                    </label>
                  );
                })}
              </div>
              {err && (
                <p id={`${id}-err`} className={errCls}>
                  <AlertCircle size={15} className="mt-0.5 flex-none" aria-hidden="true" />
                  {err}
                </p>
              )}
            </fieldset>
          );
        }

        return (
          <div key={f.name} className={span}>
            <label htmlFor={id} className={labelCls}>
              {f.label}
            </label>
            {f.type === "select" ? (
              <select {...common} className={`${inputCls} appearance-none`} onChange={(e) => update(f.name, e.target.value)}>
                <option value="">Select…</option>
                {f.options!.map((o) => (
                  <option key={o}>{o}</option>
                ))}
              </select>
            ) : f.type === "textarea" ? (
              <textarea
                {...common}
                rows={4}
                placeholder={f.placeholder}
                className={`${inputCls} resize-y`}
                onChange={(e) => update(f.name, e.target.value)}
              />
            ) : (
              <input
                {...common}
                type={f.type}
                inputMode={f.inputMode}
                autoComplete={f.autoComplete}
                placeholder={f.placeholder}
                className={inputCls}
                onChange={(e) => update(f.name, e.target.value)}
              />
            )}
            {f.hint && !err && (
              <p id={`${id}-hint`} className={hintCls}>
                {f.hint}
              </p>
            )}
            {err && (
              <p id={`${id}-err`} className={errCls}>
                <AlertCircle size={15} className="mt-0.5 flex-none" aria-hidden="true" />
                {err}
              </p>
            )}
          </div>
        );
      })}

      {/* Honeypot — hidden from people, tempting to bots */}
      <div aria-hidden="true" className="absolute -left-[9999px] h-px w-px overflow-hidden">
        <label>
          Company website
          <input type="text" name="company_website" tabIndex={-1} autoComplete="off" />
        </label>
      </div>

      <div className="col-span-2">
        <label className={`flex cursor-pointer items-start gap-3 text-sm leading-relaxed ${dark ? "text-paper/75" : "text-slate"}`}>
          <input
            type="checkbox"
            data-field="consent"
            checked={consent}
            aria-invalid={touched.consent && errors.consent ? true : undefined}
            aria-describedby={touched.consent && errors.consent ? `${uid}-consent-err` : undefined}
            onChange={(e) => {
              setConsent(e.target.checked);
              if (e.target.checked)
                setErrors((p) => {
                  const n = { ...p };
                  delete n.consent;
                  return n;
                });
            }}
            className="mt-1 size-4 flex-none accent-[#6FC514]"
          />
          <span>{consentText}</span>
        </label>
        {touched.consent && errors.consent && (
          <p id={`${uid}-consent-err`} className={errCls}>
            <AlertCircle size={15} className="mt-0.5 flex-none" aria-hidden="true" />
            {errors.consent}
          </p>
        )}
      </div>

      {state === "error" && (
        <div
          role="alert"
          className={`col-span-2 flex flex-col gap-3 rounded-xl border p-4 sm:flex-row sm:items-center ${
            dark ? "border-danger-light/40 bg-danger-light/10 text-paper" : "border-danger/30 bg-danger/5 text-ink"
          }`}
        >
          <AlertCircle size={20} className={`flex-none ${dark ? "text-danger-light" : "text-danger"}`} aria-hidden="true" />
          <p className="flex-1 text-sm leading-relaxed">
            <strong className="font-semibold">{serverMsg}</strong> Your details are still here — please try again in a
            moment.
          </p>
          <button type="button" onClick={send} className={`btn !min-h-10 text-sm ${dark ? "btn-ghost-dark" : "btn-ghost-light"}`}>
            <RotateCcw size={15} aria-hidden="true" /> Try again
          </button>
        </div>
      )}

      <div className="col-span-2 mt-1">
        <button type="submit" disabled={state === "sending"} className="btn btn-accent w-full disabled:cursor-wait disabled:opacity-80 sm:w-auto">
          {state === "sending" ? (
            <>
              <span className="spinner" aria-hidden="true" /> Sending…
            </>
          ) : (
            <>
              {submitLabel} <ArrowRight size={18} className="btn-arrow" aria-hidden="true" />
            </>
          )}
        </button>
        <p className={`mt-4 text-xs leading-relaxed ${dark ? "text-mist" : "text-slate"}`}>
          Read our <a href="/privacy" className="underline underline-offset-2">Privacy Policy</a> for how we handle your
          information.
        </p>
      </div>
    </form>
  );
}

export function DriverForm() {
  return (
    <LeadForm
      kind="driver"
      submitLabel="Register interest"
      successTitle="Thanks — we've got your details."
      successBody="Our driver team will be in touch with the requirements and the next steps in onboarding."
      fields={[
        { name: "name", label: "Full name", type: "text", required: true, autoComplete: "name" },
        {
          name: "phone",
          label: "Phone",
          type: "tel",
          required: true,
          autoComplete: "tel",
          inputMode: "tel",
          placeholder: "0803 123 4567",
          half: true,
        },
        { name: "email", label: "Email (optional)", type: "email", autoComplete: "email", inputMode: "email", half: true },
        { name: "area", label: "Where in Lagos are you based?", noun: "area", type: "text", required: true, placeholder: "Neighbourhood or LGA" },
        {
          name: "vehicle",
          label: "Your vehicle",
          noun: "vehicle situation",
          type: "radio",
          required: true,
          options: ["I own an EV", "I own another car", "No vehicle yet"],
        },
      ]}
    />
  );
}

export function ContactForm() {
  return (
    <LeadForm
      kind="contact"
      theme="light"
      submitLabel="Send message"
      successTitle="Thanks — your message is on its way."
      successBody="Our team will reply to the email address you gave us as soon as we can."
      resetLabel="Send another message"
      consentText="I agree that Vyberide can use my details to reply to this message. We never sell your information."
      fields={[
        { name: "name", label: "Full name", type: "text", required: true, autoComplete: "name", half: true },
        { name: "email", label: "Email", type: "email", required: true, autoComplete: "email", inputMode: "email", half: true },
        {
          name: "topic",
          label: "What is it about?",
          noun: "topic",
          type: "select",
          required: true,
          options: ["General question", "A ride or booking", "Payments", "Becoming a driver", "Feedback", "Something else"],
        },
        { name: "message", label: "Message", type: "textarea", required: true, placeholder: "How can we help?" },
      ]}
    />
  );
}
