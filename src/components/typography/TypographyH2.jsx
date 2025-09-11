import { cn } from "@/lib/utils"
export function TypographyH2({ children, className }) {
return (
<h2 className={cn("scroll-m-20 font-semibold tracking-normal mt-4 first:mt-0 font-['Inter ,sans-serif'] text-xl sm:text-2xl md:text-3xl", className)}>
{children}
</h2>
)
}
