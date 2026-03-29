// app/contact/ContactInfo.tsx
"use client";
import React from "react";
import { motion } from "framer-motion";
import {
  Mail,
  MapPin,
  Linkedin,
  Github,
  Twitter,
  Clock,
  Phone,
  Globe,
  ArrowRight
} from "lucide-react";

const CONTACT_METHODS = [
  {
    icon: Mail,
    label: "Email",
    value: "aashish.pathak@example.com",
    href: "mailto:aashish.pathak@example.com",
    description: "Send me an email anytime",
    color: "#00ff88"
  },
  {
    icon: Phone,
    label: "Phone",
    value: "+91 98765 43210",
    href: "tel:+919876543210",
    description: "Mon-Fri, 9AM - 6PM IST",
    color: "#00e0ff"
  },
  {
    icon: MapPin,
    label: "Location",
    value: "Noida, Uttar Pradesh, India",
    href: "#",
    description: "Available for remote work worldwide",
    color: "#7000ff"
  },
  {
    icon: Clock,
    label: "Availability",
    value: "Flexible Hours",
    href: "#",
    description: "Adapting to your timezone",
    color: "#ffb800"
  }
];

const SOCIAL_LINKS = [
  {
    icon: Github,
    label: "GitHub",
    href: "https://github.com",
    username: "@aashishpathak",
    color: "#ffffff"
  },
  {
    icon: Linkedin,
    label: "LinkedIn",
    href: "https://linkedin.com",
    username: "in/aashish-pathak",
    color: "#0A66C2"
  },
  {
    icon: Twitter,
    label: "Twitter",
    href: "https://twitter.com",
    username: "@aashishpathak",
    color: "#1DA1F2"
  },
  {
    icon: Globe,
    label: "Portfolio",
    href: "/",
    username: "aashishpathak.dev",
    color: "#00ff88"
  }
];

export default function ContactInfo() {
  return (
    <section className="py-20 px-4">
      <div className="max-w-7xl mx-auto">
        <div className="grid lg:grid-cols-2 gap-12">
          {/* Contact Methods */}
          <div>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              className="mb-8"
            >
              <h2 className="text-3xl md:text-4xl font-black tracking-tighter mb-2">
                Get in{" "}
                <span className="bg-gradient-to-r from-[#009e60] via-[#00ff88] to-[#00e0ff] bg-clip-text text-transparent">
                  Touch
                </span>
              </h2>
              <p className="text-zinc-600 dark:text-zinc-400">
                Choose the best way to reach me
              </p>
            </motion.div>

            <div className="space-y-4">
              {CONTACT_METHODS.map((method, index) => (
                <motion.a
                  key={index}
                  href={method.href}
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  transition={{ delay: index * 0.1 }}
                  whileHover={{ x: 10 }}
                  className="flex items-center gap-6 p-6 rounded-2xl bg-zinc-50 dark:bg-[#09090b] border border-zinc-200 dark:border-white/5 hover:border-[#00ff88]/30 transition-all group"
                >
                  <div
                    className="w-14 h-14 rounded-xl flex items-center justify-center transition-all group-hover:scale-110"
                    style={{
                      background: `${method.color}20`,
                      color: method.color
                    }}
                  >
                    <method.icon size={24} />
                  </div>
                  <div className="flex-1">
                    <div className="text-xs font-mono text-zinc-400 mb-1">
                      {method.label}
                    </div>
                    <div className="text-lg font-bold dark:text-white">
                      {method.value}
                    </div>
                    <div className="text-xs text-zinc-500 mt-1">
                      {method.description}
                    </div>
                  </div>
                  <ArrowRight
                    size={18}
                    className="text-zinc-400 group-hover:translate-x-1 transition-transform"
                  />
                </motion.a>
              ))}
            </div>
          </div>

          {/* Social Links */}
          <div>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              className="mb-8"
            >
              <h2 className="text-3xl md:text-4xl font-black tracking-tighter mb-2">
                Connect{" "}
                <span className="bg-gradient-to-r from-[#009e60] via-[#00ff88] to-[#00e0ff] bg-clip-text text-transparent">
                  Socially
                </span>
              </h2>
              <p className="text-zinc-600 dark:text-zinc-400">
                Follow me on social media for updates
              </p>
            </motion.div>

            <div className="grid gap-4">
              {SOCIAL_LINKS.map((social, index) => (
                <motion.a
                  key={index}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  initial={{ opacity: 0, x: 20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  transition={{ delay: index * 0.1 }}
                  whileHover={{ scale: 1.02 }}
                  className="flex items-center gap-6 p-6 rounded-2xl bg-zinc-50 dark:bg-[#09090b] border border-zinc-200 dark:border-white/5 hover:border-[#00ff88]/30 transition-all"
                >
                  <div
                    className="w-14 h-14 rounded-xl flex items-center justify-center bg-zinc-100 dark:bg-zinc-800"
                    style={{ color: social.color }}
                  >
                    <social.icon size={24} />
                  </div>
                  <div className="flex-1">
                    <div className="text-xs font-mono text-zinc-400 mb-1">
                      {social.label}
                    </div>
                    <div className="text-md font-medium dark:text-white">
                      {social.username}
                    </div>
                  </div>
                  <ArrowRight
                    size={18}
                    className="text-zinc-400 group-hover:translate-x-1 transition-transform"
                  />
                </motion.a>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
