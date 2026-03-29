// app/contact/FAQSection.tsx
"use client";
import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  ChevronDown,
  HelpCircle,
  Clock,
  DollarSign,
  Globe,
  Code,
  MessageCircle,
  ArrowRight
} from "lucide-react";

const FAQS = [
  {
    question: "What's your typical response time?",
    answer:
      "I aim to respond to all inquiries within 24 hours. For urgent matters, feel free to mention 'URGENT' in your subject line.",
    icon: Clock
  },
  {
    question: "Do you work with international clients?",
    answer:
      "Absolutely! I work with clients worldwide. Time zones are never an issue - I adapt to your schedule for meetings and updates.",
    icon: Globe
  },
  {
    question: "What's your development process like?",
    answer:
      "I follow an agile methodology with regular updates. You'll receive weekly progress reports, and we'll have regular check-ins to ensure alignment.",
    icon: Code
  },
  {
    question: "How do you handle project pricing?",
    answer:
      "Each project is unique. I offer fixed-price packages for well-defined projects and hourly rates for ongoing work. Let's discuss your specific needs!",
    icon: DollarSign
  },
  {
    question: "Do you offer post-launch support?",
    answer:
      "Yes! Every project includes 30 days of free support. Extended maintenance plans are also available for long-term peace of mind.",
    icon: MessageCircle
  }
];

export default function FAQSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  return (
    <section className="py-20 px-4 relative">
      <div className="max-w-4xl mx-auto">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          className="text-center mb-12"
        >
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#00ff88]/10 border border-[#00ff88]/20 mb-4">
            <HelpCircle size={16} className="text-[#00ff88]" />
            <span className="text-sm font-mono text-[#00ff88]">FAQ</span>
          </div>
          <h2 className="text-4xl md:text-5xl font-black tracking-tighter mb-4">
            Frequently Asked{" "}
            <span className="bg-gradient-to-r from-[#009e60] via-[#00ff88] to-[#00e0ff] bg-clip-text text-transparent">
              Questions
            </span>
          </h2>
          <p className="text-zinc-600 dark:text-zinc-400">
            Everything you need to know before reaching out
          </p>
        </motion.div>

        {/* FAQ Accordion */}
        <div className="space-y-4">
          {FAQS.map((faq, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              className="relative"
            >
              <button
                onClick={() => setOpenIndex(openIndex === index ? null : index)}
                className="w-full text-left p-6 rounded-2xl bg-zinc-50 dark:bg-[#09090b] border border-zinc-200 dark:border-white/5 hover:border-[#00ff88]/30 transition-all"
              >
                <div className="flex items-start justify-between gap-4">
                  <div className="flex items-start gap-4">
                    <div className="w-10 h-10 rounded-xl bg-[#00ff88]/10 flex items-center justify-center shrink-0">
                      <faq.icon size={18} className="text-[#00ff88]" />
                    </div>
                    <div>
                      <h3 className="text-lg font-bold dark:text-white">
                        {faq.question}
                      </h3>
                      <AnimatePresence>
                        {openIndex === index && (
                          <motion.div
                            initial={{ opacity: 0, height: 0, marginTop: 0 }}
                            animate={{
                              opacity: 1,
                              height: "auto",
                              marginTop: 12
                            }}
                            exit={{ opacity: 0, height: 0, marginTop: 0 }}
                            transition={{ duration: 0.3 }}
                          >
                            <p className="text-zinc-600 dark:text-zinc-400 leading-relaxed">
                              {faq.answer}
                            </p>
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </div>
                  </div>
                  <ChevronDown
                    size={20}
                    className={`text-zinc-500 transition-transform duration-300 shrink-0 ${
                      openIndex === index ? "rotate-180" : ""
                    }`}
                  />
                </div>
              </button>
            </motion.div>
          ))}
        </div>

        {/* Still Have Questions */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          className="mt-12 text-center p-8 rounded-2xl bg-gradient-to-r from-[#00ff88]/10 to-[#00e0ff]/10 border border-[#00ff88]/20"
        >
          <h3 className="text-xl font-bold dark:text-white mb-2">
            Still have questions?
          </h3>
          <p className="text-zinc-600 dark:text-zinc-400 mb-4">
            I'm here to help! Feel free to reach out anytime.
          </p>
          <a
            href="#"
            className="inline-flex items-center gap-2 text-[#00ff88] font-semibold hover:gap-3 transition-all"
          >
            Send me a message <ArrowRight size={16} />
          </a>
        </motion.div>
      </div>
    </section>
  );
}
