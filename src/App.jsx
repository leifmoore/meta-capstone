import React from "react"
import { TypographyH1 } from "@/components/ui/TypographyH1"
import { ThemeProvider } from "@/components/theme-provider"
import NavBar from "./components/NavBar"


function App() {
  return (
    <>
      <ThemeProvider defaultTheme="dark" storageKey="vite-ui-theme">
        <NavBar/>
        <main>
        <TypographyH1 className="text-left">
          Little
           <br />
          <span className="text-[#FFE8B2]">
          Lemon</span>
        </TypographyH1>
        </main>
     </ThemeProvider>
    </>
  )
}

export default App