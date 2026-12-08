import { NextResponse } from "next/server";
import { formKinds, reference, validate, type FormKind } from "@/lib/forms";

const hits = new Map<string, { n: number; t: number }>();

function limited(ip: string) {
  const now = Date.now();
  const h = hits.get(ip);
  if (!h || now - h.t > 10 * 60 * 1000) {
    hits.set(ip, { n: 1, t: now });
    return false;
  }
  h.n += 1;
  return h.n > 10;
}

export async function POST(req: Request) {
  const ip = req.headers.get("x-forwarded-for")?.split(",")[0]?.trim() || "unknown";
  if (limited(ip)) return NextResponse.json({ ok: false, error: "Too many requests. Try again in a few minutes." }, { status: 429 });

  let body: Record<string, unknown>;
  try {
    body = (await req.json()) as Record<string, unknown>;
  } catch {
    return NextResponse.json({ ok: false, error: "Bad request" }, { status: 400 });
  }

  const kind = body.kind as FormKind;
  if (!formKinds.includes(kind)) return NextResponse.json({ ok: false, error: "Unknown form" }, { status: 400 });
  if (typeof body.website === "string" && body.website.length > 0) {
    return NextResponse.json({ ok: true, reference: reference(kind) });
  }

  const { ok, errors, clean } = validate(kind, body);
  if (!ok) return NextResponse.json({ ok: false, errors }, { status: 422 });

  const ref = reference(kind);
  const payload = { kind, reference: ref, receivedAt: new Date().toISOString(), ...clean };

  const webhook = process.env.FORM_WEBHOOK_URL;
  if (webhook) {
    try {
      const res = await fetch(webhook, {
        method: "POST",
        headers: { "content-type": "application/json", ...(process.env.FORM_WEBHOOK_SECRET ? { "x-webhook-secret": process.env.FORM_WEBHOOK_SECRET } : {}) },
        body: JSON.stringify(payload),
        signal: AbortSignal.timeout(8000),
      });
      if (!res.ok) throw new Error(`webhook ${res.status}`);
    } catch (e) {
      console.error("form webhook failed", kind, ref, e instanceof Error ? e.message : e);
      return NextResponse.json({ ok: false, error: "We could not record that just now. Please try again or email support." }, { status: 502 });
    }
  } else {
    console.log("form received (no FORM_WEBHOOK_URL set)", kind, ref);
  }

  return NextResponse.json({ ok: true, reference: ref });
}
