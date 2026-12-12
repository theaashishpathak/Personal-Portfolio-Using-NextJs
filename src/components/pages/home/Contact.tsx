"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import {
  ArrowRight,
  Check,
  CheckCircle2,
  Clock,
  Copy,
  Loader2,
  Mail,
  MapPin,
  Sparkles
} from "lucide-react";
import { PROFILE } from "@/data/profile";
import SectionHeading from "@/components/ui/SectionHeading";
import SocialLinks from "@/components/ui/SocialLinks";
import Button from "@/components/ui/Button";
import { fadeUp, VIEWPORT_ONCE } from "@/lib/animations";

const MAX_MESSAGE_LENGTH = 500;

const TOPIC_CHIPS = [
  "Full-Time Role",
  "Freelance Project",
  "WordPress / Plugin",
  "General Inquiry"
] as const;

export default function Contact() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [service, setService] = useState<string>("Freelance Project");
  const [message, setMessage] = useState("");
  const [status, setStatus] = useState<"idle" | "sending" | "success">("idle");
  const [error, setError] = useState<string | null>(null);
  const [copiedEmail, setCopiedEmail] = useState(false);

  const isHiringInquiry = service === "Full-Time Role";

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setCopiedEmail(true);
      setTimeout(() => setCopiedEmail(false), 2000);
    } catch {
      setError(`Could not copy automatically. Email me at ${PROFILE.email}.`);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setStatus("sending");

    const controller = new AbortController();
    const timeout = setTimeout(() => controller.abort(), 15000);

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, email, service, message }),
        signal: controller.signal
      });

      let data: { error?: string } = {};
      try {
        data = await response.json();
      } catch {
        // Non-JSON response (e.g. proxy 502/504 HTML page)
      }

      if (!response.ok) {
        throw new Error(
          data.error ||
            `We couldn't send your message right now. Please try again or email ${PROFILE.email} directly.`
        );
      }

      setStatus("success");
      setName("");
      setEmail("");
      setMessage("");

      setTimeout(() => setStatus("idle"), 5000);
    } catch (err) {
      if (err instanceof DOMException && err.name === "AbortError") {
        setError("Request timed out. Please try again.");
      } else {
        setError(err instanceof Error ? err.message : "Something went wrong");
      }
      setStatus("idle");
    } finally {
      clearTimeout(timeout);
    }
  };

  return (
    <section
      id="contact"
      className="border-t border-neutral-200/60 dark:border-neutral-800/60 py-20 sm:py-28"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          titleMuted="Let's Work"
          titlePrimary="Together"
          subtitle="Hiring for a product team or planning a freelance build? Send a quick note and I'll reply within 24 hours."
        />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          {/* LEFT COLUMN: Contact Info Cards + One-Click Copy + Socials */}
          <motion.div
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={VIEWPORT_ONCE}
            className="lg:col-span-5 space-y-4"
          >
            {/* Email Card with one-click copy */}
            <div className="rounded-2xl border border-neutral-200/80 dark:border-neutral-800/80 bg-white dark:bg-[#121215] p-4 sm:p-5 shadow-2xs flex items-center justify-between gap-3">
              <div className="flex items-center gap-3.5 min-w-0">
                <div className="size-10 rounded-xl border border-neutral-200/80 dark:border-neutral-800 bg-neutral-50 dark:bg-neutral-900 flex items-center justify-center text-neutral-700 dark:text-neutral-300 shrink-0">
                  <Mail size={17} />
                </div>
                <div className="min-w-0">
                  <p className="text-[11px] font-mono uppercase tracking-wider text-neutral-600 dark:text-neutral-400">
                    Direct Email
                  </p>
                  <a
                    href={`mailto:${PROFILE.email}`}
                    className="text-xs sm:text-[13px] font-semibold text-neutral-900 dark:text-neutral-100 hover:underline underline-offset-4 block break-all"
                  >
                    {PROFILE.email}
                  </a>
                </div>
              </div>

              <button
                type="button"
                onClick={handleCopyEmail}
                aria-label="Copy email address"
                className="shrink-0 inline-flex items-center gap-1.5 rounded-lg border border-neutral-200 dark:border-neutral-800 bg-neutral-50 dark:bg-neutral-900 px-3 min-h-[40px] text-xs font-medium text-neutral-700 dark:text-neutral-300 hover:text-neutral-900 dark:hover:text-white transition-colors cursor-pointer"
              >
                {copiedEmail ? (
                  <>
                    <Check size={13} />
                    <span>Copied</span>
                  </>
                ) : (
                  <>
                    <Copy size={13} />
                    <span>Copy</span>
                  </>
                )}
              </button>
              <span className="sr-only" aria-live="polite">
                {copiedEmail ? "Email address copied to clipboard" : ""}
              </span>
            </div>

            {/* Location & Availability */}
            {[
              { icon: MapPin, label: "Based In", value: PROFILE.location },
              {
                icon: Sparkles,
                label: "Availability",
                value: PROFILE.availability
              }
            ].map(({ icon: Icon, label, value }) => (
              <div
                key={label}
                className="flex items-center gap-3.5 rounded-2xl border border-neutral-200/80 dark:border-neutral-800/80 bg-white dark:bg-[#121215] p-4 sm:p-5 shadow-2xs"
              >
                <div className="size-10 rounded-xl border border-neutral-200/80 dark:border-neutral-800 bg-neutral-50 dark:bg-neutral-900 flex items-center justify-center text-neutral-700 dark:text-neutral-300 shrink-0">
                  <Icon size={17} />
                </div>
                <div className="min-w-0">
                  <p className="text-[11px] font-mono uppercase tracking-wider text-neutral-600 dark:text-neutral-400">
                    {label}
                  </p>
                  <p className="text-sm font-semibold text-neutral-900 dark:text-neutral-100 truncate">
                    {value}
                  </p>
                </div>
              </div>
            ))}

            <div className="pt-2">
              <p className="text-[11px] font-mono uppercase tracking-widest text-neutral-600 dark:text-neutral-400 mb-3">
                Connect elsewhere
              </p>
              <SocialLinks variant="pill" />
            </div>
          </motion.div>

          {/* RIGHT COLUMN: Modernized Interactive Studio Brief Composer */}
          <motion.div
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={VIEWPORT_ONCE}
            transition={{ delay: 0.08 }}
            className="lg:col-span-7 rounded-3xl border border-neutral-200/80 dark:border-neutral-800/80 bg-textured-card p-6 sm:p-8 md:p-9 shadow-xl"
          >
            <form onSubmit={handleSubmit} className="space-y-7">
              {/* Inquiry Topic Chips (≤4 options) */}
              <div>
                <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
                  <span className="font-mono text-[11px] font-semibold uppercase tracking-[0.16em] text-neutral-600 dark:text-neutral-400">
                    How can I help?
                  </span>
                  <span className="font-hand text-lg text-[#8a5d33] dark:text-[#d4b483]">
                    I read every note personally
                  </span>
                </div>
                <div className="flex flex-wrap gap-2">
                  {TOPIC_CHIPS.map((topic) => {
                    const selected = service === topic;
                    return (
                      <button
                        key={topic}
                        type="button"
                        onClick={() => setService(topic)}
                        aria-pressed={selected}
                        className={`px-3.5 py-2 rounded-full text-xs font-semibold transition-all duration-200 cursor-pointer ${
                          selected
                            ? "bg-neutral-900 text-white dark:bg-neutral-100 dark:text-neutral-950 shadow-xs"
                            : "bg-white/80 dark:bg-neutral-900/80 text-neutral-700 dark:text-neutral-300 border border-neutral-200/90 dark:border-neutral-800 hover:border-neutral-400 dark:hover:border-neutral-600 hover:text-neutral-900 dark:hover:text-neutral-100"
                        }`}
                      >
                        {topic}
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Minimalist Editorial Underline Inputs */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                <div className="group">
                  <label
                    htmlFor="home-contact-name"
                    className="block font-mono text-[11px] font-semibold uppercase tracking-[0.16em] text-neutral-600 dark:text-neutral-400 mb-2 group-focus-within:text-neutral-900 dark:group-focus-within:text-neutral-100 transition-colors"
                  >
                    Your Name
                  </label>
                  <input
                    id="home-contact-name"
                    type="text"
                    required
                    autoComplete="name"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Alex Rivera"
                    className="w-full bg-transparent border-b border-neutral-300 dark:border-neutral-700 py-2.5 text-sm sm:text-base text-neutral-900 dark:text-neutral-100 placeholder:text-neutral-500 dark:placeholder:text-neutral-500 focus-visible:outline-none focus-visible:border-[#8a5d33] dark:focus-visible:border-[#d4b483] focus-visible:shadow-[0_1px_0_0_var(--accent)] transition-colors"
                  />
                </div>

                <div className="group">
                  <label
                    htmlFor="home-contact-email"
                    className="block font-mono text-[11px] font-semibold uppercase tracking-[0.16em] text-neutral-600 dark:text-neutral-400 mb-2 group-focus-within:text-neutral-900 dark:group-focus-within:text-neutral-100 transition-colors"
                  >
                    Email Address
                  </label>
                  <input
                    id="home-contact-email"
                    type="email"
                    required
                    autoComplete="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="alex@company.com"
                    className="w-full bg-transparent border-b border-neutral-300 dark:border-neutral-700 py-2.5 text-sm sm:text-base text-neutral-900 dark:text-neutral-100 placeholder:text-neutral-500 dark:placeholder:text-neutral-500 focus-visible:outline-none focus-visible:border-[#8a5d33] dark:focus-visible:border-[#d4b483] focus-visible:shadow-[0_1px_0_0_var(--accent)] transition-colors"
                  />
                </div>
              </div>

              {/* Clean Message / Brief Composer */}
              <div className="group">
                <div className="flex items-center justify-between mb-2">
                  <label
                    htmlFor="home-contact-message"
                    className="block font-mono text-[11px] font-semibold uppercase tracking-[0.16em] text-neutral-600 dark:text-neutral-400 group-focus-within:text-neutral-900 dark:group-focus-within:text-neutral-100 transition-colors"
                  >
                    {isHiringInquiry ? "Role & Team Details" : "Project Brief"}
                  </label>
                  <span className="font-mono text-xs text-neutral-600 dark:text-neutral-400 tabular-nums">
                    {message.length} / {MAX_MESSAGE_LENGTH}
                  </span>
                </div>
                <textarea
                  id="home-contact-message"
                  rows={3}
                  required
                  maxLength={MAX_MESSAGE_LENGTH}
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder={
                    isHiringInquiry
                      ? "Share the role, stack, or a link to the job description..."
                      : "Share your goals, timeline, or link to an existing site..."
                  }
                  className="w-full bg-transparent border-b border-neutral-300 dark:border-neutral-700 py-2.5 text-sm sm:text-base text-neutral-900 dark:text-neutral-100 placeholder:text-neutral-500 dark:placeholder:text-neutral-500 focus-visible:outline-none focus-visible:border-[#8a5d33] dark:focus-visible:border-[#d4b483] focus-visible:shadow-[0_1px_0_0_var(--accent)] transition-colors resize-none"
                />
              </div>

              {/* Status Feedback */}
              <div aria-live="polite" role="status">
                {error && (
                  <p className="rounded-xl border border-red-500/30 bg-red-500/10 px-4 py-2.5 text-xs text-red-600 dark:text-red-400">
                    {error}
                  </p>
                )}
                {status === "success" && (
                  <p className="rounded-xl border border-emerald-500/30 bg-emerald-500/10 px-4 py-2.5 text-xs text-emerald-700 dark:text-emerald-400 flex items-center gap-2">
                    <CheckCircle2 size={15} />
                    Brief received! Thanks for reaching out — I&apos;ll reply
                    soon.
                  </p>
                )}
              </div>

              {/* Bottom Action Bar */}
              <div className="pt-2 border-t border-neutral-200/70 dark:border-neutral-800/80 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <span className="inline-flex items-center gap-1.5 font-mono text-[11px] text-neutral-500 dark:text-neutral-400">
                  <Clock size={13} />
                  Typical reply within 24 hours
                </span>

                <Button
                  type="submit"
                  variant="primary"
                  size="lg"
                  disabled={status === "sending"}
                  aria-busy={status === "sending"}
                >
                  {status === "sending" ? (
                    <>
                      <Loader2 size={15} className="animate-spin" />
                      <span>Sending...</span>
                    </>
                  ) : (
                    <>
                      <span>{isHiringInquiry ? "Send Message" : "Send Brief"}</span>
                      <ArrowRight size={15} />
                    </>
                  )}
                </Button>
              </div>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
