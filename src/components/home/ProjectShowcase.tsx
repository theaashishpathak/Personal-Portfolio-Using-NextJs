"use client";
import React, { useState } from "react";
import {
  motion,
  useMotionValue,
  useSpring,
  useTransform,
  AnimatePresence
} from "framer-motion";
import {
  ArrowUpRight,
  Github,
  Maximize2,
  Terminal,
  X,
  ChevronLeft,
  ChevronRight,
  FolderGit2
} from "lucide-react";
import Image from "next/image";
import Link from "next/link";

// --- Sub-component: 3D Tilt Card ---
interface TiltCardProps {
  children: React.ReactNode;
  className?: string;
  onClick?: (e: React.MouseEvent<HTMLDivElement>) => void;
}

const TiltCard = ({ children, className, onClick }: TiltCardProps) => {
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const mouseXSpring = useSpring(x, { stiffness: 150, damping: 20 });
  const mouseYSpring = useSpring(y, { stiffness: 150, damping: 20 });

  const rotateX = useTransform(mouseYSpring, [-0.5, 0.5], ["6deg", "-6deg"]);
  const rotateY = useTransform(mouseXSpring, [-0.5, 0.5], ["-6deg", "6deg"]);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const xPct = (e.clientX - rect.left) / rect.width - 0.5;
    const yPct = (e.clientY - rect.top) / rect.height - 0.5;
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
      className={`relative cursor-pointer ${className ?? ""}`}
    >
      {children}
    </motion.div>
  );
};

// --- Sub-component: Tech Badge (glow fixed to real Tailwind tokens) ---
interface TechBadgeProps {
  tech: string;
  index: number;
}

const BADGE_STYLES = [
  { grad: "from-blue-400 to-cyan-400", glow: "rgba(56,189,248,0.45)" },
  { grad: "from-purple-400 to-pink-400", glow: "rgba(232,121,249,0.45)" },
  { grad: "from-emerald-400 to-teal-400", glow: "rgba(52,211,153,0.45)" },
  { grad: "from-amber-400 to-orange-400", glow: "rgba(251,191,36,0.45)" },
  { grad: "from-rose-400 to-red-400", glow: "rgba(251,113,133,0.45)" },
  { grad: "from-indigo-400 to-violet-400", glow: "rgba(129,140,248,0.45)" }
];

const TechBadge = ({ tech, index }: TechBadgeProps) => {
  const style = BADGE_STYLES[index % BADGE_STYLES.length];

  return (
    <motion.span
      initial={{ opacity: 0, scale: 0.85 }}
      whileInView={{ opacity: 1, scale: 1 }}
      viewport={{ once: true }}
      transition={{ delay: index * 0.04, duration: 0.3 }}
      whileHover={{ scale: 1.08, y: -2 }}
      className={`relative px-3.5 py-1.5 rounded-full text-[10px] font-bold uppercase tracking-wider text-white bg-gradient-to-r ${style.grad} cursor-default`}
      style={{ boxShadow: `0 4px 16px -4px ${style.glow}` }}
    >
      {tech}
    </motion.span>
  );
};

// --- Project data: 6 cards + overflow to /projects ---
const PROJECTS = [
  {
    id: 1,
    slug: "showmybooks",
    title: "ShowMyBooks",
    category: "Machine Learning",
    description: "AI-powered book recommendation engine with 85% accuracy",
    fullDescription:
      "Built a sophisticated recommendation system using collaborative filtering and content-based algorithms, surfacing relevant titles from a catalog of over ten thousand books in under 200ms per query.",
    image: "/ShowMyBooks.png",
    tech: ["Python", "Flask", "HTML5", "CSS3"],
    metrics: { accuracy: "85%", users: "10K+", speed: "<200ms" },
    featured: true
  },
  {
    id: 2,
    slug: "life-expectancy",
    title: "Life Expectancy",
    category: "Data Analytics",
    description: "Global health insights across 200+ countries",
    fullDescription:
      "Comprehensive Power BI dashboard analyzing WHO data to identify key factors affecting life expectancy across regions, income brackets, and health expenditure.",
    image: "/LifeExpectancyReport.jpg",
    tech: ["Power BI", "SQL", "DAX"],
    metrics: { countries: "200+", data: "50GB+", refresh: "Daily" }
  },
  {
    id: 3,
    slug: "music-store",
    title: "Music Store",
    category: "React",
    description: "React music discovery app powered by the iTunes API",
    fullDescription:
      "Production-grade React music discovery app powered by the iTunes Search API. Browse songs by genre, search any artist or track, play 30-second previews, and save favourites — all with a clean dark UI, skeleton loading, and localStorage persistence.",
    image: "/MusicStore.png",
    tech: ["React", "React Router", "Axios"],
    metrics: { speed: "94", uptime: "99.9%", SEO: "95" },
    github: "https://github.com/AashishPathak1/Music-Store-New-Version",
    demo: "https://music-store-free-itunes.netlify.app"
  }
];

