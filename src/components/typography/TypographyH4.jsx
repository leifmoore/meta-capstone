import { cn } from "@/lib/utils"
export function TypographyH4({ children, className }) {
return (
<h4 className={cn("scroll-m-20 font-semibold tracking-tight mt-4 first:mt-0 font-['Inter ,sans-serif'] text-base sm:text-lg md:text-xl", className)}>
{children}
</h4>
)
}
