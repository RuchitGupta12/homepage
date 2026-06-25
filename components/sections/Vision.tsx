"use client"

import { useRef } from "react"
import { motion, useScroll, useTransform, useReducedMotion } from "motion/react"
import { useLanguage } from "@/contexts/LanguageContext"
import { Quote } from "lucide-react"

export function Vision() {
  const { t } = useLanguage()
  const ref = useRef<HTMLDivElement>(null)
  const reduce = useReducedMotion()
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] })
  const y = useTransform(scrollYProgress, [0, 1], reduce ? [0, 0] : [-40, 40])

  return (
    <section
      ref={ref}
      className="relative py-28 sm:py-40 overflow-hidden bg-gradient-to-br from-primary via-primary-dark to-green-950"
    >
      {/* Decorative circles */}
      <div className="absolute top-20 right-20 w-72 h-72 rounded-full bg-accent/5 blur-3xl pointer-events-none" />
      <div className="absolute bottom-20 left-20 w-56 h-56 rounded-full bg-white/5 blur-3xl pointer-events-none" />

      {/* Grid overlay */}
      <div className="absolute inset-0 opacity-[0.04]" style={{
        backgroundImage: `linear-gradient(rgba(255,255,255,0.12) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.12) 1px, transparent 1px)`,
        backgroundSize: "48px 48px",
      }} />

      {/* Decorative corner SVGs */}
      <div className="absolute top-0 left-0 w-32 h-32 opacity-[0.04]">
        <svg viewBox="0 0 100 100" fill="none" className="w-full h-full">
          <path d="M0 0 L100 0 M0 0 L0 100" stroke="#FFC107" strokeWidth="2" />
          <circle cx="20" cy="20" r="4" fill="#FFC107" />
        </svg>
      </div>
      <div className="absolute bottom-0 right-0 w-32 h-32 opacity-[0.04] rotate-180">
        <svg viewBox="0 0 100 100" fill="none" className="w-full h-full">
          <path d="M0 0 L100 0 M0 0 L0 100" stroke="#FFC107" strokeWidth="2" />
          <circle cx="20" cy="20" r="4" fill="#FFC107" />
        </svg>
      </div>

      {/* Leaf decoration - left */}
      <div className="absolute bottom-10 left-10 opacity-[0.04]">
        <svg viewBox="0 0 120 120" className="w-40 h-40 text-accent" fill="currentColor">
          <path d="M60 0C60 0 20 30 15 65C10 100 35 120 60 120C85 120 110 100 105 65C100 30 60 0 60 0Z" />
        </svg>
      </div>

      {/* Leaf decoration - right */}
      <div className="absolute top-16 right-16 opacity-[0.03] -rotate-45">
        <svg viewBox="0 0 100 100" className="w-28 h-28 text-accent" fill="currentColor">
          <path d="M50 0C50 0 15 25 12 55C9 85 30 100 50 100C70 100 91 85 88 55C85 25 50 0 50 0Z" />
        </svg>
      </div>

      <div className="relative mx-auto max-w-4xl px-4 sm:px-6 text-center">
        <motion.div
          style={{ y }}
          className="space-y-8"
        >
          {/* Gold line */}
          <div className="mx-auto w-16 h-0.5 bg-accent/60 rounded-full" />

          <Quote className="mx-auto h-10 w-10 text-accent/50" />

          <blockquote className="text-2xl sm:text-3xl lg:text-4xl font-medium text-white leading-[1.3] tracking-tight">
            &ldquo;{t("vision.quote")}&rdquo;
          </blockquote>

          <div className="pt-4 flex items-center justify-center gap-4">
            <div className="h-px w-16 bg-accent/30" />
            <div className="flex items-center gap-3">
              <div className="h-8 w-8 rounded-full bg-accent/20 flex items-center justify-center text-accent text-xs font-bold">
                सू
              </div>
              <cite className="text-sm text-accent not-italic font-semibold">
                {t("vision.attr")}
              </cite>
            </div>
            <div className="h-px w-16 bg-accent/30" />
          </div>

          {/* Bottom gold line */}
          <div className="mx-auto w-24 h-0.5 bg-accent/40 rounded-full mt-8" />
        </motion.div>
      </div>
    </section>
  )
}
