import { forwardRef, type HTMLAttributes, type ReactNode } from "react"
import { cn } from "@/lib/utils"

interface CardProps extends HTMLAttributes<HTMLDivElement> {
  children: ReactNode
  hover?: boolean
  accent?: "gold" | "green" | "none"
}

export const Card = forwardRef<HTMLDivElement, CardProps>(
  ({ className, children, hover = true, accent = "none", ...props }, ref) => {
    return (
      <div
        ref={ref}
        className={cn(
          "relative bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden",
          hover && "transition-all duration-300 hover:-translate-y-1 hover:shadow-lg",
          accent === "gold" && "before:absolute before:top-0 before:left-0 before:w-1 before:h-full before:bg-gradient-to-b before:from-accent before:to-accent-dark before:rounded-l",
          accent === "green" && "before:absolute before:top-0 before:left-0 before:w-1 before:h-full before:bg-gradient-to-b before:from-primary before:to-primary-light before:rounded-l",
          className
        )}
        {...props}
      >
        {children}
      </div>
    )
  }
)
Card.displayName = "Card"
