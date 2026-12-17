"use client";

import { motion } from "framer-motion";
import { siteConfig } from "@/lib/config";

const ticker = [
  "HHI: 2,340 → 3,110 post-merger",
  "ΔHHI: +770 — exceeds 100-point threshold",
  "2023 GUIDELINES: presumption triggered",
  "COMBINED SHARE: 34% — above 30% test",
  "2010 GUIDELINES: highly concentrated",
];

export function Hero() {
  return (
    <section className="relative overflow-hidden border-b border-white/5">
      <div className="grid-bg absolute inset-0 opacity-40" aria-hidden />
      <div className="absolute inset-0 bg-gradient-to-b from-transparent to-ink-950" aria-hidden />

      <div className="relative mx-auto max-w-6xl px-6 pb-20 pt-28 md:pt-36">
        <motion.p
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="docket mb-4 text-xs text-signal"
        >
          {siteConfig.role.toUpperCase()}
        </motion.p>

        <motion.h1
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="max-w-3xl font-display text-4xl leading-tight text-white md:text-6xl"
        >
          {siteConfig.name}
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="mt-6 max-w-xl text-lg text-slate-400"
        >
          {siteConfig.tagline}
        </motion.p>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.5 }}
          className="mt-14 overflow-hidden rounded-md border border-white/10 bg-ink-900/60"
        >
          <div className="flex items-center gap-2 border-b border-white/5 px-4 py-2">
            <span className="h-2 w-2 rounded-full bg-signal" />
            <span className="docket text-[10px] uppercase text-slate-500">
              live signal — sample output from the merger simulator
            </span>
          </div>
          <div className="overflow-hidden whitespace-nowrap py-3">
            <motion.div
              className="docket flex gap-12 text-xs text-slate-500"
              animate={{ x: ["0%", "-50%"] }}
              transition={{ duration: 22, repeat: Infinity, ease: "linear" }}
            >
              {[...ticker, ...ticker].map((line, i) => (
                <span key={i}>{line}</span>
              ))}
            </motion.div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
