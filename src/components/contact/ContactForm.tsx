// app/contact/ContactForm.tsx
"use client";
import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Send,
  User,
  Mail as MailIcon,
  MessageSquare,
  CheckCircle2,
  AlertCircle,
  Loader2,
  Sparkles,
  ArrowRight
} from "lucide-react";

export default function ContactForm() {
  const [formState, setFormState] = useState<
    "idle" | "sending" | "success" | "error"
  >("idle");
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: ""
  });

  const handleChange = (
    e: React.ChangeEvent<
      HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement
    >
  ) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setFormState("sending");

    // Simulate API call
    setTimeout(() => {
      setFormState("success");
      setFormData({ name: "", email: "", subject: "", message: "" });
      setTimeout(() => setFormState("idle"), 3000);
    }, 2000);
  };

  return (
    <section className="py-20 px-4 relative bg-gradient-to-b from-transparent via-[#00ff88]/5 to-transparent">
      <div className="max-w-5xl mx-auto">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          className="text-center mb-12"
        >
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#00ff88]/10 border border-[#00ff88]/20 mb-4">
            <MessageSquare size={16} className="text-[#00ff88]" />
            <span className="text-sm font-mono text-[#00ff88]">
              Send a Message
            </span>
          </div>
          <h2 className="text-4xl md:text-5xl font-black tracking-tighter mb-4">
            Let's Work{" "}
            <span className="bg-gradient-to-r from-[#009e60] via-[#00ff88] to-[#00e0ff] bg-clip-text text-transparent">
              Together
            </span>
          </h2>
          <p className="text-zinc-600 dark:text-zinc-400 max-w-2xl mx-auto">
            Fill out the form below and I'll get back to you within 24 hours
          </p>
        </motion.div>

        {/* Form Card */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          className="relative"
        >
          {/* Animated Border */}
          <div className="absolute -inset-0.5 bg-gradient-to-r from-[#00ff88] via-[#00e0ff] to-[#00ff88] rounded-3xl blur-xl opacity-30" />

          <div className="relative bg-white dark:bg-[#09090b] rounded-3xl border border-zinc-200 dark:border-white/10 p-8 md:p-12">
            <form onSubmit={handleSubmit} className="space-y-6">
              {/* Name & Email Row */}
              <div className="grid md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label className="text-xs font-bold uppercase tracking-wider text-zinc-500 flex items-center gap-2">
                    <User size={14} />
                    Your Name
                  </label>
                  <input
                    type="text"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    required
                    placeholder="John Doe"
                    className="w-full px-5 py-4 rounded-xl bg-zinc-50 dark:bg-zinc-900 border border-zinc-200 dark:border-white/10 focus:border-[#00ff88] focus:outline-none transition-all"
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-xs font-bold uppercase tracking-wider text-zinc-500 flex items-center gap-2">
                    <MailIcon size={14} />
                    Email Address
                  </label>
                  <input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    required
                    placeholder="john@example.com"
                    className="w-full px-5 py-4 rounded-xl bg-zinc-50 dark:bg-zinc-900 border border-zinc-200 dark:border-white/10 focus:border-[#00ff88] focus:outline-none transition-all"
                  />
                </div>
              </div>

              {/* Subject */}
              <div className="space-y-2">
                <label className="text-xs font-bold uppercase tracking-wider text-zinc-500">
                  Subject
                </label>
                <select
                  title="Subject"
                  name="subject"
                  value={formData.subject}
                  onChange={handleChange}
                  required
                  className="w-full px-5 py-4 rounded-xl bg-zinc-50 dark:bg-zinc-900 border border-zinc-200 dark:border-white/10 focus:border-[#00ff88] focus:outline-none transition-all cursor-pointer"
                >
                  <option value="">Select a subject</option>
                  <option value="project">Project Inquiry</option>
                  <option value="collaboration">
                    Collaboration Opportunity
                  </option>
                  <option value="support">Technical Support</option>
                  <option value="other">Other</option>
                </select>
              </div>

              {/* Message */}
              <div className="space-y-2">
                <label className="text-xs font-bold uppercase tracking-wider text-zinc-500 flex items-center gap-2">
                  <MessageSquare size={14} />
                  Your Message
                </label>
                <textarea
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  required
                  rows={6}
                  placeholder="Tell me about your project, ideas, or questions..."
                  className="w-full px-5 py-4 rounded-xl bg-zinc-50 dark:bg-zinc-900 border border-zinc-200 dark:border-white/10 focus:border-[#00ff88] focus:outline-none transition-all resize-none"
                />
              </div>

              {/* Submit Button */}
              <AnimatePresence mode="wait">
                <motion.button
                  key={formState}
                  type="submit"
                  disabled={formState !== "idle"}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  className="relative w-full group overflow-hidden"
                >
                  <div className="absolute inset-0 bg-gradient-to-r from-[#009e60] to-[#00ff88] rounded-2xl" />
                  <div className="relative px-8 py-4 rounded-2xl bg-gradient-to-r from-[#009e60] to-[#00ff88] text-black font-bold transition-all group-hover:scale-[1.02]">
                    <div className="flex items-center justify-center gap-3">
                      {formState === "idle" && (
                        <>
                          <Send size={18} />
                          <span>Send Message</span>
                          <Sparkles
                            size={16}
                            className="opacity-0 group-hover:opacity-100 transition-opacity"
                          />
                        </>
                      )}
                      {formState === "sending" && (
                        <>
                          <Loader2 size={18} className="animate-spin" />
                          <span>Sending...</span>
                        </>
                      )}
                      {formState === "success" && (
                        <>
                          <CheckCircle2 size={18} />
                          <span>Message Sent Successfully!</span>
                        </>
                      )}
                      {formState === "error" && (
                        <>
                          <AlertCircle size={18} />
                          <span>Error. Please try again.</span>
                        </>
                      )}
                    </div>
                  </div>
                </motion.button>
              </AnimatePresence>

              {/* Trust Badge */}
              <div className="text-center pt-4">
                <p className="text-xs text-zinc-500">
                  I respect your privacy. Your information is safe with me.
                </p>
              </div>
            </form>
          </div>
        </motion.div>

        {/* Office Hours Note */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          className="mt-8 text-center"
        >
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-zinc-100 dark:bg-zinc-800/50">
            <span className="text-xs">📅</span>
            <span className="text-xs text-zinc-600 dark:text-zinc-400">
              Response within 24 hours | Available for remote work worldwide
            </span>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
