"use client";
import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  BookOpen,
  ExternalLink,
  Calendar,
  Award,
  Link2,
  Copy,
  Check,
  Cpu,
  Network,
  Activity,
  ArrowUpRight,
  Terminal
} from "lucide-react";

const PUBLICATIONS = [
  {
    id: 1,
    title: "A Partitioned IoT Node Assignment Protocol (PloTNAP)",
    conference: "IEEE MRIE 2025",
    date: "2024",
    authors: ["Prof. Ramander Singh", "Aashish Pathak", "Vishal Singh", "Gaurav Sharma", "Kartikey Saxena"],
    abstract:
      "Introduces a novel sharding protocol for IoT networks achieving 10,000 transactions per second on a 1000-node testbed.",
    doi: "10.1109/MRIE.2024.11156776",
    link: "https://ieeexplore.ieee.org/abstract/document/11156776",
    keywords: ["Blockchain", "IoT", "Sharding", "Distributed Systems"],
    metrics: [
      {
        label: "Throughput",
        value: "10k",
        unit: "TPS",
        icon: <Activity size={14} />
      },
      {
        label: "Scale",
        value: "1000",
        unit: "Nodes",
        icon: <Network size={14} />
      },
      { label: "Latency", value: "<100", unit: "ms", icon: <Cpu size={14} /> }
    ],
    status: "Published",
    color: "#00e0ff"
  }
];

