"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import {
  ArrowDown,
  ArrowUpRight,
  Download,
  Github,
  Linkedin,
  Mail,
  MapPin,
  Medal,
  Send
} from "lucide-react";
import { ThemeToggle } from "@/components/theme-toggle";

const navItems = ["About", "Skills", "Projects", "Education", "Achievements", "Contact"];

const skills = [
  "Web Development",
  "React",
  "Next.js",
  "TypeScript",
  "Tailwind CSS",
  "Scientific Research",
  "Laboratory Work",
  "AI & Machine Learning"
];

const projects = [
  {
    title: "Web Development Portfolio",
    description:
      "A modern responsive portfolio built to present technical skills, academic background, achievements, and contact pathways.",
    stack: ["Next.js", "TypeScript", "Tailwind CSS"],
    href: "#"
  },
  {
    title: "Scientific Research Experience",
    description:
      "Academic research experience developed through Applied Chemistry study, laboratory practice, and final year project presentation.",
    stack: ["Research", "Chemistry", "Laboratory"],
    href: "#"
  },
  {
    title: "AI & Machine Learning Growth",
    description:
      "Active interest in applying artificial intelligence and machine learning to practical problems across web and scientific domains.",
    stack: ["AI", "Machine Learning", "Learning"],
    href: "#"
  }
];

const education = [
  {
    school: "Usmanu Danfodiyo University, Sokoto",
    credential: "B.Sc. Applied Chemistry",
    period: "2018 - 2023"
  }
];

const achievements = [
  "Presented my final year project at the 8th Annual Symposium of the American Chemical Society.",
  "Diploma in Business Analysis and ISO Management."
];

const container = {
  hidden: {},
  show: {
    transition: {
      staggerChildren: 0.1
    }
  }
};

const fadeUp = {
  hidden: { opacity: 0, y: 24 },
  show: { opacity: 1, y: 0, transition: { duration: 0.65, ease: "easeOut" } }
};

function SectionHeading({
  eyebrow,
  title
}: {
  eyebrow: string;
  title: string;
}) {
  return (
    <motion.div
      variants={fadeUp}
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, margin: "-80px" }}
      className="mb-10 max-w-2xl"
    >
      <p className="mb-3 text-sm font-semibold uppercase tracking-[0.22em] text-cobalt dark:text-cyanblue">
        {eyebrow}
      </p>
      <h2 className="text-3xl font-semibold text-slate-950 dark:text-white sm:text-4xl">
        {title}
      </h2>
    </motion.div>
  );
}

