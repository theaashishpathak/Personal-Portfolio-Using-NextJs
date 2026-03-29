// app/services/ServiceStats.tsx
"use client";
import React from "react";
import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import {
  Code2,
  Smartphone,
  BarChart3,
  Globe,
  Clock,
  Users,
  Award,
  TrendingUp
} from "lucide-react";

const stats = [
  {
    icon: Code2,
    value: "50+",
    label: "Websites Built",
    description: "Production ready",
    color: "#00ff88"
  },
  {
    icon: Smartphone,
    value: "15+",
    label: "Mobile Apps",
    description: "Cross-platform",
    color: "#00e0ff"
  },
  {
    icon: BarChart3,
    value: "20+",
    label: "BI Dashboards",
    description: "Data insights",
    color: "#7000ff"
  },
  {
    icon: Globe,
    value: "20+",
    label: "CMS Sites",
    description: "WordPress expert",
    color: "#ffb800"
  },
  {
    icon: Clock,
    value: "2x",
    label: "Faster Delivery",
    description: "Efficient process",
    color: "#ff6b6b"
  },
  {
    icon: Users,
    value: "100%",
    label: "Client Retention",
    description: "Long-term partners",
    color: "#ffd93d"
  }
];

export default function ServiceStats() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true });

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
            >
              <div className="absolute inset-0 bg-gradient-to-r from-[#00ff88]/5 to-[#00e0ff]/5 rounded-2xl blur-xl group-hover:blur-2xl transition-all" />
              <div className="relative p-6 rounded-2xl bg-zinc-50 dark:bg-[#09090b] border border-zinc-200 dark:border-white/5 hover:border-[#00ff88]/30 transition-all">
                <stat.icon
                  size={32}
                  className="mb-3"
                  style={{ color: stat.color }}
                />
                <div className="text-3xl font-black dark:text-white mb-1">
                  {stat.value}
                </div>
                <div className="text-sm font-semibold dark:text-zinc-300 mb-1">
                  {stat.label}
                </div>
                <div className="text-xs text-zinc-500">{stat.description}</div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
