import { cn } from "@/lib/utils"
export function TypographyH1({ children, className }) {
return (
<h1 className={cn("scroll-m-20 mt-4 font-extrabold tracking-normal text-balance font-['Inter ,sans-serif'] text-7xl sm:text-8xl lg:text-8xl", className)}>
{children}
</h1>
)
}