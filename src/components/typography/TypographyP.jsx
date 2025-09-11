import { cn } from "@/lib/utils"
export function TypographyP({ children, className }) {
return (
<p className={cn("leading-7 [&:not(:first-child)]:mt-6 font-['Inter ,sans-serif']", className)}>
{children}
</p>
)
}
