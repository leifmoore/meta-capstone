import React from "react"
import { TypographyH1 } from "@/components/ui/TypographyH1"
import { ThemeProvider } from "@/components/theme-provider"
import NavBar from "./components/NavBar"


function App() {
  return (
    <div className="min-h-screen bg-[url('/bg-main.png')] bg-cover bg-center bg-fixed">
      <ThemeProvider defaultTheme="dark" storageKey="vite-ui-theme">
        <NavBar/>
        <main className="px-10 py-10">
        <TypographyH1 className="text-left">
          Little
           <br />
          <span className="text-[#FFE8B2]">
          Lemon</span>
        </TypographyH1>
        </main>
     </ThemeProvider>
    </div>
  )
}

export default App