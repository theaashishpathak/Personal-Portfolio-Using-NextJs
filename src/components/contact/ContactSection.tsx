"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import {
  Send,
  Mail,
  MapPin,
  Linkedin,
  Github,
  MessageSquare,
  ArrowRight,
  Terminal,
  CheckCircle2
} from "lucide-react";

export default function ContactSection() {
  const [formState, setFormState] = useState("idle"); // idle, sending, success

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setFormState("sending");
    setTimeout(() => setFormState("success"), 2000);
  };

  return (
    <section
      id="contact"
      className="relative py-32 bg-white dark:bg-[#030303] overflow-hidden transition-colors"
    >
      {/* Background Decorative Glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-[#00ff88]/5 rounded-full blur-[120px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        {/* HEADER */}
        <div className="text-center mb-20">
          {/* <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#00ff88]/10 border border-[#00ff88]/20 text-[#009e60] dark:text-[#00ff88] text-[10px] font-black uppercase tracking-[0.3em] mb-6"
          >
            <Terminal size={14} />
            Connect.Initialize()
          </motion.div> */}

          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            className="inline-flex items-center gap-2 mb-4 bg-[#00ff88]/5 border border-[#00ff88]/10 w-fit px-4 py-1.5 rounded-full"
          >
            <Terminal size={14} className="text-[#00ff88]" />
            <span className="font-mono text-[10px] font-black uppercase tracking-[0.4em] text-zinc-500">
              System.Professional_History
            </span>
          </motion.div>
          <h2 className="text-6xl md:text-8xl font-black tracking-tighter dark:text-white text-zinc-900 leading-none">
            Get in{" "}
            <span className="animated-gradient-text bg-clip-text text-transparent italic">
              Touch
            </span>
          </h2>
        </div>

        <div className="grid lg:grid-cols-12 gap-12">
          {/* LEFT: CONTACT INFO (4 Cols) */}
          <div className="lg:col-span-5 space-y-6">
            <h3 className="text-2xl font-black dark:text-white text-zinc-900 mb-8 uppercase tracking-tight">
              Let&apos;s build something <br /> legendary.
            </h3>

            {[
              {
                icon: <Mail />,
                label: "Email",
                value: "pathakaashish@email.com",
                href: "mailto:..."
              },
              {
                icon: <Linkedin />,
                label: "LinkedIn",
                value: "in/aashish-pathak",
                href: "#"
              },
              {
                icon: <MapPin />,
                label: "Location",
                value: "Noida, UP, India",
                href: "#"
              }
            ].map((item, i) => (
              <motion.a
                key={i}
                href={item.href}
                whileHover={{ x: 10 }}
                className="flex items-center gap-6 p-6 rounded-[2rem] bg-zinc-50 dark:bg-[#09090b] border border-zinc-200 dark:border-white/5 transition-all hover:border-[#00ff88]/30 group"
              >
                <div className="p-4 rounded-2xl bg-white dark:bg-zinc-900 border border-zinc-100 dark:border-white/10 text-[#00ff88] group-hover:scale-110 transition-transform shadow-inner">
                  {item.icon}
                </div>
                <div>
                  <p className="text-[10px] font-black uppercase tracking-widest text-zinc-400 mb-1">
                    {item.label}
                  </p>
                  <p className="text-sm font-bold dark:text-white text-zinc-900">
                    {item.value}
                  </p>
                </div>
              </motion.a>
            ))}
          </div>

          {/* RIGHT: CONTACT FORM (7 Cols) */}
          <div className="lg:col-span-7">
            <div className="p-8 md:p-12 rounded-[3rem] bg-zinc-50 dark:bg-[#09090b] border border-zinc-200 dark:border-white/5 shadow-2xl">
              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="grid md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <label className="text-[10px] font-black uppercase tracking-widest text-zinc-400 ml-4">
                      Full Name
                    </label>
                    <input
                      type="text"
                      required
                      placeholder="John Doe"
                      className="w-full px-6 py-4 rounded-2xl bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-white/10 dark:text-white focus:outline-none focus:border-[#00ff88]/50 transition-all placeholder:text-zinc-500 text-sm font-bold shadow-inner"
                    />
                  </div>
                  <div className="space-y-2">
                    <label className="text-[10px] font-black uppercase tracking-widest text-zinc-400 ml-4">
                      Email Address
                    </label>
                    <input
                      type="email"
                      required
                      placeholder="john@example.com"
                      className="w-full px-6 py-4 rounded-2xl bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-white/10 dark:text-white focus:outline-none focus:border-[#00ff88]/50 transition-all placeholder:text-zinc-500 text-sm font-bold shadow-inner"
                    />
                  </div>
                </div>

                <div className="space-y-2">
                  <label className="text-[10px] font-black uppercase tracking-widest text-zinc-400 ml-4">
                    Message
                  </label>
                  <textarea
                    rows={5}
                    required
                    placeholder="Tell me about your project..."
                    className="w-full px-6 py-4 rounded-3xl bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-white/10 dark:text-white focus:outline-none focus:border-[#00ff88]/50 transition-all placeholder:text-zinc-500 text-sm font-bold resize-none shadow-inner"
                  />
                </div>

                <button
                  disabled={formState !== "idle"}
                  className="group relative w-full px-8 py-5 rounded-2xl bg-[#09090b] dark:bg-[#00ff88] text-white dark:text-[#09090b] font-black text-xs uppercase tracking-[0.3em] overflow-hidden transition-all active:scale-95 disabled:opacity-70 shadow-xl shadow-[#00ff88]/10"
                >
                  <span className="relative z-10 flex items-center justify-center gap-3">
                    {formState === "idle" && (
                      <>
                        <Send size={16} /> Send Message
                      </>
                    )}
                    {formState === "sending" && "Initializing Transfer..."}
                    {formState === "success" && (
                      <>
                        <CheckCircle2 size={16} /> Connection Established
                      </>
                    )}
                  </span>

                  {/* Hover Glow Effect */}
                  <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent -translate-x-full group-hover:animate-[shimmer_1.5s_infinite] pointer-events-none" />
                </button>
              </form>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
