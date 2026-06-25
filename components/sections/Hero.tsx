"use client"

import { useRef, useEffect, useState } from "react"
import { motion, useScroll, useTransform, useReducedMotion } from "motion/react"
import Image from "next/image"
import { Button } from "@/components/ui/Button"
import { useLanguage } from "@/contexts/LanguageContext"
import { ArrowRight, Quote, Leaf } from "lucide-react"

export function Hero() {
  const { t } = useLanguage()
  const ref = useRef<HTMLDivElement>(null)
  const reduce = useReducedMotion()
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] })
  const y = useTransform(scrollYProgress, [0, 1], reduce ? [0, 0] : [0, 100])
  const opacity = useTransform(scrollYProgress, [0, 0.8], [1, 0.3])
  const [mounted, setMounted] = useState(false)
  useEffect(() => { setMounted(true) }, [])

  return (
    <section
      ref={ref}
      className="relative min-h-[90dvh] flex items-center overflow-hidden bg-gradient-to-br from-white via-green-50/40 to-white"
      aria-label="Hero banner"
    >
      {/* Decorative background layer */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-0 right-0 w-[600px] h-[600px] opacity-[0.08]">
          <svg viewBox="0 0 600 600" fill="none" className="w-full h-full">
            <circle cx="300" cy="300" r="280" stroke="#1B5E20" strokeWidth="2" strokeDasharray="8 8" />
            <circle cx="300" cy="300" r="200" stroke="#1B5E20" strokeWidth="1.5" opacity="0.6" />
            <circle cx="300" cy="300" r="120" stroke="#1B5E20" strokeWidth="1" opacity="0.3" />
          </svg>
        </div>
        <div className="absolute top-20 left-10 w-32 h-32 opacity-[0.06] rotate-12">
          <Leaf className="w-full h-full text-primary" />
        </div>
        <div className="absolute bottom-20 right-20 w-24 h-24 opacity-[0.06] -rotate-12">
          <Leaf className="w-full h-full text-primary" />
        </div>
        <div className="absolute -top-40 -right-40 w-96 h-96 rounded-full bg-primary/5 blur-3xl" />
        <div className="absolute -bottom-20 -left-20 w-72 h-72 rounded-full bg-accent/10 blur-3xl" />
        {/* Grid overlay */}
        <div className="absolute inset-0 bg-[radial-gradient(rgba(27,94,32,0.03)_1px,transparent_1px)] bg-[length:32px_32px]" />
      </div>

      <motion.div
        style={{ y, opacity }}
        className="relative mx-auto max-w-7xl px-4 sm:px-6 w-full"
      >
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center py-12 lg:py-20">
          {/* Left content */}
          <motion.div
            initial={mounted && !reduce ? { opacity: 0, y: 40 } : false}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
            className="space-y-7"
          >
            {/* Badge */}
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 text-primary text-xs font-medium tracking-wide">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-primary opacity-75" />
                <span className="relative inline-flex rounded-full h-2 w-2 bg-primary" />
              </span>
              {t("hero.badge")}
            </div>

            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight leading-[1.08] text-gray-900">
              {t("hero.headline")}
            </h1>

            <p className="text-base sm:text-lg text-gray-500 leading-relaxed max-w-[65ch]">
              {t("hero.subtext")}
            </p>

            <div className="flex flex-wrap gap-4 pt-2">
              <Button size="lg" variant="primary">
                {t("hero.ctaPrimary")}
                <ArrowRight className="h-4 w-4" />
              </Button>
              <Button size="lg" variant="outline">
                {t("hero.ctaSecondary")}
              </Button>
            </div>

            {/* Trust strip */}
            <div className="flex items-center gap-4 pt-4 text-xs text-gray-400">
              <div className="flex -space-x-2">
                {[1, 2, 3, 4].map((i) => (
                  <div key={i} className="w-7 h-7 rounded-full border-2 border-white bg-gray-200 flex items-center justify-center text-[9px] font-bold text-gray-500">
                    {String.fromCharCode(64 + i)}
                  </div>
                ))}
              </div>
              <span>{t("hero.trustText")}</span>
            </div>
          </motion.div>

          {/* Right content */}
          <motion.div
            initial={mounted && !reduce ? { opacity: 0, x: 60 } : false}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
            className="relative"
          >
            {/* Decorative frame behind image */}
            <div className="absolute -top-4 -right-4 w-full h-full rounded-3xl border-2 border-primary/10" />

            {/* Main image */}
            <div className="relative aspect-[4/5] lg:aspect-[3/4] rounded-3xl overflow-hidden shadow-xl">
              <Image
                src="https://picsum.photos/seed/suryapura-hero/800/1000"
                alt="Suryapura rural development"
                fill
                className="object-cover"
                priority
                sizes="(max-width: 1024px) 100vw, 50vw"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-primary/20 via-transparent to-transparent" />

              {/* Top-right gold badge */}
              <div className="absolute top-4 right-4 px-3 py-1.5 rounded-full bg-accent/90 text-primary-dark text-[10px] font-bold tracking-wider shadow-lg">
                {t("hero.digitalLabel")}
              </div>
            </div>

            {/* Floating quote card */}
            <motion.div
              initial={mounted && !reduce ? { opacity: 0, y: 30, scale: 0.95 } : false}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              transition={{ duration: 0.6, delay: 0.6, ease: [0.16, 1, 0.3, 1] }}
              className="absolute -bottom-5 -left-3 sm:-left-6 right-4 sm:right-10"
            >
              <div className="glass-card rounded-2xl p-4 sm:p-5 shadow-xl relative overflow-hidden">
                <div className="absolute top-0 left-0 w-1 h-full bg-gradient-to-b from-accent to-accent-dark rounded-l" />
                <Quote className="h-5 w-5 text-accent mb-1" />
                <p className="text-sm font-medium text-gray-800 leading-relaxed">
                  &ldquo;{t("hero.quote")}&rdquo;
                </p>
                <p className="mt-2 text-[11px] text-gray-400 font-medium">{t("hero.quoteAttr")}</p>
              </div>
            </motion.div>
          </motion.div>
        </div>
      </motion.div>
    </section>
  )
}
