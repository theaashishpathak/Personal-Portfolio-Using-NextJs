"use client";

import { Send } from "lucide-react";
import { useState } from "react";

import { Button } from "@/components/ui/Button";
import { profile } from "@/data/profile";
import { validateContactPayload } from "@/lib/contact-schema";

type FormState = {
  name: string;
  email: string;
  subject: string;
  message: string;
  website: string;
};

type FieldErrors = Partial<Record<"name" | "email" | "subject" | "message", string>>;

const initialState: FormState = {
  name: "",
  email: "",
  subject: "",
  message: "",
  website: "",
};

const subjectSuggestions = [
  "WordPress / Plugin Engineering",
  "CMS Migration / Integration",
  "Frontend / React Project",
  "General Enquiry",
];

/**
 * Accessible contact form with client-side pre-validation, honeypot field,
 * and server-side delivery via POST /api/contact.
 */
export function ModernContactForm() {
  const [form, setForm] = useState<FormState>(initialState);
  const [fieldErrors, setFieldErrors] = useState<FieldErrors>({});
  const [status, setStatus] = useState<"idle" | "submitting" | "success" | "error">(
    "idle"
  );
  const [serverMessage, setServerMessage] = useState("");

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setServerMessage("");

    const clientCheck = validateContactPayload(form);
    if (!clientCheck.valid) {
      setFieldErrors(clientCheck.fieldErrors);
      setStatus("error");
      setServerMessage(clientCheck.error);
      return;
    }

    setFieldErrors({});
    setStatus("submitting");

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });

      const payload = (await response.json()) as {
        message?: string;
        error?: string;
        fieldErrors?: FieldErrors;
      };

      if (!response.ok) {
        setFieldErrors(payload.fieldErrors ?? {});
        setStatus("error");
        setServerMessage(
          payload.error ||
            "Unable to send your message right now. Please email directly."
        );
        return;
      }

      setStatus("success");
      setServerMessage(
        payload.message || "Thank you. Your message has been sent."
      );
      setForm(initialState);
    } catch {
      setStatus("error");
      setServerMessage(
        "Network error while sending your message. Please email directly."
      );
    }
  }

  return (
    <form
      onSubmit={handleSubmit}
      noValidate
      className="space-y-5 rounded-[24px] border border-border bg-surface p-6 sm:p-8"
    >
      {/* Honeypot field: hidden from assistive tech and keyboard navigation */}
      <div className="sr-only" aria-hidden="true">
        <label htmlFor="contact-website">Website</label>
        <input
          id="contact-website"
          name="website"
          type="text"
          tabIndex={-1}
          autoComplete="off"
          value={form.website}
          onChange={(e) => setForm((prev) => ({ ...prev, website: e.target.value }))}
        />
      </div>

      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
        <div className="space-y-1.5">
          <label
            htmlFor="contact-name"
            className="block text-sm font-medium text-text-primary"
          >
            Name <span className="text-accent">*</span>
          </label>
          <input
            id="contact-name"
            name="name"
            type="text"
            required
            autoComplete="name"
            value={form.name}
            onChange={(e) => setForm((prev) => ({ ...prev, name: e.target.value }))}
            aria-invalid={Boolean(fieldErrors.name)}
            aria-describedby={fieldErrors.name ? "contact-name-error" : undefined}
            className="w-full rounded-xl border border-border-strong bg-background px-4 py-2.5 text-sm text-text-primary placeholder:text-text-muted focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus"
            placeholder="Your name"
          />
          {fieldErrors.name ? (
            <p id="contact-name-error" className="text-xs text-accent">
              {fieldErrors.name}
            </p>
          ) : null}
        </div>

        <div className="space-y-1.5">
          <label
            htmlFor="contact-email"
            className="block text-sm font-medium text-text-primary"
          >
            Email <span className="text-accent">*</span>
          </label>
          <input
            id="contact-email"
            name="email"
            type="email"
            required
            autoComplete="email"
            value={form.email}
            onChange={(e) => setForm((prev) => ({ ...prev, email: e.target.value }))}
            aria-invalid={Boolean(fieldErrors.email)}
            aria-describedby={fieldErrors.email ? "contact-email-error" : undefined}
            className="w-full rounded-xl border border-border-strong bg-background px-4 py-2.5 text-sm text-text-primary placeholder:text-text-muted focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus"
            placeholder="you@example.com"
          />
          {fieldErrors.email ? (
            <p id="contact-email-error" className="text-xs text-accent">
              {fieldErrors.email}
            </p>
          ) : null}
        </div>
      </div>

      <div className="space-y-2">
        <label
          htmlFor="contact-subject"
          className="block text-sm font-medium text-text-primary"
        >
          Subject / Project type
        </label>
        <input
          id="contact-subject"
          name="subject"
          type="text"
          value={form.subject}
          onChange={(e) => setForm((prev) => ({ ...prev, subject: e.target.value }))}
          aria-invalid={Boolean(fieldErrors.subject)}
          aria-describedby={fieldErrors.subject ? "contact-subject-error" : undefined}
          className="w-full rounded-xl border border-border-strong bg-background px-4 py-2.5 text-sm text-text-primary placeholder:text-text-muted focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus"
          placeholder="e.g. Custom WordPress plugin, CMS migration, or role discussion"
        />
        <div className="flex flex-wrap gap-1.5">
          {subjectSuggestions.map((item) => (
            <button
              key={item}
              type="button"
              onClick={() => setForm((prev) => ({ ...prev, subject: item }))}
              className="rounded-lg border border-border bg-surface-soft px-2.5 py-1 text-xs text-text-secondary transition-colors hover:border-border-strong hover:text-text-primary"
            >
              {item}
            </button>
          ))}
        </div>
        {fieldErrors.subject ? (
          <p id="contact-subject-error" className="text-xs text-accent">
            {fieldErrors.subject}
          </p>
        ) : null}
      </div>

      <div className="space-y-1.5">
        <label
          htmlFor="contact-message"
          className="block text-sm font-medium text-text-primary"
        >
          Message <span className="text-accent">*</span>
        </label>
        <textarea
          id="contact-message"
          name="message"
          required
          rows={5}
          value={form.message}
          onChange={(e) => setForm((prev) => ({ ...prev, message: e.target.value }))}
          aria-invalid={Boolean(fieldErrors.message)}
          aria-describedby={fieldErrors.message ? "contact-message-error" : undefined}
          className="w-full rounded-xl border border-border-strong bg-background px-4 py-3 text-sm leading-[1.6] text-text-primary placeholder:text-text-muted focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus"
          placeholder="Share context, timeline, or what you're looking to build..."
        />
        {fieldErrors.message ? (
          <p id="contact-message-error" className="text-xs text-accent">
            {fieldErrors.message}
          </p>
        ) : null}
      </div>

      {status === "success" ? (
        <div
          role="status"
          className="rounded-xl border border-accent-secondary/40 bg-accent-secondary/10 px-4 py-3 text-sm text-text-primary"
        >
          {serverMessage}
        </div>
      ) : null}

      {status === "error" && serverMessage ? (
        <div
          role="alert"
          className="space-y-1 rounded-xl border border-accent/40 bg-accent/10 px-4 py-3 text-sm text-text-primary"
        >
          <p>{serverMessage}</p>
          <p className="text-xs text-text-secondary">
            Direct fallback:{" "}
            <a
              href={`mailto:${profile.email}`}
              className="underline hover:text-accent"
            >
              {profile.email}
            </a>
          </p>
        </div>
      ) : null}

      <div className="flex flex-wrap items-center justify-between gap-4 pt-2">
        <Button
          type="submit"
          variant="primary"
          size="lg"
          disabled={status === "submitting"}
        >
          <Send className="h-4 w-4" aria-hidden="true" />
          <span>{status === "submitting" ? "Sending..." : "Send message"}</span>
        </Button>

        <p className="text-xs text-text-muted">
          Or email directly at{" "}
          <a
            href={`mailto:${profile.email}`}
            className="text-text-secondary underline underline-offset-2 hover:text-accent"
          >
            {profile.email}
          </a>
        </p>
      </div>
    </form>
  );
}
