"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ENQUIRY_TYPES } from "@/content/site";
import { validateEnquiry } from "@/lib/validation";
import { track } from "@/lib/analytics";

const EMAILJS_SERVICE_ID = process.env.NEXT_PUBLIC_EMAILJS_SERVICE_ID || "service_2xon1oq";
const EMAILJS_TEMPLATE_ID = process.env.NEXT_PUBLIC_EMAILJS_TEMPLATE_ID || "template_xovznfr";
const EMAILJS_PUBLIC_KEY = process.env.NEXT_PUBLIC_EMAILJS_PUBLIC_KEY || "kvwsQoFKEDH5a4KKL";

const EMPTY = { type: "", name: "", email: "", phone: "", company: "", message: "", consent: false, website: "" };
const STEP_FIELDS = { 1: ["type"], 2: ["name", "email", "phone", "message", "consent"] };

function Field({ id, label, error, hint, required, children }) {
  return (
    <div>
      <label htmlFor={id} className="mb-2 flex items-baseline justify-between text-[0.92rem] font-medium">
        <span>
          {label}
          {required && <span aria-hidden className="ml-0.5 text-accent-deep"> *</span>}
        </span>
        {!required && <span className="text-[0.8rem] font-normal text-muted">Optional</span>}
      </label>
      {children}
      {hint && !error && <p id={`${id}-hint`} className="mt-1.5 text-[0.85rem] text-muted">{hint}</p>}
      {error && (
        <p id={`${id}-error`} role="alert" className="mt-1.5 flex items-start gap-1.5 text-[0.88rem] text-danger">
          <svg aria-hidden width="16" height="16" viewBox="0 0 16 16" className="mt-0.5 shrink-0" fill="none"><circle cx="8" cy="8" r="7" stroke="currentColor" strokeWidth="1.4"/><path d="M8 4.5v4M8 10.8v.1" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round"/></svg>
          {error}
        </p>
      )}
    </div>
  );
}

