
"use client";

import Image from "next/image";
import { useState } from "react";
import { motion, type Variants } from "framer-motion";

import {
  ArrowDown,
  ArrowRight,
  ArrowUpRight,
  BriefcaseBusiness,
  Code2,
  Github,
  Linkedin,
  Mail,
  MapPin,
  Menu,
  Sparkles,
  Terminal,
  X,
  Download,
  Layers3,
  ExternalLink,
  Database,
  Globe2,
  Rocket,
  Lightbulb,
  Server,
  Wrench,
  GraduationCap,
  ArrowDownRight,
} from "lucide-react";

import {
  siHtml5,
  siJavascript,
  siTypescript,
  siReact,
  siNextdotjs,
  siTailwindcss,
  siShadcnui,
  siFramer,
  siNodedotjs,
  siExpress,
  siMongodb,
  siBetterauth,
  siJsonwebtokens,
  siStripe,
  siGit,
  siGithub,
  siPostman,
  siVercel,
} from "simple-icons";

import {
  SiHtml5,
  SiCss,
  SiJavascript,
  SiTypescript,
  SiReact,
  SiNextdotjs,
  SiTailwindcss,
  SiFramer,
  SiNodedotjs,
  SiExpress,
  SiMongodb,
  SiStripe,
  SiGit,
  SiGithub,
  SiPostman,
  SiVercel,
} from "react-icons/si";

import { Button } from "@/components/ui/button";

// ==========================================
// ANIMATION VARIANTS
// ==========================================

const fadeUp: Variants = {
  hidden: {
    opacity: 0,
    y: 28,
  },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.65,
      ease: [0.22, 1, 0.36, 1] as const,
    },
  },
};

// ==========================================
// SKILLS DATA
// ==========================================

const skills = [
  {
    title: "Frontend Development",
    icon: Code2,
    items: [
      { name: "HTML5", icon: SiHtml5, color: "#E34F26" },
      { name: "CSS3", icon: SiCss, color: "#1572B6" },
      { name: "JavaScript", icon: SiJavascript, color: "#F7DF1E" },
      { name: "TypeScript", icon: SiTypescript, color: "#3178C6" },
      { name: "React.js", icon: SiReact, color: "#61DAFB" },
      { name: "Next.js", icon: SiNextdotjs, color: "#FFFFFF" },
      { name: "Tailwind CSS", icon: SiTailwindcss, color: "#06B6D4" },
      { name: "Framer Motion", icon: SiFramer, color: "#BB4BFF" },
    ],
  },
  {
    title: "Backend Development",
    icon: Server,
    items: [
      { name: "Node.js", icon: SiNodedotjs, color: "#5FA04E" },
      { name: "Express.js", icon: SiExpress, color: "#FFFFFF" },
      { name: "Stripe", icon: SiStripe, color: "#635BFF" },
    ],
  },
  {
    title: "Database & Authentication",
    icon: Database,
    items: [
      { name: "MongoDB", icon: SiMongodb, color: "#47A248" },
    ],
  },
  {
    title: "Tools & Platforms",
    icon: Wrench,
    items: [
      { name: "Git", icon: SiGit, color: "#F05032" },
      { name: "GitHub", icon: SiGithub, color: "#FFFFFF" },
      { name: "Postman", icon: SiPostman, color: "#FF6C37" },
      { name: "Vercel", icon: SiVercel, color: "#FFFFFF" },
    ],
  },
];

// ==========================================
// PROJECTS DATA
// ==========================================

const projects = [
  {
    number: "01",
    name: "PizzaHub",
    type: "Food ordering platform",
    description:
      "An online pizza ordering and delivery platform connecting customers with local pizza shops. Customers can explore menus, order, pay and track deliveries while vendors manage products and orders.",
    image: "/images/pizzahub.webp",
    imageLabel: "ADD PIZZAHUB SCREENSHOT",
    tags: ["Next.js", "TypeScript", "Node.js", "MongoDB", "Stripe"],
    live: "https://assignment-fontend-9.vercel.app/",
    client: "https://github.com/Jehadbhuiyan/PizzaHub",
    server: "https://github.com/Jehadbhuiyan/assignment-backend-9",
  },
  {
    number: "02",
    name: "GreenBond",
    type: "Environmental community",
    description:
      "An environmental community platform where people can create, join and manage eco-friendly events such as tree plantation and community clean-up campaigns.",
    image: "/images/greenbond.webp",
    imageLabel: "ADD GREENBOND SCREENSHOT",
    tags: ["Next.js", "React", "Node.js", "MongoDB", "Tailwind CSS"],
    live: "https://assignment-fontend-8.vercel.app/",
    client: "https://github.com/Jehadbhuiyan/assignment-fontend-8",
    server: "https://github.com/Jehadbhuiyan/assignment-server-8",
  },
  {
    number: "03",
    name: "BazarDor",
    type: "Market price tracker",
    description:
      "A daily market price tracking platform that helps users explore essential product prices, compare market rates and follow price changes for smarter shopping decisions.",
    image: "/images/bazardor.png",
    imageLabel: "ADD BAZARDOR SCREENSHOT",
    tags: ["Next.js", "TypeScript", "MongoDB", "Tailwind CSS"],
    live: "https://ehadbhuiyan-bazar-borwweb-app-dsf7.vercel.app/",
    client: "https://github.com/Jehadbhuiyan/bazar-borwweb-app",
  },
];

// ==========================================
// SECTION HEADING
// ==========================================

function SectionHeading({
  eyebrow,
  title,
  detail,
}: {
  eyebrow: string;
  title: string;
  detail?: string;
}) {
  return (
    <motion.div
      variants={fadeUp}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.3 }}
      className="mb-12 max-w-2xl"
    >
      <p className="mb-3 flex items-center gap-2 text-xs font-bold uppercase tracking-[.28em] text-violet-300">
        <span className="h-px w-7 bg-violet-400" />
        {eyebrow}
      </p>

      <h2 className="text-3xl font-semibold tracking-tight text-white sm:text-5xl">
        {title}
      </h2>

      {detail && (
        <p className="mt-4 max-w-xl text-sm leading-7 text-zinc-400 sm:text-base">
          {detail}
        </p>
      )}
    </motion.div>
  );
}

// ==========================================
// TECHNOLOGIES DATA
// ==========================================

const technologies = [
  { name: "HTML5", icon: siHtml5 },
  { name: "JavaScript", icon: siJavascript },
  { name: "TypeScript", icon: siTypescript },
  { name: "React.js", icon: siReact },
  { name: "Next.js", icon: siNextdotjs },
  { name: "Tailwind CSS", icon: siTailwindcss },
  { name: "Shadcn UI", icon: siShadcnui },
  { name: "Framer Motion", icon: siFramer },
  { name: "Node.js", icon: siNodedotjs },
  { name: "Express.js", icon: siExpress },
  { name: "MongoDB", icon: siMongodb },
  { name: "Better Auth", icon: siBetterauth },
  { name: "JWT", icon: siJsonwebtokens },
  { name: "Stripe", icon: siStripe },
  { name: "Git", icon: siGit },
  { name: "GitHub", icon: siGithub },
  { name: "Postman", icon: siPostman },
  { name: "Vercel", icon: siVercel },
];

// ==========================================
// MAIN HOME COMPONENT
// ==========================================

