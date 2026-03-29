"use client";
import React from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import {
  Github,
  Linkedin,
  Mail,
  ArrowRight,
  Code2,
  Sparkles,
  Award,
  Briefcase,
  Download,
  ExternalLink,
  Cpu
} from "lucide-react";
import Image from "next/image";

export default function AboutHero() {
  const [isHovered, setIsHovered] = React.useState(false);

  return (
    <section className="relative min-h-screen overflow-hidden">
      {/* Animated Background */}
      <div className="absolute inset-0">
        {/* Gradient Orbs */}
        <div className="absolute top-20 left-10 w-96 h-96 bg-[#00ff88]/20 rounded-full blur-3xl animate-pulse" />
        <div className="absolute bottom-20 right-10 w-96 h-96 bg-[#00e0ff]/20 rounded-full blur-3xl animate-pulse delay-1000" />
        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-purple-500/10 rounded-full blur-3xl" />

        {/* Grid Pattern */}
        <div className="absolute inset-0 bg-[radial-gradient(#e5e7eb_1px,transparent_1px)] dark:bg-[radial-gradient(#1a1a1a_1px,transparent_1px)] [background-size:40px_40px] opacity-30" />
      </div>

      <div className="relative max-w-7xl mx-auto px-4 md:px-6 pt-20 pb-20">
        <div className="grid lg:grid-cols-2 gap-55 items-center">
          {/* LEFT SIDE - CONTENT */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            className="space-y-8 "
          >
            {/* Badge */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="flex max-w-[230px] items-center gap-2 px-3 py-1 rounded-full bg-[#00ff88]/10 border border-[#00ff88]/20 mb-6"
            >
              <span className="w-2 h-2 rounded-full bg-[#00ff88] animate-pulse" />
              <span className="text-xs  animated-gradient-text font-bold uppercase tracking-widest text-[#009e60] dark:text-[#00ff88]">
                Available for Freelance
              </span>
            </motion.div>

            {/* Title with Animation */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
              className="space-y-4"
            >
              <h1 className="text-4xl md:text-6xl lg:text-7xl font-black tracking-tighter leading-tight">
                Hi, I'm{" "}
                <span className="bg-gradient-to-r from-[#009e60] via-[#00ff88] to-[#00e0ff] bg-clip-text text-transparent">
                  Aashish
                </span>
              </h1>
              <h2 className="text-3xl md:text-4xl font-bold text-zinc-600 dark:text-zinc-400">
                Full-Stack Developer
              </h2>
            </motion.div>

            {/* Description */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4 }}
              className="space-y-4 text-zinc-600 dark:text-zinc-400 text-lg leading-relaxed"
            >
              <p>
                I build exceptional digital experiences that combine beautiful
                design with robust functionality. Specializing in modern web
                technologies and cloud architecture.
              </p>
              <p className="border-l-4 border-[#00ff88] pl-4 italic">
                "Writing clean, maintainable code isn't just my job — it's my
                passion."
              </p>
            </motion.div>

            {/* Stats with Icons */}
            {/* <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5 }}
              className="grid grid-cols-3 gap-4"
            >
              {[
                {
                  icon: Code2,
                  value: "50+",
                  label: "Projects",
                  color: "#00ff88"
                },
                {
                  icon: Briefcase,
                  value: "5+",
                  label: "Years Exp",
                  color: "#00e0ff"
                },
                {
                  icon: Award,
                  value: "20+",
                  label: "Clients",
                  color: "#7000ff"
                }
              ].map((stat, i) => (
                <motion.div
                  key={i}
                  whileHover={{ scale: 1.05, y: -5 }}
                  className="relative group"
                >
                  <div className="absolute inset-0 bg-gradient-to-r from-[#00ff88]/10 to-[#00e0ff]/10 rounded-2xl blur-xl group-hover:blur-2xl transition-all" />
                  <div className="relative p-5 rounded-2xl bg-white/50 dark:bg-[#09090b]/50 backdrop-blur-sm border border-zinc-200 dark:border-white/10 text-center">
                    <stat.icon
                      size={24}
                      className="mx-auto mb-2"
                      style={{ color: stat.color }}
                    />
                    <div className="text-3xl font-black dark:text-white">
                      {stat.value}
                    </div>
                    <div className="text-xs text-zinc-500">{stat.label}</div>
                  </div>
                </motion.div>
              ))}
            </motion.div> */}

            {/* CTA Buttons */}
            <div className="flex flex-wrap gap-4 mt-10">
              <motion.a
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                href="/contact-us"
                className="px-8 py-4 rounded-full bg-black dark:bg-white text-white dark:text-black font-bold text-sm flex items-center gap-2 shadow-2xl"
              >
                Start a Project <ExternalLink size={16} />
              </motion.a>

              <motion.a
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                href="/resume.pdf"
                className="px-8 py-4 rounded-full border border-zinc-200 dark:border-zinc-800 dark:text-white text-zinc-900 font-bold text-sm flex items-center gap-2 hover:bg-zinc-50 dark:hover:bg-zinc-900 transition-colors"
              >
                Resume <Download size={16} />
              </motion.a>
            </div>
          </motion.div>

          {/* RIGHT SIDE - PROFILE PICTURE with 3D Effect */}
          <div className="relative flex justify-center items-center order-1 lg:order-2 overflow-visible">
            <motion.div
              initial={{ opacity: 0, rotate: 5, scale: 0.9 }}
              animate={{ opacity: 1, rotate: 0, scale: 1 }}
              transition={{ duration: 1, ease: "easeOut" }}
              className="relative w-[300px] h-[400px] md:w-[400px] md:h-[500px] bg-zinc-100 dark:bg-zinc-900 p-3 rounded-2xl shadow-[0_50px_100px_-20px_rgba(0,0,0,0.5)] border border-white/10 overflow-visible"
            >
              <div className="w-full h-full rounded-xl overflow-hidden bg-zinc-200 dark:bg-zinc-800">
                <img
                  src="/vector image.jpg"
                  alt="Aashish Pathak"
                  className="w-full h-full object-cover transition-all duration-700"
                />
              </div>

              {/* FLOATING INSIGHT CARDS */}
              {/* Card 1: Skill */}
              <motion.div
                className="absolute -top-8 -right-10 p-4 rounded-2xl bg-white dark:bg-[#111] border border-zinc-200 dark:border-zinc-800 shadow-xl animate-float z-[60]"
                style={{ animationDelay: "1s" }}
              >
                <div className="flex items-center gap-3">
                  <div className="p-2 bg-[#00ff88]/10 rounded-lg text-[#009e60] dark:text-[#00ff88]">
                    <Code2 size={24} />
                  </div>
                  <div>
                    <p className="text-[10px] uppercase font-bold text-zinc-400">
                      Main Focus
                    </p>
                    <p className="text-sm font-bold dark:text-white text-zinc-900">
                      WordPress / MERN
                    </p>
                  </div>
                </div>
              </motion.div>

              {/* Card 2: Status */}
              <motion.div
                className="absolute -bottom-6 -left-10 p-4 rounded-2xl bg-white dark:bg-[#111] border border-zinc-200 dark:border-zinc-800 shadow-xl animate-float z-[60]"
                style={{ animationDelay: "0s" }}
              >
                <div className="flex items-center gap-3">
                  <div className="p-2 bg-[#00e0ff]/10 rounded-lg text-[#00c2ff]">
                    <Cpu size={24} />
                  </div>
                  <div>
                    <p className="text-[10px] uppercase font-bold text-zinc-400">
                      Exploring
                    </p>
                    <p className="text-sm font-bold dark:text-white text-zinc-900">
                      Next / Node.js
                    </p>
                  </div>
                </div>
              </motion.div>
            </motion.div>
          </div>
        </div>
        {/* Scroll Indicator */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1 }}
          className="absolute bottom-10 left-1/2 transform -translate-x-1/2"
        >
          <motion.div
            animate={{ y: [0, 10, 0] }}
            transition={{ repeat: Infinity, duration: 2 }}
            className="flex flex-col items-center gap-2"
          >
            <span className="text-xs text-zinc-500">Scroll to explore</span>
            <div className="w-6 h-10 border-2 border-zinc-400 rounded-full flex justify-center">
              <motion.div
                animate={{ y: [0, 15, 0] }}
                transition={{ repeat: Infinity, duration: 1.5 }}
                className="w-1 h-2 bg-[#00ff88] rounded-full mt-2"
              />
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
