import React from "react"
import { ThemeProvider } from "@/components/theme-provider"
import NavBar from "./components/NavBar"
import Hero from "./pages/Hero"
import Menu from "./pages/Menu"
import Reviews from "./pages/Reviews"


function App() {
  return (
    <>
      <ThemeProvider defaultTheme="dark" storageKey="vite-ui-theme">
        <NavBar/>
        <main className="px-10 py-20">
          <section className="min-h-[calc(100vh-5rem)] flex items-center">
            <Hero />
          </section>
          <section className="min-h-[calc(100vh-5rem)] flex items-center">
            <Menu/>
          </section>
           <section className="min-h-[calc(100vh-5rem)] flex items-center">
            <Reviews/>
          </section>
        </main>
     </ThemeProvider>
    </>
  )
}

export default App