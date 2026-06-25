"use client"

import { motion, useReducedMotion } from "motion/react"
import Image from "next/image"
import { news } from "@/lib/constants"
import { useLanguage } from "@/contexts/LanguageContext"
import { ArrowRight, Calendar, Newspaper } from "lucide-react"

export function News() {
  const { t } = useLanguage()
  const reduce = useReducedMotion()

  return (
    <section id="news" className="relative py-24 sm:py-32 bg-gradient-to-b from-white to-green-50/20 overflow-hidden">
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
            <Newspaper className="h-3.5 w-3.5" />
            {t("news.badge")}
          </div>
          <h2 className="section-heading">{t("news.heading")}</h2>
          <p className="section-subheading mx-auto mt-3">{t("news.subtext")}</p>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-6 lg:gap-8">
          {news.map((item, i) => (
            <motion.article
              key={item.id}
              initial={reduce ? false : { opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.1, ease: [0.16, 1, 0.3, 1] }}
              className="group relative bg-white rounded-2xl border border-gray-100 overflow-hidden shadow-sm hover:shadow-lg transition-all duration-300 hover:-translate-y-1"
            >
              {/* Gold top accent */}
              <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-accent via-accent-dark to-accent z-10" />

              <div className="relative h-48 overflow-hidden">
                <Image
                  src={item.image}
                  alt={t(item.titleKey)}
                  fill
                  className="object-cover transition-transform duration-500 group-hover:scale-105"
                  sizes="(max-width: 768px) 100vw, 33vw"
                  loading="lazy"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/20 via-transparent to-transparent" />

                {/* Date badge */}
                <div className="absolute top-4 left-4 flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-white/90 backdrop-blur-sm text-xs font-semibold text-gray-700 shadow-sm">
                  <Calendar className="h-3 w-3 text-primary" />
                  {item.date}
                </div>
              </div>

              <div className="p-5">
                <h3 className="font-bold text-gray-900 text-sm leading-snug mb-2 line-clamp-2">
                  {t(item.titleKey)}
                </h3>
                <p className="text-xs text-gray-500 leading-relaxed mb-4 line-clamp-2">
                  {t(item.excerptKey)}
                </p>
                <a
                  href="#"
                  className="inline-flex items-center gap-1.5 text-xs font-bold text-primary hover:text-primary-light transition-colors group/link"
                >
                  {t("news.readMore")}
                  <ArrowRight className="h-3 w-3 transition-transform group-hover/link:translate-x-0.5" />
                </a>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  )
}
