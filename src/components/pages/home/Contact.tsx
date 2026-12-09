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
import { fadeUp, VIEWPORT_ONCE } from "@/lib/animations";

const MAX_MESSAGE_LENGTH = 500;

const TOPIC_CHIPS = [
  "Custom WP Theme",
  "WP Plugin",
  "Laravel App",
  "React / Next.js",
  "Full-Time Role",
  "General Inquiry"
] as const;

export default function Contact() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [service, setService] = useState<string>("Custom WP Theme");
  const [message, setMessage] = useState("");
  const [status, setStatus] = useState<"idle" | "sending" | "success">("idle");
  const [error, setError] = useState<string | null>(null);
  const [copiedEmail, setCopiedEmail] = useState(false);

  const handleCopyEmail = () => {
    navigator.clipboard.writeText(PROFILE.email);
    setCopiedEmail(true);
    setTimeout(() => setCopiedEmail(false), 2000);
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

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || "Failed to send message");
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
          index="06"
          eyebrow="Contact"
          icon={<Mail size={13} />}
          titleMuted="Let's Work"
          titlePrimary="Together"
          metaNote="Direct Brief"
          subtitle="Pick a topic, drop a quick brief, and I'll get back to you promptly."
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
                  <p className="text-[10px] font-mono uppercase tracking-wider text-neutral-400 dark:text-neutral-500">
                    Direct Email
                  </p>
                  <a
                    href={`mailto:${PROFILE.email}`}
                    className="text-sm font-semibold text-neutral-900 dark:text-neutral-100 hover:underline underline-offset-4 block truncate"
                  >
                    {PROFILE.email}
                  </a>
                </div>
              </div>

              <button
                type="button"
                onClick={handleCopyEmail}
                aria-label="Copy email address"
                className="shrink-0 inline-flex items-center gap-1 rounded-lg border border-neutral-200 dark:border-neutral-800 bg-neutral-50 dark:bg-neutral-900 px-2.5 py-1.5 text-[11px] font-medium text-neutral-600 dark:text-neutral-300 hover:text-neutral-900 dark:hover:text-white transition-colors cursor-pointer"
              >
                {copiedEmail ? (
                  <>
                    <Check size={12} />
                    <span>Copied</span>
                  </>
                ) : (
                  <>
                    <Copy size={12} />
                    <span>Copy</span>
                  </>
                )}
              </button>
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
                  <p className="text-[10px] font-mono uppercase tracking-wider text-neutral-400 dark:text-neutral-500">
                    {label}
                  </p>
                  <p className="text-sm font-semibold text-neutral-900 dark:text-neutral-100 truncate">
                    {value}
                  </p>
                </div>
              </div>
            ))}

            <div className="pt-2">
              <p className="text-[10px] font-mono uppercase tracking-widest text-neutral-400 dark:text-neutral-500 mb-3">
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
              {/* Step 01: Interactive Topic Chips */}
              <div>
                <div className="flex items-center justify-between mb-3">
                  <span className="font-mono text-[10px] font-bold uppercase tracking-[0.2em] text-neutral-400 dark:text-neutral-500">
                    01 / What are we building?
                  </span>
                  <span className="font-hand text-lg text-[#9a6b3e] dark:text-[#d4b483]">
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
                        className={`px-3.5 py-1.5 rounded-full text-xs font-semibold transition-all duration-200 cursor-pointer ${
                          selected
                            ? "bg-neutral-900 text-white dark:bg-neutral-100 dark:text-neutral-950 shadow-xs"
                            : "bg-white/80 dark:bg-neutral-900/80 text-neutral-600 dark:text-neutral-400 border border-neutral-200/90 dark:border-neutral-800 hover:border-neutral-400 dark:hover:border-neutral-600 hover:text-neutral-900 dark:hover:text-neutral-100"
                        }`}
                      >
                        {topic}
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Step 02: Minimalist Editorial Underline Inputs */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                <div className="group">
                  <label
                    htmlFor="home-contact-name"
                    className="block font-mono text-[10px] font-bold uppercase tracking-[0.2em] text-neutral-400 dark:text-neutral-500 mb-2 group-focus-within:text-neutral-900 dark:group-focus-within:text-neutral-100 transition-colors"
                  >
                    02 / Your Name
                  </label>
                  <input
                    id="home-contact-name"
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="John Doe"
                    className="w-full bg-transparent border-b border-neutral-300 dark:border-neutral-800 py-2.5 text-sm sm:text-base text-neutral-900 dark:text-neutral-100 placeholder:text-neutral-400 dark:placeholder:text-neutral-600 focus:outline-none focus:border-neutral-900 dark:focus:border-neutral-100 transition-colors"
                  />
                </div>

                <div className="group">
                  <label
                    htmlFor="home-contact-email"
                    className="block font-mono text-[10px] font-bold uppercase tracking-[0.2em] text-neutral-400 dark:text-neutral-500 mb-2 group-focus-within:text-neutral-900 dark:group-focus-within:text-neutral-100 transition-colors"
                  >
                    03 / Email Address
                  </label>
                  <input
                    id="home-contact-email"
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="you@company.com"
                    className="w-full bg-transparent border-b border-neutral-300 dark:border-neutral-800 py-2.5 text-sm sm:text-base text-neutral-900 dark:text-neutral-100 placeholder:text-neutral-400 dark:placeholder:text-neutral-600 focus:outline-none focus:border-neutral-900 dark:focus:border-neutral-100 transition-colors"
                  />
                </div>
              </div>

              {/* Step 04: Clean Brief Composer */}
              <div className="group">
                <div className="flex items-center justify-between mb-2">
                  <label
                    htmlFor="home-contact-message"
                    className="block font-mono text-[10px] font-bold uppercase tracking-[0.2em] text-neutral-400 dark:text-neutral-500 group-focus-within:text-neutral-900 dark:group-focus-within:text-neutral-100 transition-colors"
                  >
                    04 / Project Brief
                  </label>
                  <span className="font-mono text-[11px] text-neutral-400 dark:text-neutral-500 tabular-nums">
                    {message.length} / {MAX_MESSAGE_LENGTH}
                  </span>
                </div>
                <textarea
                  id="home-contact-message"
                  rows={4}
                  required
                  maxLength={MAX_MESSAGE_LENGTH}
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Share your goals, timeline, or link to an existing site..."
                  className="w-full rounded-2xl border border-neutral-200/90 dark:border-neutral-800 bg-white/75 dark:bg-neutral-950/60 px-4 py-3.5 text-sm text-neutral-900 dark:text-neutral-100 placeholder:text-neutral-400 dark:placeholder:text-neutral-600 focus:outline-none focus:border-neutral-900 dark:focus:border-neutral-300 transition-colors resize-none"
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

                <button
                  type="submit"
                  disabled={status === "sending"}
                  aria-busy={status === "sending"}
                  className="inline-flex items-center justify-center gap-2 rounded-full bg-neutral-900 dark:bg-neutral-100 text-white dark:text-neutral-950 px-7 py-3 text-sm font-semibold shadow-md hover:opacity-90 active:scale-[0.98] disabled:opacity-60 transition-all cursor-pointer"
                >
                  {status === "sending" ? (
                    <>
                      <Loader2 size={15} className="animate-spin" />
                      <span>Sending Brief...</span>
                    </>
                  ) : (
                    <>
                      <span>Send Brief</span>
                      <ArrowRight size={15} />
                    </>
                  )}
                </button>
              </div>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
