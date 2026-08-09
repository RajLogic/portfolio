"use client";

import { motion } from "framer-motion";
import { ArrowRight, FileDown } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { fadeUp, staggerContainer } from "@/lib/motion";
import { site, statChips } from "@/lib/content/site";

export function Hero() {
  return (
    <section id="top" className="relative overflow-hidden pt-40 pb-28 md:pt-48 md:pb-36">
      <div className="absolute inset-0 bg-grid-pattern [mask-image:radial-gradient(ellipse_60%_60%_at_50%_0%,#000_40%,transparent_100%)]" />
      <div className="absolute -top-40 left-1/2 h-[600px] w-[900px] -translate-x-1/2 bg-radial-glow" />

      <div className="relative mx-auto grid max-w-7xl grid-cols-1 items-center gap-16 px-6 lg:grid-cols-[1.1fr_0.9fr]">
        <motion.div initial="hidden" animate="visible" variants={staggerContainer}>
          <motion.div variants={fadeUp} className="mb-6 inline-flex items-center gap-2 rounded-full border border-border bg-white/5 px-4 py-1.5 font-mono text-xs uppercase tracking-widest text-muted">
            <span className="h-1.5 w-1.5 rounded-full bg-primary" />
            Melbourne-based Student
          </motion.div>

          <motion.h1
            variants={fadeUp}
            className="font-heading text-4xl font-semibold leading-tight tracking-tight sm:text-5xl md:text-7xl"
          >
            {site.name}
          </motion.h1>

          <motion.p
            variants={fadeUp}
            className="mt-3 font-heading text-2xl font-medium tracking-tight md:text-4xl"
          >
            <span className="holographic-gradient">{site.role}</span>
          </motion.p>

          <motion.p variants={fadeUp} className="mt-6 max-w-lg font-body text-base leading-relaxed text-muted md:text-lg">
            {site.tagline}
          </motion.p>

          <motion.div variants={fadeUp} className="mt-10 flex flex-wrap items-center gap-4">
            <Button href="#projects" size="lg">
              View projects <ArrowRight size={16} />
            </Button>
            <Button href="#contact" variant="outline" size="lg">
              Get in touch
            </Button>
            <Button href="/resume.pdf" variant="ghost" size="lg" external>
              <FileDown size={16} /> Résumé
            </Button>
          </motion.div>

          <motion.div variants={fadeUp} className="mt-14 flex flex-wrap gap-8">
            {statChips.map((chip, i) => (
              <motion.div
                key={chip.label}
                className=""
                style={{
                  animationDuration: `${3 + i}s`,
                  animationDelay: `${i * 0.3}s`,
                }}
              >
                <p className="font-heading text-2xl font-semibold fire-gradient-text">{chip.value}</p>
                <p className="mt-1 font-mono text-xs uppercase tracking-widest text-muted">{chip.label}</p>
              </motion.div>
            ))}
          </motion.div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1], delay: 0.2 }}
          className="relative mx-auto h-[280px] w-[280px] md:h-[420px] md:w-[420px]"
        >
          <div className="motion-safe:animate-[spin_15s_linear_infinite_reverse] absolute inset-4 rounded-full border border-dashed border-secondary/30" />
          <div className="motion-safe:animate-[spin_10s_linear_infinite] absolute inset-0 rounded-full border border-primary/30" />
          <div className="absolute inset-10 rounded-full bg-fire-gradient opacity-20 blur-2xl" />
          <div className="motion-safe:animate-float absolute inset-12 flex items-center justify-center rounded-full border border-border bg-surface shadow-glow-lg">
            <span className="font-heading text-5xl font-bold holographic-gradient md:text-7xl">RSP</span>
          </div>
          {[0, 90, 180, 270].map((deg) => (
            <span
              key={deg}
              className="absolute left-1/2 top-1/2 h-2 w-2 rounded-full bg-tertiary shadow-glow-gold"
              style={{
                transform: `rotate(${deg}deg) translate(150px) rotate(-${deg}deg)`,
              }}
            />
          ))}
        </motion.div>
      </div>
    </section>
  );
}
