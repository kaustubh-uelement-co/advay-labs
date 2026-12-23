"use client";
import { useEffect, useRef, useState, type FormEvent } from "react";
import { topics } from "@/lib/content";
import { FOUNDERS_EMAIL } from "@/lib/site";

/** Prepares an email in the visitor's own mail app. Nothing is sent to a server. */
export default function ContactForm() {
  const [draft, setDraft] = useState<{ subject: string; body: string } | null>(null);
  const [copyLabel, setCopyLabel] = useState("Copy text");
  const result = useRef<HTMLDivElement>(null);
  useEffect(() => {
    if (draft) result.current?.focus();
  }, [draft]);

  function prepare(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = new FormData(e.currentTarget);
    const get = (k: string) => String(form.get(k) ?? "").trim();
    setCopyLabel("Copy text");
    setDraft({
      subject: `${get("topic")}: ${get("organisation")}`,
      body: `${get("message")}\n\n${get("name")}\n${get("organisation")}`,
    });
  }

  const text = draft ? `To: ${FOUNDERS_EMAIL}\nSubject: ${draft.subject}\n\n${draft.body}` : "";
  async function copy() {
    try {
      await navigator.clipboard.writeText(text);
      setCopyLabel("Copied");
    } catch {
      setCopyLabel("Couldn’t copy. Select the text instead.");
    }
  }

  return (
    <div>
      <form onSubmit={prepare}>
        <label>
          Name
          <input name="name" autoComplete="name" required />
        </label>
        <label>
          Organisation
          <input name="organisation" autoComplete="organization" required />
        </label>
        <label className="w">
          Topic
          <select name="topic">
            {topics.map((t) => (
              <option key={t}>{t}</option>
            ))}
          </select>
        </label>
        <label className="w">
          Technical context and proposed next step
          <textarea name="message" required />
        </label>
        <div className="w">
          <button className="btn main">Prepare email</button>
        </div>
      </form>
      {draft && (
        <div id="out" ref={result} tabIndex={-1}>
          <h3>Your email is ready to review</h3>
          <pre>{text}</pre>
          <div className="row">
            <a
              className="btn"
              href={`mailto:${FOUNDERS_EMAIL}?subject=${encodeURIComponent(draft.subject)}&body=${encodeURIComponent(draft.body)}`}
            >
              Open in email app
            </a>
            <button type="button" className="btn" onClick={copy}>
              {copyLabel}
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
