// app/contact/ContactHero.tsx
"use client";
import React from "react";
import { motion } from "framer-motion";
import { MessageCircle, Sparkles, ArrowDown, Mail, Heart } from "lucide-react";

export default function ContactHero() {
  return (
    <section className="relative min-h-[70vh] flex items-center justify-center px-4 pt-32 overflow-hidden">
      {/* Animated Background */}
      <div className="absolute inset-0">
        <div className="absolute top-20 left-10 w-72 h-72 bg-[#00ff88]/20 rounded-full blur-3xl animate-pulse" />
        <div className="absolute bottom-20 right-10 w-96 h-96 bg-[#00e0ff]/20 rounded-full blur-3xl animate-pulse delay-1000" />
        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-purple-500/10 rounded-full blur-3xl" />
      </div>

      <div className="max-w-5xl mx-auto text-center relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          {/* Badge */}
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#00ff88]/10 border border-[#00ff88]/20 mb-6 backdrop-blur-sm">
            <Heart size={16} className="text-[#00ff88]" />
            <span className="text-sm font-mono text-[#00ff88]">
              Let's Connect
            </span>
            <Sparkles size={14} className="text-[#00ff88]" />
          </div>

          {/* Main Title */}
          <h1 className="text-5xl md:text-7xl lg:text-8xl font-black tracking-tighter mb-6">
            Start a{" "}
            <span className="bg-gradient-to-r from-[#009e60] via-[#00ff88] to-[#00e0ff] bg-clip-text text-transparent">
              Conversation
            </span>
          </h1>

          {/* Subtitle */}
          <p className="text-lg md:text-xl text-zinc-600 dark:text-zinc-400 max-w-2xl mx-auto mb-8">
            Have a project in mind? Let's discuss how we can bring your ideas to
            life
          </p>

          {/* Quick Response Time Badge */}
          <div className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-zinc-100 dark:bg-zinc-800/50 mb-12">
            <Mail size={16} className="text-[#00ff88]" />
            <span className="text-sm font-medium">
              Average response time: &lt; 24 hours
            </span>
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
