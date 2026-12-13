export const formKinds = ["sell", "host", "delete-account"] as const;
export type FormKind = (typeof formKinds)[number];

type Field = { name: string; label: string; required?: boolean; max?: number; pattern?: RegExp };

export const formFields: Record<FormKind, Field[]> = {
  sell: [
    { name: "name", label: "Your name", required: true, max: 120 },
    { name: "business", label: "Business name", required: true, max: 160 },
    { name: "category", label: "Category", required: true, max: 60 },
    { name: "city", label: "City", required: true, max: 80 },
    { name: "stockValue", label: "Rough monthly stock value", required: true, max: 60 },
    { name: "phone", label: "Phone", required: true, max: 20, pattern: /^[+\d][\d\s-]{7,19}$/ },
    { name: "email", label: "Email", required: true, max: 160, pattern: /^[^\s@]+@[^\s@]+\.[^\s@]+$/ },
  ],
  host: [
    { name: "name", label: "Your name", required: true, max: 120 },
    { name: "audience", label: "Where your audience is", required: true, max: 60 },
    { name: "followers", label: "Follower count", required: true, max: 40 },
    { name: "category", label: "Category", required: true, max: 60 },
    { name: "city", label: "City", required: true, max: 80 },
    { name: "phone", label: "Phone", required: true, max: 20, pattern: /^[+\d][\d\s-]{7,19}$/ },
  ],
  "delete-account": [
    { name: "contact", label: "Registered phone number or email", required: true, max: 160 },
    { name: "reason", label: "Reason", max: 1000 },
  ],
};

export function validate(kind: FormKind, body: Record<string, unknown>) {
  const errors: Record<string, string> = {};
  const clean: Record<string, string> = {};
  for (const f of formFields[kind]) {
    const raw = body[f.name];
    const v = typeof raw === "string" ? raw.trim() : "";
    if (f.required && !v) errors[f.name] = `${f.label} is required`;
    else if (v && f.max && v.length > f.max) errors[f.name] = `${f.label} is too long`;
    else if (v && f.pattern && !f.pattern.test(v)) errors[f.name] = `${f.label} does not look right`;
    clean[f.name] = v;
  }
  return { errors, clean, ok: Object.keys(errors).length === 0 };
}

export function reference(kind: FormKind) {
  const prefix = kind === "delete-account" ? "DEL" : kind === "sell" ? "SEL" : "HST";
  const t = Date.now().toString(36).toUpperCase().slice(-5);
  const r = Math.random().toString(36).toUpperCase().slice(2, 5);
  return `ZG-${prefix}-${t}${r}`;
}