export default function Home() {
  const [menuOpen, setMenuOpen] = useState(false);

  const nav = ["About", "Skills", "Projects", "Resume", "Contact"];

  return (
    <main className="relative overflow-hidden">
      {/* Background */}
      <div className="pointer-events-none absolute inset-x-0 top-0 h-[850px]">
        <div className="grid-bg absolute inset-0" />
        <div className="glow-orb absolute -right-20 top-20 h-72 w-72 rounded-full bg-violet-600/20" />
        <div className="glow-orb absolute left-0 top-96 h-64 w-64 rounded-full bg-cyan-500/10" />
      </div>

      {/* ====================================== */}
      {/* NAVBAR */}
      {/* ====================================== */}

      <header className="sticky top-0 z-50 border-b border-white/[.07] bg-[#09090b]/75 shadow-lg shadow-black/5 backdrop-blur-2xl">
        <div className="section-shell flex h-[76px] items-center justify-between">
          {/* Logo */}
          <a href="#home" className="group flex items-center gap-2">
            <span className="flex h-9 w-9 items-center justify-center rounded-xl border border-violet-400/20 bg-violet-400/10 text-sm font-black text-violet-300 transition duration-300 group-hover:rotate-6 group-hover:bg-violet-400/20">
              J
            </span>

            <span className="text-lg font-black tracking-tight text-white">
              JEHAD
              <span className="bg-gradient-to-r from-violet-400 to-cyan-400 bg-clip-text text-transparent">
                .DEV
              </span>
            </span>
          </a>

          {/* Desktop Navigation */}
          <nav className="hidden items-center gap-1 rounded-full border border-white/[.07] bg-white/[.025] p-1.5 md:flex">
            {nav.map((item) => (
              <a
                key={item}
                href={`#${item.toLowerCase()}`}
                className="group relative rounded-full px-4 py-2 text-[13px] font-medium text-zinc-400 transition-all duration-300 hover:bg-white/[.06] hover:text-white"
              >
                {item}

                <span className="absolute bottom-1 left-1/2 h-0.5 w-0 -translate-x-1/2 rounded-full bg-gradient-to-r from-violet-400 to-cyan-400 transition-all duration-300 group-hover:w-5" />
              </a>
            ))}
          </nav>

          {/* Right Actions */}
          <div className="flex items-center gap-3">
            <a
              href="#contact"
              className="group hidden items-center gap-2 rounded-full border border-violet-400/30 bg-violet-400/[.07] px-5 py-2.5 text-xs font-semibold text-violet-200 transition-all duration-300 hover:-translate-y-0.5 hover:border-violet-400/60 hover:bg-violet-400/15 hover:shadow-lg hover:shadow-violet-500/10 sm:inline-flex"
            >
              Let's Talk
              <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
            </a>

            {/* Mobile Menu Button */}
            <button
              type="button"
              aria-label={menuOpen ? "Close menu" : "Open menu"}
              aria-expanded={menuOpen}
              onClick={() => setMenuOpen(!menuOpen)}
              className="flex h-10 w-10 items-center justify-center rounded-xl border border-white/10 bg-white/[.04] text-zinc-200 transition-all duration-300 hover:border-violet-400/40 hover:bg-violet-400/10 hover:text-white md:hidden"
            >
              {menuOpen ? <X size={20} /> : <Menu size={20} />}
            </button>
          </div>
        </div>

        {/* Mobile Navigation */}
        <div
          className={`grid overflow-hidden border-t border-white/[.06] bg-[#09090b]/95 transition-all duration-300 ease-in-out md:hidden ${menuOpen
              ? "grid-rows-[1fr] opacity-100"
              : "grid-rows-[0fr] border-transparent opacity-0"
            }`}
        >
          <div className="min-h-0 overflow-hidden">
            <nav className="section-shell flex flex-col gap-1 py-4">
              {nav.map((item, index) => (
                <a
                  key={item}
                  href={`#${item.toLowerCase()}`}
                  onClick={() => setMenuOpen(false)}
                  style={{
                    transitionDelay: menuOpen ? `${index * 40}ms` : "0ms",
                  }}
                  className={`flex items-center justify-between rounded-xl px-4 py-3 text-sm font-medium text-zinc-300 transition-all duration-300 hover:bg-violet-400/[.08] hover:text-violet-300 ${menuOpen
                      ? "translate-x-0 opacity-100"
                      : "-translate-x-3 opacity-0"
                    }`}
                >
                  {item}
                  <ArrowUpRight className="h-4 w-4 text-zinc-600" />
                </a>
              ))}

              <a
                href="#contact"
                onClick={() => setMenuOpen(false)}
                className="mt-3 flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-violet-600 to-violet-500 px-5 py-3 text-sm font-semibold text-white transition hover:from-violet-500 hover:to-cyan-500"
              >
                Let's Talk
                <ArrowUpRight size={16} />
              </a>
            </nav>
          </div>
        </div>
      </header>

      {/* ====================================== */}
      {/* HERO SECTION */}
      {/* ====================================== */}

      <section
        id="home"
        className="relative isolate scroll-mt-20 overflow-hidden"
      >
        <div className="pointer-events-none absolute inset-0 -z-10">
          <div className="absolute left-1/2 top-20 h-[350px] w-[350px] -translate-x-1/2 rounded-full bg-violet-600/15 blur-[120px] sm:h-[500px] sm:w-[500px]" />
          <div className="absolute -right-32 top-1/3 h-72 w-72 rounded-full bg-cyan-500/10 blur-[100px]" />
          <div className="absolute -left-32 bottom-0 h-72 w-72 rounded-full bg-purple-500/10 blur-[100px]" />
          <div className="grid-bg absolute inset-0 opacity-40" />
        </div>

        <div className="section-shell relative grid min-h-[calc(100svh-76px)] items-center gap-14 py-16 sm:py-20 lg:grid-cols-[1.15fr_.85fr] lg:gap-10 lg:py-24">
          {/* LEFT CONTENT */}
          <div className="relative z-10 min-w-0">
            {/* Availability */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="mb-7 inline-flex items-center gap-3 rounded-full border border-emerald-400/20 bg-emerald-400/[.06] px-4 py-2.5"
            >
              <span className="relative flex h-2.5 w-2.5">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-60" />
                <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-emerald-400" />
              </span>

              <span className="text-xs font-medium tracking-wide text-emerald-300">
                Available for opportunities
              </span>
            </motion.div>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.15 }}
              className="mb-4 text-xs font-bold tracking-[.35em] text-zinc-500 sm:text-sm"
            >
              HELLO, I'M
            </motion.p>

            {/* Animated Name */}
            <div className="mb-5" style={{ perspective: "1000px" }}>
              {["Jehad", "Hasan."].map((word, wordIndex) => (
                <div
                  key={word}
                  aria-label={word}
                  className="flex flex-nowrap overflow-visible text-[clamp(3.5rem,11vw,7rem)] font-black leading-[.98] tracking-[-.075em]"
                >
                  {Array.from(word).map((letter, index) => (
                    <motion.span
                      key={`${word}-${index}`}
                      aria-hidden="true"
                      initial={{
                        opacity: 0,
                        y: 70,
                        rotateX: -90,
                        filter: "blur(10px)",
                      }}
                      animate={{
                        opacity: 1,
                        y: 0,
                        rotateX: 0,
                        filter: "blur(0px)",
                      }}
                      transition={{
                        duration: 0.65,
                        delay:
                          0.45 + wordIndex * 0.45 + index * 0.075,
                        ease: [0.22, 1, 0.36, 1],
                      }}
                      className={
                        wordIndex === 0
                          ? "inline-block text-white"
                          : "inline-block bg-gradient-to-r from-violet-400 via-fuchsia-300 to-cyan-300 bg-clip-text text-transparent"
                      }
                    >
                      {letter}
                    </motion.span>
                  ))}
                </div>
              ))}
            </div>

            {/* Role */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 1.5 }}
              className="flex flex-wrap items-center gap-3"
            >
              <span className="h-px w-8 bg-violet-400" />
              <h1 className="text-lg font-semibold text-zinc-200 sm:text-2xl">
                Full Stack Developer
              </h1>
              <Sparkles className="h-5 w-5 text-violet-300" />
            </motion.div>

            {/* Description */}
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 1.7 }}
              className="mt-6 max-w-xl text-sm leading-7 text-zinc-400 sm:text-base sm:leading-8"
            >
              I build modern, responsive and scalable web applications
              with clean code and thoughtful user experiences.
              Turning ideas into powerful digital products using
              modern full-stack technologies.
            </motion.p>

            {/* Buttons */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 1.9 }}
              className="mt-8 flex w-full flex-col gap-3 min-[420px]:flex-row sm:mt-10"
            >
              <a href="#projects" className="w-full min-[420px]:w-auto">
                <Button className="h-12 w-full rounded-xl px-6">
                  Explore My Work
                  <ArrowUpRight className="ml-2 h-4 w-4" />
                </Button>
              </a>

              <a href="#contact" className="w-full min-[420px]:w-auto">
                <Button
                  variant="outline"
                  className="h-12 w-full rounded-xl border-white/15 bg-white/[.03] px-6 text-white hover:bg-white/10"
                >
                  Let's Connect
                  <ArrowRight className="ml-2 h-4 w-4" />
                </Button>
              </a>
            </motion.div>

            {/* Social Links */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.8, delay: 2.1 }}
              className="mt-9 flex flex-wrap items-center gap-5"
            >
              <a
                href="https://github.com/Jehadbhuiyan"
                target="_blank"
                rel="noreferrer"
                aria-label="GitHub"
                className="text-zinc-500 transition hover:-translate-y-1 hover:text-white"
              >
                <Github size={21} />
              </a>

              <a
                href="https://www.linkedin.com/"
                target="_blank"
                rel="noreferrer"
                aria-label="LinkedIn"
                className="text-zinc-500 transition hover:-translate-y-1 hover:text-white"
              >
                <Linkedin size={21} />
              </a>

              <a
                href="mailto:jehadhasan033@gmail.com"
                aria-label="Email"
                className="text-zinc-500 transition hover:-translate-y-1 hover:text-white"
              >
                <Mail size={21} />
              </a>

              <span className="hidden h-5 w-px bg-white/10 min-[420px]:block" />

              <span className="flex items-center gap-2 text-xs text-zinc-500">
                <MapPin size={14} className="text-violet-300" />
                Rangpur, Bangladesh
              </span>
            </motion.div>
          </div>

          {/* RIGHT PROFILE IMAGE */}
          <motion.div
            initial={{ opacity: 0, scale: 0.85, y: 35 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{
              duration: 1,
              delay: 0.8,
              ease: [0.22, 1, 0.36, 1],
            }}
            className="relative mx-auto w-full max-w-[350px] sm:max-w-[410px] lg:max-w-[440px]"
          >
            <div className="absolute -inset-6 rounded-full bg-gradient-to-br from-violet-500/25 via-purple-500/10 to-cyan-400/25 blur-[65px]" />

            <div className="absolute -inset-3 rotate-3 rounded-[2.5rem] border border-violet-400/20 transition-transform duration-700 hover:rotate-6" />

            <div className="group relative overflow-hidden rounded-[2rem] border border-white/10 bg-[#111116] p-2 shadow-2xl shadow-violet-950/30">
              <div className="relative aspect-[4/4.5] overflow-hidden rounded-[1.6rem] bg-gradient-to-br from-[#201735] via-[#11121c] to-[#10242b]">
                <Image
                  src="/images/jehadh.png"
                  alt="Jehad Hasan - Full Stack Developer"
                  fill
                  priority
                  sizes="(max-width: 768px) 90vw, 440px"
                  className="object-cover object-center transition-transform duration-700 group-hover:scale-105"
                />

                <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent" />

                <div className="absolute inset-x-0 bottom-0 p-6 sm:p-8">
                  <p className="text-2xl font-bold tracking-tight text-white sm:text-3xl">
                    Jehad Hasan
                  </p>

                  <p className="mt-2 text-xs font-semibold tracking-[.2em] text-violet-300">
                    FULL STACK DEVELOPER
                  </p>

                  <div className="mt-4 flex items-center gap-2">
                    <span className="h-2 w-2 rounded-full bg-emerald-400" />
                    <span className="text-xs text-zinc-300">
                      Available for opportunities
                    </span>
                  </div>
                </div>
              </div>
            </div>

            {/* Floating Developer Badge */}
            <motion.div
              animate={{ y: [0, -9, 0] }}
              transition={{
                duration: 3.5,
                repeat: Infinity,
                ease: "easeInOut",
              }}
              className="absolute -left-5 top-16 hidden items-center gap-3 rounded-2xl border border-white/10 bg-[#17151f]/95 p-3 shadow-xl backdrop-blur-xl sm:flex"
            >
              <div className="rounded-xl bg-violet-400/10 p-2">
                <Code2 size={19} className="text-violet-300" />
              </div>

              <div>
                <p className="text-xs font-bold text-white">Clean Code</p>
                <p className="mt-1 text-[10px] text-zinc-500">
                  Build with purpose
                </p>
              </div>
            </motion.div>

            {/* Floating Status */}
            <motion.div
              animate={{ y: [0, 8, 0] }}
              transition={{
                duration: 4,
                repeat: Infinity,
                ease: "easeInOut",
              }}
              className="absolute -right-3 bottom-24 hidden items-center gap-2 rounded-2xl border border-emerald-400/20 bg-[#111a18]/95 px-4 py-3 shadow-xl backdrop-blur-xl sm:flex"
            >
              <span className="h-2 w-2 rounded-full bg-emerald-400" />
              <span className="text-xs font-medium text-emerald-300">
                Open to work
              </span>
            </motion.div>
          </motion.div>
        </div>

        {/* Scroll Indicator */}
        <motion.a
          href="#about"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1, y: [0, 8, 0] }}
          transition={{
            opacity: { delay: 2.3 },
            y: { duration: 2, repeat: Infinity },
          }}
          className="mb-8 hidden flex-col items-center gap-2 text-zinc-600 md:flex"
        >
          <span className="text-[9px] font-semibold tracking-[.3em]">
            SCROLL TO EXPLORE
          </span>
          <ArrowDown size={16} />
        </motion.a>
      </section>

      {/* ====================================== */}
      {/* TECHNOLOGY MARQUEE */}
      {/* ====================================== */}

      <section className="relative overflow-hidden border-y border-white/[.08] bg-white/[.015] py-9">
        <div className="section-shell mb-7 flex items-center justify-between gap-3">
          <div>
            <p className="text-[10px] font-bold uppercase tracking-[.3em] text-violet-300">
              My Tech Stack
            </p>
            <h2 className="mt-2 text-sm font-semibold text-zinc-300 sm:text-base">
              Technologies I work with
            </h2>
          </div>

          <span className="flex items-center gap-2 text-[10px] text-zinc-500">
            <span className="h-2 w-2 animate-pulse rounded-full bg-emerald-400" />
            Always Learning
          </span>
        </div>

        {/* First Marquee */}
        <div className="group relative flex overflow-hidden">
          <div className="pointer-events-none absolute inset-y-0 left-0 z-10 w-12 bg-gradient-to-r from-[#09090b] to-transparent sm:w-28" />
          <div className="pointer-events-none absolute inset-y-0 right-0 z-10 w-12 bg-gradient-to-l from-[#09090b] to-transparent sm:w-28" />

          {[0, 1].map((copy) => (
            <div
              key={copy}
              aria-hidden={copy === 1}
              className="flex w-max shrink-0 animate-marquee items-center gap-3 pr-3 group-hover:[animation-play-state:paused]"
            >
              {technologies.map((tech) => (
                <div
                  key={`${copy}-${tech.name}`}
                  title={tech.name}
                  className="flex shrink-0 items-center gap-3 rounded-xl border border-white/[.08] bg-white/[.035] px-4 py-3 transition duration-300 hover:-translate-y-1 hover:border-violet-400/40 hover:bg-violet-400/[.08]"
                >
                  <svg
                    viewBox="0 0 24 24"
                    className="h-5 w-5 shrink-0 text-zinc-300 transition group-hover:text-white"
                    fill="currentColor"
                    aria-hidden="true"
                  >
                    <path d={tech.icon.path} />
                  </svg>

                  <span className="whitespace-nowrap text-xs font-semibold text-zinc-300">
                    {tech.name}
                  </span>
                </div>
              ))}
            </div>
          ))}
        </div>

        {/* Second Marquee */}
        <div className="group relative mt-4 flex overflow-hidden">
          <div className="pointer-events-none absolute inset-y-0 left-0 z-10 w-12 bg-gradient-to-r from-[#09090b] to-transparent sm:w-28" />
          <div className="pointer-events-none absolute inset-y-0 right-0 z-10 w-12 bg-gradient-to-l from-[#09090b] to-transparent sm:w-28" />

          {[0, 1].map((copy) => (
            <div
              key={copy}
              aria-hidden={copy === 1}
              className="flex w-max shrink-0 animate-marquee-reverse items-center gap-3 pr-3 group-hover:[animation-play-state:paused]"
            >
              {[
                { name: "GitHub", icon: siGithub },
                { name: "Git", icon: siGit },
                { name: "Postman", icon: siPostman },
                { name: "Vercel", icon: siVercel },
                { name: "Node.js", icon: siNodedotjs },
                { name: "MongoDB", icon: siMongodb },
                { name: "React.js", icon: siReact },
                { name: "TypeScript", icon: siTypescript },
                { name: "Next.js", icon: siNextdotjs },
              ].map((tech) => (
                <div
                  key={`${copy}-${tech.name}`}
                  className="flex shrink-0 items-center gap-3 rounded-xl border border-white/[.08] bg-white/[.025] px-4 py-3 transition duration-300 hover:-translate-y-1 hover:border-cyan-400/40 hover:bg-cyan-400/[.06]"
                >
                  <svg
                    viewBox="0 0 24 24"
                    className="h-5 w-5 shrink-0 text-zinc-300"
                    fill="currentColor"
                    aria-hidden="true"
                  >
                    <path d={tech.icon.path} />
                  </svg>

                  <span className="whitespace-nowrap text-xs font-semibold text-zinc-400">
                    {tech.name}
                  </span>
                </div>
              ))}
            </div>
          ))}
        </div>
      </section>

      {/* ====================================== */}
      {/* ABOUT SECTION */}
      {/* ====================================== */}

      <section
        id="about"
        className="section-shell scroll-mt-28 py-24 sm:py-32"
      >
        <SectionHeading
          eyebrow="Get to know me"
          title="More than just writing code."
          detail="I turn ideas into meaningful digital experiences through thoughtful design, modern technologies, and reliable development."
        />

        <div className="grid gap-5 lg:grid-cols-12">
          {/* Left Introduction */}
          <motion.div
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="card-shine relative overflow-hidden rounded-3xl border border-white/10 bg-white/[.035] p-6 sm:p-9 lg:col-span-7"
          >
            <div className="absolute -right-20 -top-20 h-64 w-64 rounded-full bg-violet-500/10 blur-3xl" />

            <div className="relative">
              <div className="mb-7 flex items-center gap-3">
                <div className="flex h-11 w-11 items-center justify-center rounded-2xl border border-violet-400/20 bg-violet-400/10">
                  <Sparkles className="h-5 w-5 text-violet-300" />
                </div>

                <div>
                  <p className="text-sm font-semibold text-white">
                    Hello, I'm Jehad
                  </p>
                  <p className="text-xs text-zinc-500">
                    Full Stack Developer
                  </p>
                </div>
              </div>

              <h3 className="max-w-xl text-2xl font-bold leading-tight tracking-tight text-white sm:text-3xl">
                I love building things that make a
                <span className="bg-gradient-to-r from-violet-300 to-cyan-300 bg-clip-text text-transparent">
                  {" "}difference.
                </span>
              </h3>

              <p className="mt-6 text-sm leading-8 text-zinc-400 sm:text-base">
                I'm a passionate Full Stack Developer focused on
                building modern, responsive, and user-friendly web
                applications. I enjoy working across the entire
                development process — from crafting beautiful
                interfaces to developing APIs and managing databases.
              </p>

              <p className="mt-4 text-sm leading-8 text-zinc-400 sm:text-base">
                I believe in learning by building real-world projects,
                solving practical problems, and continuously improving
                my skills. My goal is to create digital products that
                are not only visually appealing but also reliable
                and scalable.
              </p>

              <div className="mt-8 flex flex-wrap gap-2">
                {[
                  "Frontend Development",
                  "Backend Development",
                  "Database Design",
                  "Problem Solving",
                ].map((item) => (
                  <span
                    key={item}
                    className="rounded-full border border-white/10 bg-white/[.04] px-3.5 py-2 text-xs font-medium text-zinc-300 transition hover:border-violet-400/40 hover:bg-violet-400/10 hover:text-violet-200"
                  >
                    {item}
                  </span>
                ))}
              </div>

              <div className="mt-9 flex flex-wrap items-center gap-3 border-t border-white/10 pt-6">
                <div className="flex -space-x-2">
                  <div className="flex h-9 w-9 items-center justify-center rounded-full border-2 border-[#111116] bg-violet-500/20">
                    <Code2 className="h-4 w-4 text-violet-300" />
                  </div>

                  <div className="flex h-9 w-9 items-center justify-center rounded-full border-2 border-[#111116] bg-cyan-500/20">
                    <Database className="h-4 w-4 text-cyan-300" />
                  </div>

                  <div className="flex h-9 w-9 items-center justify-center rounded-full border-2 border-[#111116] bg-emerald-500/20">
                    <Rocket className="h-4 w-4 text-emerald-300" />
                  </div>
                </div>

                <p className="text-xs leading-6 text-zinc-400">
                  Designing, developing & continuously learning.
                </p>
              </div>
            </div>
          </motion.div>

          {/* Right Developer Card */}
          <motion.div
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            transition={{ delay: 0.15 }}
            className="relative overflow-hidden rounded-3xl border border-violet-400/20 bg-gradient-to-br from-violet-500/[.12] via-[#14141c] to-cyan-500/[.08] p-5 sm:p-7 lg:col-span-5"
          >
            <div className="absolute -bottom-20 -right-20 h-56 w-56 rounded-full bg-cyan-500/10 blur-3xl" />

            <div className="relative">
              <div className="flex items-center justify-between border-b border-white/10 pb-4">
                <div className="flex items-center gap-2">
                  <Terminal className="h-5 w-5 text-violet-300" />
                  <span className="font-mono text-xs text-zinc-300">
                    developer.ts
                  </span>
                </div>

                <div className="flex gap-1.5">
                  <span className="h-2.5 w-2.5 rounded-full bg-red-400/80" />
                  <span className="h-2.5 w-2.5 rounded-full bg-yellow-400/80" />
                  <span className="h-2.5 w-2.5 rounded-full bg-green-400/80" />
                </div>
              </div>

              {/* Code Content */}
              <div className="mt-6 overflow-x-auto font-mono text-xs leading-8 sm:text-sm">
                <p className="text-zinc-500">
                  {"// A little about me"}
                </p>

                <p>
                  <span className="text-violet-300">const</span>{" "}
                  <span className="text-cyan-300">developer</span> = {"{"}
                </p>

                <div className="pl-4 sm:pl-5">
                  <p>
                    <span className="text-sky-300">name</span>:{" "}
                    <span className="text-emerald-300">"Jehad Bhuiyan"</span>,
                  </p>

                  <p>
                    <span className="text-sky-300">role</span>:{" "}
                    <span className="text-emerald-300">"Full Stack Developer"</span>,
                  </p>

                  <p>
                    <span className="text-sky-300">frontend</span>:{" "}
                    <span className="text-emerald-300">"React & Next.js"</span>,
                  </p>

                  <p>
                    <span className="text-sky-300">backend</span>:{" "}
                    <span className="text-emerald-300">"Node.js & APIs"</span>,
                  </p>

                  <p>
                    <span className="text-sky-300">database</span>:{" "}
                    <span className="text-emerald-300">"MongoDB"</span>,
                  </p>

                  <p>
                    <span className="text-sky-300">passion</span>:{" "}
                    <span className="text-emerald-300">"Building products"</span>,
                  </p>

                  <p>
                    <span className="text-sky-300">mindset</span>:{" "}
                    <span className="text-emerald-300">"Always learning"</span>
                  </p>
                </div>

                <p>{"};"}</p>

                <p className="mt-5 text-zinc-500">
                  {"// Always improving..."}
                </p>

                <p>
                  <span className="text-violet-300">while</span>{" "}
                  (<span className="text-orange-300">true</span>) {"{"}
                </p>

                <p className="pl-4 text-emerald-300">learn();</p>
                <p className="pl-4 text-emerald-300">build();</p>
                <p className="pl-4 text-emerald-300">improve();</p>
                <p>{"}"}</p>
              </div>

              <div className="mt-7 flex items-center justify-between rounded-2xl border border-white/10 bg-black/20 p-4">
                <div>
                  <p className="text-xs font-semibold text-white">
                    Developer mindset
                  </p>
                  <p className="mt-1 text-[11px] text-zinc-500">
                    Build. Learn. Improve.
                  </p>
                </div>

                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-violet-400/10">
                  <Lightbulb className="h-5 w-5 text-violet-300" />
                </div>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Feature Cards */}
        <div className="mt-5 grid gap-4 sm:grid-cols-3">
          {[
            {
              number: "01",
              title: "Frontend",
              description:
                "Creating clean, responsive and interactive user interfaces.",
              icon: Code2,
              color: "text-violet-300",
              bg: "bg-violet-400/10",
            },
            {
              number: "02",
              title: "Backend",
              description:
                "Building APIs, authentication and application logic.",
              icon: Database,
              color: "text-cyan-300",
              bg: "bg-cyan-400/10",
            },
            {
              number: "03",
              title: "Growth",
              description:
                "Learning new technologies and improving through projects.",
              icon: Rocket,
              color: "text-emerald-300",
              bg: "bg-emerald-400/10",
            },
          ].map((item) => {
            const Icon = item.icon;

            return (
              <motion.div
                key={item.number}
                whileHover={{ y: -5 }}
                className="group rounded-2xl border border-white/10 bg-white/[.025] p-5 transition-colors hover:border-white/20 hover:bg-white/[.045]"
              >
                <div className="flex items-center justify-between">
                  <div
                    className={`flex h-11 w-11 items-center justify-center rounded-xl ${item.bg}`}
                  >
                    <Icon className={`h-5 w-5 ${item.color}`} />
                  </div>

                  <span className="font-mono text-xs text-zinc-600">
                    {item.number}
                  </span>
                </div>

                <h4 className="mt-5 font-semibold text-white">
                  {item.title}
                </h4>

                <p className="mt-2 text-xs leading-6 text-zinc-500">
                  {item.description}
                </p>
              </motion.div>
            );
          })}
        </div>
      </section>

      {/* ====================================== */}
      {/* SKILLS SECTION */}
      {/* ====================================== */}

      <section
        id="skills"
        className="relative scroll-mt-28 overflow-hidden border-y border-white/[.06] bg-white/[.015] py-20 sm:py-28 lg:py-32"
      >
        <div className="section-shell">
          <SectionHeading
            eyebrow="My technical toolkit"
            title="Technologies I work with."
            detail="A collection of technologies and tools I use to build modern, responsive and full-stack web applications."
          />

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:gap-5">
            {skills.map((group, i) => {
              const CategoryIcon = group.icon;

              return (
                <motion.div
                  key={group.title}
                  variants={fadeUp}
                  initial="hidden"
                  whileInView="visible"
                  viewport={{ once: true, amount: 0.15 }}
                  transition={{ delay: i * 0.08 }}
                  className="card-shine group relative overflow-hidden rounded-3xl border border-white/10 bg-[#111114] p-5 transition-all duration-300 hover:border-violet-400/30 sm:p-7"
                >
                  <div className="pointer-events-none absolute -right-16 -top-16 h-40 w-40 rounded-full bg-violet-500/[.06] blur-3xl transition duration-500 group-hover:bg-violet-500/[.12]" />

                  <div className="relative mb-6 flex items-center gap-3">
                    <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl border border-violet-400/20 bg-violet-400/10">
                      <CategoryIcon className="h-5 w-5 text-violet-300" />
                    </div>

                    <div>
                      <h3 className="text-sm font-semibold text-white sm:text-base">
                        {group.title}
                      </h3>

                      <p className="mt-1 text-[11px] text-zinc-500">
                        {group.items.length} technologies
                      </p>
                    </div>

                    <span className="ml-auto font-mono text-xs text-zinc-600">
                      0{i + 1}
                    </span>
                  </div>

                  <div className="relative grid grid-cols-2 gap-2.5 sm:grid-cols-3">
                    {group.items.map((item) => {
                      const TechIcon = item.icon;

                      return (
                        <div
                          key={item.name}
                          className="group/tech flex min-w-0 items-center gap-2.5 rounded-xl border border-white/[.07] bg-white/[.025] px-3 py-3 transition-all duration-300 hover:-translate-y-1 hover:border-white/20 hover:bg-white/[.06] sm:gap-3 sm:px-3.5"
                        >
                          <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-white/[.04] transition-transform duration-300 group-hover/tech:scale-110">
                            <TechIcon
                              className="h-[18px] w-[18px]"
                              style={{ color: item.color }}
                            />
                          </div>

                          <span className="truncate text-[11px] font-medium text-zinc-300 transition-colors group-hover/tech:text-white sm:text-xs">
                            {item.name}
                          </span>
                        </div>
                      );
                    })}
                  </div>
                </motion.div>
              );
            })}
          </div>

          {/* Bottom Note */}
          <motion.div
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="mt-6 flex flex-col items-center justify-center gap-2 rounded-2xl border border-white/[.07] bg-white/[.02] px-5 py-5 text-center sm:flex-row sm:gap-3"
          >
            <span className="flex h-8 w-8 items-center justify-center rounded-full bg-emerald-400/10">
              <Code2 className="h-4 w-4 text-emerald-300" />
            </span>

            <p className="text-xs leading-6 text-zinc-400 sm:text-sm">
              Always exploring new technologies and improving my development skills.
            </p>
          </motion.div>
        </div>
      </section>

      {/* ====================================== */}
      {/* PROJECTS SECTION */}
      {/* ====================================== */}

      <section
        id="projects"
        className="section-shell scroll-mt-28 py-20 sm:py-28"
      >
        <SectionHeading
          eyebrow="Selected work"
          title="Projects I've built."
          detail="A selection of practical projects where I explored product ideas, solved real problems and worked across the stack."
        />

        <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
          {projects.map((project, i) => (
            <motion.article
              key={project.name}
              initial={{ opacity: 0, y: 25 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.1 }}
              transition={{ duration: 0.5, delay: i * 0.08 }}
              className="group flex min-w-0 flex-col overflow-hidden rounded-2xl border border-white/10 bg-[#111114] transition duration-300 hover:-translate-y-1 hover:border-violet-400/30 hover:shadow-xl hover:shadow-violet-950/10"
            >
              {/* Project Image */}
              <div className="relative aspect-[16/10] w-full overflow-hidden bg-gradient-to-br from-violet-950/60 via-[#171720] to-cyan-950/40">
                {project.image ? (
                  <Image
                    src={project.image}
                    alt={`${project.name} project screenshot`}
                    fill
                    sizes="(max-width: 768px) 100vw, (max-width: 1280px) 50vw, 33vw"
                    className="object-cover transition duration-700 group-hover:scale-105"
                  />
                ) : (
                  <div className="flex h-full flex-col items-center justify-center">
                    <div className="mb-3 flex h-12 w-12 items-center justify-center rounded-xl border border-white/15 bg-white/5">
                      <Globe2 className="h-6 w-6 text-cyan-200" />
                    </div>

                    <p className="text-xs font-bold tracking-[.15em] text-zinc-300">
                      {project.imageLabel}
                    </p>
                  </div>
                )}

                <span className="absolute left-3 top-3 rounded-full border border-white/20 bg-black/60 px-2.5 py-1 text-[10px] font-semibold text-white backdrop-blur">
                  {project.number} / 03
                </span>
              </div>

              {/* Project Details */}
              <div className="flex flex-1 flex-col p-4 sm:p-5">
                <p className="text-[10px] font-semibold uppercase tracking-[.18em] text-violet-300">
                  {project.type}
                </p>

                <h3 className="mt-2 text-xl font-semibold tracking-tight text-white">
                  {project.name}
                </h3>

                <p className="mt-3 line-clamp-3 text-xs leading-6 text-zinc-400 sm:text-sm">
                  {project.description}
                </p>

                {/* Technologies */}
                <div className="mt-4 flex flex-wrap gap-1.5">
                  {project.tags.map((tag) => (
                    <span
                      key={tag}
                      className="rounded-full border border-white/10 bg-white/[.04] px-2.5 py-1 text-[10px] text-zinc-300"
                    >
                      {tag}
                    </span>
                  ))}
                </div>

                {/* Action Buttons */}
                <div className="mt-auto flex flex-wrap items-center gap-2 pt-6">
                  <a
                    href={project.live}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <Button size="sm" className="h-8 gap-1.5 px-3 text-xs">
                      Live Demo
                      <ExternalLink className="h-3 w-3" />
                    </Button>
                  </a>

                  <a
                    href={project.client}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <Button
                      size="sm"
                      variant="outline"
                      className="h-8 gap-1.5 px-3 text-xs"
                    >
                      <Github className="h-3 w-3" />
                      Client
                    </Button>
                  </a>

                  {project.server && (
                    <a
                      href={project.server}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      <Button
                        size="sm"
                        variant="ghost"
                        className="h-8 gap-1.5 px-2 text-xs"
                      >
                        Server
                        <ArrowUpRight className="h-3 w-3" />
                      </Button>
                    </a>
                  )}
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </section>

      {/* ====================================== */}
      {/* JOURNEY SECTION */}
      {/* ====================================== */}

      <section
        id="journey"
        className="relative overflow-hidden border-y border-white/[.06] bg-white/[.015] py-20 sm:py-28"
      >
        <div className="section-shell">
          <SectionHeading
            eyebrow="My journey"
            title="The journey behind the code."
            detail="Every project, challenge and learning experience has helped me grow as a developer. Here's a glimpse of my journey so far."
          />

          <div className="grid gap-5 lg:grid-cols-12">
            {/* Learning Timeline */}
            <motion.div
              initial={{ opacity: 0, y: 25 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="relative overflow-hidden rounded-3xl border border-white/10 bg-[#111114] p-6 sm:p-8 lg:col-span-7"
            >
              <div className="absolute -right-20 -top-20 h-56 w-56 rounded-full bg-violet-500/10 blur-3xl" />

              <div className="relative">
                <div className="mb-8 flex items-center gap-3">
                  <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-violet-400/10 text-violet-300">
                    <Layers3 className="h-5 w-5" />
                  </div>

                  <div>
                    <h3 className="font-semibold text-white">
                      Learning journey
                    </h3>
                    <p className="text-xs text-zinc-500">
                      Growing through practice and experience
                    </p>
                  </div>
                </div>

                <div className="relative space-y-8 pl-7">
                  <div className="absolute bottom-2 left-[7px] top-2 w-px bg-gradient-to-b from-violet-400 via-cyan-400 to-emerald-400" />

                  {/* Step 01 */}
                  <div className="relative">
                    <div className="absolute -left-7 top-1 flex h-4 w-4 items-center justify-center rounded-full border-2 border-violet-400 bg-[#111114]">
                      <div className="h-1.5 w-1.5 rounded-full bg-violet-300" />
                    </div>

                    <p className="text-[10px] font-semibold uppercase tracking-[.18em] text-violet-300">
                      Foundation
                    </p>

                    <h4 className="mt-2 text-base font-semibold text-white">
                      Started with Web Development
                    </h4>

                    <p className="mt-2 text-sm leading-7 text-zinc-400">
                      Built a foundation in HTML, CSS and JavaScript,
                      learning how websites work and how to create
                      responsive user interfaces.
                    </p>

                    <div className="mt-3 flex flex-wrap gap-2">
                      {["HTML", "CSS", "JavaScript"].map((item) => (
                        <span
                          key={item}
                          className="rounded-full bg-white/[.05] px-3 py-1 text-[10px] text-zinc-400"
                        >
                          {item}
                        </span>
                      ))}
                    </div>
                  </div>

                  {/* Step 02 */}
                  <div className="relative">
                    <div className="absolute -left-7 top-1 flex h-4 w-4 items-center justify-center rounded-full border-2 border-cyan-400 bg-[#111114]">
                      <div className="h-1.5 w-1.5 rounded-full bg-cyan-300" />
                    </div>

                    <p className="text-[10px] font-semibold uppercase tracking-[.18em] text-cyan-300">
                      Frontend Development
                    </p>

                    <h4 className="mt-2 text-base font-semibold text-white">
                      Exploring Modern Frontend
                    </h4>

                    <p className="mt-2 text-sm leading-7 text-zinc-400">
                      Expanded into React, Next.js and TypeScript,
                      focusing on reusable components, responsive
                      layouts and modern application architecture.
                    </p>

                    <div className="mt-3 flex flex-wrap gap-2">
                      {[
                        "React",
                        "Next.js",
                        "TypeScript",
                        "Tailwind CSS",
                      ].map((item) => (
                        <span
                          key={item}
                          className="rounded-full bg-white/[.05] px-3 py-1 text-[10px] text-zinc-400"
                        >
                          {item}
                        </span>
                      ))}
                    </div>
                  </div>

                  {/* Step 03 */}
                  <div className="relative">
                    <div className="absolute -left-7 top-1 flex h-4 w-4 items-center justify-center rounded-full border-2 border-emerald-400 bg-[#111114]">
                      <div className="h-1.5 w-1.5 rounded-full bg-emerald-300" />
                    </div>

                    <p className="text-[10px] font-semibold uppercase tracking-[.18em] text-emerald-300">
                      Full Stack Development
                    </p>

                    <h4 className="mt-2 text-base font-semibold text-white">
                      Building Complete Applications
                    </h4>

                    <p className="mt-2 text-sm leading-7 text-zinc-400">
                      Started building full-stack applications by
                      connecting backend APIs, MongoDB databases,
                      authentication and payment integrations.
                    </p>

                    <div className="mt-3 flex flex-wrap gap-2">
                      {[
                        "Node.js",
                        "MongoDB",
                        "Better Auth",
                        "Stripe",
                      ].map((item) => (
                        <span
                          key={item}
                          className="rounded-full bg-white/[.05] px-3 py-1 text-[10px] text-zinc-400"
                        >
                          {item}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>

            {/* Right Side */}
            <div className="flex flex-col gap-5 lg:col-span-5">
              {/* Education Card */}
              <motion.div
                initial={{ opacity: 0, y: 25 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.1 }}
                className="group rounded-3xl border border-cyan-400/20 bg-gradient-to-br from-cyan-500/[.08] to-[#111114] p-6 transition hover:border-cyan-400/40 sm:p-7"
              >
                <div className="flex items-center justify-between">
                  <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-cyan-400/10 text-cyan-300">
                    <GraduationCap className="h-5 w-5" />
                  </div>

                  <span className="rounded-full border border-emerald-400/20 bg-emerald-400/10 px-3 py-1 text-[10px] text-emerald-300">
                    Currently Studying
                  </span>
                </div>

                <p className="mt-6 text-xs font-medium uppercase tracking-[.16em] text-cyan-300">
                  Education
                </p>

                <h3 className="mt-2 text-xl font-semibold text-white">
                  Diploma in Engineering
                </h3>

                <p className="mt-2 text-sm leading-7 text-zinc-400">
                  Currently pursuing a Diploma in Engineering
                  in Computer Science & Technology (CST),
                  developing technical knowledge and practical
                  skills in computing and software development.
                </p>

                <div className="mt-5 space-y-3 border-t border-white/10 pt-5">
                  <div>
                    <p className="text-[10px] uppercase tracking-wider text-zinc-500">
                      Department
                    </p>
                    <p className="mt-1 text-sm font-medium text-zinc-300">
                      Computer Science & Technology
                    </p>
                  </div>

                  <div>
                    <p className="text-[10px] uppercase tracking-wider text-zinc-500">
                      Institute
                    </p>
                    <p className="mt-1 text-sm font-medium text-zinc-300">
                      Image Polytechnic Institute, Rangpur
                    </p>
                  </div>

                  <div>
                    <p className="text-[10px] uppercase tracking-wider text-zinc-500">
                      Study Status
                    </p>
                    <p className="mt-1 text-sm font-medium text-zinc-300">
                      Diploma Student
                    </p>
                  </div>
                </div>
              </motion.div>

              {/* Practical Experience */}
              <motion.div
                initial={{ opacity: 0, y: 25 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.2 }}
                className="group rounded-3xl border border-violet-400/20 bg-gradient-to-br from-violet-500/[.12] to-[#111114] p-6 transition hover:border-violet-400/40 sm:p-7"
              >
                <div className="flex items-center justify-between">
                  <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-violet-400/10 text-violet-300">
                    <BriefcaseBusiness className="h-5 w-5" />
                  </div>

                  <span className="rounded-full border border-violet-400/20 bg-violet-400/10 px-3 py-1 text-[10px] text-violet-300">
                    Project Experience
                  </span>
                </div>

                <h3 className="mt-6 text-lg font-semibold text-white">
                  Learning by Building
                </h3>

                <p className="mt-2 text-sm leading-7 text-zinc-400">
                  Developing practical skills through real-world
                  projects, implementing features, solving technical
                  challenges and improving development workflows.
                </p>

                <div className="mt-5 flex items-center gap-2 text-xs text-violet-200">
                  <Code2 className="h-4 w-4" />
                  Hands-on project development
                </div>
              </motion.div>
            </div>
          </div>

          {/* Bottom Highlight */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="mt-5 flex flex-col gap-4 rounded-2xl border border-white/10 bg-white/[.025] p-5 sm:flex-row sm:items-center sm:justify-between sm:p-6"
          >
            <div className="flex items-center gap-3">
              <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-emerald-400/10 text-emerald-300">
                <Rocket className="h-5 w-5" />
              </div>

              <div>
                <h3 className="text-sm font-semibold text-white">
                  What's next?
                </h3>
                <p className="mt-1 text-xs leading-6 text-zinc-500">
                  Keep learning, building and creating better digital products.
                </p>
              </div>
            </div>

            <span className="w-fit rounded-full border border-emerald-400/20 bg-emerald-400/10 px-4 py-2 text-xs font-medium text-emerald-300">
              Always improving
            </span>
          </motion.div>
        </div>
      </section>

      {/* ====================================== */}
      {/* RESUME SECTION */}
      {/* ====================================== */}

      <section
        id="resume"
        className="section-shell scroll-mt-28 py-20 sm:py-28"
      >
        <motion.div
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="group relative overflow-hidden rounded-[2rem] border border-violet-400/20 bg-[#111114]"
        >
          {/* Background Effects */}
          <div className="absolute inset-0 bg-gradient-to-br from-violet-500/[.13] via-transparent to-cyan-500/[.10]" />

          <div className="absolute -right-20 -top-32 h-80 w-80 rounded-full bg-violet-500/15 blur-[100px] transition duration-700 group-hover:bg-violet-500/25" />

          <div className="absolute -bottom-32 -left-20 h-72 w-72 rounded-full bg-cyan-500/10 blur-[100px]" />

          {/* Decorative Grid */}
          <div
            className="absolute inset-0 opacity-[.035]"
            style={{
              backgroundImage:
                "linear-gradient(rgba(255,255,255,.5) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,.5) 1px, transparent 1px)",
              backgroundSize: "35px 35px",
            }}
          />

          {/* Main Content */}
          <div className="relative p-6 sm:p-10 lg:p-14">
            {/* Badge */}
            <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-violet-400/20 bg-violet-400/10 px-3 py-1.5">
              <Sparkles className="h-3.5 w-3.5 text-violet-300" />

              <span className="text-[10px] font-bold uppercase tracking-[.2em] text-violet-200">
                Professional Profile
              </span>
            </div>

            {/* Heading */}
            <h2 className="max-w-2xl text-3xl font-bold leading-tight tracking-tight text-white sm:text-4xl lg:text-5xl">
              A little more about{" "}
              <span className="bg-gradient-to-r from-violet-300 via-fuchsia-300 to-cyan-300 bg-clip-text text-transparent">
                my journey.
              </span>
            </h2>

            {/* Description */}
            <p className="mt-5 max-w-xl text-sm leading-7 text-zinc-400 sm:text-base">
              Explore my resume to learn more about my technical
              skills, education, project experience and the journey
              I'm building as a Full-Stack Developer.
            </p>

            {/* Resume Details */}
            <div className="mt-7 flex flex-wrap gap-3">
              <div className="flex items-center gap-2 rounded-xl border border-white/10 bg-white/[.04] px-3 py-2.5">
                <Code2 className="h-4 w-4 text-violet-300" />

                <span className="text-xs text-zinc-300">
                  Full-Stack Developer
                </span>
              </div>

              <div className="flex items-center gap-2 rounded-xl border border-white/10 bg-white/[.04] px-3 py-2.5">
                <GraduationCap className="h-4 w-4 text-cyan-300" />

                <span className="text-xs text-zinc-300">
                  Diploma in CST
                </span>
              </div>
            </div>

            {/* FIXED DOWNLOAD BUTTON */}
            <div className="mt-9">
              <a
                href="/resume.pdf"
                download="Jehad-Bhuiyan-Resume.pdf"
                className="group/btn relative inline-flex h-12 items-center justify-center overflow-hidden rounded-xl bg-gradient-to-r from-violet-600 to-violet-500 px-7 text-sm font-semibold text-white shadow-lg shadow-violet-500/20 transition-all duration-300 hover:-translate-y-1 hover:from-violet-500 hover:to-cyan-500 hover:shadow-xl hover:shadow-violet-500/30"
              >
                <Download className="mr-2 h-4 w-4 transition-transform duration-300 group-hover/btn:translate-y-0.5" />

                Download My Resume

                <ArrowDownRight className="ml-3 h-4 w-4 transition-transform duration-300 group-hover/btn:translate-x-1 group-hover/btn:translate-y-1" />
              </a>
            </div>

            {/* PDF Info */}
            <p className="mt-4 flex items-center gap-2 text-[11px] text-zinc-500">
              <span className="h-1.5 w-1.5 rounded-full bg-emerald-400 shadow-[0_0_8px_rgba(52,211,153,0.7)]" />
              Ready to download
            </p>
          </div>
        </motion.div>
      </section>

      {/* ====================================== */}
      {/* CONTACT SECTION */}
      {/* ====================================== */}

      <section
        id="contact"
        className="relative scroll-mt-28 overflow-hidden border-t border-white/[.07] py-24 sm:py-32"
      >
        {/* Background Effects */}
        <div className="pointer-events-none absolute -left-40 top-20 h-80 w-80 rounded-full bg-violet-500/[.08] blur-[120px]" />
        <div className="pointer-events-none absolute -right-40 bottom-0 h-80 w-80 rounded-full bg-cyan-500/[.07] blur-[120px]" />

        <div className="section-shell relative">
          <div className="grid gap-14 lg:grid-cols-[1fr_.85fr] lg:items-center">
            {/* Left Content */}
            <div>
              <SectionHeading
                eyebrow="Get in touch"
                title="Let's build something meaningful."
                detail="Have a project in mind, a collaboration idea, or an opportunity? I'm always open to discussing new projects and connecting with people."
              />

              {/* Email Contact */}
              <div className="mt-9">
                <p className="mb-3 text-xs font-semibold uppercase tracking-[.2em] text-zinc-500">
                  Drop me an email
                </p>

                <a
                  href="mailto:jehadhasan033@gmail.com"
                  className="group inline-flex flex-wrap items-center gap-3 text-lg font-semibold text-white transition hover:text-violet-300 sm:text-2xl"
                >
                  <span className="flex h-11 w-11 items-center justify-center rounded-xl border border-violet-400/20 bg-violet-400/10">
                    <Mail className="h-5 w-5 text-violet-300" />
                  </span>

                  <span className="break-all">
                    jehadhasan033@gmail.com
                  </span>

                  <ArrowUpRight className="h-5 w-5 shrink-0 transition-transform duration-300 group-hover:-translate-y-1 group-hover:translate-x-1" />
                </a>
              </div>

              {/* Location & Availability */}
              <div className="mt-8 flex flex-wrap gap-4">
                <div className="flex items-center gap-2.5 rounded-xl border border-white/10 bg-white/[.03] px-4 py-3">
                  <MapPin className="h-4 w-4 text-violet-300" />
                  <span className="text-sm text-zinc-400">
                    Rangpur, Bangladesh
                  </span>
                </div>

                <div className="flex items-center gap-2.5 rounded-xl border border-emerald-400/15 bg-emerald-400/[.05] px-4 py-3">
                  <span className="relative flex h-2 w-2">
                    <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-50" />
                    <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-400" />
                  </span>

                  <span className="text-sm text-emerald-300">
                    Open to opportunities
                  </span>
                </div>
              </div>
            </div>

            {/* Right Social Links */}
            <div className="relative">
              <div className="mb-5">
                <p className="text-xs font-bold uppercase tracking-[.22em] text-violet-300">
                  Let's connect
                </p>

                <h3 className="mt-2 text-2xl font-bold tracking-tight text-white">
                  Find me online.
                </h3>

                <p className="mt-2 text-sm leading-6 text-zinc-500">
                  Follow my work, explore my projects, or connect with me professionally.
                </p>
              </div>

              <div className="grid gap-3">
                {/* GitHub */}
                <a
                  href="https://github.com/Jehadbhuiyan"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex items-center justify-between rounded-2xl border border-white/10 bg-[#111114] p-5 transition-all duration-300 hover:-translate-y-1 hover:border-violet-400/40 hover:bg-violet-400/[.05]"
                >
                  <div className="flex items-center gap-4">
                    <div className="flex h-12 w-12 items-center justify-center rounded-xl border border-white/10 bg-white/[.05] transition group-hover:border-violet-400/30 group-hover:bg-violet-400/10">
                      <Github className="h-6 w-6 text-zinc-300 transition group-hover:text-violet-300" />
                    </div>

                    <div>
                      <p className="font-semibold text-white">GitHub</p>
                      <p className="mt-1 text-xs text-zinc-500">
                        Explore my projects and code
                      </p>
                    </div>
                  </div>

                  <ArrowUpRight className="h-5 w-5 text-zinc-500 transition group-hover:-translate-y-1 group-hover:translate-x-1 group-hover:text-violet-300" />
                </a>

                {/* LinkedIn */}
                <a
                  href="https://www.linkedin.com/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex items-center justify-between rounded-2xl border border-white/10 bg-[#111114] p-5 transition-all duration-300 hover:-translate-y-1 hover:border-blue-400/40 hover:bg-blue-400/[.05]"
                >
                  <div className="flex items-center gap-4">
                    <div className="flex h-12 w-12 items-center justify-center rounded-xl border border-white/10 bg-white/[.05] transition group-hover:border-blue-400/30 group-hover:bg-blue-400/10">
                      <Linkedin className="h-6 w-6 text-zinc-300 transition group-hover:text-blue-400" />
                    </div>

                    <div>
                      <p className="font-semibold text-white">LinkedIn</p>
                      <p className="mt-1 text-xs text-zinc-500">
                        Let's connect professionally
                      </p>
                    </div>
                  </div>

                  <ArrowUpRight className="h-5 w-5 text-zinc-500 transition group-hover:-translate-y-1 group-hover:translate-x-1 group-hover:text-blue-400" />
                </a>

                {/* Email */}
                <a
                  href="mailto:jehadhasan033@gmail.com"
                  className="group flex items-center justify-between rounded-2xl border border-white/10 bg-[#111114] p-5 transition-all duration-300 hover:-translate-y-1 hover:border-rose-400/40 hover:bg-rose-400/[.05]"
                >
                  <div className="flex items-center gap-4">
                    <div className="flex h-12 w-12 items-center justify-center rounded-xl border border-white/10 bg-white/[.05] transition group-hover:border-rose-400/30 group-hover:bg-rose-400/10">
                      <Mail className="h-6 w-6 text-zinc-300 transition group-hover:text-rose-400" />
                    </div>

                    <div>
                      <p className="font-semibold text-white">Email</p>
                      <p className="mt-1 text-xs text-zinc-500">
                        Send me a direct message
                      </p>
                    </div>
                  </div>

                  <ArrowUpRight className="h-5 w-5 text-zinc-500 transition group-hover:-translate-y-1 group-hover:translate-x-1 group-hover:text-rose-400" />
                </a>
              </div>

              {/* Bottom Note */}
              <div className="mt-5 rounded-xl border border-violet-400/10 bg-violet-400/[.04] p-4">
                <p className="text-xs leading-6 text-zinc-400">
                  <span className="font-semibold text-violet-300">
                    Have an idea?
                  </span>{" "}
                  I'd love to hear about it. Feel free to reach out and let's create something great together.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ====================================== */}
      {/* FOOTER */}
      {/* ====================================== */}

      <footer className="border-t border-white/[.07] py-7">
        <div className="section-shell flex flex-col items-center justify-between gap-3 text-xs text-zinc-600 sm:flex-row">
          <p>
            © {new Date().getFullYear()} Jehad Bhuiyan. Built with care.
          </p>

          <a
            href="#home"
            className="flex items-center gap-2 transition hover:text-white"
          >
            Back to top
            <ArrowUpRight className="h-3.5 w-3.5" />
          </a>
        </div>
      </footer>
    </main>
  );
}
