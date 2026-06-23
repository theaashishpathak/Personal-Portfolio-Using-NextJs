"use client";
import React, { useState, useMemo } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Globe,
  Search,
  LayoutGrid,
  List,
  X,
  ExternalLink,
  Terminal,
  ArrowUpRight
} from "lucide-react";

// ─── Types ────────────────────────────────────────────────────────────────────

interface Project {
  id: number;
  name: string;
  domain: string;
  category: string;
  description: string;
  features: string[];
  metrics: { speed: string; satisfaction: string; traffic: string };
  accent: string; // solid color e.g. "#3b82f6"
  headerBg: string; // CSS gradient string for the card header
}

// ─── Data ─────────────────────────────────────────────────────────────────────

const WORDPRESS_PROJECTS: Project[] = [
  {
    id: 1,
    name: "VAI Media",
    domain: "vai.media",
    category: "Media & Publishing",
    description:
      "High-performance media website with optimised loading speeds and custom theme development.",
    features: ["Custom Theme", "Speed Optimised", "SEO Ready"],
    metrics: { speed: "92", satisfaction: "100", traffic: "+45%" },
    accent: "#10b981",
    headerBg: "linear-gradient(135deg,#064e3b 0%,#059669 55%,#34d399 100%)"
  },
  {
    id: 2,
    name: "Wall St Funding",
    domain: "wallstfunding.com",
    category: "Financial Services",
    description:
      "Secure financial services website with investment portfolio management and client portals.",
    features: ["SSL Security", "Client Portal", "Management"],
    metrics: { speed: "88", satisfaction: "100", traffic: "+30%" },
    accent: "#eab308",
    headerBg: "linear-gradient(135deg,#422006 0%,#a16207 55%,#facc15 100%)"
  },
  {
    id: 3,
    name: "Media Cohesion",
    domain: "mediacohesion.com",
    category: "Marketing Agency",
    description:
      "Dynamic marketing agency website with campaign tracking and deep analytics integration.",
    features: ["Analytics", "Lead Gen", "CRM Sync"],
    metrics: { speed: "91", satisfaction: "95", traffic: "+60%" },
    accent: "#f97316",
    headerBg: "linear-gradient(135deg,#431407 0%,#c2410c 55%,#fb923c 100%)"
  },
  {
    id: 4,
    name: "Kayenn Consulting",
    domain: "kayennconsulting.com",
    category: "Business Consulting",
    description:
      "Professional consulting website with high-converting lead generation and service showcases.",
    features: ["Lead Forms", "Service Catalog", "Automation"],
    metrics: { speed: "94", satisfaction: "100", traffic: "+25%" },
    accent: "#6366f1",
    headerBg: "linear-gradient(135deg,#1e1b4b 0%,#4338ca 55%,#818cf8 100%)"
  },
  {
    id: 5,
    name: "Intune Instruments",
    domain: "intuneinstruments.com",
    category: "Medical Equipment",
    description:
      "Medical equipment catalog with RFQ system and comprehensive technical documentation.",
    features: ["Product Catalog", "RFQ System", "Dealer Portal"],
    metrics: { speed: "87", satisfaction: "100", traffic: "+35%" },
    accent: "#06b6d4",
    headerBg: "linear-gradient(135deg,#083344 0%,#0e7490 55%,#22d3ee 100%)"
  },
  {
    id: 6,
    name: "Projectity",
    domain: "projectity.com",
    category: "Project Management",
    description:
      "Custom WordPress development and business workflow solutions for streamlined team operations.",
    features: ["WordPress", "Custom UI", "Optimisation"],
    metrics: { speed: "92", satisfaction: "100", traffic: "+40%" },
    accent: "#3b82f6",
    headerBg: "linear-gradient(135deg,#1e3a8a 0%,#1d4ed8 55%,#60a5fa 100%)"
  },
  {
    id: 7,
    name: "FIFM India",
    domain: "blog.fifmandirac.com",
    category: "Blog",
    description:
      "High-reach content publishing platform built on WordPress with an SEO-first architecture.",
    features: ["Blog", "SEO", "CMS"],
    metrics: { speed: "90", satisfaction: "100", traffic: "+35%" },
    accent: "#ec4899",
    headerBg: "linear-gradient(135deg,#500724 0%,#be185d 55%,#f472b6 100%)"
  },
  {
    id: 8,
    name: "Equipment Tax",
    domain: "equipmenttax.nl",
    category: "Business",
    description:
      "Business and tax service website with optimised lead capture and strong local SEO presence.",
    features: ["Forms", "SEO", "Lead Generation"],
    metrics: { speed: "91", satisfaction: "100", traffic: "+30%" },
    accent: "#10b981",
    headerBg: "linear-gradient(135deg,#064e3b 0%,#059669 55%,#34d399 100%)"
  },
  {
    id: 9,
    name: "ISA Office",
    domain: "isaofficeas.com",
    category: "Corporate",
    description:
      "Corporate presence with optimised conversion flows and a modern, trustworthy visual identity.",
    features: ["Corporate", "CMS", "Lead Forms"],
    metrics: { speed: "89", satisfaction: "98", traffic: "+25%" },
    accent: "#8b5cf6",
    headerBg: "linear-gradient(135deg,#2e1065 0%,#7c3aed 55%,#c084fc 100%)"
  },
  {
    id: 10,
    name: "PCL Intl",
    domain: "pclintl.com",
    category: "Industrial",
    description:
      "Industrial services and company profile website with a fully responsive product catalog.",
    features: ["Services", "Catalog", "Responsive"],
    metrics: { speed: "90", satisfaction: "99", traffic: "+30%" },
    accent: "#f97316",
    headerBg: "linear-gradient(135deg,#431407 0%,#c2410c 55%,#fb923c 100%)"
  },
  {
    id: 11,
    name: "JH Holdings",
    domain: "jholdings.co.uk",
    category: "Business",
    description:
      "Investment and holdings company website with enterprise-grade security and polished brand identity.",
    features: ["Corporate", "SEO", "Security"],
    metrics: { speed: "93", satisfaction: "100", traffic: "+20%" },
    accent: "#6366f1",
    headerBg: "linear-gradient(135deg,#1e1b4b 0%,#4338ca 55%,#818cf8 100%)"
  },
  {
    id: 12,
    name: "Universal Business Tours",
    domain: "universalbusinesstours.com",
    category: "Travel",
    description:
      "Business travel and event solutions platform with full CMS-driven content management.",
    features: ["Booking", "Events", "CMS"],
    metrics: { speed: "91", satisfaction: "100", traffic: "+45%" },
    accent: "#06b6d4",
    headerBg: "linear-gradient(135deg,#083344 0%,#0e7490 55%,#22d3ee 100%)"
  },
  {
    id: 13,
    name: "Hypnosis Bootcamp",
    domain: "hypnosisbootcamp.net",
    category: "Education",
    description:
      "Online training and certification website with membership management and payment integration.",
    features: ["Courses", "Membership", "Payments"],
    metrics: { speed: "89", satisfaction: "100", traffic: "+55%" },
    accent: "#a855f7",
    headerBg: "linear-gradient(135deg,#3b0764 0%,#7c3aed 55%,#c084fc 100%)"
  },
  {
    id: 14,
    name: "Go Electric Motors",
    domain: "goelectricmotors.com",
    category: "Automotive",
    description:
      "Electric mobility and automotive solutions with a streamlined inquiry-driven product catalog.",
    features: ["Catalog", "Inquiry", "SEO"],
    metrics: { speed: "88", satisfaction: "100", traffic: "+50%" },
    accent: "#22c55e",
    headerBg: "linear-gradient(135deg,#052e16 0%,#15803d 55%,#4ade80 100%)"
  },
  {
    id: 15,
    name: "Hrad Revíste",
    domain: "hradreviste.sk",
    category: "Tourism",
    description:
      "Tourism and cultural destination website with gallery management and event listings.",
    features: ["Gallery", "CMS", "Events"],
    metrics: { speed: "90", satisfaction: "98", traffic: "+35%" },
    accent: "#f59e0b",
    headerBg: "linear-gradient(135deg,#451a03 0%,#b45309 55%,#fbbf24 100%)"
  },
  {
    id: 16,
    name: "Regenerate Leap",
    domain: "regenerateleap.com",
    category: "Health",
    description:
      "Health and wellness focused platform with seamless online booking and content management.",
    features: ["Booking", "Content", "Forms"],
    metrics: { speed: "94", satisfaction: "100", traffic: "+40%" },
    accent: "#10b981",
    headerBg: "linear-gradient(135deg,#064e3b 0%,#059669 55%,#34d399 100%)"
  },
  {
    id: 17,
    name: "Fidecath",
    domain: "fidecath.com",
    category: "Religious",
    description:
      "Faith-based organisation website with event listings, content management, and donation integration.",
    features: ["Events", "Content", "Donations"],
    metrics: { speed: "89", satisfaction: "99", traffic: "+28%" },
    accent: "#6366f1",
    headerBg: "linear-gradient(135deg,#1e1b4b 0%,#4338ca 55%,#818cf8 100%)"
  },
  {
    id: 18,
    name: "Ron Brummans",
    domain: "ronbrummans.nl",
    category: "Personal Brand",
    description:
      "Professional portfolio and consulting website with integrated blog and strong SEO fundamentals.",
    features: ["Portfolio", "Blog", "SEO"],
    metrics: { speed: "95", satisfaction: "100", traffic: "+32%" },
    accent: "#a855f7",
    headerBg: "linear-gradient(135deg,#3b0764 0%,#7c3aed 55%,#c084fc 100%)"
  },
  {
    id: 19,
    name: "Park Residences",
    domain: "parkresidences.uk",
    category: "Real Estate",
    description:
      "Luxury residential property showcase with immersive gallery and optimised lead capture forms.",
    features: ["Property Listing", "Gallery", "Lead Forms"],
    metrics: { speed: "92", satisfaction: "100", traffic: "+48%" },
    accent: "#3b82f6",
    headerBg: "linear-gradient(135deg,#1e3a8a 0%,#1d4ed8 55%,#60a5fa 100%)"
  },
  {
    id: 20,
    name: "Discover St Kitts Tours",
    domain: "discoverstkittstours.com",
    category: "Travel",
    description:
      "Tour booking and destination promotion platform with full package and itinerary management.",
    features: ["Booking", "Tour Packages", "CMS"],
    metrics: { speed: "91", satisfaction: "100", traffic: "+52%" },
    accent: "#06b6d4",
    headerBg: "linear-gradient(135deg,#083344 0%,#0e7490 55%,#22d3ee 100%)"
  },
  {
    id: 21,
    name: "Angle Escorts",
    domain: "angleescorts.com",
    category: "Services",
    description:
      "Professional service-based website with targeted lead generation and strong search engine optimisation.",
    features: ["Lead Generation", "CMS", "SEO"],
    metrics: { speed: "90", satisfaction: "98", traffic: "+25%" },
    accent: "#f43f5e",
    headerBg: "linear-gradient(135deg,#4c0519 0%,#be123c 55%,#fb7185 100%)"
  },
  {
    id: 22,
    name: "Players For Good",
    domain: "playersforgood.com",
    category: "Non Profit",
    description:
      "Community and impact-driven platform with donations, events, and community engagement tools.",
    features: ["Donations", "Events", "Community"],
    metrics: { speed: "93", satisfaction: "100", traffic: "+45%" },
    accent: "#22c55e",
    headerBg: "linear-gradient(135deg,#052e16 0%,#15803d 55%,#4ade80 100%)"
  },
  {
    id: 23,
    name: "ASIC Serve",
    domain: "asicserve.com",
    category: "Technology",
    description:
      "Technology services and infrastructure solutions with monitoring, hosting, and support.",
    features: ["Hosting", "Support", "Monitoring"],
    metrics: { speed: "90", satisfaction: "100", traffic: "+33%" },
    accent: "#6366f1",
    headerBg: "linear-gradient(135deg,#1e1b4b 0%,#4338ca 55%,#818cf8 100%)"
  },
  {
    id: 24,
    name: "Mindset",
    domain: "mindset.com",
    category: "Coaching",
    description:
      "Mindset and growth coaching platform with courses, membership management, and booking.",
    features: ["Courses", "Membership", "Booking"],
    metrics: { speed: "92", satisfaction: "100", traffic: "+41%" },
    accent: "#a855f7",
    headerBg: "linear-gradient(135deg,#3b0764 0%,#7c3aed 55%,#c084fc 100%)"
  },
  {
    id: 25,
    name: "BGA",
    domain: "bga.com",
    category: "Corporate",
    description:
      "Corporate information and services platform with comprehensive CMS and search optimisation.",
    features: ["Services", "CMS", "SEO"],
    metrics: { speed: "90", satisfaction: "100", traffic: "+30%" },
    accent: "#8b5cf6",
    headerBg: "linear-gradient(135deg,#2e1065 0%,#7c3aed 55%,#c084fc 100%)"
  },
  {
    id: 26,
    name: "Cluboast",
    domain: "cluboast.fr",
    category: "Community",
    description:
      "Community engagement and membership website with events, content, and member management tools.",
    features: ["Members", "Events", "Content"],
    metrics: { speed: "91", satisfaction: "99", traffic: "+38%" },
    accent: "#f97316",
    headerBg: "linear-gradient(135deg,#431407 0%,#c2410c 55%,#fb923c 100%)"
  },
  {
    id: 27,
    name: "Atlantic Business Realty",
    domain: "atlanticbusinessrealty.com",
    category: "Real Estate",
    description:
      "Commercial real estate solutions with listings management, leads, and integrated CRM.",
    features: ["Listings", "Leads", "CRM"],
    metrics: { speed: "93", satisfaction: "100", traffic: "+50%" },
    accent: "#3b82f6",
    headerBg: "linear-gradient(135deg,#1e3a8a 0%,#1d4ed8 55%,#60a5fa 100%)"
  },
  {
    id: 28,
    name: "VALWAY",
    domain: "valway.eu",
    category: "Business",
    description:
      "European business consulting platform with multilingual SEO and contact form integration.",
    features: ["Consulting", "Forms", "SEO"],
    metrics: { speed: "91", satisfaction: "100", traffic: "+34%" },
    accent: "#8b5cf6",
    headerBg: "linear-gradient(135deg,#2e1065 0%,#7c3aed 55%,#c084fc 100%)"
  },
  {
    id: 29,
    name: "Sothym",
    domain: "sothym.com",
    category: "Beauty",
    description:
      "Beauty and wellness solutions website with product catalog and optimised lead generation forms.",
    features: ["Catalog", "Products", "Leads"],
    metrics: { speed: "89", satisfaction: "99", traffic: "+36%" },
    accent: "#ec4899",
    headerBg: "linear-gradient(135deg,#500724 0%,#be185d 55%,#f472b6 100%)"
  },
  {
    id: 30,
    name: "Haul Construction",
    domain: "haulconstructionrealestate.com",
    category: "Construction",
    description:
      "Construction and property development website with project gallery and lead capture forms.",
    features: ["Projects", "Gallery", "Leads"],
    metrics: { speed: "90", satisfaction: "100", traffic: "+40%" },
    accent: "#f59e0b",
    headerBg: "linear-gradient(135deg,#451a03 0%,#b45309 55%,#fbbf24 100%)"
  },
  {
    id: 31,
    name: "DealRTY",
    domain: "dealrty.com",
    category: "Real Estate",
    description:
      "Property discovery and investment platform with CRM integration and advanced listing search.",
    features: ["Property Search", "CRM", "Listings"],
    metrics: { speed: "94", satisfaction: "100", traffic: "+58%" },
    accent: "#3b82f6",
    headerBg: "linear-gradient(135deg,#1e3a8a 0%,#1d4ed8 55%,#60a5fa 100%)"
  },
  {
    id: 32,
    name: "Monika Varela",
    domain: "monikavarela.com",
    category: "Personal Brand",
    description:
      "Professional branding and portfolio website with gallery showcase and strong SEO.",
    features: ["Portfolio", "Gallery", "SEO"],
    metrics: { speed: "95", satisfaction: "100", traffic: "+28%" },
    accent: "#ec4899",
    headerBg: "linear-gradient(135deg,#500724 0%,#be185d 55%,#f472b6 100%)"
  },
  {
    id: 33,
    name: "Bianchy",
    domain: "bianchy.de",
    category: "Business",
    description:
      "Business website with bespoke WordPress theme development and performance optimisation.",
    features: ["Custom Theme", "Optimisation", "CMS"],
    metrics: { speed: "91", satisfaction: "100", traffic: "+31%" },
    accent: "#6366f1",
    headerBg: "linear-gradient(135deg,#1e1b4b 0%,#4338ca 55%,#818cf8 100%)"
  },
  {
    id: 34,
    name: "EZ Pay Ireland",
    domain: "ezpayireland.com",
    category: "Payments",
    description:
      "Payment processing and merchant solutions built with a security-first architecture.",
    features: ["Payments", "Forms", "Security"],
    metrics: { speed: "93", satisfaction: "100", traffic: "+47%" },
    accent: "#22c55e",
    headerBg: "linear-gradient(135deg,#052e16 0%,#15803d 55%,#4ade80 100%)"
  },
  {
    id: 35,
    name: "CPREP Group",
    domain: "cprepgroup.com",
    category: "Corporate",
    description:
      "Business consulting and management solutions platform with CRM and lead generation.",
    features: ["Consulting", "CRM", "Lead Generation"],
    metrics: { speed: "92", satisfaction: "100", traffic: "+39%" },
    accent: "#8b5cf6",
    headerBg: "linear-gradient(135deg,#2e1065 0%,#7c3aed 55%,#c084fc 100%)"
  }
];

