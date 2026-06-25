"use client"

import { useState, useEffect } from "react"
import { motion, useMotionValueEvent, useScroll } from "motion/react"
import { Menu, X, Leaf } from "lucide-react"
import { cn } from "@/lib/utils"
import { Button } from "@/components/ui/Button"
import { LanguageToggle } from "@/components/ui/LanguageToggle"
import { navLinks } from "@/lib/constants"
import { useLanguage } from "@/contexts/LanguageContext"

export function Navbar() {
  const { t } = useLanguage()
  const [isOpen, setIsOpen] = useState(false)
  const [hidden, setHidden] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const { scrollY } = useScroll()

  useMotionValueEvent(scrollY, "change", (latest) => {
    const prev = scrollY.getPrevious()
    if (prev === undefined) return
    setHidden(latest > 100 && latest > prev)
    setScrolled(latest > 20)
  })

  useEffect(() => {
    document.body.style.overflow = isOpen ? "hidden" : ""
    return () => { document.body.style.overflow = "" }
  }, [isOpen])

  return (
    <>
      {/* Utility bar */}
      <div className={cn(
        "hidden md:flex h-9 items-center justify-end px-6 transition-all duration-300",
        scrolled
          ? "bg-primary/5 border-b border-primary/10"
          : "bg-gradient-to-r from-primary/5 to-primary/10 border-b border-primary/10"
      )}>
        <LanguageToggle />
      </div>

      <motion.nav
        variants={{
          visible: { y: 0 },
          hidden: { y: "-100%" },
        }}
        animate={hidden ? "hidden" : "visible"}
        transition={{ duration: 0.3, ease: "easeOut" }}
        className={cn(
          "sticky top-0 z-40 transition-all duration-300",
          scrolled
            ? "border-b border-gray-100 bg-white/95 backdrop-blur-lg shadow-sm"
            : "border-b border-gray-100 bg-white/90 backdrop-blur-md"
        )}
        aria-label="Main navigation"
      >
        <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6">
          {/* Logo */}
          <a href="#" className="flex items-center gap-3 shrink-0 group">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-primary to-primary-dark text-white text-sm font-bold shadow-sm transition-transform group-hover:scale-105">
              सू
            </div>
            <div className="flex flex-col leading-tight">
              <span className="text-sm font-bold text-primary">सूर्यपुरा</span>
              <span className="text-[10px] text-gray-400 -mt-0.5 tracking-wide">Suryapura Gram Vikas</span>
            </div>
          </a>

          {/* Desktop nav */}
          <div className="hidden lg:flex items-center gap-1">
            {navLinks.map((link) => (
              <a
                key={link.labelKey}
                href={link.href}
                className="px-3 py-2 text-sm font-medium text-gray-500 hover:text-primary rounded-lg hover:bg-primary/5 transition-colors"
              >
                {t(link.labelKey)}
              </a>
            ))}
          </div>

          {/* Desktop CTA */}
          <div className="hidden lg:flex items-center gap-4">
            <Button size="sm" variant="primary" className="shadow-sm">
              <Leaf className="h-3.5 w-3.5" />
              {t("nav.digitalId")}
            </Button>
          </div>

          {/* Mobile hamburger + lang toggle */}
          <div className="lg:hidden flex items-center gap-2">
            <LanguageToggle />
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="flex items-center justify-center w-10 h-10 rounded-lg hover:bg-gray-100 transition-colors"
              aria-label={isOpen ? "Close menu" : "Open menu"}
              aria-expanded={isOpen}
            >
              {isOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>

        {/* Mobile menu */}
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className="lg:hidden border-t border-gray-100 bg-white overflow-hidden"
          >
            <div className="px-4 py-4 space-y-1">
              {navLinks.map((link) => (
                <a
                  key={link.labelKey}
                  href={link.href}
                  onClick={() => setIsOpen(false)}
                  className="block px-3 py-2.5 text-sm font-medium text-gray-500 hover:text-primary rounded-lg hover:bg-primary/5 transition-colors"
                >
                  {t(link.labelKey)}
                </a>
              ))}
              <div className="pt-4 mt-2 border-t border-gray-100">
                <Button size="sm" variant="primary" className="w-full">
                  <Leaf className="h-3.5 w-3.5" />
                  {t("nav.digitalId")}
                </Button>
              </div>
            </div>
          </motion.div>
        )}
      </motion.nav>
    </>
  )
}
