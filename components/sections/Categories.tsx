"use client"

import { motion, useReducedMotion } from "motion/react"
import Image from "next/image"
import { categories } from "@/lib/constants"
import { useLanguage } from "@/contexts/LanguageContext"
import { BookOpen, Sprout, Construction, Building2, Fingerprint, type LucideIcon } from "lucide-react"

const iconMap: Record<string, LucideIcon> = {
  BookOpen, Sprout, Construction, Building2, Fingerprint,
}

export function Categories() {
  const { t } = useLanguage()
  const reduce = useReducedMotion()

  return (
    <section id="categories" className="relative py-24 sm:py-32 bg-white overflow-hidden">
      {/* Subtle background pattern */}
      <div className="absolute inset-0 bg-grid-pattern pointer-events-none" />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6">
        <motion.div
          initial={reduce ? false : { opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
          className="text-center mb-16"
        >
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-accent/15 text-accent-dark text-xs font-semibold mb-4">
            <LeafIcon /> {t("categories.badge")}
          </div>
          <h2 className="section-heading">{t("categories.heading")}</h2>
          <p className="section-subheading mx-auto mt-3">{t("categories.subtext")}</p>
        </motion.div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
          {categories.map((cat, i) => {
            const Icon = iconMap[cat.icon]
            return (
              <motion.div
                key={cat.id}
                initial={reduce ? false : { opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.08, ease: [0.16, 1, 0.3, 1] }}
                className="group relative"
              >
                <div className="relative bg-white rounded-2xl border border-gray-100 overflow-hidden shadow-sm hover:shadow-lg transition-all duration-400 hover:-translate-y-1.5">
                  {/* Gold accent top border */}
                  <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-accent via-accent-dark to-accent z-10" />

                  {/* Image */}
                  <div className="relative h-48 overflow-hidden">
                    <Image
                      src={cat.image}
                      alt={t(cat.titleKey)}
                      fill
                      className="object-cover transition-transform duration-700 group-hover:scale-110"
                      sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                      loading="lazy"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/10 to-transparent" />

                    {/* Icon + title overlay */}
                    <div className="absolute bottom-4 left-4 right-4 flex items-center gap-3">
                      <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-white/90 shadow-sm">
                        {Icon && <Icon className="h-5 w-5 text-primary" />}
                      </div>
                      <h3 className="text-white font-bold text-sm drop-shadow-sm">{t(cat.titleKey)}</h3>
                    </div>
                  </div>

                  {/* Content */}
                  <div className="p-5">
                    <p className="text-sm text-gray-500 leading-relaxed">{t(cat.descKey)}</p>
                    <div className="mt-3 flex items-center gap-1 text-xs font-semibold text-primary opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                      <span>{t("categories.learnMore")}</span>
                      <ArrowRightIcon className="h-3 w-3" />
                    </div>
                  </div>
                </div>
              </motion.div>
            )
          })}

          {/* Empty spacer for 3-col alignment (5 items) */}
          <div className="hidden lg:block" />
        </div>
      </div>
    </section>
  )
}

function LeafIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className={`h-3.5 w-3.5 ${className || ""}`}>
      <path d="M11 20A7 7 0 019.8 6.6C12.4 4.5 16 4 19 6c0 0-2 3-4 5 0 0 0 0 0 0 1.5 1.5 3 3.5 3 5.5A7 7 0 0111 20z" />
      <path d="M9.8 6.6c-1.8 4-3.8 8-3.8 12a5 5 0 008 4" />
    </svg>
  )
}

function ArrowRightIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className={className}>
      <path d="M5 12h14M12 5l7 7-7 7" />
    </svg>
  )
}
