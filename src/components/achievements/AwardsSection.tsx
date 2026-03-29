// app/achievements/AwardsSection.tsx
"use client";
import React from "react";
import { motion } from "framer-motion";
import {
  Trophy,
  Medal,
  Star,
  TrendingUp,
  Users,
  Zap,
  Award
} from "lucide-react";

const AWARDS = [
  {
    id: 1,
    title: "Best Research Paper Award",
    event: "IEEE MRIE 2025 Conference",
    date: "2024",
    description:
      "Recognized for outstanding contribution in IoT and Blockchain integration research.",
    impact: "International Recognition",
    icon: Trophy
  },
  {
    id: 2,
    title: "Top Performer - Python",
    event: "HackerRank Certification Program",
    date: "2023",
    description:
      "Achieved top percentile in Python programming assessment among 10,000+ participants.",
    impact: "Global Ranking",
    icon: Medal
  },
  {
    id: 3,
    title: "Excellence in WordPress Development",
    event: "WP Community Awards",
    date: "2024",
    description:
      "Recognized for outstanding contributions to WordPress open-source community.",
    impact: "Community Recognition",
    icon: Star
  }
];

export default function AwardsSection() {
  return (
    <section id="awards" className="py-20 px-4 relative">
      <div className="max-w-7xl mx-auto">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          className="text-center mb-16"
        >
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-yellow-500/10 border border-yellow-500/20 mb-4">
            <Trophy size={16} className="text-yellow-500" />
            <span className="text-sm font-mono text-yellow-500">
              Honors & Recognition
            </span>
          </div>
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-black tracking-tighter mb-4">
            Awards &{" "}
            <span className="bg-gradient-to-r from-yellow-500 to-orange-500 bg-clip-text text-transparent">
              Recognition
            </span>
          </h2>
          <p className="text-zinc-600 dark:text-zinc-400 max-w-2xl mx-auto">
            Celebrating excellence and outstanding contributions
          </p>
        </motion.div>

        {/* Awards Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {AWARDS.map((award, index) => (
            <motion.div
              key={award.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              className="group relative"
            >
              <div className="absolute inset-0 bg-gradient-to-r from-yellow-500/10 to-orange-500/10 rounded-2xl blur-xl group-hover:blur-2xl transition-all" />
              <div className="relative p-6 rounded-2xl bg-white dark:bg-[#09090b] border border-zinc-200 dark:border-white/5 hover:border-yellow-500/30 transition-all text-center">
                <div className="w-16 h-16 mx-auto mb-4 rounded-full bg-gradient-to-r from-yellow-500/20 to-orange-500/20 flex items-center justify-center">
                  <award.icon size={32} className="text-yellow-500" />
                </div>
                <h3 className="text-xl font-black dark:text-white mb-2">
                  {award.title}
                </h3>
                <p className="text-sm text-yellow-500 font-semibold mb-2">
                  {award.event}
                </p>
                <p className="text-xs text-zinc-500 mb-3">{award.date}</p>
                <p className="text-sm text-zinc-600 dark:text-zinc-400 mb-4">
                  {award.description}
                </p>
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-yellow-500/10 text-yellow-500 text-xs font-semibold">
                  <TrendingUp size={12} />
                  {award.impact}
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Call to Action */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          className="mt-16 text-center"
        >
          <a
            href="/resume.pdf"
            download
            className="inline-flex items-center gap-2 px-8 py-3 rounded-full border-2 border-[#00ff88] text-[#00ff88] font-bold hover:bg-[#00ff88]/10 transition-all"
          >
            Download Full Resume <Award size={18} />
          </a>
        </motion.div>
      </div>
    </section>
  );
}