export default function PublicationsSection() {
  const [copiedDoi, setCopiedDoi] = useState<string | null>(null);

  const copyToClipboard = (doi: string) => {
    navigator.clipboard.writeText(doi);
    setCopiedDoi(doi);
    setTimeout(() => setCopiedDoi(null), 2000);
  };

  return (
    <section className="relative py-32 px-6 bg-zinc-50 dark:bg-[#030303] transition-colors duration-500 overflow-hidden">
      {/* Adaptive Grid Background */}
      <div
        className="absolute inset-0 opacity-[0.05] dark:opacity-[0.03] pointer-events-none"
        style={{
          backgroundImage: `linear-gradient(currentColor 1px, transparent 1px), linear-gradient(90deg, currentColor 1px, transparent 1px)`,
          backgroundSize: "40px 40px"
        }}
      />

      <div className="max-w-6xl mx-auto relative z-10">
        <div className="text-center mb-24">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            className="inline-flex items-center gap-2 mb-4 bg-[#00ff88]/5 border border-[#00ff88]/10 w-fit px-4 py-1.5 rounded-full mx-auto"
          >
            <Terminal size={14} className="text-[#00ff88]" />
            <span className="font-mono text-[10px] font-black uppercase tracking-[0.4em] text-zinc-500">
              System.Scholary_Work
            </span>
          </motion.div>
          <h2 className="text-5xl md:text-7xl font-black tracking-tighter dark:text-white text-zinc-900 leading-none">
            Research &{" "}
            <span className="animated-gradient-text bg-clip-text text-transparent">
              Publication
            </span>
          </h2>
        </div>

        <div className="space-y-20">
          {PUBLICATIONS.map((pub, index) => (
            <motion.div
              key={pub.id}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="relative group"
            >
              <div className="grid lg:grid-cols-12 gap-0 border border-zinc-200 dark:border-white/10 bg-white dark:bg-zinc-900/20 backdrop-blur-md rounded-[2rem] overflow-hidden shadow-xl dark:shadow-none">
                {/* Side Panel */}
                <div className="lg:col-span-3 bg-zinc-100 dark:bg-zinc-900/50 p-8 border-r border-zinc-200 dark:border-white/5 flex flex-col justify-between">
                  <div>
                    <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-100 dark:bg-[#00e0ff]/10 border border-emerald-200 dark:border-[#00e0ff]/20 text-emerald-700 dark:text-[#00e0ff] text-[10px] font-bold uppercase tracking-widest mb-8">
                      <Award size={12} /> {pub.status}
                    </div>
                    <div className="space-y-6">
                      <div className="flex items-center gap-3 text-zinc-600 dark:text-white/60">
                        <Calendar
                          size={16}
                          className="text-emerald-600 dark:text-[#00e0ff]"
                        />
                        <span className="text-sm font-bold tracking-tight">
                          {pub.date} Edition
                        </span>
                      </div>
                      <div className="flex items-center gap-3 text-zinc-600 dark:text-white/60">
                        <BookOpen
                          size={16}
                          className="text-emerald-600 dark:text-[#00e0ff]"
                        />
                        <span className="text-sm font-bold tracking-tight leading-tight">
                          {pub.conference}
                        </span>
                      </div>
                    </div>
                  </div>
                  <button
                    onClick={() => copyToClipboard(pub.doi)}
                    className="mt-12 pt-8 border-t border-zinc-200 dark:border-white/5 flex items-center gap-3 text-zinc-400 hover:text-zinc-900 dark:hover:text-white transition-colors text-[10px] font-bold uppercase tracking-widest"
                  >
                    {copiedDoi === pub.doi ? (
                      <Check size={14} className="text-emerald-500" />
                    ) : (
                      <Copy size={14} />
                    )}
                    {copiedDoi === pub.doi ? "DOI Copied" : "Copy DOI Link"}
                  </button>
                </div>

                {/* Main Content */}
                <div className="lg:col-span-9 p-8 md:p-12 bg-white dark:bg-transparent">
                  <h3 className="text-2xl md:text-4xl font-bold text-zinc-900  dark:text-white mb-6 group-hover:text-emerald-600 dark:group-hover:text-[#00e0ff] transition-colors duration-500">
                    {pub.title}
                  </h3>
                  <div className="flex flex-wrap gap-x-4 gap-y-2 mb-8 text-zinc-500 dark:text-zinc-400 text-sm italic border-l-2 border-emerald-500/30 pl-4">
                    {pub.authors.map((author, i) => (
                      <span
                        key={i}
                        className={
                          author.includes("Aashish")
                            ? "text-zinc-900 dark:text-white font-semibold not-italic"
                            : ""
                        }
                      >
                        {author}
                        {i < pub.authors.length - 1 && ","}
                      </span>
                    ))}
                  </div>

                  <p className="text-zinc-600 dark:text-zinc-500 text-sm md:text-base mb-10 max-w-3xl">
                    <span className="text-emerald-600 dark:text-[#00e0ff] font-bold uppercase text-[10px] tracking-widest block mb-2">
                      Abstract Overview
                    </span>
                    {pub.abstract}
                  </p>

                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-10">
                    {pub.metrics.map((m, i) => (
                      <div
                        key={i}
                        className="p-4 rounded-2xl bg-zinc-50 dark:bg-black/40 border border-zinc-200 dark:border-white/5 flex items-center gap-4"
                      >
                        <div className="text-emerald-600 dark:text-[#00e0ff]">
                          {m.icon}
                        </div>
                        <div>
                          <div className="text-xs text-zinc-400 dark:text-zinc-600 font-bold uppercase tracking-tighter">
                            {m.label}
                          </div>
                          <div className="text-xl font-bold text-zinc-900 dark:text-white">
                            {m.value}{" "}
                            <span className="text-[10px] text-zinc-500 uppercase">
                              {m.unit}
                            </span>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>

                  <div className="flex flex-col sm:flex-row items-center justify-between gap-6 pt-8 border-t border-zinc-100 dark:border-white/5">
                    <div className="flex flex-wrap gap-2">
                      {pub.keywords.map((word, i) => (
                        <span
                          key={i}
                          className="px-3 py-1 rounded-md bg-zinc-100 dark:bg-white/5 text-[10px] font-bold text-zinc-500 uppercase tracking-widest"
                        >
                          {word}
                        </span>
                      ))}
                    </div>
                    <a
                      href={pub.link}
                      target="_blank"
                      className="group/btn flex items-center gap-3 px-6 py-3 bg-zinc-900 dark:bg-[#00e0ff] text-white dark:text-black rounded-full font-bold text-sm hover:scale-105 transition-all"
                    >
                      View Paper <ArrowUpRight size={18} />
                    </a>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
