"use client";
import React, { useState, useRef } from "react";
import {
  motion,
  useMotionValue,
  useSpring,
  useTransform,
  AnimatePresence
} from "framer-motion";
import {
  ExternalLink,
  Github,
  ArrowRight,
  Sparkles,
  Maximize2,
  X,
  Zap,
  Layers
} from "lucide-react";

// --- Sub-component: 3D Tilt Card ---
const TiltCard = ({ children, className, onClick }: any) => {
  const x = useMotionValue(0);
  const y = useMotionValue(0);

  const mouseXSpring = useSpring(x);
  const mouseYSpring = useSpring(y);

  const rotateX = useTransform(mouseYSpring, [-0.5, 0.5], ["10deg", "-10deg"]);
  const rotateY = useTransform(mouseXSpring, [-0.5, 0.5], ["-10deg", "10deg"]);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const width = rect.width;
    const height = rect.height;
    const mouseX = e.clientX - rect.left;
    const mouseY = e.clientY - rect.top;
    const xPct = mouseX / width - 0.5;
    const yPct = mouseY / height - 0.5;
    x.set(xPct);
    y.set(yPct);
  };

  const handleMouseLeave = () => {
    x.set(0);
    y.set(0);
  };

  return (
    <motion.div
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      onClick={onClick}
      style={{ rotateX, rotateY, transformStyle: "preserve-3d" }}
      className={`relative ${className}`}
    >
      {children}
    </motion.div>
  );
};

const PROJECTS = [
  {
    id: 1,
    title: "ShowMyBooks",
    category: "Machine Learning",
    description: "AI-powered book recommendation engine with 85% accuracy",
    fullDescription:
      "Built a sophisticated recommendation system using collaborative filtering and content-based algorithms. Handles sparse user data with hybrid approach achieving 85% accuracy in user preference prediction.",
    image: "/Images/Frame 9.png",
    tech: ["Python", "TensorFlow", "React"],
    metrics: { accuracy: "85%", users: "10K+", speed: "<200ms" },
    color: "#00ff88",
    link: "#",
    github: "#",
    featured: true
  },
  {
    id: 2,
    title: "Life Expectancy",
    category: "Data Analytics",
    description: "Global health insights across 200+ countries",
    fullDescription:
      "Comprehensive Power BI dashboard analyzing WHO data to identify key factors affecting life expectancy. Interactive visualizations with real-time data updates.",
    image: "/Images/Frame 8.png",
    tech: ["Power BI", "SQL", "DAX"],
    metrics: { countries: "200+", insights: "Real-time", data: "50GB+" },
    color: "#00e0ff",
    link: "#",
    github: "#"
  },
  {
    id: 3,
    title: "VAI Media",
    category: "WordPress",
    description: "High-performance media platform",
    fullDescription:
      "Custom WordPress solution with 90+ PageSpeed score, custom post types, optimized media delivery, and advanced caching strategies.",
    image: "/Images/vai-media.jpg",
    tech: ["PHP", "JavaScript", "SCSS"],
    metrics: { speed: "92", uptime: "99.9%", SEO: "100" },
    color: "#ffb800",
    link: "https://vai.media",
    github: "#"
  },
  {
    id: 4,
    title: "Portfolio 2025",
    category: "Web Development",
    description: "Modern portfolio with 3D animations",
    fullDescription:
      "Cutting-edge portfolio featuring 3D animations, smooth transitions, and immersive user experience.",
    image: "/Images/portfolio.jpg",
    tech: ["Next.js", "Three.js", "Motion"],
    metrics: { Perf: "98", Acc: "100", SEO: "95" },
    color: "#7000ff",
    link: "#",
    github: "#"
  }
];

