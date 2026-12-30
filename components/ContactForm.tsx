"use client";

import { useEffect, useRef, useState, type FormEvent } from "react";
import Link from "next/link";

/**
 * Contact form. Posts JSON to /api/contact, handled by the Cloudflare Worker
 * rupturereport-contact (same pattern as Cigar Nexus), which emails contact@rupturereport.com.
 * Prefill comes from the URL hash (#topic=correction&player=Name), so player pages never link
 * to crawlable /contact?... URLs. Cloudflare Turnstile loads only on this page.
 */

const TOPICS = [
  { value: "correction", label: "Correction" },
  { value: "tip", label: "Tear tip or recovery update" },
  { value: "media", label: "Data and media" },
] as const;

type Topic = (typeof TOPICS)[number]["value"];

const isTopic = (v: string): v is Topic => TOPICS.some((t) => t.value === v);

// Public Turnstile site key (safe to publish). The secret lives only in Cloudflare.
const TURNSTILE_SITEKEY = "0x4AAAAAAHJd0Mwdjd6VID9V";
const TURNSTILE_SRC = "https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit";
const FALLBACK = "Something went wrong. Please try again, or email contact@rupturereport.com.";

type TurnstileApi = {
  render: (el: HTMLElement, opts: Record<string, unknown>) => string;
  reset: (id?: string) => void;
  getResponse: (id?: string) => string | undefined;
  remove: (id?: string) => void;
};
declare global {
  interface Window {
    turnstile?: TurnstileApi;
  }
}

const field =
  "mt-1.5 block w-full rounded-lg border border-border bg-bg px-3 py-2.5 text-base text-text placeholder:text-muted/70 focus:border-teal focus:outline-none focus:ring-2 focus:ring-teal/30";
const label = "block text-sm font-semibold text-text";
const optional = <span className="ml-1.5 font-normal text-muted">(optional)</span>;

