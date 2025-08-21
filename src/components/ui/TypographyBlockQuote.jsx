export function TypographyBlockquote({children}) {
  return (
    <blockquote className="mt-6 border-l-2 pl-6 italic">
        {children}
    </blockquote>
  )
}


// &quot; must be used inline to add quotes around the text, e.g. &quot;This is a quote&quot;
