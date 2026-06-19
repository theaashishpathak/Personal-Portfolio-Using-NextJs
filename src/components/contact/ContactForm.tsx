"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Send,
  Mail,
  Linkedin,
  Github,
  Globe,
  ArrowUpRight,
  Loader2,
  CheckCircle2,
  Sparkles
} from "lucide-react";

export default function ModernContact() {
  const [formState, setFormState] = useState<"idle" | "sending" | "success">(
    "idle"
  );

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setFormState("sending");
    setTimeout(() => setFormState("success"), 2000);
  };

  return (
    <section className="py-24 px-6 bg-white dark:bg-[#030303] relative overflow-hidden">
      {/* Cinematic Background */}
      <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-[#00ff88]/5 blur-[120px] rounded-full pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-[500px] h-[500px] bg-[#00e0ff]/5 blur-[120px] rounded-full pointer-events-none" />

      <div className="max-w-7xl mx-auto">
        <div className="grid lg:grid-cols-2 gap-16 items-start">
          {/* LEFT SIDE: CONTEXT & INFO */}
          <div className="relative">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              className="space-y-8"
            >
              <div>
                <motion.h2
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  className="text-5xl md:text-7xl font-black tracking-tighter dark:text-white text-zinc-900 leading-none"
                >
                  Let&apos;s{" "}
                  <span className="animated-gradient-text bg-clip-text text-transparent italic ">
                    Connect
                  </span>
                </motion.h2>
                <p className="mt-3 text-zinc-500 dark:text-zinc-400 max-w-md text-lg leading-relaxed">
                  Whether you have a specific project in mind or just want to
                  explore possibilities, I&apos;m here to help.
                </p>
              </div>

              {/* Contact Channels */}
              <div className="space-y-4">
                {[
                  {
                    label: "Email",
                    value: "mr.aashishpathak.official@gmail.com",
                    icon: <Mail size={18} />
                  },
                  {
                    label: "LinkedIn",
                    value: "in/aashish-pathak",
                    icon: <Linkedin size={18} />
                  },
                  {
                    label: "Availability",
                    value: "Open for Projects",
                    icon: <Sparkles size={18} />
                  }
                ].map((item, i) => (
                  <div
                    key={i}
                    className="flex items-center gap-4 group cursor-pointer"
                  >
                    <div className="p-3 rounded-full bg-zinc-100 dark:bg-white/5 text-zinc-400 group-hover:text-[#00ff88] transition-colors">
                      {item.icon}
                    </div>
                    <div>
                      <p className="text-[10px] uppercase tracking-[0.2em] text-zinc-400 font-bold">
                        {item.label}
                      </p>
                      <p className="text-zinc-900 dark:text-zinc-200 font-medium">
                        {item.value}
                      </p>
                    </div>
                  </div>
                ))}
              </div>

              {/* Social Link Strip */}
              <div className="flex gap-4 pt-8">
                {[
                  <Github key="gh" />,
                  <Linkedin key="li" />,
                  <Globe key="gl" />
                ].map((icon, i) => (
                  <motion.div
                    key={i}
                    whileHover={{ y: -3 }}
                    className="w-10 h-10 rounded-full border border-zinc-200 dark:border-white/10 flex items-center justify-center text-zinc-400 hover:border-[#00ff88] hover:text-[#00ff88] transition-all cursor-pointer"
                  >
                    {icon}
                  </motion.div>
                ))}
              </div>
            </motion.div>
          </div>

          {/* RIGHT SIDE: THE FORM */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            className="relative"
          >
            {/* Form Container */}
            <div className="bg-zinc-50/50 dark:bg-[#080808] border border-zinc-200 dark:border-white/[0.05] rounded-[2.5rem] p-8 md:p-12 backdrop-blur-xl">
              <form onSubmit={handleSubmit} className="space-y-10">
                {/* Modern Inputs with Floating Labels */}
                <div className="grid md:grid-cols-2 gap-10">
                  <div className="relative group">
                    <input
                      id="contact-name"
                      type="text"
                      required
                      className="peer w-full bg-transparent border-b border-zinc-300 dark:border-zinc-800 py-2 focus:outline-none focus:border-[#00ff88] transition-colors text-zinc-900 dark:text-white"
                      placeholder="Full Name"
                    />
                    <label
                      htmlFor="contact-name"
                      className="absolute left-0 top-2 text-zinc-400 text-sm transition-all peer-focus:-top-4 peer-focus:text-[10px] peer-focus:uppercase peer-focus:tracking-widest peer-focus:text-[#00ff88] peer-[:not(:placeholder-shown)]:-top-4 peer-[:not(:placeholder-shown)]:text-[10px]"
                    >
                      Full Name
                    </label>
                  </div>
                  <div className="relative group">
                    <input
                      id="contact-email"
                      type="email"
                      required
                      className="peer w-full bg-transparent border-b border-zinc-300 dark:border-zinc-800 py-2 focus:outline-none focus:border-[#00ff88] transition-colors text-zinc-900 dark:text-white"
                      placeholder="Email Address"
                    />
                    <label
                      htmlFor="contact-email"
                      className="absolute left-0 top-2 text-zinc-400 text-sm transition-all peer-focus:-top-4 peer-focus:text-[10px] peer-focus:uppercase peer-focus:tracking-widest peer-focus:text-[#00ff88] peer-[:not(:placeholder-shown)]:-top-4 peer-[:not(:placeholder-shown)]:text-[10px]"
                    >
                      Email Address
                    </label>
                  </div>
                </div>

                <div className="relative group">
                  <label htmlFor="contact-service" className="sr-only">
                    Select Service Type
                  </label>
                  <select
                    id="contact-service"
                    className="peer w-full bg-transparent border-b border-zinc-300 dark:border-zinc-800 py-2 focus:outline-none focus:border-[#00ff88] transition-colors text-zinc-400 appearance-none"
                  >
                    <option value="">Select Service Type</option>
                    <option value="web">Web Development</option>
                    <option value="mobile">Mobile Application</option>
                    <option value="data">Data Intelligence</option>
                  </select>
                  <div className="absolute right-0 top-3 pointer-events-none">
                    <ArrowUpRight size={14} className="text-zinc-500" />
                  </div>
                </div>

                <div className="relative group">
                  <textarea
                    id="contact-brief"
                    rows={4}
                    required
                    className="peer w-full bg-transparent border-b border-zinc-300 dark:border-zinc-800 py-2 focus:outline-none focus:border-[#00ff88] transition-colors text-zinc-900 dark:text-white resize-none"
                    placeholder="Project Brief"
                  />
                  <label
                    htmlFor="contact-brief"
                    className="absolute left-0 top-2 text-zinc-400 text-sm transition-all peer-focus:-top-4 peer-focus:text-[10px] peer-focus:uppercase peer-focus:tracking-widest peer-focus:text-[#00ff88] peer-[:not(:placeholder-shown)]:-top-4 peer-[:not(:placeholder-shown)]:text-[10px]"
                  >
                    Project Brief
                  </label>
                </div>

                {/* Submit Button */}
                <button
                  disabled={formState !== "idle"}
                  className="relative w-full py-5 bg-zinc-900 dark:bg-white text-white dark:text-black rounded-2xl font-black uppercase tracking-[0.3em] text-xs overflow-hidden group transition-all active:scale-95"
                >
                  <AnimatePresence mode="wait">
                    {formState === "idle" && (
                      <motion.div
                        key="idle"
                        className="flex items-center justify-center gap-2"
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                      >
                        Initialize Message <Send size={14} />
                      </motion.div>
                    )}
                    {formState === "sending" && (
                      <motion.div
                        key="sending"
                        className="flex items-center justify-center gap-2"
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                      >
                        <Loader2 size={16} className="animate-spin" />{" "}
                        Transmitting...
                      </motion.div>
                    )}
                    {formState === "success" && (
                      <motion.div
                        key="success"
                        className="flex items-center justify-center gap-2 text-[#00ff88]"
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                      >
                        <CheckCircle2 size={16} /> Connection Established
                      </motion.div>
                    )}
                  </AnimatePresence>
                </button>
              </form>

              {/* Status Bar */}
              <div className="mt-8 flex items-center justify-between opacity-40">
                <div className="flex items-center gap-2">
                  <div className="w-1.5 h-1.5 rounded-full bg-[#00ff88] animate-pulse" />
                  <span className="text-[8px] font-mono font-bold uppercase tracking-widest text-zinc-400">
                    System_Online
                  </span>
                </div>
                <span className="text-[8px] font-mono font-bold uppercase tracking-widest text-zinc-400">
                  Secure_Encryption_AES256
                </span>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
