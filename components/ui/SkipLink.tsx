"use client"

import { useLanguage } from "@/contexts/LanguageContext"

export function SkipLink() {
  const { t } = useLanguage()
  return (
    <a href="#main-content" className="skip-link" id="skip-link">
      {t("a11y.skipToContent")}
    </a>
  )
}
