// app/services/ServicesHero.tsx
"use client";
import React from "react";
import { motion } from "framer-motion";
import { Code2, Sparkles, ArrowDown, Zap, Shield, Rocket } from "lucide-react";

export default function ServicesHero() {
  return (
    <section className="relative min-h-[80vh] flex items-center justify-center px-4 pt-32 overflow-hidden">
      {/* Animated Background */}
      <div className="absolute inset-0">
        <div className="absolute top-20 left-10 w-72 h-72 bg-[#00ff88]/20 rounded-full blur-3xl animate-pulse" />
        <div className="absolute bottom-20 right-10 w-96 h-96 bg-[#00e0ff]/20 rounded-full blur-3xl animate-pulse delay-1000" />
        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-purple-500/10 rounded-full blur-3xl" />
      </div>

      <div className="max-w-6xl mx-auto text-center relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          {/* Badge */}
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#00ff88]/10 border border-[#00ff88]/20 mb-6 backdrop-blur-sm">
            <Code2 size={16} className="text-[#00ff88]" />
            <span className="text-sm font-mono text-[#00ff88]">
              What I Offer
            </span>
            <Sparkles size={14} className="text-[#00ff88]" />
          </div>

          {/* Main Title */}
          <h1 className="text-5xl md:text-7xl lg:text-8xl font-black tracking-tighter mb-6">
            Technical{" "}
            <span className="bg-gradient-to-r from-[#009e60] via-[#00ff88] to-[#00e0ff] bg-clip-text text-transparent">
              Solutions
            </span>
          </h1>

          {/* Subtitle */}
          <p className="text-lg md:text-xl text-zinc-600 dark:text-zinc-400 max-w-3xl mx-auto mb-8">
            Helping businesses scale through technical excellence, data-driven
            strategies, and precision engineering
          </p>

          {/* Stats Row */}
          <div className="flex flex-wrap justify-center gap-8 mb-12">
            {[
              { icon: Rocket, value: "50+", label: "Projects Delivered" },
              { icon: Zap, value: "40%", label: "Avg. Performance Gain" },
              { icon: Shield, value: "100%", label: "Client Satisfaction" }
            ].map((stat, i) => (
              <div key={i} className="flex items-center gap-3">
                <stat.icon size={24} className="text-[#00ff88]" />
                <div>
                  <div className="text-2xl font-black">{stat.value}</div>
                  <div className="text-xs text-zinc-500">{stat.label}</div>
                </div>
              </div>
            ))}
          </div>

          {/* CTA Buttons */}
          <div className="flex flex-wrap gap-4 justify-center">
            <a
              href="#services"
              className="px-8 py-3 rounded-full bg-gradient-to-r from-[#009e60] to-[#00ff88] text-black font-bold hover:scale-105 transition-transform shadow-lg shadow-[#00ff88]/25"
            >
              Explore Services
            </a>
            <a
              href="#contact"
              className="px-8 py-3 rounded-full border-2 border-[#00ff88] text-[#00ff88] font-bold hover:bg-[#00ff88]/10 transition-all"
            >
              Free Consultation
            </a>
          </div>

          {/* Scroll Indicator */}
          <motion.div
            animate={{ y: [0, 10, 0] }}
            transition={{ repeat: Infinity, duration: 2 }}
            className="absolute bottom-10 left-1/2 transform -translate-x-1/2"
          >
            <ArrowDown size={24} className="text-[#00ff88]" />
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