export default function ProjectsShowcase() {
  const [selectedProject, setSelectedProject] = useState<
    (typeof PROJECTS)[0] | null
  >(null);
  const [filter, setFilter] = useState("All");

  const categories = ["All", ...new Set(PROJECTS.map((p) => p.category))];
  const filteredProjects =
    filter === "All" ? PROJECTS : PROJECTS.filter((p) => p.category === filter);
  const featuredProject = PROJECTS.find((p) => p.featured);

  return (
    <section className="relative px-6 bg-[#030303] text-white overflow-hidden">
      {/* Background Texture & Glow */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute inset-0 opacity-20 [mask-image:radial-gradient(ellipse_at_center,black,transparent)] bg-[url('https://grainy-gradients.vercel.app/noise.svg')]" />
        <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-[#00ff88]/10 blur-[120px] rounded-full" />
        <div className="absolute bottom-0 left-0 w-[500px] h-[500px] bg-blue-500/10 blur-[120px] rounded-full" />
      </div>

      <div className="relative max-w-7xl mx-auto">
        {/* Header Section */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-20 gap-8">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="max-w-2xl"
          >
            <div className="flex items-center gap-2 text-[#00ff88] font-mono text-xs tracking-[0.3em] uppercase mb-4">
              <span className="w-8 h-[1px] bg-[#00ff88]" />
              Selected Works
            </div>
            <h2 className="text-6xl md:text-8xl font-black tracking-tighter leading-none italic">
              FEATURED <br />
              <span className="text-transparent border-t border-b border-white/20 px-2 not-italic">
                PROJECTS
              </span>
            </h2>
          </motion.div>

          {/* Filter Bar */}
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            className="flex flex-wrap gap-2"
          >
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setFilter(cat)}
                className={`px-5 py-2 rounded-full text-xs font-bold transition-all duration-300 border ${
                  filter === cat
                    ? "bg-white text-black border-white"
                    : "bg-transparent text-zinc-500 border-white/10 hover:border-white/40"
                }`}
              >
                {cat.toUpperCase()}
              </button>
            ))}
          </motion.div>
        </div>

        {/* Featured Hero Card */}
        {featuredProject && filter === "All" && (
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="mb-32"
          >
            <div
              className="group relative grid lg:grid-cols-12 gap-0 rounded-[2.5rem] overflow-hidden bg-zinc-900/40 border border-white/5 backdrop-blur-3xl cursor-pointer"
              onClick={() => setSelectedProject(featuredProject)}
            >
              <div className="lg:col-span-7 p-8 md:p-14 flex flex-col justify-center order-2 lg:order-1">
                <div className="flex items-center gap-3 mb-6">
                  <span className="px-3 py-1 rounded-full bg-[#00ff88]/10 text-[#00ff88] text-[10px] font-bold tracking-widest uppercase border border-[#00ff88]/20">
                    Proprietary AI
                  </span>
                  <div className="w-1 h-1 rounded-full bg-zinc-700" />
                  <span className="text-zinc-500 text-[10px] uppercase tracking-widest font-bold">
                    Case Study
                  </span>
                </div>

                <h3 className="text-4xl md:text-6xl font-bold mb-6 tracking-tight group-hover:text-[#00ff88] transition-colors">
                  {featuredProject.title}
                </h3>

                <p className="text-zinc-400 text-lg md:text-xl leading-relaxed mb-8 max-w-lg">
                  {featuredProject.description}
                </p>

                <div className="flex gap-6 items-center">
                  <div className="flex -space-x-3">
                    {featuredProject.tech.map((t, i) => (
                      <div
                        key={i}
                        className="w-10 h-10 rounded-full bg-zinc-800 border-2 border-zinc-900 flex items-center justify-center text-[10px] font-bold shadow-xl"
                      >
                        {t[0]}
                      </div>
                    ))}
                  </div>
                  <span className="text-zinc-600 text-sm font-medium">
                    + View Stack
                  </span>
                </div>
              </div>

              <div className="lg:col-span-5 relative min-h-[400px] order-1 lg:order-2 overflow-hidden">
                <motion.img
                  src={featuredProject.image}
                  className="absolute inset-0 w-full h-full object-cover transition-transform duration-1000 group-hover:scale-110"
                  alt="Project Hero"
                />
                <div className="absolute inset-0 bg-gradient-to-r from-zinc-900 via-transparent to-transparent hidden lg:block" />
              </div>
            </div>
          </motion.div>
        )}

        {/* Dynamic Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          <AnimatePresence mode="popLayout">
            {filteredProjects
              .filter((p) => !p.featured || filter !== "All")
              .map((project, idx) => (
                <motion.div
                  layout
                  key={project.id}
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.9 }}
                  transition={{ duration: 0.4, delay: idx * 0.1 }}
                >
                  <TiltCard
                    onClick={() => setSelectedProject(project)}
                    className="group h-full bg-zinc-900/20 border border-white/5 rounded-3xl overflow-hidden hover:bg-zinc-900/40 transition-all duration-500"
                  >
                    <div className="aspect-[4/3] overflow-hidden relative">
                      <img
                        src={project.image}
                        className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                        alt=""
                      />
                      <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center backdrop-blur-[2px]">
                        <div className="w-14 h-14 rounded-full bg-white text-black flex items-center justify-center scale-50 group-hover:scale-100 transition-transform duration-500">
                          <Maximize2 size={20} />
                        </div>
                      </div>
                    </div>

                    <div className="p-8">
                      <div className="flex justify-between items-start mb-4">
                        <span className="text-[10px] font-black uppercase tracking-[0.2em] text-[#00ff88]">
                          {project.category}
                        </span>
                        <div className="flex gap-3 text-zinc-500">
                          <Github
                            size={16}
                            className="hover:text-white cursor-pointer"
                          />
                          <ExternalLink
                            size={16}
                            className="hover:text-white cursor-pointer"
                          />
                        </div>
                      </div>
                      <h4 className="text-2xl font-bold mb-3 tracking-tight">
                        {project.title}
                      </h4>
                      <p className="text-zinc-500 text-sm line-clamp-2 leading-relaxed mb-6">
                        {project.description}
                      </p>

                      <div className="grid grid-cols-3 border-t border-white/5 pt-6 gap-2">
                        {Object.entries(project.metrics)
                          .slice(0, 3)
                          .map(([key, val]) => (
                            <div key={key}>
                              <div className="text-xs font-bold text-white uppercase">
                                {val}
                              </div>
                              <div className="text-[8px] text-zinc-600 uppercase tracking-widest font-bold mt-1">
                                {key}
                              </div>
                            </div>
                          ))}
                      </div>
                    </div>
                  </TiltCard>
                </motion.div>
              ))}
          </AnimatePresence>
        </div>
      </div>

      {/* Modal - Upgraded with Side-panel UI */}
      <AnimatePresence>
        {selectedProject && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[100] flex items-center justify-center p-6 bg-black/90 backdrop-blur-xl"
            onClick={() => setSelectedProject(null)}
          >
            <motion.div
              initial={{ y: 100, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              exit={{ y: 100, opacity: 0 }}
              className="bg-zinc-900 w-full max-w-6xl max-h-[90vh] rounded-[2rem] overflow-hidden border border-white/10 shadow-2xl flex flex-col md:flex-row"
              onClick={(e) => e.stopPropagation()}
            >
              {/* Image Side */}
              <div className="md:w-3/5 bg-zinc-800 overflow-y-auto custom-scrollbar">
                <img
                  src={selectedProject.image}
                  className="w-full h-auto"
                  alt=""
                />
                <div className="p-8 space-y-4">
                  <div className="h-40 bg-gradient-to-b from-white/5 to-transparent rounded-2xl" />
                  <div className="h-40 bg-gradient-to-b from-white/5 to-transparent rounded-2xl" />
                </div>
              </div>

              {/* Content Side */}
              <div className="md:w-2/5 p-10 flex flex-col border-l border-white/5 bg-black">
                <div className="flex justify-between items-start mb-8">
                  <div>
                    <span className="text-[#00ff88] text-xs font-bold tracking-widest uppercase">
                      {selectedProject.category}
                    </span>
                    <h2 className="text-4xl font-bold mt-2">
                      {selectedProject.title}
                    </h2>
                  </div>
                  <button
                    onClick={() => setSelectedProject(null)}
                    className="p-2 bg-zinc-800 rounded-full hover:bg-white hover:text-black transition-colors"
                  >
                    <X size={20} />
                  </button>
                </div>

                <div className="space-y-8 flex-1">
                  <p className="text-zinc-400 leading-relaxed text-lg">
                    {selectedProject.fullDescription}
                  </p>

                  <div>
                    <h5 className="text-xs font-bold uppercase tracking-widest text-zinc-500 mb-4">
                      Core Stack
                    </h5>
                    <div className="flex flex-wrap gap-2">
                      {selectedProject.tech.map((t) => (
                        <span
                          key={t}
                          className="px-4 py-2 bg-zinc-900 border border-white/5 rounded-lg text-sm"
                        >
                          {t}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                    {Object.entries(selectedProject.metrics).map(([k, v]) => (
                      <div
                        key={k}
                        className="p-4 bg-zinc-900/50 rounded-2xl border border-white/5"
                      >
                        <div className="text-2xl font-bold text-[#00ff88]">
                          {v}
                        </div>
                        <div className="text-[10px] text-zinc-600 uppercase font-bold tracking-tighter">
                          {k}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="flex gap-4 pt-10">
                  <button className="flex-1 py-4 bg-white text-black rounded-xl font-bold flex items-center justify-center gap-2 hover:bg-[#00ff88] transition-colors">
                    Launch Project <ExternalLink size={18} />
                  </button>
                  <button className="px-6 py-4 bg-zinc-900 text-white rounded-xl border border-white/10 hover:bg-zinc-800">
                    <Github size={20} />
                  </button>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
