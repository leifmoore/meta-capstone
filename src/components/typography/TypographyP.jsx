export function TypographyP({ children }) {
  return (
    <p className="leading-7 [&:not(:first-child)]:mt-6 font-['Inter ,sans-serif']">
    {children}
    </p>
  )
}