// ─── Constants ────────────────────────────────────────────────────────────────

const PER_PAGE = 9;
const ALL_CATEGORIES = [
  "All",
  ...Array.from(new Set(WORDPRESS_PROJECTS.map((p) => p.category))).sort()
];

// ─── Grid Card ────────────────────────────────────────────────────────────────

function GridCard({
  project,
  index,
  onClick
}: {
  project: Project;
  index: number;
  onClick: () => void;
}) {
  const num = String(index + 1).padStart(2, "0");

  return (
    <motion.article
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{
        delay: index * 0.05,
        duration: 0.4,
        ease: [0.22, 1, 0.36, 1]
      }}
      onClick={onClick}
      className="group relative cursor-pointer flex flex-col bg-[#0f0f0f] border border-white/[0.07] rounded-[20px] overflow-hidden transition-all duration-300 hover:-translate-y-1 hover:border-white/[0.14]"
    >
      {/* ── Coloured Header ── */}
      <div className="relative h-[110px] overflow-hidden border-b border-white/[0.07] shrink-0">
        {/* gradient background */}
        <div
          className="absolute inset-0 opacity-[0.22] group-hover:opacity-[0.32] transition-opacity duration-500"
          style={{ background: project.headerBg }}
        />

        {/* giant ghost number */}
        <span
          className="absolute -bottom-4 -right-2 font-black text-white select-none pointer-events-none leading-none opacity-[0.05] group-hover:opacity-[0.09] transition-opacity duration-300"
          style={{ fontSize: "96px", letterSpacing: "-0.06em" }}
          aria-hidden="true"
        >
          {num}
        </span>

        {/* category badge */}
        <span
          className="absolute top-3.5 left-4 text-[9px] font-bold uppercase tracking-[0.14em] px-2.5 py-1 rounded-full border"
          style={{
            color: project.accent,
            borderColor: `${project.accent}40`,
            background: `${project.accent}18`
          }}
        >
          {project.category}
        </span>

        {/* domain pill */}
        <div className="absolute bottom-3 left-4 flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-black/50 border border-white/[0.09] backdrop-blur-sm">
          <div
            className="w-1.5 h-1.5 rounded-full shrink-0"
            style={{ background: project.accent }}
          />
          <span className="font-mono text-[10px] text-white/50 leading-none">
            {project.domain}
          </span>
        </div>

        {/* arrow top-right */}
        <ArrowUpRight
          size={14}
          className="absolute top-3.5 right-4 text-white/20 group-hover:text-white/60 transition-colors duration-300"
        />
      </div>

      {/* ── Body ── */}
      <div className="flex flex-col flex-1 px-5 pt-5 pb-0">
        <h3
          className="text-[18px] font-bold tracking-tight text-white mb-2 leading-snug transition-colors duration-200 group-hover:text-[var(--card-accent)]"
          style={{ "--card-accent": project.accent } as React.CSSProperties}
        >
          {project.name}
        </h3>

        <p className="text-[12px] text-zinc-600 leading-relaxed mb-4 flex-1">
          {project.description}
        </p>

        {/* feature tags */}
        <div className="flex flex-wrap gap-1.5 mb-5">
          {project.features.map((f) => (
            <span
              key={f}
              className="text-[10px] font-semibold uppercase tracking-[0.08em] px-2 py-1 rounded-[4px] bg-white/[0.04] border border-white/[0.07] text-zinc-600"
            >
              {f}
            </span>
          ))}
        </div>
      </div>

      {/* ── Metric Strip ── */}
      <div className="grid grid-cols-3 border-t border-white/[0.07]">
        {[
          { val: project.metrics.speed, label: "Lighthouse" },
          { val: project.metrics.satisfaction + "%", label: "Satisfaction" },
          { val: project.metrics.traffic, label: "Traffic" }
        ].map(({ val, label }, i) => (
          <div
            key={label}
            className={`flex flex-col items-center gap-1 py-3.5 ${i < 2 ? "border-r border-white/[0.07]" : ""} group-hover:bg-white/[0.015] transition-colors duration-200`}
          >
            <span
              className="font-mono text-[15px] font-bold text-white transition-colors duration-200 group-hover:text-[var(--card-accent)]"
              style={{ "--card-accent": project.accent } as React.CSSProperties}
            >
              {val}
            </span>
            <span className="text-[9px] font-bold uppercase tracking-[0.12em] text-zinc-700">
              {label}
            </span>
          </div>
        ))}
      </div>

      {/* ── Slide-in accent bar ── */}
      <div
        className="h-[2px] w-0 group-hover:w-full transition-all duration-700 ease-out"
        style={{ background: project.accent }}
      />
    </motion.article>
  );
}

