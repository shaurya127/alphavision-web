"use client";

import { useState, type FormEvent } from "react";
import type { FormKind } from "@/lib/forms";

type FieldSpec = {
  name: string;
  label: string;
  type?: "text" | "email" | "tel" | "select" | "textarea";
  options?: string[];
  placeholder?: string;
  hint?: string;
  required?: boolean;
  autoComplete?: string;
  wide?: boolean;
};

export function LeadForm({
  kind,
  fields,
  submitLabel,
  successTitle,
  successBody,
}: {
  kind: FormKind;
  fields: FieldSpec[];
  submitLabel: string;
  successTitle: string;
  successBody: string;
}) {
  const [state, setState] = useState<"idle" | "sending" | "done">("idle");
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [formError, setFormError] = useState<string | null>(null);
  const [ref, setRef] = useState<string | null>(null);

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const fd = new FormData(e.currentTarget);
    const body: Record<string, string> = { kind };
    fd.forEach((v, k) => {
      body[k] = String(v);
    });
    setState("sending");
    setErrors({});
    setFormError(null);
    try {
      const res = await fetch("/api/forms", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify(body),
      });
      const data = (await res.json()) as { ok: boolean; reference?: string; errors?: Record<string, string>; error?: string };
      if (data.ok && data.reference) {
        setRef(data.reference);
        setState("done");
        return;
      }
      setErrors(data.errors ?? {});
      setFormError(data.error ?? (data.errors ? "Check the highlighted fields." : "Something went wrong. Please try again."));
      setState("idle");
    } catch {
      setFormError("We could not reach the server. Check your connection and try again.");
      setState("idle");
    }
  }

  if (state === "done" && ref) {
    return (
      <div className="card p-6 sm:p-8" role="status" aria-live="polite">
        <div className="mb-4 inline-flex h-12 w-12 animate-pop items-center justify-center rounded-full bg-success-tint text-success-text">
          <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.25" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <path d="m5 12.5 4.5 4.5L19 7.5" strokeDasharray="40" className="animate-draw" />
          </svg>
        </div>
        <h3 className="text-[22px]">{successTitle}</h3>
        <p className="mt-2 text-[15.5px] leading-relaxed text-muted">
          {successBody.split("{ref}").map((part, i, arr) => (
            <span key={i}>
              {part}
              {i < arr.length - 1 && <span className="font-semibold text-ink">{ref}</span>}
            </span>
          ))}
        </p>
      </div>
    );
  }

  return (
    <form onSubmit={onSubmit} className="card p-6 sm:p-8" noValidate>
      <div className="grid gap-5 sm:grid-cols-2">
        {fields.map((f) => {
          const id = `${kind}-${f.name}`;
          const err = errors[f.name];
          const wide = f.type === "textarea" || f.wide;
          const common = {
            id,
            name: f.name,
            required: f.required,
            "aria-invalid": err ? true : undefined,
            "aria-describedby": err ? `${id}-err` : f.hint ? `${id}-hint` : undefined,
            className: `input ${err ? "border-accent" : ""}`,
          };
          return (
            <div key={f.name} className={wide ? "sm:col-span-2" : ""}>
              <label htmlFor={id} className="label">
                {f.label}
                {!f.required && <span className="ml-1 font-normal text-subtle">(optional)</span>}
              </label>
              {f.type === "select" ? (
                <select {...common} defaultValue="">
                  <option value="" disabled>
                    Choose one
                  </option>
                  {f.options?.map((o) => (
                    <option key={o} value={o}>
                      {o}
                    </option>
                  ))}
                </select>
              ) : f.type === "textarea" ? (
                <textarea {...common} rows={4} placeholder={f.placeholder} />
              ) : (
                <input {...common} type={f.type ?? "text"} placeholder={f.placeholder} autoComplete={f.autoComplete} inputMode={f.type === "tel" ? "tel" : undefined} />
              )}
              {f.hint && !err && (
                <p id={`${id}-hint`} className="mt-1.5 text-[13px] text-subtle">
                  {f.hint}
                </p>
              )}
              {err && (
                <p id={`${id}-err`} className="mt-1.5 text-[13px] font-medium text-accent-hover">
                  {err}
                </p>
              )}
            </div>
          );
        })}
      </div>
      <div className="absolute -left-[9999px]" aria-hidden="true">
        <label htmlFor={`${kind}-website`}>Website</label>
        <input id={`${kind}-website`} name="website" type="text" tabIndex={-1} autoComplete="off" />
      </div>
      {formError && (
        <p className="mt-5 rounded-input bg-accent-tint px-4 py-3 text-[14px] font-medium text-accent-hover" role="alert">
          {formError}
        </p>
      )}
      <div className="mt-6 flex flex-wrap items-center gap-4">
        <button type="submit" className="btn-primary h-12 w-full px-6 disabled:opacity-60 sm:w-auto" disabled={state === "sending"}>
          {state === "sending" ? "Sending…" : submitLabel}
        </button>
        <p className="text-[13px] text-subtle">We use these details only to reply to this request.</p>
      </div>
    </form>
  );
}
