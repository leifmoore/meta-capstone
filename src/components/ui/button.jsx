import * as React from "react"
import { Slot } from "@radix-ui/react-slot"
import { cva } from "class-variance-authority";

import { cn } from "@/lib/utils"

const buttonVariants = cva(
  "inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-3xl text-sm font-medium disabled:pointer-events-none disabled:opacity-50 [&_svg]:pointer-events-none [&_svg:not([class*='size-'])]:size-4 shrink-0 [&_svg]:shrink-0 outline-none focus-visible:border-ring focus-visible:ring-ring/50 focus-visible:ring-[3px] aria-invalid:ring-destructive/20 dark:aria-invalid:ring-destructive/40 aria-invalid:border-destructive " +
    // motion + press feedback
    "transform-gpu will-change-transform transition-transform duration-150 ease-out active:duration-75 active:ease-in touch-manipulation select-none [-webkit-tap-highlight-color:transparent] " +
    // CSS-only fallback via :active and JS-driven data-pressed for touch/keys
    "active:translate-y-[1px] active:scale-[.98] data-[pressed=true]:translate-y-[1px] data-[pressed=true]:scale-[.98] motion-reduce:transition-none motion-reduce:active:scale-100 motion-reduce:active:translate-y-0",
  {
    variants: {
      variant: {
        default:
          "bg-[hsl(45,100%,85%,1)] hover:bg-[hsl(45,100%,85%,0.9)] text-primary-foreground shadow-xs",
        destructive:
          "bg-destructive text-white shadow-xs hover:bg-destructive/90 focus-visible:ring-destructive/20 dark:focus-visible:ring-destructive/40 dark:bg-destructive/60",
        outline:
          "border border-[hsl(45,100%,85%,1)] text-[hsl(45,100%,85%,1)] bg-background shadow-xs " +
          "hover:bg-accent hover:text-accent-foreground " +
          "dark:bg-input/30 dark:border-[hsl(45,100%,85%,0.8)] dark:hover:bg-input/50",
        secondary:
          "bg-secondary text-secondary-foreground shadow-xs hover:bg-secondary/80",
        ghost:
          "hover:bg-accent hover:text-accent-foreground hover:border border-[hsl(45,100%,85%,0.8)] dark:hover:bg-accent/20",
        link: 
          "text-primary underline-offset-4 hover:underline ",
        blur: 
          "backdrop-blur-md bg-white/10 dark:bg-black/20 " + 
          "border border-white/20 dark:border-white/10 " +
          "text-black dark:text-white shadow-xs  " +
          "hover:bg-white/15 dark:hover:bg-black/30",
      },
      size: {
        default: "h-9 px-4 py-2 has-[>svg]:px-3",
        round: "h-6 w-6 rounded-xl p-2 has-[>svg]:px-2",
        sm: "h-8 rounded-xl gap-1.5 px-3 has-[>svg]:px-2.5",
        lg: "h-10 rounded-3xl p-6 has-[>svg]:px-4",
        icon: "size-9",
      },
    },
    defaultVariants: {
      variant: "default",
      size: "default",
    },
  }
)

function Button({
  className,
  variant,
  size,
  asChild = false,
  onPointerDown,
  onPointerUp,
  onPointerCancel,
  onKeyDown,
  onKeyUp,
  ...props
}) {
  const Comp = asChild ? Slot : "button"
  const [pressed, setPressed] = React.useState(false)

  function handlePointerDown(e) {
    setPressed(true)
    onPointerDown?.(e)
  }
  function handlePointerUp(e) {
    setPressed(false)
    onPointerUp?.(e)
  }
  function handlePointerCancel(e) {
    setPressed(false)
    onPointerCancel?.(e)
  }
  function handleKeyDown(e) {
    if (e.key === ' ' || e.key === 'Enter') setPressed(true)
    onKeyDown?.(e)
  }
  function handleKeyUp(e) {
    if (e.key === ' ' || e.key === 'Enter') setPressed(false)
    onKeyUp?.(e)
  }

  return (
    <Comp
      data-slot="button"
      data-pressed={pressed ? "true" : undefined}
      onPointerDown={handlePointerDown}
      onPointerUp={handlePointerUp}
      onPointerCancel={handlePointerCancel}
      onKeyDown={handleKeyDown}
      onKeyUp={handleKeyUp}
      className={cn(buttonVariants({ variant, size, className }))}
      {...props} />
  );
}

export { Button, buttonVariants }
