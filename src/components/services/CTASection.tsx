// app/services/CTASection.tsx
"use client";
import React from "react";
import { motion } from "framer-motion";
import {
  ArrowRight,
  MessageCircle,
  Calendar,
  Clock,
  Shield
} from "lucide-react";

export default function CTASection() {
  return (
    <section className="py-20 px-4 relative overflow-hidden">
      <div className="absolute inset-0">
        <div className="absolute top-0 left-1/2 transform -translate-x-1/2 w-[500px] h-[500px] bg-[#00ff88]/10 rounded-full blur-3xl" />
      </div>

      <div className="max-w-5xl mx-auto relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          className="relative rounded-3xl bg-gradient-to-r from-[#00ff88]/20 via-[#00e0ff]/20 to-[#00ff88]/20 p-[2px]"
        >
          <div className="relative rounded-3xl bg-white dark:bg-[#09090b] p-8 md:p-12 text-center">
            <h2 className="text-3xl md:text-5xl font-black tracking-tighter mb-4">
              Ready to{" "}
              <span className="bg-gradient-to-r from-[#009e60] via-[#00ff88] to-[#00e0ff] bg-clip-text text-transparent">
                Build
              </span>{" "}
              Something Amazing?
            </h2>

            <p className="text-zinc-600 dark:text-zinc-400 text-lg max-w-2xl mx-auto mb-8">
              Let&apos;s discuss your project and create a solution that drives real
              results
            </p>

            <div className="flex flex-wrap gap-4 justify-center mb-8">
              <a
                href="#contact"
                className="inline-flex items-center gap-2 px-8 py-3 bg-gradient-to-r from-[#009e60] to-[#00ff88] text-black font-bold rounded-full hover:gap-3 transition-all shadow-lg shadow-[#00ff88]/25"
              >
                Start a Project <ArrowRight size={18} />
              </a>
              <a
                href="#contact"
                className="inline-flex items-center gap-2 px-8 py-3 border-2 border-[#00ff88] text-[#00ff88] font-bold rounded-full hover:bg-[#00ff88]/10 transition-all"
              >
                <MessageCircle size={18} /> Free Consultation
              </a>
            </div>

            <div className="flex flex-wrap justify-center gap-6 pt-6 border-t border-zinc-200 dark:border-white/10">
              <div className="flex items-center gap-2 text-sm text-zinc-500">
                <Clock size={16} className="text-[#00ff88]" />
                <span>2-4 week delivery</span>
              </div>
              <div className="flex items-center gap-2 text-sm text-zinc-500">
                <Shield size={16} className="text-[#00ff88]" />
                <span>30-day support</span>
              </div>
              <div className="flex items-center gap-2 text-sm text-zinc-500">
                <Calendar size={16} className="text-[#00ff88]" />
                <span>Free consultation</span>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