export default function Home() {
  return (
    <main className="min-h-screen overflow-hidden bg-slate-50 text-slate-950 dark:bg-ink dark:text-white">
      <div className="fixed inset-0 -z-10 bg-grid-blue bg-[size:38px_38px] opacity-70 dark:opacity-100" />
      <div className="fixed inset-0 -z-10 bg-[radial-gradient(circle_at_65%_15%,rgba(37,99,235,0.22),transparent_32%),linear-gradient(180deg,rgba(248,251,255,0.75),rgba(248,251,255,0.96))] dark:bg-[radial-gradient(circle_at_65%_15%,rgba(56,189,248,0.2),transparent_30%),linear-gradient(180deg,rgba(5,7,13,0.6),rgba(5,7,13,0.98))]" />

      <header className="fixed left-0 right-0 top-0 z-50 border-b border-slate-900/10 bg-white/75 backdrop-blur-xl dark:border-white/10 dark:bg-ink/70">
        <nav className="mx-auto flex h-16 max-w-6xl items-center justify-between px-5">
          <a href="#hero" className="text-lg font-bold tracking-tight">
            Tesleem<span className="text-cobalt dark:text-cyanblue">.</span>
          </a>
          <div className="hidden items-center gap-7 md:flex">
            {navItems.map((item) => (
              <a
                key={item}
                href={`#${item.toLowerCase()}`}
                className="text-sm font-medium text-slate-600 transition hover:text-cobalt dark:text-slate-300 dark:hover:text-cyanblue"
              >
                {item}
              </a>
            ))}
          </div>
          <ThemeToggle />
        </nav>
      </header>

      <section
        id="hero"
        className="mx-auto grid min-h-screen max-w-6xl items-center gap-12 px-5 pb-16 pt-28 md:grid-cols-[1.05fr_0.95fr]"
      >
        <motion.div
          variants={container}
          initial="hidden"
          animate="show"
          className="max-w-3xl"
        >
          <motion.p
            variants={fadeUp}
            className="mb-5 inline-flex items-center gap-2 rounded-full border border-cobalt/25 bg-cobalt/10 px-4 py-2 text-sm font-semibold text-cobalt dark:border-cyanblue/25 dark:bg-cyanblue/10 dark:text-cyanblue"
          >
            <MapPin size={16} /> Web Developer | Applied Chemistry Graduate
          </motion.p>
          <motion.h1
            variants={fadeUp}
            className="text-5xl font-black leading-[1.02] tracking-tight text-slate-950 dark:text-white sm:text-6xl lg:text-7xl"
          >
            Tesleem Oladipupo Esuola
          </motion.h1>
          <motion.p
            variants={fadeUp}
            className="mt-6 max-w-2xl text-lg leading-8 text-slate-700 dark:text-slate-300"
          >
            Web Developer | Applied Chemistry Graduate | AI & Machine Learning
            Enthusiast
          </motion.p>
          <motion.div
            variants={fadeUp}
            className="mt-9 flex flex-wrap items-center gap-4"
          >
            <a
              href="/cv.pdf"
              download
              className="inline-flex h-12 items-center gap-2 rounded-full bg-cobalt px-6 text-sm font-bold text-white shadow-glow transition hover:-translate-y-0.5 hover:bg-blue-500"
            >
              <Download size={18} /> Download CV
            </a>
            <a
              href="#projects"
              className="inline-flex h-12 items-center gap-2 rounded-full border border-slate-300 bg-white/80 px-6 text-sm font-bold text-slate-950 transition hover:-translate-y-0.5 hover:border-cobalt hover:text-cobalt dark:border-white/15 dark:bg-white/10 dark:text-white dark:hover:border-cyanblue dark:hover:text-cyanblue"
            >
              View Projects <ArrowDown size={18} />
            </a>
          </motion.div>
          <motion.div variants={fadeUp} className="mt-8 flex gap-3">
            <a
              href="https://github.com/search?q=Tesleem%20Oladipupo%20Esuola&type=users"
              target="_blank"
              rel="noreferrer"
              aria-label="GitHub"
              title="GitHub"
              className="grid h-11 w-11 place-items-center rounded-full border border-slate-300 bg-white/70 text-slate-700 transition hover:border-cobalt hover:text-cobalt dark:border-white/10 dark:bg-white/10 dark:text-slate-200 dark:hover:border-cyanblue dark:hover:text-cyanblue"
            >
              <Github size={19} />
            </a>
            <a
              href="https://www.linkedin.com/search/results/all/?keywords=Tesleem%20Oladipupo%20Esuola"
              target="_blank"
              rel="noreferrer"
              aria-label="LinkedIn"
              title="LinkedIn"
              className="grid h-11 w-11 place-items-center rounded-full border border-slate-300 bg-white/70 text-slate-700 transition hover:border-cobalt hover:text-cobalt dark:border-white/10 dark:bg-white/10 dark:text-slate-200 dark:hover:border-cyanblue dark:hover:text-cyanblue"
            >
              <Linkedin size={19} />
            </a>
          </motion.div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.94, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut", delay: 0.2 }}
          className="relative mx-auto w-full max-w-[470px]"
        >
          <div className="absolute -inset-6 rounded-[2rem] bg-cobalt/20 blur-3xl dark:bg-cyanblue/15" />
          <div className="relative overflow-hidden rounded-[1.75rem] border border-white/60 bg-white/70 p-3 shadow-2xl shadow-blue-950/10 backdrop-blur dark:border-white/10 dark:bg-white/10 dark:shadow-black/30">
            <Image
              src="/hero-visual.png"
              alt="Abstract blue portfolio visual"
              width={900}
              height={1100}
              priority
              className="aspect-[4/5] rounded-[1.35rem] object-cover"
            />
          </div>
        </motion.div>
      </section>

      <section id="about" className="mx-auto max-w-6xl px-5 py-24">
        <SectionHeading eyebrow="About" title="A multidisciplinary builder with scientific depth based in Nigeria 🇳🇬." />
        <motion.div
          variants={container}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: "-100px" }}
          className="grid gap-5 md:grid-cols-3"
        >
          {[
            "I am a web developer with a B.Sc. in Applied Chemistry from Usmanu Danfodiyo University, Sokoto.",
            "I have experience in scientific research, teaching, laboratory work, and disciplined academic project development.",
            "I am especially interested in artificial intelligence and machine learning, and how they can connect web technology with scientific problem-solving."
          ].map((text) => (
            <motion.p
              key={text}
              variants={fadeUp}
              className="rounded-lg border border-slate-200 bg-white/75 p-6 leading-7 text-slate-700 shadow-sm backdrop-blur dark:border-white/10 dark:bg-white/5 dark:text-slate-300"
            >
              {text}
            </motion.p>
          ))}
        </motion.div>
      </section>

      <section id="skills" className="mx-auto max-w-6xl px-5 py-24">
        <SectionHeading eyebrow="Skills" title="A practical mix of web, science, and emerging AI." />
        <motion.div
          variants={container}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: "-100px" }}
          className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4"
        >
          {skills.map((skill) => (
            <motion.div
              key={skill}
              variants={fadeUp}
              whileHover={{ y: -5 }}
              className="rounded-lg border border-slate-200 bg-white/80 p-5 text-center font-semibold text-slate-800 shadow-sm backdrop-blur transition dark:border-white/10 dark:bg-white/5 dark:text-slate-100"
            >
              {skill}
            </motion.div>
          ))}
        </motion.div>
      </section>

      <section id="projects" className="mx-auto max-w-6xl px-5 py-24">
        <SectionHeading eyebrow="Projects" title="Selected focus areas and practical experience." />
        <motion.div
          variants={container}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: "-100px" }}
          className="grid gap-5 lg:grid-cols-3"
        >
          {projects.map((project) => (
            <motion.a
              key={project.title}
              href={project.href}
              variants={fadeUp}
              whileHover={{ y: -7 }}
              className="group rounded-lg border border-slate-200 bg-white/80 p-6 shadow-sm backdrop-blur transition dark:border-white/10 dark:bg-white/5"
            >
              <div className="mb-8 flex items-start justify-between gap-4">
                <h3 className="text-xl font-bold text-slate-950 dark:text-white">
                  {project.title}
                </h3>
                <ArrowUpRight className="text-cobalt transition group-hover:translate-x-1 group-hover:-translate-y-1 dark:text-cyanblue" />
              </div>
              <p className="min-h-28 leading-7 text-slate-700 dark:text-slate-300">
                {project.description}
              </p>
              <div className="mt-7 flex flex-wrap gap-2">
                {project.stack.map((item) => (
                  <span
                    key={item}
                    className="rounded-full border border-cobalt/20 bg-cobalt/10 px-3 py-1 text-xs font-semibold text-cobalt dark:border-cyanblue/20 dark:bg-cyanblue/10 dark:text-cyanblue"
                  >
                    {item}
                  </span>
                ))}
              </div>
            </motion.a>
          ))}
        </motion.div>
      </section>

      <section id="education" className="mx-auto max-w-6xl px-5 py-24">
        <SectionHeading eyebrow="Education" title="Academic foundation in applied chemistry." />
        <motion.div
          variants={container}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: "-100px" }}
          className="grid gap-5 md:grid-cols-2"
        >
          {education.map((item) => (
            <motion.div
              key={item.school}
              variants={fadeUp}
              className="rounded-lg border border-slate-200 bg-white/80 p-6 shadow-sm backdrop-blur dark:border-white/10 dark:bg-white/5"
            >
              <p className="mb-3 text-sm font-bold uppercase tracking-[0.18em] text-cobalt dark:text-cyanblue">
                {item.period}
              </p>
              <h3 className="text-2xl font-bold text-slate-950 dark:text-white">
                {item.school}
              </h3>
              <p className="mt-2 text-slate-700 dark:text-slate-300">
                {item.credential}
              </p>
            </motion.div>
          ))}
        </motion.div>
      </section>

      <section id="achievements" className="mx-auto max-w-6xl px-5 py-24">
        <SectionHeading eyebrow="Achievements" title="Milestones across research and professional development." />
        <motion.div
          variants={container}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: "-100px" }}
          className="grid gap-5 md:grid-cols-2"
        >
          {achievements.map((achievement) => (
            <motion.div
              key={achievement}
              variants={fadeUp}
              className="flex gap-4 rounded-lg border border-slate-200 bg-white/80 p-6 shadow-sm backdrop-blur dark:border-white/10 dark:bg-white/5"
            >
              <div className="grid h-11 w-11 shrink-0 place-items-center rounded-full bg-cobalt/10 text-cobalt dark:bg-cyanblue/10 dark:text-cyanblue">
                <Medal size={20} />
              </div>
              <p className="leading-7 text-slate-700 dark:text-slate-300">
                {achievement}
              </p>
            </motion.div>
          ))}
        </motion.div>
      </section>

      <section id="contact" className="mx-auto max-w-6xl px-5 py-24">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.65, ease: "easeOut" }}
          className="rounded-2xl border border-slate-200 bg-slate-950 p-8 text-white shadow-2xl shadow-blue-950/20 dark:border-white/10 dark:bg-white/5 sm:p-10"
        >
          <p className="mb-3 text-sm font-semibold uppercase tracking-[0.22em] text-cyanblue">
            Contact
          </p>
          <div className="grid gap-8 md:grid-cols-[1.2fr_0.8fr] md:items-end">
            <div>
              <h2 className="text-3xl font-semibold sm:text-4xl">
                Let&apos;s build useful web experiences and explore intelligent solutions.
              </h2>
              <p className="mt-5 max-w-2xl leading-7 text-slate-300">
                Open to web development opportunities, collaborative projects,
                research-informed technology work, and AI or machine learning
                learning pathways.
              </p>
            </div>
            <div className="flex flex-wrap gap-3 md:justify-end">
              <a
                href="mailto:?subject=Portfolio%20Inquiry%20for%20Tesleem%20Oladipupo%20Esuola"
                className="inline-flex h-12 items-center gap-2 rounded-full bg-cyanblue px-6 text-sm font-bold text-ink transition hover:-translate-y-0.5 hover:bg-sky-300"
              >
                <Mail size={18} /> Email Me
              </a>
              <a
                href="https://www.linkedin.com/search/results/all/?keywords=Tesleem%20Oladipupo%20Esuola"
                target="_blank"
                rel="noreferrer"
                className="inline-flex h-12 items-center gap-2 rounded-full border border-white/15 px-6 text-sm font-bold text-white transition hover:-translate-y-0.5 hover:border-cyanblue hover:text-cyanblue"
              >
                <Send size={18} /> LinkedIn
              </a>
            </div>
          </div>
        </motion.div>
      </section>
    </main>
  );
}
