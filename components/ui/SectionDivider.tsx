import { cn } from "@/lib/utils"

export function SectionDivider({ variant = "wave", className }: { variant?: "wave" | "curve", className?: string }) {
  return (
    <div className={cn("relative h-16 -mb-1 overflow-hidden", className)} aria-hidden="true">
      {variant === "wave" ? (
        <svg viewBox="0 0 1440 64" fill="#F8F9FA" preserveAspectRatio="none" className="absolute bottom-0 w-full h-16">
          <path d="M0 48 C240 0 480 0 720 32 C960 64 1200 64 1440 48 L1440 64 L0 64 Z" />
        </svg>
      ) : (
        <svg viewBox="0 0 1440 60" fill="#F8F9FA" preserveAspectRatio="none" className="absolute bottom-0 w-full h-15">
          <path d="M0 30 C360 60 1080 60 1440 30 L1440 60 L0 60 Z" />
        </svg>
      )}
    </div>
  )
}
