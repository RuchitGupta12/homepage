"use client"

import { motion, useReducedMotion } from "motion/react"
import Image from "next/image"
import { Swiper, SwiperSlide } from "swiper/react"
import { Autoplay, Pagination } from "swiper/modules"
import { projects } from "@/lib/constants"
import { useLanguage } from "@/contexts/LanguageContext"
import { CheckCircle2 } from "lucide-react"
import "swiper/css"
import "swiper/css/pagination"

export function Projects() {
  const { t } = useLanguage()
  const reduce = useReducedMotion()

  return (
    <section id="projects" className="relative py-24 sm:py-32 bg-white overflow-hidden">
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
            <CheckCircle2 className="h-3.5 w-3.5" />
            {t("projects.badge")}
          </div>
          <h2 className="section-heading">{t("projects.heading")}</h2>
          <p className="section-subheading mx-auto mt-3">{t("projects.subtext")}</p>
        </motion.div>

        <Swiper
          modules={[Autoplay, Pagination]}
          spaceBetween={24}
          slidesPerView={1}
          breakpoints={{
            640: { slidesPerView: 2 },
            1024: { slidesPerView: 3 },
          }}
          pagination={{
            clickable: true,
            renderBullet: (_, className) =>
              `<span class="${className} !bg-primary !w-2.5 !h-2.5"></span>`,
          }}
          autoplay={reduce ? false : { delay: 4500, disableOnInteraction: false }}
          className="pb-14"
        >
          {projects.map((project) => (
            <SwiperSlide key={project.id}>
              <div className="group relative bg-white rounded-2xl border border-gray-100 overflow-hidden shadow-sm hover:shadow-xl transition-all duration-400 hover:-translate-y-1.5 h-full flex flex-col">
                {/* Gold accent */}
                <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-accent via-accent-dark to-accent z-10" />

                <div className="relative h-52 overflow-hidden">
                  <Image
                    src={project.image}
                    alt={t(project.titleKey)}
                    fill
                    className="object-cover transition-transform duration-700 group-hover:scale-110"
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                    loading="lazy"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent" />

                  {/* Status badge */}
                  <div className="absolute top-4 right-4 px-3 py-1 rounded-full bg-white/90 backdrop-blur-sm text-primary text-[10px] font-bold shadow-sm">
                    {t(project.statusKey)}
                  </div>
                </div>

                <div className="p-5 flex-1 flex flex-col">
                  <h3 className="font-bold text-gray-900 mb-2">{t(project.titleKey)}</h3>
                  <p className="text-sm text-gray-500 leading-relaxed flex-1">{t(project.descKey)}</p>
                  <div className="mt-4 pt-4 border-t border-gray-50 flex items-center justify-between text-xs">
                    <span className="text-gray-400">{t("projects.id")}: #{project.id.toUpperCase()}-2026</span>
                    <span className="text-primary font-semibold">{t("projects.details")} →</span>
                  </div>
                </div>
              </div>
            </SwiperSlide>
          ))}
        </Swiper>
      </div>
    </section>
  )
}