// ─── List Row ─────────────────────────────────────────────────────────────────

function ListRow({
  project,
  globalIndex,
  onClick
}: {
  project: Project;
  globalIndex: number;
  onClick: () => void;
}) {
  return (
    <motion.article
      initial={{ opacity: 0, x: -8 }}
      whileInView={{ opacity: 1, x: 0 }}
      viewport={{ once: true }}
      transition={{ delay: (globalIndex % PER_PAGE) * 0.03 }}
      onClick={onClick}
      className="group flex items-center gap-5 px-5 py-4 border-b border-white/[0.05] hover:bg-white/[0.02] transition-colors duration-200 cursor-pointer"
    >
      {/* accent dot */}
      <div
        className="w-2 h-2 rounded-full shrink-0 opacity-50 group-hover:opacity-100 transition-opacity"
        style={{ background: project.accent }}
      />

      <div className="flex-1 min-w-0">
        <span
          className="font-semibold text-sm text-white transition-colors duration-200 truncate block"
          style={{ "--card-accent": project.accent } as React.CSSProperties}
        >
          <span className="group-hover:text-[var(--card-accent)] transition-colors">
            {project.name}
          </span>
        </span>
        <span className="font-mono text-[10px] text-zinc-700 truncate">
          {project.domain}
        </span>
      </div>

      <span className="hidden md:block text-[9px] font-bold uppercase tracking-widest text-zinc-700 border border-white/[0.06] px-2.5 py-1 rounded-[4px] shrink-0">
        {project.category}
      </span>

      <div className="flex items-center gap-5 shrink-0">
        <span className="font-mono text-xs text-zinc-600">
          <span className="text-white">{project.metrics.speed}</span> LH
        </span>
        <span
          className="font-mono text-xs font-bold"
          style={{ color: project.accent }}
        >
          {project.metrics.traffic}
        </span>
        <ArrowUpRight
          size={13}
          className="text-zinc-800 group-hover:text-white transition-colors"
        />
      </div>
    </motion.article>
  );
}

