"use client";

import React, { useState } from "react";
import {
  User,
  Mail,
  FileText,
  MessageSquare,
  Send,
  CheckCircle2,
  AlertCircle,
  Linkedin,
  Github,
  Phone,
  Calendar,
  ArrowUpRight,
  Sparkles,
} from "lucide-react";
import SectionLabel from "@/components/ui/SectionLabel";
import GlassButton from "@/components/ui/GlassButton";
import { personalInfo, socialLinks } from "@/data/social";

export default function ContactHub() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });
  const [status, setStatus] = useState<
    "idle" | "loading" | "success" | "error"
  >("idle");
  const [errorMessage, setErrorMessage] = useState("");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name || !formData.email || !formData.message) {
      setStatus("error");
      setErrorMessage("Please fill in all required fields.");
      return;
    }

    setStatus("loading");
    setErrorMessage("");

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: formData.name,
          email: formData.email,
          service: formData.subject || "General Inquiry",
          message: formData.message,
        }),
      });

      if (!response.ok) {
        const errorData = await response.json().catch(() => ({}));
        throw new Error(errorData.error || "Failed to submit message.");
      }

      setStatus("success");
      setFormData({ name: "", email: "", subject: "", message: "" });
    } catch (err: unknown) {
      setStatus("error");
      setErrorMessage(
        err instanceof Error
          ? err.message
          : "Something went wrong. Please try again.",
      );
    }
  };

  return (
    <section className="w-full py-16 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
        {/* Left Column: Drop a Message Form */}
        <div className="lg:col-span-7 rounded-3xl bg-[rgba(8,20,18,0.7)] backdrop-blur-2xl border border-white/15 p-7 sm:p-10 shadow-2xl relative">
          <div className="flex flex-col items-start gap-3 mb-8">
            <SectionLabel label="SEND ME A MESSAGE" variant="green" />
            <h2 className="text-3xl sm:text-4xl font-black tracking-tight text-[#f8fafc]">
              Drop a <span className="gradient-text-green-cyan">Message</span>
            </h2>
            <p className="text-sm text-[#a7b0bb]">
              Fill out the form and I&apos;ll get back to you as soon as
              possible.
            </p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-5">
            {/* Name */}
            <div>
              <label
                htmlFor="name"
                className="block text-xs font-bold text-[#f8fafc] mb-2"
              >
                Your Name <span className="text-[#00f5a0]">*</span>
              </label>
              <div className="relative">
                <User
                  className="absolute left-4 top-1/2 -translate-y-1/2 text-[#66717d]"
                  size={17}
                />
                <input
                  id="name"
                  type="text"
                  required
                  value={formData.name}
                  onChange={(e) =>
                    setFormData({ ...formData, name: e.target.value })
                  }
                  placeholder="John Doe"
                  className="w-full pl-11 pr-4 py-3 rounded-2xl bg-white/5 border border-white/10 text-sm text-[#f8fafc] placeholder-[#66717d] focus:outline-none focus:border-[#00f5a0]/50 transition-colors"
                />
              </div>
            </div>

            {/* Email */}
            <div>
              <label
                htmlFor="email"
                className="block text-xs font-bold text-[#f8fafc] mb-2"
              >
                Your Email <span className="text-[#00f5a0]">*</span>
              </label>
              <div className="relative">
                <Mail
                  className="absolute left-4 top-1/2 -translate-y-1/2 text-[#66717d]"
                  size={17}
                />
                <input
                  id="email"
                  type="email"
                  required
                  value={formData.email}
                  onChange={(e) =>
                    setFormData({ ...formData, email: e.target.value })
                  }
                  placeholder="john@example.com"
                  className="w-full pl-11 pr-4 py-3 rounded-2xl bg-white/5 border border-white/10 text-sm text-[#f8fafc] placeholder-[#66717d] focus:outline-none focus:border-[#00f5a0]/50 transition-colors"
                />
              </div>
            </div>

            {/* Subject */}
            <div>
              <label
                htmlFor="subject"
                className="block text-xs font-bold text-[#f8fafc] mb-2"
              >
                Subject
              </label>
              <div className="relative">
                <FileText
                  className="absolute left-4 top-1/2 -translate-y-1/2 text-[#66717d]"
                  size={17}
                />
                <input
                  id="subject"
                  type="text"
                  value={formData.subject}
                  onChange={(e) =>
                    setFormData({ ...formData, subject: e.target.value })
                  }
                  placeholder="Project Discussion / Collaboration"
                  className="w-full pl-11 pr-4 py-3 rounded-2xl bg-white/5 border border-white/10 text-sm text-[#f8fafc] placeholder-[#66717d] focus:outline-none focus:border-[#00f5a0]/50 transition-colors"
                />
              </div>
            </div>

            {/* Message */}
            <div>
              <label
                htmlFor="message"
                className="block text-xs font-bold text-[#f8fafc] mb-2"
              >
                Message <span className="text-[#00f5a0]">*</span>
              </label>
              <div className="relative">
                <MessageSquare
                  className="absolute left-4 top-4 text-[#66717d]"
                  size={17}
                />
                <textarea
                  id="message"
                  required
                  rows={4}
                  value={formData.message}
                  onChange={(e) =>
                    setFormData({ ...formData, message: e.target.value })
                  }
                  placeholder="Tell me about your project, idea, or just say hello..."
                  className="w-full pl-11 pr-4 py-3.5 rounded-2xl bg-white/5 border border-white/10 text-sm text-[#f8fafc] placeholder-[#66717d] focus:outline-none focus:border-[#00f5a0]/50 transition-colors resize-none"
                />
              </div>
            </div>

            {/* Status alerts */}
            {status === "success" && (
              <div className="p-4 rounded-2xl bg-[#00f5a0]/15 border border-[#00f5a0]/40 flex items-center gap-3 text-xs font-bold text-[#00f5a0]">
                <CheckCircle2 size={18} />
                <span>
                  Thank you! Your message has been sent successfully. I will get
                  back to you shortly.
                </span>
              </div>
            )}

            {status === "error" && (
              <div className="p-4 rounded-2xl bg-red-500/15 border border-red-500/40 flex items-center gap-3 text-xs font-bold text-red-400">
                <AlertCircle size={18} />
                <span>{errorMessage}</span>
              </div>
            )}

            {/* Submit Button */}
            <button
              type="submit"
              disabled={status === "loading"}
              className="w-full py-4 rounded-full bg-gradient-to-r from-[#00f5a0] to-[#00d9ff] text-[#020706] font-extrabold text-sm flex items-center justify-center gap-2 hover:shadow-[0_0_25px_rgba(0,245,160,0.4)] transition-all duration-300 disabled:opacity-60 cursor-pointer"
            >
              {status === "loading" ? (
                <span>Sending Message...</span>
              ) : (
                <>
                  <span>Send Message</span>
                  <Send size={16} />
                </>
              )}
            </button>
          </form>

          {/* Annotation */}
          <div className="mt-6 flex justify-end">
            <span className="text-xs font-serif italic text-[#a7b0bb]">
              Your Message Matters! ✍️
            </span>
          </div>
        </div>

        {/* Right Column: Other Ways to Connect */}
        <div className="lg:col-span-5 flex flex-col gap-6">
          <div className="flex flex-col items-start gap-3">
            <SectionLabel label="OTHER WAYS TO CONNECT" variant="green" />
            <h2 className="text-3xl font-black tracking-tight text-[#f8fafc]">
              Let&apos;s Connect <br />
              Beyond the Form
            </h2>
            <p className="text-xs sm:text-sm text-[#a7b0bb]">
              You can also reach out to me through these platforms. I&apos;m
              active and always open to meaningful conversations!
            </p>
          </div>

          {/* 4 Direct Contact Cards */}
          <div className="space-y-3">
            <a
              href="mailto:aashishpathak.dev@gmail.com"
              className="p-4 rounded-2xl bg-[rgba(8,20,18,0.65)] backdrop-blur-xl border border-white/10 hover:border-[#00f5a0]/40 transition-all duration-300 flex items-center justify-between group"
            >
              <div className="flex items-center gap-3.5">
                <div className="p-2.5 rounded-xl bg-[#00f5a0]/15 text-[#00f5a0]">
                  <Mail size={18} />
                </div>
                <div>
                  <p className="text-xs font-bold text-[#f8fafc]">Email Me</p>
                  <p className="text-[11px] text-[#a7b0bb]">
                    aashishpathak.dev@gmail.com
                  </p>
                </div>
              </div>
              <ArrowUpRight
                size={16}
                className="text-[#66717d] group-hover:text-[#00f5a0] transition-colors"
              />
            </a>

            <a
              href="https://linkedin.com/in/aashish-pathak"
              target="_blank"
              rel="noopener noreferrer"
              className="p-4 rounded-2xl bg-[rgba(8,20,18,0.65)] backdrop-blur-xl border border-white/10 hover:border-[#00d9ff]/40 transition-all duration-300 flex items-center justify-between group"
            >
              <div className="flex items-center gap-3.5">
                <div className="p-2.5 rounded-xl bg-[#00d9ff]/15 text-[#00d9ff]">
                  <Linkedin size={18} />
                </div>
                <div>
                  <p className="text-xs font-bold text-[#f8fafc]">
                    Connect on LinkedIn
                  </p>
                  <p className="text-[11px] text-[#a7b0bb]">
                    linkedin.com/in/aashish-pathak
                  </p>
                </div>
              </div>
              <ArrowUpRight
                size={16}
                className="text-[#66717d] group-hover:text-[#00d9ff] transition-colors"
              />
            </a>

            <a
              href="https://github.com/AashishPathak1"
              target="_blank"
              rel="noopener noreferrer"
              className="p-4 rounded-2xl bg-[rgba(8,20,18,0.65)] backdrop-blur-xl border border-white/10 hover:border-[#8b5cf6]/40 transition-all duration-300 flex items-center justify-between group"
            >
              <div className="flex items-center gap-3.5">
                <div className="p-2.5 rounded-xl bg-[#8b5cf6]/15 text-[#8b5cf6]">
                  <Github size={18} />
                </div>
                <div>
                  <p className="text-xs font-bold text-[#f8fafc]">
                    Follow on GitHub
                  </p>
                  <p className="text-[11px] text-[#a7b0bb]">
                    github.com/AashishPathak1
                  </p>
                </div>
              </div>
              <ArrowUpRight
                size={16}
                className="text-[#66717d] group-hover:text-[#8b5cf6] transition-colors"
              />
            </a>

            <a
              href="https://wa.me/919876543210"
              target="_blank"
              rel="noopener noreferrer"
              className="p-4 rounded-2xl bg-[rgba(8,20,18,0.65)] backdrop-blur-xl border border-white/10 hover:border-[#00f5a0]/40 transition-all duration-300 flex items-center justify-between group"
            >
              <div className="flex items-center gap-3.5">
                <div className="p-2.5 rounded-xl bg-[#00f5a0]/15 text-[#00f5a0]">
                  <Phone size={18} />
                </div>
                <div>
                  <p className="text-xs font-bold text-[#f8fafc]">
                    Chat on WhatsApp
                  </p>
                  <p className="text-[11px] text-[#a7b0bb]">+91 98765 43210</p>
                </div>
              </div>
              <ArrowUpRight
                size={16}
                className="text-[#66717d] group-hover:text-[#00f5a0] transition-colors"
              />
            </a>
          </div>

          {/* Currently Available Card */}
          <div className="p-5 rounded-2xl bg-[rgba(8,20,18,0.65)] backdrop-blur-xl border border-[#00f5a0]/25 flex items-center justify-between gap-4">
            <div className="flex items-center gap-3">
              <span className="w-2.5 h-2.5 rounded-full bg-[#00f5a0] animate-pulse" />
              <div>
                <p className="text-xs font-bold text-[#00f5a0]">
                  Currently Available
                </p>
                <p className="text-[11px] text-[#a7b0bb]">
                  Open for freelance projects and new opportunities.
                </p>
              </div>
            </div>
            <div className="p-2 rounded-xl bg-white/5 text-[#a7b0bb]">
              <Calendar size={18} />
            </div>
          </div>

          {/* Sticky Note */}
          <div className="p-4 rounded-2xl bg-[#1b1c11]/90 border border-yellow-500/30 text-right">
            <p className="text-xs font-serif italic text-yellow-300">
              Same Person &bull; Bigger Ideas &bull; Let&apos;s Talk! 😊
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
