"use client"

import { useLanguage } from "@/contexts/LanguageContext"
import { MapPin, Phone, Mail, ExternalLink, Leaf } from "lucide-react"
import { navLinks } from "@/lib/constants"

const socials = [
  { label: "Facebook", href: "#", icon: "facebook" },
  { label: "Twitter", href: "#", icon: "twitter" },
  { label: "Instagram", href: "#", icon: "instagram" },
  { label: "YouTube", href: "#", icon: "youtube" },
]

function SocialIcon({ name }: { name: string }) {
  const props = { className: "h-5 w-5" }
  switch (name) {
    case "facebook": return <svg viewBox="0 0 24 24" fill="currentColor" {...props}><path d="M22 12c0-5.523-4.477-10-10-10S2 6.477 2 12c0 4.991 3.657 9.128 8.438 9.878v-6.987h-2.54V12h2.54V9.797c0-2.506 1.492-3.89 3.777-3.89 1.094 0 2.238.195 2.238.195v2.46h-1.26c-1.243 0-1.63.771-1.63 1.562V12h2.773l-.443 2.89h-2.33v6.988C18.343 21.128 22 16.991 22 12z"/></svg>
    case "twitter": return <svg viewBox="0 0 24 24" fill="currentColor" {...props}><path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/></svg>
    case "instagram": return <svg viewBox="0 0 24 24" fill="currentColor" {...props}><path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.052.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98C8.333 23.986 8.741 24 12 24c3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 100 12.324 6.162 6.162 0 000-12.324zM12 16a4 4 0 110-8 4 4 0 010 8zm6.406-11.845a1.44 1.44 0 100 2.881 1.44 1.44 0 000-2.881z"/></svg>
    case "youtube": return <svg viewBox="0 0 24 24" fill="currentColor" {...props}><path d="M23.498 6.186a3.016 3.016 0 00-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 00.502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 002.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 002.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z"/></svg>
    default: return null
  }
}

export function Footer() {
  const { t } = useLanguage()

  return (
    <footer id="footer" className="relative bg-gradient-to-b from-primary-dark to-green-950 text-white overflow-hidden">
      {/* Decorative top wave */}
      <div className="absolute top-0 left-0 right-0">
        <svg viewBox="0 0 1440 48" fill="none" className="w-full h-12" preserveAspectRatio="none">
          <path d="M0 48C360 0 1080 0 1440 48V48H0V48Z" fill="#F8F9FA" />
        </svg>
      </div>

      {/* Background pattern */}
      <div className="absolute inset-0 opacity-[0.03] pointer-events-none" style={{
        backgroundImage: `radial-gradient(circle at 1px 1px, rgba(255,255,255,0.15) 1px, transparent 0)`,
        backgroundSize: "32px 32px",
      }} />

      {/* Decorative leaves */}
      <div className="absolute bottom-0 right-0 opacity-[0.03] pointer-events-none">
        <svg viewBox="0 0 200 200" className="w-48 h-48 text-accent" fill="currentColor">
          <path d="M100 20C100 20 40 50 30 90C20 130 60 180 100 180C140 180 180 130 170 90C160 50 100 20 100 20Z" />
        </svg>
      </div>

      <div className="relative mx-auto max-w-7xl px-4 pt-24 pb-8 sm:px-6">
        <div className="grid gap-12 sm:grid-cols-2 lg:grid-cols-4">
          {/* Brand */}
          <div className="space-y-5">
            <div className="flex items-center gap-3">
              <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-gradient-to-br from-accent to-accent-dark text-primary-dark text-base font-bold shadow-lg">
                सू
              </div>
              <div>
                <p className="font-bold text-sm tracking-tight">सूर्यपुरा ग्राम विकास पोर्टल</p>
                <p className="text-[10px] text-white/50 tracking-wide">Suryapura Gram Vikas Portal</p>
              </div>
            </div>
            <p className="text-sm text-white/60 leading-relaxed max-w-xs">
              {t("footer.tagline")}
            </p>
            <div className="flex gap-2">
              {socials.map((s) => (
                <a
                  key={s.label}
                  href={s.href}
                  aria-label={s.label}
                  className="flex h-9 w-9 items-center justify-center rounded-lg bg-white/10 hover:bg-accent hover:text-primary-dark transition-all duration-200"
                >
                  <SocialIcon name={s.icon} />
                </a>
              ))}
            </div>
          </div>

          {/* Contact */}
          <div className="space-y-5">
            <h3 className="text-xs font-bold tracking-widest uppercase text-accent">{t("footer.contact")}</h3>
            <ul className="space-y-3.5 text-sm text-white/60">
              <li className="flex items-start gap-3">
                <MapPin className="h-4 w-4 mt-0.5 shrink-0 text-accent/70" />
                <span className="leading-relaxed">
                  {t("footer.addressLine1")}<br />
                  {t("footer.addressLine2")}<br />
                  {t("footer.addressLine3")}
                </span>
              </li>
              <li className="flex items-center gap-3">
                <Phone className="h-4 w-4 shrink-0 text-accent/70" />
                <span>{t("footer.phone")}</span>
              </li>
              <li className="flex items-center gap-3">
                <Mail className="h-4 w-4 shrink-0 text-accent/70" />
                <span>{t("footer.email")}</span>
              </li>
            </ul>
          </div>

          {/* Quick Links */}
          <div className="space-y-5">
            <h3 className="text-xs font-bold tracking-widest uppercase text-accent">{t("footer.quickLinks")}</h3>
            <ul className="space-y-2.5">
              {navLinks.map((link) => (
                <li key={link.labelKey}>
                  <a
                    href={link.href}
                    className="inline-flex items-center gap-2 text-sm text-white/60 hover:text-accent transition-colors group/link"
                  >
                    <span className="w-1 h-1 rounded-full bg-accent/40 group-hover/link:bg-accent transition-colors" />
                    {t(link.labelKey)}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Leaf illustration */}
          <div className="hidden lg:flex items-center justify-center">
            <div className="relative">
              <div className="w-28 h-28 opacity-[0.12]">
                <Leaf className="w-full h-full text-accent" />
              </div>
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="w-14 h-14 rounded-full border border-accent/20 flex items-center justify-center">
                  <span className="text-[8px] font-bold text-accent/40 tracking-[0.2em]">SV</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="mt-14 pt-6 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-white/30">
          <p>{t("footer.copyright")}</p>
          <div className="flex gap-6">
            <a href="#" className="hover:text-accent transition-colors">{t("footer.privacy")}</a>
            <a href="#" className="hover:text-accent transition-colors">{t("footer.terms")}</a>
            <a href="#" className="hover:text-accent transition-colors">{t("footer.sitemap")}</a>
          </div>
        </div>
      </div>

      {/* Bottom landscape SVG */}
      <svg
        className="w-full h-16 text-surface"
        viewBox="0 0 1440 64"
        fill="currentColor"
        preserveAspectRatio="none"
        aria-hidden="true"
      >
        <path d="M0 64 C240 32 480 0 720 0 C960 0 1200 32 1440 64 L1440 0 L0 0 Z" />
      </svg>
    </footer>
  )
}