export default function ProjectsShowcase() {
  const [selectedProject, setSelectedProject] = useState<
    (typeof PROJECTS)[0] | null
  >(null);
  const [filter, setFilter] = useState("All");
  const [galleryOpen, setGalleryOpen] = useState(false);
  const [currentImageIndex, setCurrentImageIndex] = useState(0);

  const categories = ["All", ...new Set(PROJECTS.map((p) => p.category))];
  const filteredProjects =
    filter === "All" ? PROJECTS : PROJECTS.filter((p) => p.category === filter);
  const featuredProject = PROJECTS.find((p) => p.featured);
  const gridProjects = filteredProjects.filter(
    (p) => !p.featured || filter !== "All"
  );

  const allImages = PROJECTS.map((p) => p.image);

  const openGallery = (index: number) => {
    setCurrentImageIndex(index);
    setGalleryOpen(true);
  };

  const nextImage = () =>
    setCurrentImageIndex((prev) => (prev + 1) % allImages.length);
  const prevImage = () =>
    setCurrentImageIndex(
      (prev) => (prev - 1 + allImages.length) % allImages.length
    );

  return (
    <section className="relative py-24 px-6 bg-zinc-50 dark:bg-[#030303] text-zinc-900 dark:text-white overflow-hidden transition-colors duration-500">
      {/* Background atmosphere */}
      <div className="absolute inset-0 pointer-events-none">
        <div
          className="absolute inset-0 opacity-[0.03] dark:opacity-20"
          style={{
            maskImage: "radial-gradient(ellipse at center, black, transparent)",
            WebkitMaskImage:
              "radial-gradient(ellipse at center, black, transparent)",
            backgroundImage:
              "url('https://grainy-gradients.vercel.app/noise.svg')"
          }}
        />
        <div className="absolute top-0 right-0 w-[32rem] h-[32rem] bg-emerald-500/10 dark:bg-[#00ff88]/10 blur-[120px] rounded-full" />
        <div className="absolute bottom-0 left-0 w-[32rem] h-[32rem] bg-blue-500/10 dark:bg-blue-500/10 blur-[120px] rounded-full" />
      </div>

      <div className="relative max-w-7xl mx-auto">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-8">
          <div>
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="flex items-center gap-2 mb-4 bg-[#00ff88]/5 border border-[#00ff88]/10 w-fit px-4 py-1.5 rounded-full"
            >
              <Terminal
                size={14}
                className="text-emerald-600 dark:text-[#00ff88]"
              />
              <span className="font-mono text-[10px] font-black uppercase tracking-[0.4em] text-zinc-500">
                ~/system/selected-works
              </span>
            </motion.div>
            <h2 className="text-5xl md:text-7xl font-black tracking-tighter leading-none">
              Featured{" "}
              <span className="bg-gradient-to-r from-emerald-500 via-emerald-400 to-cyan-400 dark:from-[#00ff88] dark:via-emerald-300 dark:to-cyan-300 bg-clip-text text-transparent">
                Projects
              </span>
            </h2>
            <p className="mt-4 text-zinc-500 dark:text-zinc-400 max-w-md text-sm md:text-base">
              A working set — six builds spanning ML, data, automation, and
              production React. The full archive lives one click away.
            </p>
          </div>

          {/* Filter bar */}
          <div className="flex flex-wrap gap-2 md:justify-end">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setFilter(cat)}
                className={`px-4 py-2 rounded-full text-xs font-bold transition-all duration-300 border ${
                  filter === cat
                    ? "bg-zinc-900 dark:bg-white text-white dark:text-black border-zinc-900 dark:border-white"
                    : "bg-white dark:bg-transparent text-zinc-500 border-zinc-200 dark:border-white/10 hover:border-zinc-400 dark:hover:border-white/40"
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        {/* Featured hero card */}
        {featuredProject && filter === "All" && (
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="mb-8"
          >
            <div
              className="group relative grid lg:grid-cols-12 gap-0 rounded-[2rem] overflow-hidden bg-white/70 dark:bg-zinc-900/40 border border-zinc-200 dark:border-white/5 backdrop-blur-3xl shadow-xl dark:shadow-none cursor-pointer"
              onClick={() => setSelectedProject(featuredProject)}
            >
              <div className="lg:col-span-7 p-8 md:p-12 flex flex-col justify-center order-2 lg:order-1">
                <div className="flex items-center gap-3 mb-6 font-mono">
                  <span className="px-3 py-1 rounded-full bg-emerald-600 dark:bg-[#00ff88]/10 text-white dark:text-[#00ff88] text-[10px] font-bold tracking-widest border border-emerald-600 dark:border-[#00ff88]/20">
                    01 / FEATURED
                  </span>
                  <span className="text-zinc-400 dark:text-zinc-500 text-[10px] tracking-widest">
                    ~/projects/{featuredProject.slug}
                  </span>
                </div>
                <h3 className="text-4xl md:text-5xl font-bold mb-5 tracking-tight group-hover:text-emerald-600 dark:group-hover:text-[#00ff88] transition-colors">
                  {featuredProject.title}
                </h3>
                <p className="text-zinc-600 dark:text-zinc-400 text-base md:text-lg leading-relaxed mb-8 max-w-lg">
                  {featuredProject.description}
                </p>
                <div className="flex flex-wrap gap-2 mb-8">
                  {featuredProject.tech.map((t, i) => (
                    <TechBadge key={i} tech={t} index={i} />
                  ))}
                </div>
                <div className="flex items-center gap-2 text-sm font-bold text-zinc-900 dark:text-white">
                  View case study
                  <ArrowUpRight
                    size={16}
                    className="transition-transform group-hover:translate-x-1 group-hover:-translate-y-1"
                  />
                </div>
              </div>
              <div
                className="lg:col-span-5 relative min-h-[22rem] order-1 lg:order-2 overflow-hidden cursor-zoom-in"
                onClick={(e) => {
                  e.stopPropagation();
                  const index = allImages.indexOf(featuredProject.image);
                  openGallery(index !== -1 ? index : 0);
                }}
              >
                <Image
                  src={featuredProject.image}
                  alt={featuredProject.title}
                  fill
                  className="object-cover transition-transform duration-700 group-hover:scale-105"
                  sizes="(max-width: 768px) 100vw, 50vw"
                  priority
                  quality={90}
                />
                <div className="absolute inset-0 bg-gradient-to-r from-white dark:from-zinc-900 via-transparent to-transparent hidden lg:block" />
                <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300 bg-black/10">
                  <div className="bg-black/60 backdrop-blur-sm rounded-full p-4">
                    <Maximize2 className="text-white" size={22} />
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        )}

        {/* Grid: project cards + closing "view all" card */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          <AnimatePresence mode="popLayout">
            {gridProjects.map((project, idx) => (
              <motion.div
                layout
                key={project.id}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-60px" }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ duration: 0.45, delay: (idx % 3) * 0.08 }}
              >
                <TiltCard
                  onClick={() => setSelectedProject(project)}
                  className="group h-full flex flex-col bg-white/50 dark:bg-zinc-900/20 border border-zinc-200 dark:border-white/5 rounded-3xl overflow-hidden hover:bg-white dark:hover:bg-zinc-900/40 shadow-sm hover:shadow-xl dark:shadow-none transition-colors duration-500"
                >
                  <div
                    className="aspect-[4/3] overflow-hidden relative cursor-zoom-in shrink-0"
                    onClick={(e) => {
                      e.stopPropagation();
                      const index = allImages.indexOf(project.image);
                      openGallery(index !== -1 ? index : 0);
                    }}
                  >
                    <Image
                      src={project.image}
                      alt={project.title}
                      fill
                      className="object-cover transition-transform duration-700 group-hover:scale-105"
                      sizes="(max-width: 768px) 100vw, 50vw"
                      priority
                      quality={90}
                    />
                    <div className="absolute inset-0 bg-black/20 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center backdrop-blur-[2px]">
                      <div className="w-11 h-11 rounded-full bg-white text-black flex items-center justify-center scale-50 group-hover:scale-100 transition-all duration-300">
                        <Maximize2 size={18} />
                      </div>
                    </div>
                    <div className="absolute top-3 left-3 px-2.5 py-1 rounded-md bg-black/50 backdrop-blur-sm text-white text-[9px] font-mono font-bold tracking-widest">
                      {String(idx + 2).padStart(2, "0")}
                    </div>
                  </div>
                  <div className="p-6 md:p-7 flex flex-col flex-1">
                    <span className="text-[10px] font-black uppercase tracking-[0.2em] text-emerald-600 dark:text-[#00ff88] mb-3 block">
                      {project.category}
                    </span>
                    <h4 className="text-xl font-bold mb-2.5 tracking-tight">
                      {project.title}
                    </h4>
                    <p className="text-zinc-500 dark:text-zinc-500 text-sm leading-relaxed line-clamp-2 mb-5">
                      {project.description}
                    </p>
                    <div className="flex flex-wrap gap-2 mb-6">
                      {project.tech.slice(0, 3).map((t, i) => (
                        <TechBadge key={i} tech={t} index={i} />
                      ))}
                    </div>
                    <div className="grid grid-cols-3 border-t border-zinc-100 dark:border-white/5 pt-5 mt-auto gap-2">
                      {Object.entries(project.metrics)
                        .slice(0, 3)
                        .map(([key, val]) => (
                          <div key={key}>
                            <div className="text-xs font-bold">{val}</div>
                            <div className="text-[8px] text-zinc-400 dark:text-zinc-600 uppercase font-bold mt-1 tracking-widest">
                              {key}
                            </div>
                          </div>
                        ))}
                    </div>
                  </div>
                </TiltCard>
              </motion.div>
            ))}

            {/* Closing CTA card — matches grid rhythm, links to /projects */}
            <motion.div
              layout
              key="view-all-cta"
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              exit={{ opacity: 0, scale: 0.95 }}
              transition={{
                duration: 0.45,
                delay: (gridProjects.length % 3) * 0.08
              }}
            >
              <Link href="/projects" className="block h-full">
                <div className="group relative h-full min-h-[22rem] flex flex-col items-center justify-center text-center rounded-3xl border border-dashed border-zinc-300 dark:border-white/15 bg-zinc-50/50 dark:bg-white/[0.02] hover:bg-emerald-50 dark:hover:bg-[#00ff88]/[0.04] hover:border-emerald-400 dark:hover:border-[#00ff88]/40 transition-colors duration-500 p-8">
                  <div className="w-14 h-14 rounded-2xl bg-zinc-900 dark:bg-white/5 border border-zinc-900 dark:border-white/10 flex items-center justify-center mb-5 group-hover:scale-110 group-hover:bg-emerald-600 dark:group-hover:bg-[#00ff88]/10 dark:group-hover:border-[#00ff88]/40 transition-all duration-300">
                    <FolderGit2
                      size={22}
                      className="text-white dark:text-[#00ff88]"
                    />
                  </div>
                  <h4 className="text-xl font-bold mb-2 tracking-tight">
                    View All Projects
                  </h4>
                  <p className="text-zinc-500 dark:text-zinc-500 text-sm leading-relaxed max-w-[16rem] mb-6">
                    The complete archive — every build, experiment, and client
                    engagement.
                  </p>
                  <div className="flex items-center gap-2 text-sm font-bold text-emerald-600 dark:text-[#00ff88]">
                    Browse archive
                    <ArrowUpRight
                      size={16}
                      className="transition-transform group-hover:translate-x-1 group-hover:-translate-y-1"
                    />
                  </div>
                </div>
              </Link>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>

      {/* Project detail modal */}
      <AnimatePresence>
        {selectedProject && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[100] flex items-center justify-center p-4 md:p-6 bg-white/80 dark:bg-black/90 backdrop-blur-xl"
            onClick={() => setSelectedProject(null)}
          >
            <motion.div
              initial={{ y: 40, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              exit={{ y: 40, opacity: 0 }}
              transition={{ type: "spring", damping: 28, stiffness: 280 }}
              className="bg-white dark:bg-zinc-900 w-full max-w-5xl max-h-[90vh] rounded-[2rem] overflow-hidden border border-zinc-200 dark:border-white/10 shadow-2xl flex flex-col md:flex-row"
              onClick={(e) => e.stopPropagation()}
            >
              <div
                className="md:w-3/5 bg-zinc-100 dark:bg-zinc-800 overflow-y-auto cursor-zoom-in relative shrink-0"
                onClick={() => {
                  const index = allImages.indexOf(selectedProject.image);
                  openGallery(index !== -1 ? index : 0);
                }}
              >
                <Image
                  src={selectedProject.image}
                  alt={selectedProject.title}
                  fill
                  className="object-cover transition-transform duration-700 group-hover:scale-105"
                  sizes="(max-width: 768px) 100vw, 50vw"
                  priority
                  quality={90}
                />

                <div className="absolute bottom-4 right-4 bg-black/50 backdrop-blur-sm text-white px-3 py-1.5 rounded-full text-xs font-bold flex items-center gap-2">
                  <Maximize2 size={14} />
                  Click to enlarge
                </div>
              </div>
              <div className="md:w-2/5 p-8 md:p-10 flex flex-col bg-white dark:bg-black overflow-y-auto">
                <div className="flex justify-between items-start mb-8">
                  <div>
                    <span className="text-emerald-600 dark:text-[#00ff88] text-xs font-bold uppercase tracking-widest">
                      {selectedProject.category}
                    </span>
                    <h2 className="text-3xl md:text-4xl font-bold mt-2">
                      {selectedProject.title}
                    </h2>
                  </div>
                  <button
                    title="Close"
                    onClick={() => setSelectedProject(null)}
                    className="p-2 bg-zinc-100 dark:bg-zinc-800 rounded-full hover:bg-zinc-900 dark:hover:bg-white hover:text-white dark:hover:text-black transition-colors shrink-0"
                  >
                    <X size={20} />
                  </button>
                </div>
                <div className="space-y-8 flex-1">
                  <p className="text-zinc-600 dark:text-zinc-400 leading-relaxed">
                    {selectedProject.fullDescription}
                  </p>
                  <div className="flex flex-wrap gap-2">
                    {selectedProject.tech.map((t, i) => (
                      <TechBadge key={i} tech={t} index={i} />
                    ))}
                  </div>
                  <div className="grid grid-cols-3 gap-3">
                    {Object.entries(selectedProject.metrics).map(([k, v]) => (
                      <div
                        key={k}
                        className="p-3 bg-zinc-50 dark:bg-zinc-900/50 rounded-2xl border border-zinc-100 dark:border-white/5"
                      >
                        <div className="text-xl font-bold text-emerald-600 dark:text-[#00ff88]">
                          {v}
                        </div>
                        <div className="text-[9px] text-zinc-400 uppercase font-bold mt-0.5">
                          {k}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
                <div className="flex gap-3 pt-10">
                  {selectedProject.demo ? (
                    <a
                      href={selectedProject.demo}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex-1 py-3.5 bg-zinc-900 dark:bg-white text-white dark:text-black rounded-xl font-bold flex items-center justify-center gap-2 hover:bg-emerald-600 dark:hover:bg-[#00ff88] transition-colors text-sm"
                    >
                      Launch Project
                      <ArrowUpRight size={16} />
                    </a>
                  ) : (
                    <span className="flex-1 py-3.5 bg-zinc-100 dark:bg-zinc-900 text-zinc-400 dark:text-zinc-600 rounded-xl font-bold flex items-center justify-center gap-2 text-sm cursor-not-allowed">
                      Internal Project
                    </span>
                  )}
                  {selectedProject.github && (
                    <a
                      href={selectedProject.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      title="View source on GitHub"
                      className="p-3.5 bg-zinc-100 dark:bg-zinc-900 rounded-xl border border-zinc-200 dark:border-white/10 hover:border-zinc-400 dark:hover:border-white/30 transition-colors"
                    >
                      <Github size={20} />
                    </a>
                  )}
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Lightbox gallery */}
      <AnimatePresence>
        {galleryOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[200] flex items-center justify-center bg-black/95 backdrop-blur-xl"
            onClick={() => setGalleryOpen(false)}
          >
            <button
              title="Close gallery"
              onClick={() => setGalleryOpen(false)}
              className="absolute top-6 right-6 text-white/50 hover:text-white transition-colors z-10"
            >
              <X size={32} />
            </button>

            <button
              title="Previous image"
              onClick={(e) => {
                e.stopPropagation();
                prevImage();
              }}
              className="absolute left-4 md:left-6 text-white/50 hover:text-white transition-colors z-10 p-2"
            >
              <ChevronLeft size={36} />
            </button>

            <button
              title="Next image"
              onClick={(e) => {
                e.stopPropagation();
                nextImage();
              }}
              className="absolute right-4 md:right-6 text-white/50 hover:text-white transition-colors z-10 p-2"
            >
              <ChevronRight size={36} />
            </button>

            <motion.div
              initial={{ scale: 0.85, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.85, opacity: 0 }}
              transition={{ type: "spring", damping: 25 }}
              className="relative max-w-[90vw] max-h-[90vh]"
              onClick={(e) => e.stopPropagation()}
            >
              <img
                src={allImages[currentImageIndex]}
                alt={`Project ${currentImageIndex + 1}`}
                className="max-w-full max-h-[85vh] object-contain rounded-lg shadow-2xl"
              />
              <div className="absolute bottom-6 left-1/2 -translate-x-1/2 bg-black/50 backdrop-blur-sm text-white px-4 py-2 rounded-full text-sm font-bold">
                {currentImageIndex + 1} / {allImages.length}
              </div>
              <div className="absolute top-6 left-6 bg-black/50 backdrop-blur-sm text-white px-4 py-2 rounded-lg text-sm font-bold">
                {PROJECTS[currentImageIndex]?.title || "Project"}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
