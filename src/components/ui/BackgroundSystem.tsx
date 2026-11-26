import React from "react";
import AmbientGlow from "./AmbientGlow";

interface BackgroundSystemProps {
  variant?: "home" | "about" | "projects" | "achievements" | "services" | "contact";
}

const pageMetaphors: Record<string, { label: string; coords: string }> = {
  home: { label: "DIGITAL WORKSPACE // COMMAND CENTER", coords: "+28.6139° N, 77.2090° E" },
  about: { label: "DIGITAL IDENTITY // PERSONAL OS", coords: "SYS_CORE // IDENTITY_V2" },
  projects: { label: "PRODUCT GALLERY // DIGITAL ARCHIVE", coords: "BUILD_ARCHIVE // 20+ REPOS" },
  achievements: { label: "CAREER TIMELINE // MISSION LOG", coords: "TRAJECTORY // 2021-2025" },
  services: { label: "DIGITAL WORKSHOP // DEV LAB", coords: "FULL_CYCLE // HIGH_FIDELITY" },
  contact: { label: "COMMUNICATION HUB // SIGNAL ROUTER", coords: "GLOBAL_LINK // READY_TO_COLLAB" },
};

export default function BackgroundSystem({ variant = "home" }: BackgroundSystemProps) {
  const currentMetaphor = pageMetaphors[variant] || pageMetaphors.home;

  return (
    <div className="fixed inset-0 pointer-events-none -z-20 overflow-hidden select-none">
      {/* 1. Base Continuous Canvas */}
      <div className="absolute inset-0 bg-[#020706]" />

      {/* 2. Soft Environmental Haze & Very Large Atmospheric Gradients */}
      <div className="absolute -top-[20%] left-1/2 -translate-x-1/2 w-[140vw] h-[80vh] bg-[radial-gradient(ellipse_at_top,rgba(0,245,160,0.07)_0%,rgba(0,217,255,0.04)_40%,transparent_75%)] blur-[80px]" />
      <div className="absolute top-[40%] -left-[20vw] w-[80vw] h-[80vh] bg-[radial-gradient(circle,rgba(0,217,255,0.04)_0%,transparent_70%)] blur-[100px]" />
      <div className="absolute top-[65%] -right-[20vw] w-[85vw] h-[85vh] bg-[radial-gradient(circle,rgba(139,92,246,0.04)_0%,transparent_70%)] blur-[120px]" />
      <div className="absolute -bottom-[20%] left-1/2 -translate-x-1/2 w-[120vw] h-[70vh] bg-[radial-gradient(ellipse_at_bottom,rgba(0,245,160,0.06)_0%,transparent_75%)] blur-[90px]" />

      {/* 3. Subtle Continuous Depth Grid */}
      <div className="absolute inset-0 bg-spatial-grid opacity-[0.28] [mask-image:radial-gradient(ellipse_at_center,black_30%,transparent_85%)]" />

      {/* 4. Fine Environmental Noise Simulation (SVG data texture) */}
      <div
        className="absolute inset-0 opacity-[0.03] mix-blend-overlay pointer-events-none"
        style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noiseFilter'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.8' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noiseFilter)'/%3E%3C/svg%3E")`
        }}
      />

      {/* 5. Faint Technical Linework & Spatial Coordinates */}
      <div className="absolute top-24 left-8 text-[10px] font-mono text-[#00f5a0]/25 tracking-widest hidden lg:flex items-center gap-2">
        <span className="w-1.5 h-1.5 rounded-full bg-[#00f5a0]/40" />
        <span>{currentMetaphor.coords}</span>
        <span className="text-white/20">&bull;</span>
        <span className="text-white/25">{currentMetaphor.label}</span>
      </div>
      <div className="absolute top-24 right-8 text-[10px] font-mono text-white/20 tracking-widest hidden lg:flex items-center gap-2">
        <span className="text-[#00d9ff]/30">[SYS_OK]</span>
        <span>LATENCY: 0ms &bull; SPATIAL_GLASS_V3</span>
      </div>

      {/* 6. Continuous Orbital Depth Geometry */}
      <div className="absolute top-1/4 -right-40 w-[640px] h-[640px] rounded-full border border-white/[0.02] pointer-events-none" />
      <div className="absolute top-1/4 -right-60 w-[880px] h-[880px] rounded-full border border-dashed border-[#00d9ff]/[0.02] pointer-events-none" />
      <div className="absolute bottom-16 -left-60 w-[720px] h-[720px] rounded-full border border-[#00f5a0]/[0.02] pointer-events-none" />

      {/* 7. Controlled Micro Particles (Fixed Atmospheric Specs) */}
      <div className="absolute top-[18%] left-[12%] w-1 h-1 rounded-full bg-[#00f5a0]/40 animate-pulse" />
      <div className="absolute top-[28%] right-[18%] w-1.5 h-1.5 rounded-full bg-[#00d9ff]/30 blur-[0.5px]" />
      <div className="absolute top-[52%] left-[8%] w-1 h-1 rounded-full bg-[#8b5cf6]/35" />
      <div className="absolute top-[68%] right-[10%] w-1 h-1 rounded-full bg-[#00f5a0]/30" />
      <div className="absolute top-[82%] left-[22%] w-1.5 h-1.5 rounded-full bg-[#00d9ff]/25 blur-[0.5px]" />

      {/* 8. Page-Specific Soft Accent Glows */}
      {variant === "home" && (
        <>
          <AmbientGlow color="green" size="xl" className="-top-32 -left-32 opacity-50" />
          <AmbientGlow color="cyan" size="xl" className="top-1/3 -right-32 opacity-45" />
          <AmbientGlow color="purple" size="xl" className="bottom-1/4 left-1/4 opacity-35" />
        </>
      )}

      {variant === "about" && (
        <>
          <AmbientGlow color="cyan" size="xl" className="-top-32 right-10 opacity-55" />
          <AmbientGlow color="green" size="lg" className="top-1/2 -left-32 opacity-45" />
          <AmbientGlow color="purple" size="xl" className="bottom-10 right-1/4 opacity-40" />
        </>
      )}

      {variant === "projects" && (
        <>
          <AmbientGlow color="green" size="xl" className="-top-20 left-1/3 opacity-55" />
          <AmbientGlow color="cyan" size="lg" className="top-1/2 -right-32 opacity-45" />
          <AmbientGlow color="blue" size="xl" className="bottom-20 -left-20 opacity-35" />
        </>
      )}

      {variant === "achievements" && (
        <>
          <AmbientGlow color="purple" size="xl" className="-top-30 -right-20 opacity-55" />
          <AmbientGlow color="green" size="lg" className="top-1/3 -left-30 opacity-45" />
          <AmbientGlow color="cyan" size="xl" className="bottom-10 right-1/3 opacity-40" />
        </>
      )}

      {variant === "services" && (
        <>
          <AmbientGlow color="cyan" size="xl" className="-top-30 -left-30 opacity-55" />
          <AmbientGlow color="green" size="lg" className="top-1/2 right-10 opacity-45" />
          <AmbientGlow color="purple" size="xl" className="bottom-0 left-1/3 opacity-35" />
        </>
      )}

      {variant === "contact" && (
        <>
          <AmbientGlow color="green" size="xl" className="-top-40 right-1/3 opacity-55" />
          <AmbientGlow color="cyan" size="lg" className="top-1/2 -left-20 opacity-45" />
          <AmbientGlow color="purple" size="xl" className="bottom-0 -right-20 opacity-35" />
        </>
      )}

      {/* 9. Overall Atmospheric Falloff Vignette */}
      <div className="absolute inset-0 bg-gradient-to-b from-[#020706]/30 via-transparent to-[#020706] pointer-events-none" />
    </div>
  );
}
