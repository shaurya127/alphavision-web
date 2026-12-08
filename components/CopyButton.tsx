"use client";

import { useState } from "react";

export function CopyButton({ text, label = "Copy" }: { text: string; label?: string }) {
  const [state, setState] = useState<"idle" | "done" | "fail">("idle");
  async function copy() {
    try {
      await navigator.clipboard.writeText(text);
      setState("done");
    } catch {
      setState("fail");
    }
    setTimeout(() => setState("idle"), 1800);
  }
  return (
    <button type="button" onClick={copy} className="btn-secondary h-10 text-[14px]" aria-live="polite">
      {state === "done" ? "Copied" : state === "fail" ? "Select and copy" : label}
    </button>
  );
}
