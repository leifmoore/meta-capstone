import { cn } from "@/lib/utils"
export function TypographyH3({ children, className }) {
return (
<h3 className={cn("scroll-m-20 font-semibold tracking-tight mt-4 first:mt-0 font-['Inter ,sans-serif'] text-lg sm:text-xl md:text-2xl", className)}>
{children}
</h3>
)
}