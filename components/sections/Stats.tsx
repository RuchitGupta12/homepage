"use client"

import { useRef, useState } from "react"
import { motion, useReducedMotion } from "motion/react"
import CountUp from "react-countup"
import { stats } from "@/lib/constants"
import { useLanguage } from "@/contexts/LanguageContext"
import { FolderKanban, Road, School, MonitorSmartphone, type LucideIcon } from "lucide-react"

const iconMap: Record<string, LucideIcon> = {
  FolderKanban, Road, School, MonitorSmartphone,
}

function StatCard({ stat, index, t }: { stat: typeof stats[0], index: number, t: (k: string) => string }) {
  const [inView, setInView] = useState(false)
  const ref = useRef<HTMLDivElement>(null)
  const reduce = useReducedMotion()
  const Icon = iconMap[stat.icon]

  return (
    <motion.div
      ref={ref}
      initial={reduce ? false : { opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      onViewportEnter={() => setInView(true)}
      viewport={{ once: true, amount: 0.4 }}
      transition={{ duration: 0.5, delay: index * 0.12, ease: [0.16, 1, 0.3, 1] }}
      className="relative bg-white rounded-2xl p-6 sm:p-8 border border-gray-100 text-center shadow-sm hover:shadow-lg transition-all duration-300 hover:-translate-y-1 overflow-hidden"
    >
      {/* Decorative circle */}
      <div className="absolute -top-10 -right-10 w-24 h-24 rounded-full bg-primary/[0.03] pointer-events-none" />

      {Icon && (
        <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-xl bg-gradient-to-br from-primary to-primary-dark shadow-sm">
          <Icon className="h-7 w-7 text-white" />
        </div>
      )}
      <div className="text-4xl sm:text-5xl font-bold text-primary">
        {inView ? (
          <CountUp start={0} end={stat.value} duration={2.5} separator="," />
        ) : (
          <span>0</span>
        )}
        <span className="text-accent-dark">{stat.suffix}</span>
      </div>
      <p className="mt-2 text-sm text-gray-500 font-medium">{t(stat.labelKey)}</p>
    </motion.div>
  )
}

export function Stats() {
  const { t } = useLanguage()

  return (
    <section className="relative py-24 sm:py-32 overflow-hidden">
      {/* Premium gradient background */}
      <div className="absolute inset-0 bg-gradient-to-br from-primary via-primary-dark to-green-900" />

      {/* Grid overlay */}
      <div className="absolute inset-0 bg-[radial-gradient(rgba(255,255,255,0.04)_1px,transparent_1px)] bg-[length:32px_32px]" />

      {/* Decorative leaf elements */}
      <div className="absolute top-10 right-10 opacity-[0.04]">
        <svg viewBox="0 0 100 100" className="w-40 h-40 text-accent" fill="currentColor">
          <path d="M50 10C50 10 20 30 15 55C10 80 30 95 50 95C70 95 90 80 85 55C80 30 50 10 50 10Z" />
        </svg>
      </div>
      <div className="absolute bottom-10 left-10 opacity-[0.04] rotate-45">
        <svg viewBox="0 0 100 100" className="w-32 h-32 text-accent" fill="currentColor">
          <path d="M50 10C50 10 20 30 15 55C10 80 30 95 50 95C70 95 90 80 85 55C80 30 50 10 50 10Z" />
        </svg>
      </div>

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-5 sm:gap-6">
          {stats.map((stat, i) => (
            <StatCard key={stat.labelKey} stat={stat} index={i} t={t} />
          ))}
        </div>
      </div>
    </section>
  )
}