/** `compact` tightens spacing and lays the options out in two columns so the form fits a single viewport (homepage). */
export default function EnquiryForm({ initialType = "", location = "contact", compact = false }) {
  const reduce = useReducedMotion();
  const [step, setStep] = useState(1);
  const [values, setValues] = useState({ ...EMPTY, type: ENQUIRY_TYPES.some((t) => t.value === initialType) ? initialType : "" });
  const [touched, setTouched] = useState({});
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState("idle"); // idle | submitting | success | error
  const [serverMessage, setServerMessage] = useState("");
  const [enquiryId, setEnquiryId] = useState("");
  const startedAt = useRef(0);
  const started = useRef(false);
  const headingRef = useRef(null);
  const submitting = useRef(false); // synchronous guard against double-submit

  useEffect(() => {
    startedAt.current = Date.now();
    track("contact_view", { location });
  }, [location]);

  const set = (name, value) => {
    if (!started.current) {
      started.current = true;
      track("enquiry_start", { location });
    }
    setValues((v) => ({ ...v, [name]: value }));
    // clear a field's error as soon as the user edits it
    if (errors[name]) setErrors((e) => ({ ...e, [name]: undefined }));
  };

  const validateFields = (names) => {
    const { errors: all } = validateEnquiry(values);
    const picked = Object.fromEntries(names.filter((n) => all[n]).map((n) => [n, all[n]]));
    return picked;
  };

  const blur = (name) => {
    setTouched((t) => ({ ...t, [name]: true }));
    const e = validateFields([name]);
    setErrors((prev) => ({ ...prev, [name]: e[name] }));
  };

  const focusFirst = (errs) => {
    const first = Object.keys(errs)[0];
    if (!first) return;
    requestAnimationFrame(() => document.getElementById(`f-${first}`)?.focus());
  };

  const goNext = () => {
    const e = validateFields(STEP_FIELDS[1]);
    if (Object.keys(e).length) {
      setErrors(e);
      track("validation_error", { step: 1 });
      focusFirst(e);
      return;
    }
    track("enquiry_step", { step: 1 });
    setStep(2);
    requestAnimationFrame(() => headingRef.current?.focus());
  };

  const goBack = () => {
    setStep(1);
    requestAnimationFrame(() => headingRef.current?.focus());
  };

  const onSubmit = async (ev) => {
    ev.preventDefault();
    if (step === 1) return goNext();
    if (submitting.current) return;

    const { ok, errors: all } = validateEnquiry(values);
    if (!ok) {
      setErrors(all);
      setTouched({ name: true, email: true, phone: true, message: true, consent: true });
      track("validation_error", { step: 2 });
      // type is a step-1 field; send them back if it is somehow missing
      if (all.type) { setStep(1); return; }
      focusFirst(Object.fromEntries(Object.entries(all).filter(([k]) => STEP_FIELDS[2].includes(k))));
      return;
    }

    submitting.current = true;
    setStatus("submitting");
    setServerMessage("");
    try {
      // Honeypot: silently pretend success to bots
      if (values.website) {
        setEnquiryId("LK-" + Date.now().toString(36).toUpperCase());
        setStatus("success");
        return;
      }
      const emailjs = (await import("@emailjs/browser")).default;
      const typeLabel = ENQUIRY_TYPES.find((t) => t.value === values.type)?.label || values.type;
      await emailjs.send(
        EMAILJS_SERVICE_ID,
        EMAILJS_TEMPLATE_ID,
        {
          from_name: values.name,
          from_email: values.email,
          phone: values.phone,
          company: values.company,
          subject: typeLabel,
          message: values.message,
          page: window.location.pathname,
        },
        { publicKey: EMAILJS_PUBLIC_KEY }
      );
      setEnquiryId("LK-" + Date.now().toString(36).toUpperCase());
      setStatus("success");
      track("enquiry_success", { type: values.type });
      requestAnimationFrame(() => headingRef.current?.focus());
    } catch (err) {
      console.error("EmailJS submission error:", err);
      setStatus("error");
      setServerMessage(err?.text || "We couldn't send your message. Check your connection and try again — your answers are still here.");
      track("enquiry_error", { status: err?.status || 0 });
    } finally {
      submitting.current = false;
    }
  };

  const anim = reduce ? {} : { initial: { opacity: 0, x: 16 }, animate: { opacity: 1, x: 0 }, exit: { opacity: 0 }, transition: { duration: 0.35, ease: [0.16, 1, 0.3, 1] } };
  const err = (n) => (touched[n] || errors[n] ? errors[n] : undefined);
  const aria = (n, hasHint) => ({
    "aria-invalid": err(n) ? true : undefined,
    "aria-describedby": err(n) ? `f-${n}-error` : hasHint ? `f-${n}-hint` : undefined,
  });

  if (status === "success") {
    return (
      <div role="status" className="border border-line-strong bg-white p-8 md:p-12">
        <span className="grid h-12 w-12 place-items-center rounded-full bg-accent" aria-hidden>
          <svg width="22" height="22" viewBox="0 0 22 22" fill="none"><motion.path d="M5 11.5l4 4 8-9" stroke="#161614" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" initial={reduce ? false : { pathLength: 0 }} animate={{ pathLength: 1 }} transition={{ duration: 0.6, delay: 0.1 }} /></svg>
        </span>
        <h2 ref={headingRef} tabIndex={-1} className="display-m mt-6 outline-none">Thanks — we&apos;ve got your message.</h2>
        <p className="mt-4 max-w-md text-muted">
          Someone from our team will read it and reply to talk through what you need. We&apos;ve also sent a confirmation to {values.email}.
        </p>
        <p className="mt-6 font-mono text-[0.8rem] text-muted">Reference: {enquiryId}</p>
        <Link href="/our-work" className="link-u mt-8 inline-block font-medium">See what we&apos;ve built →</Link>
      </div>
    );
  }

  const busy = status === "submitting";

  return (
    <form onSubmit={onSubmit} noValidate aria-busy={busy} className={`border border-line-strong bg-white ${compact ? "p-5 sm:p-6" : "p-6 sm:p-8 md:p-10"}`}>
      {/* Progress */}
      <div className={compact ? "mb-5" : "mb-8"}>
        <ol className="flex items-center gap-3 font-mono text-[0.72rem] uppercase tracking-[0.08em]" aria-label="Progress">
          {["What are you looking for?", "How can we reach you?"].map((label, i) => (
            <li key={label} aria-current={step === i + 1 ? "step" : undefined} className={`flex items-center gap-2 ${step === i + 1 ? "text-ink" : "text-muted"} `}>
              <span className={`grid h-5 w-5 place-items-center rounded-full text-[0.65rem] ${step > i + 1 ? "bg-ink text-canvas" : step === i + 1 ? "bg-accent text-ink" : "border border-line-strong"}`}>{i + 1}</span>
              <span>{i === 0 ? "Looking for" : "Your details"}</span><span className="sr-only"> — step {i + 1} of 2</span>
            </li>
          ))}
        </ol>
        <div className="mt-3 h-[2px] bg-line" aria-hidden>
          <motion.div className="h-full bg-accent" initial={false} animate={{ width: step === 1 ? "50%" : "100%" }} transition={{ duration: reduce ? 0 : 0.5, ease: [0.16, 1, 0.3, 1] }} />
        </div>
      </div>

      <AnimatePresence mode="wait" initial={false}>
        {step === 1 ? (
          <motion.fieldset key="s1" {...anim} className="min-w-0 border-0 p-0">
            <legend ref={headingRef} tabIndex={-1} className={`display-m outline-none ${compact ? "mb-4 !text-[1.6rem]" : "mb-6"}`}>What are you looking for?</legend>
            <div role="radiogroup" aria-describedby={err("type") ? "f-type-error" : undefined} className={`grid gap-2.5 ${compact ? "sm:grid-cols-2 lg:grid-cols-1 xl:grid-cols-2" : ""}`}>
              {ENQUIRY_TYPES.map((t, i) => {
                const on = values.type === t.value;
                return (
                  <label
                    key={t.value}
                    className={`relative flex cursor-pointer items-center gap-3 border px-4 ${compact ? "min-h-[3.5rem] py-2" : "min-h-14 py-3.5"} transition-colors has-[:focus-visible]:outline has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-offset-2 has-[:focus-visible]:outline-ink ${on ? "border-ink bg-surface" : "border-line-strong hover:border-ink-soft"}`}
                  >
                    <input
                      id={i === 0 ? "f-type" : undefined}
                      type="radio"
                      name="type"
                      value={t.value}
                      checked={on}
                      onChange={() => set("type", t.value)}
                      className="sr-only"
                    />
                    <span aria-hidden className={`grid h-5 w-5 shrink-0 place-items-center rounded-full border ${on ? "border-ink" : "border-line-strong"}`}>
                      <span className={`h-2.5 w-2.5 rounded-full bg-ink transition-transform duration-200 ${on ? "scale-100" : "scale-0"}`} />
                    </span>
                    <span className="min-w-0">
                      <span className="block truncate font-medium">{t.label}</span>
                      <span className="block truncate text-[0.85rem] text-muted">{t.hint}</span>
                    </span>
                  </label>
                );
              })}
            </div>
            {err("type") && <p id="f-type-error" role="alert" className="mt-3 text-[0.9rem] text-danger">{errors.type}</p>}
            <button type="button" onClick={goNext} className={`btn w-full sm:w-auto ${compact ? "mt-5" : "mt-8"}`}>
              Continue
              <svg className="btn-arrow" width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden><path d="M3 8h10M9 4l4 4-4 4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" /></svg>
            </button>
          </motion.fieldset>
        ) : (
          <motion.fieldset key="s2" {...anim} className="min-w-0 border-0 p-0" disabled={busy}>
            <legend ref={headingRef} tabIndex={-1} className={`display-m mb-2 outline-none ${compact ? "!text-[1.6rem]" : ""}`}>How can we reach you?</legend>
            <p className={`text-[0.95rem] text-muted ${compact ? "mb-4" : "mb-7"}`}>
              About: <span className="text-ink">{ENQUIRY_TYPES.find((t) => t.value === values.type)?.label}</span>{" "}
              <button type="button" onClick={goBack} className="link-u ml-1 text-ink">Change</button>
            </p>

            <div className={`grid sm:grid-cols-2 ${compact ? "gap-4" : "gap-5"}`}>
              <Field id="f-name" label="Name" required error={err("name")}>
                <input id="f-name" className="field" type="text" autoComplete="name" value={values.name} onChange={(e) => set("name", e.target.value)} onBlur={() => blur("name")} {...aria("name")} />
              </Field>
              <Field id="f-email" label="Email" required error={err("email")}>
                <input id="f-email" className="field" type="email" inputMode="email" autoComplete="email" autoCapitalize="none" value={values.email} onChange={(e) => set("email", e.target.value)} onBlur={() => blur("email")} {...aria("email")} />
              </Field>
            </div>
            <div className={`grid sm:grid-cols-2 ${compact ? "mt-4 gap-4" : "mt-5 gap-5"}`}>
              <Field id="f-phone" label="Phone / WhatsApp" error={err("phone")} hint={compact ? undefined : "Only if you'd like a call or message."}>
                <input id="f-phone" className="field" type="tel" inputMode="tel" autoComplete="tel" value={values.phone} onChange={(e) => set("phone", e.target.value)} onBlur={() => blur("phone")} {...aria("phone", !compact)} />
              </Field>
              <Field id="f-company" label="Company">
                <input id="f-company" className="field" type="text" autoComplete="organization" value={values.company} onChange={(e) => set("company", e.target.value)} />
              </Field>
            </div>
            <div className={compact ? "mt-4" : "mt-5"}>
              <Field id="f-message" label="What's taking up your time?" required error={err("message")} hint={compact ? undefined : "A sentence or two is plenty. We'll ask for more later if we need it."}>
                <textarea id="f-message" rows={compact ? 2 : 5} className="field resize-y" value={values.message} onChange={(e) => set("message", e.target.value)} onBlur={() => blur("message")} {...aria("message", !compact)} />
              </Field>
            </div>

            {/* Honeypot — real users never see or fill this */}
            <div aria-hidden="true" className="absolute -left-[9999px] h-0 w-0 overflow-hidden">
              <label>Website<input type="text" name="website" tabIndex={-1} autoComplete="off" value={values.website} onChange={(e) => set("website", e.target.value)} /></label>
            </div>

            <div className={compact ? "mt-4" : "mt-6"}>
              <label className="flex cursor-pointer items-start gap-3 text-[0.9rem] text-muted">
                <input id="f-consent" type="checkbox" className="mt-1 h-5 w-5 shrink-0 accent-[#161614]" checked={values.consent} onChange={(e) => set("consent", e.target.checked)} onBlur={() => blur("consent")} {...aria("consent")} />
                <span>
                  {compact ? "I'm happy for LemontaKode to reply to this enquiry. " : "I'm happy for LemontaKode to use these details to reply to my enquiry. See our "}
                  <Link href="/privacy" target="_blank" className="link-u text-ink">Privacy notice</Link>.
                </span>
              </label>
              {err("consent") && <p id="f-consent-error" role="alert" className="mt-1.5 text-[0.88rem] text-danger">{errors.consent}</p>}
            </div>

            {status === "error" && (
              <div role="alert" className="mt-6 border border-danger/40 bg-[#fdf1f0] p-4 text-[0.92rem] text-danger">{serverMessage}</div>
            )}

            <div className={`flex flex-col-reverse gap-3 sm:flex-row sm:items-center ${compact ? "mt-5" : "mt-8"}`}>
              <button type="button" onClick={goBack} disabled={busy} className="btn btn-ghost">Back</button>
              <button type="submit" disabled={busy} className="btn sm:min-w-44">
                {busy ? (
                  <>
                    <svg className="animate-spin" width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden><circle cx="8" cy="8" r="6" stroke="currentColor" strokeOpacity=".3" strokeWidth="2"/><path d="M14 8a6 6 0 0 0-6-6" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/></svg>
                    Sending…
                  </>
                ) : status === "error" ? "Try again" : "Send enquiry"}
              </button>
            </div>
          </motion.fieldset>
        )}
      </AnimatePresence>
    </form>
  );
}
