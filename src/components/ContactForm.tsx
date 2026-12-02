"use client";

import { useState } from "react";
import { buildMailto } from "@/lib/mailto";

const field =
  "w-full rounded-[7px] border border-line-strong bg-bg px-3 py-2.5 text-[15px] text-fg placeholder:text-dim transition-colors hover:border-[#3a3a40] focus-visible:outline-2 focus-visible:outline-offset-0";
const label = "mb-1.5 block font-mono text-[12px] text-dim";

export function ContactForm({ to }: { to: string }) {
  const [copied, setCopied] = useState(false);

  function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const data = new FormData(e.currentTarget);
    window.location.href = buildMailto(to, {
      name: String(data.get("name") ?? ""),
      email: String(data.get("email") ?? ""),
      message: String(data.get("message") ?? ""),
    });
  }

  async function copy() {
    try {
      await navigator.clipboard.writeText(to);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      window.prompt("Copy my email address:", to);
    }
  }

  return (
    <div className="rounded-[10px] border border-line bg-panel">
      <form onSubmit={onSubmit} className="grid gap-4 p-5 md:grid-cols-2 md:p-6">
        <div>
          <label htmlFor="cf-name" className={label}>
            name
          </label>
          <input id="cf-name" name="name" required autoComplete="name" className={field} />
        </div>
        <div>
          <label htmlFor="cf-email" className={label}>
            email
          </label>
          <input id="cf-email" name="email" type="email" required autoComplete="email" className={field} />
        </div>
        <div className="md:col-span-2">
          <label htmlFor="cf-message" className={label}>
            message
          </label>
          <textarea id="cf-message" name="message" required rows={5} className={`${field} resize-y`} />
        </div>
        <div className="flex flex-wrap items-center justify-between gap-3 md:col-span-2">
          <p className="font-mono text-[12px] text-dim">opens your email app with this message filled in</p>
          <button
            type="submit"
            className="inline-flex h-[38px] items-center gap-2 rounded-[7px] bg-fg px-3.5 text-[14px] font-medium text-bg transition-colors duration-150 hover:bg-white"
          >
            Send <span aria-hidden>↗</span>
          </button>
        </div>
      </form>
      <div className="flex flex-wrap items-center justify-between gap-3 border-t border-line px-5 py-3.5 md:px-6">
        <span className="font-mono text-[12.5px] text-soft">{to}</span>
        <button
          type="button"
          onClick={copy}
          className="rounded-[7px] border border-line-strong px-2.5 py-1 font-mono text-[12px] text-fg transition-colors hover:bg-white/[0.04]"
        >
          <span aria-live="polite">{copied ? "copied ✓" : "copy"}</span>
        </button>
      </div>
    </div>
  );
}
