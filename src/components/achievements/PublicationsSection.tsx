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
  ArrowUpRight
} from "lucide-react";

const PUBLICATIONS = [
  {
    id: 1,
    title: "A Partitioned IoT Node Assignment Protocol (PloTNAP)",
    conference: "IEEE MRIE 2025",
    date: "2024",
    authors: ["Aashish Pathak", "Dr. S. Kumar", "Dr. R. Sharma"],
    abstract:
      "Introduces a novel sharding protocol for IoT networks achieving 10,000 transactions per second on a 1000-node testbed. The protocol significantly reduces latency and improves network throughput.",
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
    <section className="relative py-32 px-6 bg-[#030303] overflow-hidden">
      {/* Engineering Grid Background */}
      <div
        className="absolute inset-0 opacity-[0.03] pointer-events-none"
        style={{
          backgroundImage: `linear-gradient(#fff 1px, transparent 1px), linear-gradient(90deg, #fff 1px, transparent 1px)`,
          backgroundSize: "40px 40px"
        }}
      />

      <div className="max-w-6xl mx-auto relative z-10">
        {/* Header Section */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-24 gap-8">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <div className="flex items-center gap-3 text-[#00e0ff] font-mono text-[10px] uppercase tracking-[0.4em] mb-6">
              <span className="w-12 h-[1px] bg-[#00e0ff]" />
              Scholarly Work
            </div>
            <h2 className="text-5xl md:text-7xl font-bold tracking-tighter text-white">
              Research{" "}
              <span className="text-zinc-600 italic font-light">&</span> <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#00e0ff] to-emerald-400">
                Publications
              </span>
            </h2>
          </motion.div>

          <motion.p
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            className="text-zinc-500 max-w-sm text-sm leading-relaxed"
          >
            Advancing the field of distributed systems and IoT protocols through
            rigorous academic inquiry and peer-reviewed contributions.
          </motion.p>
        </div>

        {/* Publication Cards */}
        <div className="space-y-20">
          {PUBLICATIONS.map((pub, index) => (
            <motion.div
              key={pub.id}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="relative group"
            >
              <div className="grid lg:grid-cols-12 gap-0 border border-white/10 bg-zinc-900/20 backdrop-blur-md rounded-[2rem] overflow-hidden">
                {/* Side Panel: Metadata */}
                <div className="lg:col-span-3 bg-zinc-900/50 p-8 border-r border-white/5 flex flex-col justify-between">
                  <div>
                    <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#00e0ff]/10 border border-[#00e0ff]/20 text-[#00e0ff] text-[10px] font-bold uppercase tracking-widest mb-8">
                      <Award size={12} />
                      {pub.status}
                    </div>
                    <div className="space-y-6">
                      <div className="flex items-center gap-3 text-white/60">
                        <Calendar size={16} className="text-[#00e0ff]" />
                        <span className="text-sm font-bold tracking-tight">
                          {pub.date} Edition
                        </span>
                      </div>
                      <div className="flex items-center gap-3 text-white/60">
                        <BookOpen size={16} className="text-[#00e0ff]" />
                        <span className="text-sm font-bold tracking-tight leading-tight">
                          {pub.conference}
                        </span>
                      </div>
                    </div>
                  </div>

                  <div className="mt-12 pt-8 border-t border-white/5">
                    <button
                      onClick={() => copyToClipboard(pub.doi)}
                      className="flex items-center gap-3 text-zinc-500 hover:text-white transition-colors text-[10px] font-bold uppercase tracking-widest"
                    >
                      {copiedDoi === pub.doi ? (
                        <Check size={14} className="text-emerald-400" />
                      ) : (
                        <Copy size={14} />
                      )}
                      {copiedDoi === pub.doi ? "DOI Copied" : "Copy DOI Link"}
                    </button>
                  </div>
                </div>

                {/* Main Content Area */}
                <div className="lg:col-span-9 p-8 md:p-12">
                  <h3 className="text-2xl md:text-4xl font-bold text-white mb-6 leading-tight group-hover:text-[#00e0ff] transition-colors duration-500">
                    {pub.title}
                  </h3>

                  {/* Authors */}
                  <div className="flex flex-wrap gap-x-4 gap-y-2 mb-8 text-zinc-400 text-sm italic border-l-2 border-[#00e0ff]/30 pl-4">
                    {pub.authors.map((author, i) => (
                      <span
                        key={i}
                        className={
                          author.includes("Aashish")
                            ? "text-white font-semibold not-italic"
                            : ""
                        }
                      >
                        {author}
                        {i < pub.authors.length - 1 && ","}
                      </span>
                    ))}
                  </div>

                  <p className="text-zinc-500 text-sm md:text-base leading-relaxed mb-10 max-w-3xl">
                    <span className="text-[#00e0ff] font-bold uppercase text-[10px] tracking-widest block mb-2">
                      Abstract Overview
                    </span>
                    {pub.abstract}
                  </p>

                  {/* Technical Metrics Dashboard */}
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-10">
                    {pub.metrics.map((m, i) => (
                      <div
                        key={i}
                        className="p-4 rounded-2xl bg-black/40 border border-white/5 flex items-center gap-4"
                      >
                        <div className="w-10 h-10 rounded-xl bg-[#00e0ff]/5 flex items-center justify-center text-[#00e0ff]">
                          {m.icon}
                        </div>
                        <div>
                          <div className="text-xs text-zinc-600 font-bold uppercase tracking-tighter">
                            {m.label}
                          </div>
                          <div className="text-xl font-bold text-white leading-none">
                            {m.value}{" "}
                            <span className="text-[10px] text-zinc-500 uppercase font-medium">
                              {m.unit}
                            </span>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>

                  {/* Footer Logic */}
                  <div className="flex flex-col sm:flex-row items-center justify-between gap-6 pt-8 border-t border-white/5">
                    <div className="flex flex-wrap gap-2">
                      {pub.keywords.map((word, i) => (
                        <span
                          key={i}
                          className="px-3 py-1 rounded-md bg-white/5 text-[10px] font-bold text-zinc-500 uppercase tracking-widest"
                        >
                          {word}
                        </span>
                      ))}
                    </div>

                    <a
                      href={pub.link}
                      target="_blank"
                      className="group/btn flex items-center gap-3 px-6 py-3 bg-[#00e0ff] text-black rounded-full font-bold text-sm hover:scale-105 transition-all shadow-[0_0_20px_rgba(0,224,255,0.2)]"
                    >
                      View Full Paper
                      <ArrowUpRight
                        size={18}
                        className="group-hover/btn:translate-x-1 group-hover/btn:-translate-y-1 transition-transform"
                      />
                    </a>
                  </div>
                </div>
              </div>

              {/* Decorative Accent */}
              <div className="absolute -top-10 -right-10 w-40 h-40 bg-[#00e0ff]/10 blur-[100px] rounded-full pointer-events-none opacity-0 group-hover:opacity-100 transition-opacity duration-1000" />
            </motion.div>
          ))}
        </div>

        {/* Call to action for collaboration */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          className="mt-32 p-12 rounded-[2.5rem] bg-gradient-to-br from-[#00e0ff]/10 via-transparent to-transparent border border-white/5 text-center"
        >
          <h4 className="text-2xl font-bold text-white mb-4">
            Interested in collaboration?
          </h4>
          <p className="text-zinc-500 max-w-md mx-auto mb-8">
            I am always open to discussing new research opportunities in
            blockchain, IoT, and high-performance networks.
          </p>
          <button className="px-8 py-4 bg-white text-black rounded-xl font-bold text-sm hover:bg-[#00e0ff] transition-colors">
            Contact for Research
          </button>
        </motion.div>
      </div>
    </section>
  );
}
