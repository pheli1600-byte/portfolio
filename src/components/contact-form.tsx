"use client";

import { useState, type FormEvent } from "react";
import { Send } from "lucide-react";

type Status = "idle" | "submitting" | "sent" | "error";

export function ContactForm() {
  const [status, setStatus] = useState<Status>("idle");
  const [error, setError] = useState<string | null>(null);

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setError(null);

    const form = e.currentTarget;
    const data = {
      name: (form.elements.namedItem("name") as HTMLInputElement).value.trim(),
      email: (form.elements.namedItem("email") as HTMLInputElement).value.trim(),
      message: (form.elements.namedItem("message") as HTMLTextAreaElement).value.trim(),
    };

    if (!data.name || !data.email || !data.message) {
      setError("All fields are required.");
      return;
    }

    setStatus("submitting");
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });
      if (!res.ok) throw new Error("Request failed");
      setStatus("sent");
      form.reset();
    } catch {
      setStatus("error");
      setError("Something went wrong sending that. Try emailing directly instead.");
    }
  }

  if (status === "sent") {
    return (
      <p className="docket rounded-md border border-signal/30 bg-signal/10 p-4 text-sm text-signal-soft">
        Message sent — I'll get back to you soon.
      </p>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div>
        <label htmlFor="name" className="mb-1 block text-xs uppercase tracking-wide text-slate-400">
          Name
        </label>
        <input
          id="name"
          name="name"
          type="text"
          required
          className="w-full rounded-md border border-white/10 bg-ink-900/60 px-3 py-2 text-sm text-slate-200 focus:border-signal/50"
        />
      </div>
      <div>
        <label htmlFor="email" className="mb-1 block text-xs uppercase tracking-wide text-slate-400">
          Email
        </label>
        <input
          id="email"
          name="email"
          type="email"
          required
          className="w-full rounded-md border border-white/10 bg-ink-900/60 px-3 py-2 text-sm text-slate-200 focus:border-signal/50"
        />
      </div>
      <div>
        <label htmlFor="message" className="mb-1 block text-xs uppercase tracking-wide text-slate-400">
          Message
        </label>
        <textarea
          id="message"
          name="message"
          rows={5}
          required
          className="w-full rounded-md border border-white/10 bg-ink-900/60 px-3 py-2 text-sm text-slate-200 focus:border-signal/50"
        />
      </div>

      {error && <p className="text-sm text-red-400">{error}</p>}

      <button
        type="submit"
        disabled={status === "submitting"}
        className="flex items-center gap-2 rounded-md bg-signal px-4 py-2 text-sm font-medium text-white transition hover:bg-signal-soft disabled:opacity-60"
      >
        <Send size={14} /> {status === "submitting" ? "Sending..." : "Send message"}
      </button>
    </form>
  );
}
