"use client"

import { motion, useReducedMotion } from "motion/react"
import { services } from "@/lib/constants"
import { useLanguage } from "@/contexts/LanguageContext"
import {
  FileText, IndianRupee, Home, Users, ScrollText,
  ShoppingBag, MessageCircleWarning, CreditCard, type LucideIcon,
} from "lucide-react"

const iconMap: Record<string, LucideIcon> = {
  FileText, IndianRupee, Home, Users, ScrollText,
  ShoppingBag, MessageCircleWarning, CreditCard,
}

export function Services() {
  const { t } = useLanguage()
  const reduce = useReducedMotion()

  return (
    <section id="services" className="relative py-24 sm:py-32 overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 bg-gradient-to-br from-green-50/60 via-white to-green-50/30" />
      <div className="absolute inset-0 bg-dot-pattern pointer-events-none" />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6">
        <motion.div
          initial={reduce ? false : { opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
          className="text-center mb-16"
        >
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-primary/10 text-primary text-xs font-semibold mb-4">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="h-3.5 w-3.5">
              <rect x="3" y="3" width="18" height="18" rx="2" />
              <path d="M3 9h18M9 3v18" />
            </svg>
            {t("services.badge")}
          </div>
          <h2 className="section-heading">{t("services.heading")}</h2>
          <p className="section-subheading mx-auto mt-3">{t("services.subtext")}</p>
        </motion.div>

        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4 sm:gap-5">
          {services.map((service, i) => {
            const Icon = iconMap[service.icon]
            return (
              <motion.div
                key={service.id}
                initial={reduce ? false : { opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: i * 0.05, ease: [0.16, 1, 0.3, 1] }}
                className="group relative"
              >
                <div className="relative bg-white rounded-2xl border border-gray-100 p-6 sm:p-7 text-center shadow-sm hover:shadow-lg transition-all duration-300 hover:-translate-y-1.5 cursor-pointer overflow-hidden">
                  {/* Hover fill effect */}
                  <div className="absolute inset-0 bg-gradient-to-br from-primary/[0.02] to-primary/[0.05] opacity-0 group-hover:opacity-100 transition-opacity duration-300" />

                  {/* Gold top dot */}
                  <div className="absolute top-2 right-2 w-2 h-2 rounded-full bg-accent/40 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />

                  {Icon && (
                    <div className="relative mx-auto mb-3 flex h-14 w-14 items-center justify-center rounded-[14px] bg-gradient-to-br from-primary/10 to-primary/5 group-hover:from-primary/20 group-hover:to-primary/10 transition-all duration-300">
                      <Icon className="h-6 w-6 text-primary transition-transform duration-300 group-hover:scale-110" />
                    </div>
                  )}
                  <h3 className="relative text-sm font-bold text-gray-800 leading-snug">
                    {t(service.labelKey)}
                  </h3>
                  <p className="relative mt-1.5 text-[10px] text-gray-400 font-medium opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                    {t("services.applyOnline")} →
                  </p>
                </div>
              </motion.div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