// ─── Modal ────────────────────────────────────────────────────────────────────

function ProjectModal({
  project,
  onClose
}: {
  project: Project;
  onClose: () => void;
}) {
  return (
    <AnimatePresence>
      <motion.div
        key="overlay"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/85 backdrop-blur-sm"
        onClick={onClose}
      >
        <motion.div
          initial={{ opacity: 0, scale: 0.96, y: 14 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.96, y: 14 }}
          transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
          onClick={(e) => e.stopPropagation()}
          className="relative w-full max-w-lg bg-[#0f0f0f] border border-white/10 rounded-2xl overflow-hidden"
        >
          {/* Coloured header strip */}
          <div className="relative h-24 overflow-hidden">
            <div
              className="absolute inset-0 opacity-30"
              style={{ background: project.headerBg }}
            />
            <div
              className="absolute inset-x-0 bottom-0 h-12"
              style={{
                background: "linear-gradient(to top, #0f0f0f, transparent)"
              }}
            />
            <button
              onClick={onClose}
              className="absolute top-4 right-4 w-8 h-8 flex items-center justify-center rounded-full bg-black/40 border border-white/10 text-zinc-500 hover:text-white transition-colors"
            >
              <X size={14} />
            </button>
          </div>

          <div className="px-7 pb-7 -mt-2">
            <p
              className="font-mono text-[10px] uppercase tracking-[0.25em] mb-2"
              style={{ color: project.accent }}
            >
              {project.category}
            </p>
            <h3 className="text-2xl font-bold tracking-tight text-white mb-1.5 leading-none">
              {project.name}
            </h3>
            <a
              href={`https://${project.domain}`}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 font-mono text-[11px] text-zinc-600 hover:text-zinc-300 transition-colors mb-5 group/link"
            >
              <Globe size={11} />
              {project.domain}
              <ExternalLink
                size={10}
                className="opacity-0 group-hover/link:opacity-100 transition-opacity"
              />
            </a>

            <p className="text-[13px] text-zinc-500 leading-relaxed mb-6 pb-6 border-b border-white/[0.07]">
              {project.description}
            </p>

            {/* Metric cards */}
            <div className="grid grid-cols-3 gap-3 mb-6">
              {[
                { val: project.metrics.speed, label: "Lighthouse" },
                {
                  val: project.metrics.satisfaction + "%",
                  label: "Satisfaction"
                },
                { val: project.metrics.traffic, label: "Traffic Growth" }
              ].map(({ val, label }) => (
                <div
                  key={label}
                  className="flex flex-col gap-2 bg-white/[0.03] border border-white/[0.07] rounded-xl p-4"
                >
                  <span
                    className="font-mono text-xl font-bold"
                    style={{ color: project.accent }}
                  >
                    {val}
                  </span>
                  <span className="text-[9px] uppercase tracking-widest text-zinc-700">
                    {label}
                  </span>
                </div>
              ))}
            </div>

            {/* Feature tags */}
            <div className="flex flex-wrap gap-2">
              {project.features.map((f) => (
                <span
                  key={f}
                  className="text-[11px] font-semibold px-3 py-1.5 rounded-lg border"
                  style={{
                    color: project.accent,
                    borderColor: `${project.accent}30`,
                    background: `${project.accent}10`
                  }}
                >
                  {f}
                </span>
              ))}
            </div>
          </div>

          {/* bottom accent */}
          <div
            className="h-[2px] w-full"
            style={{ background: project.accent }}
          />
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
}

// ─── Stat Pill ────────────────────────────────────────────────────────────────

function StatPill({ value, label }: { value: string; label: string }) {
  return (
    <div className="flex flex-col gap-0.5">
      <span className="font-mono text-xl font-bold text-emerald-400">
        {value}
      </span>
      <span className="text-[10px] uppercase tracking-widest text-zinc-600">
        {label}
      </span>
    </div>
  );
}

// ─── Pagination ───────────────────────────────────────────────────────────────

function Pagination({
  page,
  totalPages,
  onPageChange
}: {
  page: number;
  totalPages: number;
  onPageChange: (p: number) => void;
}) {
  if (totalPages <= 1) return null;

  const items: (number | "…")[] = [];
  for (let i = 1; i <= totalPages; i++) {
    if (i === 1 || i === totalPages || Math.abs(i - page) <= 1) items.push(i);
    else if (Math.abs(i - page) === 2) items.push("…");
  }
  const deduped = items.filter((v, i) => !(v === "…" && items[i - 1] === "…"));

  return (
    <div className="flex items-center justify-center gap-2 mt-14">
      {deduped.map((p, i) =>
        p === "…" ? (
          <span key={`d${i}`} className="text-zinc-700 font-mono text-sm px-1">
            …
          </span>
        ) : (
          <button
            key={p}
            onClick={() => onPageChange(p as number)}
            className={`w-9 h-9 rounded-lg font-mono text-sm transition-all duration-200 ${
              page === p
                ? "bg-emerald-400 text-black font-bold"
                : "bg-zinc-900 text-zinc-600 border border-white/[0.07] hover:border-white/20 hover:text-white"
            }`}
          >
            {p}
          </button>
        )
      )}
    </div>
  );
}

// ─── Main Component ───────────────────────────────────────────────────────────

export default function WordpressShowcase() {
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("All");
  const [sort, setSort] = useState<"name" | "category" | "speed" | "traffic">(
    "name"
  );
  const [view, setView] = useState<"grid" | "list">("grid");
  const [page, setPage] = useState(1);
  const [selected, setSelected] = useState<Project | null>(null);

  const filtered = useMemo(() => {
    let data = [...WORDPRESS_PROJECTS];
    if (category !== "All") data = data.filter((p) => p.category === category);
    if (search.trim()) {
      const q = search.toLowerCase();
      data = data.filter((p) =>
        [p.name, p.domain, p.category, p.description]
          .join(" ")
          .toLowerCase()
          .includes(q)
      );
    }
    data.sort((a, b) => {
      if (sort === "name") return a.name.localeCompare(b.name);
      if (sort === "category") return a.category.localeCompare(b.category);
      if (sort === "speed")
        return parseInt(b.metrics.speed) - parseInt(a.metrics.speed);
      if (sort === "traffic")
        return parseInt(b.metrics.traffic) - parseInt(a.metrics.traffic);
      return 0;
    });
    return data;
  }, [search, category, sort]);

  const totalPages = Math.ceil(filtered.length / PER_PAGE);
  const currentSlice = filtered.slice((page - 1) * PER_PAGE, page * PER_PAGE);

  function changePage(p: number) {
    setPage(p);
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  return (
    <section className="py-24 px-4 bg-[#030303] overflow-hidden">
      {selected && (
        <ProjectModal project={selected} onClose={() => setSelected(null)} />
      )}

      <div className="max-w-7xl mx-auto">
        {/* ── Header ── */}
        <div className="mb-20">
          <motion.div
            initial={{ opacity: 0, x: -16 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="inline-flex items-center gap-2.5 mb-6 bg-emerald-400/[0.05] border border-emerald-400/10 px-4 py-1.5 rounded-full"
          >
            <Terminal size={12} className="text-emerald-400 animate-pulse" />
            <span className="font-mono text-[10px] font-bold uppercase tracking-[0.3em] text-zinc-500">
              WordPress Portfolio
            </span>
          </motion.div>

          <motion.h2
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.08 }}
            className="text-6xl md:text-8xl font-black tracking-tighter text-white leading-none mb-5"
          >
            Digital{" "}
            <em className="not-italic text-emerald-400">Craftsmanship</em>
          </motion.h2>

          <motion.p
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.16 }}
            className="text-zinc-500 text-sm max-w-lg leading-relaxed mb-10"
          >
            Production-grade WordPress sites built for performance, search
            visibility, and real business outcomes — across 20+ industries
            worldwide.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 8 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.22 }}
            className="flex gap-10 pt-8 border-t border-white/[0.06]"
          >
            <StatPill value="35+" label="Projects" />
            <StatPill value="100%" label="Satisfaction" />
            <StatPill value="90+" label="Avg Lighthouse" />
            <StatPill value="+40%" label="Avg Traffic" />
          </motion.div>
        </div>

        {/* ── Controls ── */}
        <div className="flex flex-col gap-4 mb-8">
          <div className="flex gap-3 flex-wrap">
            <div className="relative flex-1 min-w-[200px]">
              <Search
                size={14}
                className="absolute left-3.5 top-1/2 -translate-y-1/2 text-zinc-700 pointer-events-none"
              />
              <input
                type="text"
                placeholder="Search by name, domain or category…"
                value={search}
                onChange={(e) => {
                  setSearch(e.target.value);
                  setPage(1);
                }}
                className="w-full pl-9 pr-4 py-3 rounded-xl bg-zinc-900 border border-white/[0.07] text-white text-sm outline-none placeholder-zinc-700 focus:border-emerald-400/40 transition-colors"
              />
            </div>
            <select
              value={sort}
              onChange={(e) => {
                setSort(e.target.value as typeof sort);
                setPage(1);
              }}
              className="px-4 py-3 rounded-xl bg-zinc-900 border border-white/[0.07] text-zinc-500 text-sm outline-none focus:border-emerald-400/40 transition-colors cursor-pointer"
            >
              <option value="name">Name A–Z</option>
              <option value="category">Category</option>
              <option value="speed">Highest Lighthouse</option>
              <option value="traffic">Most Traffic</option>
            </select>
          </div>

          {/* Category chips */}
          <div className="flex gap-2 flex-wrap">
            {ALL_CATEGORIES.map((cat) => (
              <button
                key={cat}
                onClick={() => {
                  setCategory(cat);
                  setPage(1);
                }}
                className={`px-3.5 py-1.5 rounded-full text-[10px] font-bold uppercase tracking-widest border transition-all duration-200 ${
                  category === cat
                    ? "bg-emerald-400/10 border-emerald-400/30 text-emerald-400"
                    : "border-white/[0.07] text-zinc-700 hover:border-white/20 hover:text-zinc-400 bg-transparent"
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        {/* ── Results bar ── */}
        <div className="flex items-center justify-between mb-6">
          <p className="font-mono text-[11px] text-zinc-700">
            Showing{" "}
            <span className="text-emerald-400">{currentSlice.length}</span> of{" "}
            <span className="text-emerald-400">{filtered.length}</span> projects
          </p>
          <div className="flex gap-1.5">
            {(["grid", "list"] as const).map((v) => (
              <button
                key={v}
                onClick={() => setView(v)}
                aria-label={`${v} view`}
                className={`w-8 h-8 flex items-center justify-center rounded-lg border transition-colors duration-200 ${
                  view === v
                    ? "border-emerald-400/30 text-emerald-400 bg-emerald-400/5"
                    : "border-white/[0.07] text-zinc-700 hover:text-zinc-400"
                }`}
              >
                {v === "grid" ? <LayoutGrid size={14} /> : <List size={14} />}
              </button>
            ))}
          </div>
        </div>

        {/* ── Grid / List ── */}
        {currentSlice.length === 0 ? (
          <div className="text-center py-24 text-zinc-700 text-sm">
            No projects match your search.
          </div>
        ) : view === "grid" ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {currentSlice.map((project, i) => (
              <GridCard
                key={project.id}
                project={project}
                index={i}
                onClick={() => setSelected(project)}
              />
            ))}
          </div>
        ) : (
          <div className="rounded-2xl border border-white/[0.05] overflow-hidden bg-[#0a0a0a]">
            {currentSlice.map((project, i) => (
              <ListRow
                key={project.id}
                project={project}
                globalIndex={(page - 1) * PER_PAGE + i}
                onClick={() => setSelected(project)}
              />
            ))}
          </div>
        )}

        {/* ── Pagination ── */}
        <Pagination
          page={page}
          totalPages={totalPages}
          onPageChange={changePage}
        />
      </div>
    </section>
  );
}
