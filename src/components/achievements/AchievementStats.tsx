// app/achievements/AchievementStats.tsx
"use client";
import React, { useState } from "react";
import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import {
  Award,
  FileText,
  Users,
  Globe,
  TrendingUp,
  Calendar,
  CheckCircle,
  BookOpen,
  Star
} from "lucide-react";

const stats = [
  {
    icon: Award,
    value: "5+",
    label: "Certifications",
    description: "Industry recognized",
    color: "#00ff88"
  },
  {
    icon: FileText,
    value: "1",
    label: "Research Paper",
    description: "IEEE Published",
    color: "#00e0ff"
  },
  {
    icon: BookOpen,
    value: "10,000+",
    label: "Research Citations",
    description: "Expected impact",
    color: "#ff6b6b"
  },
  {
    icon: Star,
    value: "100%",
    label: "Success Rate",
    description: "In certifications",
    color: "#ffd93d"
  },
  {
    icon: Globe,
    value: "International",
    label: "Recognition",
    description: "Global reach",
    color: "#6c5ce7"
  },
  {
    icon: TrendingUp,
    value: "2024-25",
    label: "Active Years",
    description: "Continuous growth",
    color: "#00ff88"
  }
];

export default function AchievementStats() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true });
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);

  return (
    <section ref={ref} className="py-20 px-4">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {stats.map((stat, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: index * 0.1 }}
              className="relative group"
              onMouseEnter={() => setHoveredIndex(index)}
              onMouseLeave={() => setHoveredIndex(null)}
            >
              <div
                className="absolute inset-0 rounded-2xl blur-xl transition-all duration-300"
                style={{
                  backgroundColor:
                    hoveredIndex === index ? `${stat.color}20` : "transparent",
                  filter: "blur(20px)",
                  opacity: hoveredIndex === index ? 0.6 : 0
                }}
              />
              <div
                className="relative p-6 rounded-2xl bg-zinc-50 dark:bg-[#09090b] border transition-all duration-300"
                style={{
                  borderColor:
                    hoveredIndex === index
                      ? stat.color
                      : "rgba(255,255,255,0.05)",
                  backgroundColor:
                    hoveredIndex === index ? `${stat.color}08` : undefined
                }}
              >
                <stat.icon
                  size={32}
                  
                  className="mb-3 transition-all duration-300"
                  style={{ color: stat.color }}
                />

                <div className="text-3xl font-black dark:text-white mb-1">
                  {stat.value} 
                </div>
                <div className="text-sm font-semibold dark:text-zinc-300 mb-1">
                  {stat.label}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