export default function ContactForm() {
  const [topic, setTopic] = useState<Topic | "">("");
  const [player, setPlayer] = useState("");
  const [prefilled, setPrefilled] = useState(false);
  const [status, setStatus] = useState("");
  const [sending, setSending] = useState(false);
  const [sent, setSent] = useState(false);
  const messageRef = useRef<HTMLTextAreaElement>(null);
  const tsRef = useRef<HTMLDivElement>(null);
  const widgetId = useRef<string | null>(null);
  const tokenRef = useRef("");

  useEffect(() => {
    const apply = () => {
      const raw = window.location.hash.replace(/^#/, "");
      if (!raw) return;
      const h = new URLSearchParams(raw);
      const t = (h.get("topic") || "").toLowerCase();
      if (isTopic(t)) setTopic(t);
      const p = (h.get("player") || "").trim().slice(0, 120);
      if (p) {
        setPlayer(p);
        setPrefilled(true);
        if (!isTopic(t)) setTopic("correction");
      }
    };
    apply();
    window.addEventListener("hashchange", apply);
    return () => window.removeEventListener("hashchange", apply);
  }, []);

  // Load Turnstile only on the contact page, after the form mounts.
  useEffect(() => {
    let cancelled = false;
    const render = () => {
      if (cancelled || !tsRef.current || !window.turnstile || widgetId.current !== null) return;
      const light = document.documentElement.getAttribute("data-theme") === "light";
      widgetId.current = window.turnstile.render(tsRef.current, {
        sitekey: TURNSTILE_SITEKEY,
        action: "contact",
        theme: light ? "light" : "dark",
        callback: (t: string) => { tokenRef.current = t; },
        "expired-callback": () => { tokenRef.current = ""; },
        "error-callback": () => { tokenRef.current = ""; },
      });
    };
    if (window.turnstile) {
      render();
    } else {
      let script = document.querySelector<HTMLScriptElement>(`script[src="${TURNSTILE_SRC}"]`);
      if (!script) {
        script = document.createElement("script");
        script.src = TURNSTILE_SRC;
        script.async = true;
        script.defer = true;
        document.head.appendChild(script);
      }
      script.addEventListener("load", render);
    }
    return () => {
      cancelled = true;
      if (widgetId.current !== null && window.turnstile) {
        try { window.turnstile.remove(widgetId.current); } catch {}
      }
      widgetId.current = null;
    };
  }, [sent]);

  function resetWidget() {
    tokenRef.current = "";
    if (widgetId.current !== null && window.turnstile) {
      try { window.turnstile.reset(widgetId.current); } catch {}
    }
  }

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (sending) return;
    const formEl = e.currentTarget;
    const data = new FormData(formEl);
    const message = String(data.get("message") || "").trim();
    const email = String(data.get("email") || "").trim();
    const source = String(data.get("source") || "").trim();
    if (!topic) return setStatus("Please choose a topic.");
    if (message.length < 2) {
      setStatus("Please write a message.");
      messageRef.current?.focus();
      return;
    }
    if (source && !/^https?:\/\/\S+\.\S+/i.test(source)) return setStatus("The source link should start with https://");
    if (email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) return setStatus("That email address does not look right. Leave it blank if you do not need a reply.");
    let token = tokenRef.current;
    if (!token && widgetId.current !== null && window.turnstile) {
      try { token = window.turnstile.getResponse(widgetId.current) || ""; } catch {}
    }
    if (!token) return setStatus("Please wait for the spam check to finish, then press Send again.");
    setStatus("");
    setSending(true);
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        credentials: "same-origin",
        body: JSON.stringify({
          topic,
          player: player.trim(),
          source,
          email,
          message,
          company: String(data.get("company") || ""),
          "cf-turnstile-response": token,
        }),
      });
      const body = (await res.json().catch(() => null)) as { ok?: boolean; error?: string } | null;
      if (res.ok && body?.ok) {
        setSent(true);
      } else {
        setStatus(body?.error || FALLBACK);
        resetWidget();
      }
    } catch {
      setStatus("Could not reach the server. Please try again, or email contact@rupturereport.com.");
      resetWidget();
    } finally {
      setSending(false);
    }
  }

  if (sent) {
    return (
      <div className="rounded-xl border border-teal/40 bg-teal/10 p-6" role="status" data-contact-success>
        <p className="text-xl font-semibold">Thanks, your message is on its way.</p>
        <p className="mt-2 text-sm text-muted">We read every message. If you left an email and need a reply, we&apos;ll get back to you there.</p>
        <button type="button" onClick={() => { setSent(false); setStatus(""); }} className="mt-4 text-sm text-teal underline underline-offset-2 hover:no-underline">
          Send another message
        </button>
      </div>
    );
  }

  return (
    <form onSubmit={onSubmit} noValidate className="rounded-xl border border-border bg-surface p-5 sm:p-6" data-contact-form>
      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor="cf-topic" className={label}>Topic</label>
          <select id="cf-topic" name="topic" required value={topic} onChange={(e) => setTopic(e.target.value as Topic | "")} className={field}>
            <option value="">Choose a topic</option>
            {TOPICS.map((t) => (
              <option key={t.value} value={t.value}>{t.label}</option>
            ))}
          </select>
        </div>
        <div>
          <label htmlFor="cf-player" className={label}>Player{optional}</label>
          <input
            id="cf-player"
            name="player"
            type="text"
            maxLength={120}
            autoComplete="off"
            placeholder="e.g. Micah Parsons"
            value={player}
            onChange={(e) => { setPlayer(e.target.value); setPrefilled(false); }}
            className={field}
          />
          {prefilled && <p className="mt-1 text-xs text-muted">Filled in from the player page.</p>}
        </div>
      </div>

      <div className="mt-5">
        <label htmlFor="cf-source" className={label}>Source link{optional}</label>
        <input id="cf-source" name="source" type="url" inputMode="url" maxLength={500} placeholder="Link to a team release, beat reporter or injury report" className={field} />
      </div>

      <div className="mt-5">
        <label htmlFor="cf-message" className={label}>Message</label>
        <textarea id="cf-message" name="message" ref={messageRef} required rows={6} maxLength={5000} className={field} />
      </div>

      <div className="mt-5">
        <label htmlFor="cf-email" className={label}>Your email{optional}</label>
        <input id="cf-email" name="email" type="email" inputMode="email" autoComplete="email" maxLength={200} className={field} />
        <p className="mt-1 text-xs text-muted">Only if you want a reply.</p>
      </div>

      {/* Honeypot: hidden from people, catches simple bots. */}
      <div aria-hidden="true" className="absolute -left-[9999px] h-px w-px overflow-hidden">
        <label htmlFor="cf-company">Company</label>
        <input id="cf-company" name="company" type="text" tabIndex={-1} autoComplete="off" />
      </div>

      <div ref={tsRef} className="mt-5 min-h-[65px]" data-turnstile />

      <div className="mt-5 flex flex-wrap items-center gap-4">
        <button type="submit" disabled={sending} className="inline-flex min-h-11 items-center justify-center rounded-lg bg-teal px-6 py-2.5 font-semibold text-bg hover:opacity-90 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-teal disabled:opacity-60">
          {sending ? "Sending..." : "Send message"}
        </button>
        <p className="text-sm text-rupture" role="alert" aria-live="polite">{status}</p>
      </div>
      <p className="mt-4 text-xs text-muted">
        We use your message only to review and fix the tracker. See our <Link href="/privacy" className="text-teal hover:underline">privacy policy</Link>.
      </p>
    </form>
  );
}
