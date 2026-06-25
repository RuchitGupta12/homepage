"use client"

import { forwardRef, type ButtonHTMLAttributes, type ReactNode } from "react"
import { cn } from "@/lib/utils"

type ButtonVariant = "primary" | "secondary" | "outline" | "ghost"
type ButtonSize = "sm" | "md" | "lg"

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: ButtonVariant
  size?: ButtonSize
  children: ReactNode
}

const variantStyles: Record<ButtonVariant, string> = {
  primary:
    "bg-gradient-to-br from-primary to-primary-dark text-white hover:from-primary-light hover:to-primary shadow-md hover:shadow-lg active:shadow-sm",
  secondary:
    "bg-gradient-to-br from-accent to-accent-dark text-primary-dark hover:from-accent-dark hover:to-accent shadow-md hover:shadow-lg active:shadow-sm",
  outline:
    "border-2 border-primary text-primary hover:bg-primary hover:text-white active:bg-primary-dark",
  ghost: "text-primary hover:bg-primary/10 active:bg-primary/20",
}

const sizeStyles: Record<ButtonSize, string> = {
  sm: "px-5 py-2.5 text-sm",
  md: "px-7 py-3 text-base",
  lg: "px-9 py-4 text-lg",
}

export const Button = forwardRef<HTMLButtonElement, ButtonProps>(
  ({ variant = "primary", size = "md", className, children, onClick, ...props }, ref) => {
    const handleClick = (e: React.MouseEvent<HTMLButtonElement>) => {
      const btn = e.currentTarget
      const ripple = document.createElement("span")
      const rect = btn.getBoundingClientRect()
      const x = e.clientX - rect.left
      const y = e.clientY - rect.top
      const diameter = Math.max(rect.width, rect.height) * 2
      ripple.style.cssText = `
        position: absolute;
        top: ${y}px;
        left: ${x}px;
        width: 0;
        height: 0;
        border-radius: 50%;
        background: rgba(255,255,255,0.25);
        transform: translate(-50%, -50%);
        pointer-events: none;
      `
      btn.style.position = "relative"
      btn.style.overflow = "hidden"
      btn.appendChild(ripple)
      const anim = ripple.animate(
        [
          { width: "0", height: "0", opacity: 1 },
          { width: `${diameter}px`, height: `${diameter}px`, opacity: 0 },
        ],
        { duration: 500, easing: "cubic-bezier(0.16, 1, 0.3, 1)" }
      )
      anim.onfinish = () => ripple.remove()
      onClick?.(e)
    }

    return (
      <button
        ref={ref}
        className={cn(
          "inline-flex items-center justify-center gap-2 rounded-xl font-semibold transition-all duration-200 active:scale-[0.97] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 cursor-pointer",
          variantStyles[variant],
          sizeStyles[size],
          className
        )}
        onClick={handleClick}
        {...props}
      >
        {children}
      </button>
    )
  }
)
Button.displayName = "Button"
