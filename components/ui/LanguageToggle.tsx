"use client"

import { useLanguage } from "@/contexts/LanguageContext"
import { cn } from "@/lib/utils"

export function LanguageToggle() {
  const { lang, setLang } = useLanguage()

  return (
    <div className="flex items-center gap-1 text-xs font-medium" role="radiogroup" aria-label="Language selection">
      <button
        role="radio"
        aria-checked={lang === "hi"}
        onClick={() => setLang("hi")}
        className={cn(
          "px-2 py-1 rounded-md transition-colors duration-150",
          lang === "hi"
            ? "bg-primary text-white"
            : "text-muted hover:text-primary hover:bg-primary/10"
        )}
      >
        हिन्दी
      </button>
      <span className="text-gray-300">|</span>
      <button
        role="radio"
        aria-checked={lang === "en"}
        onClick={() => setLang("en")}
        className={cn(
          "px-2 py-1 rounded-md transition-colors duration-150",
          lang === "en"
            ? "bg-primary text-white"
            : "text-muted hover:text-primary hover:bg-primary/10"
        )}
      >
        English
      </button>
    </div>
  )
}
