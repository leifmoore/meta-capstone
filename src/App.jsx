import React from "react"
import { ThemeProvider } from "@/components/theme-provider"
import NavBar from "./components/NavBar"
import Hero from "./pages/Hero"
import Menu from "./pages/Menu"
import Reviews from "./pages/Reviews"
import About from "./pages/About"
import Footer from "./pages/Footer"


function App() {
  return (
    <>
      <ThemeProvider defaultTheme="dark" storageKey="vite-ui-theme">
        <NavBar/>
        <main className="px-10 py-20 justify-between">
          <section className="min-h-[calc(100vh-5rem)] flex items-center">
            <Hero />
          </section>
          <section className="min-h-[calc(100vh-5rem)] flex items-center">
            <Menu/>
          </section>
           <section className="min-h-[calc(100vh-5rem)] flex items-center">
            <Reviews/>
          </section>
          <section className="min-h-[calc(100vh-5rem)] flex items-center">
            <About/>
          </section>
        </main>
        <footer className="min-h-[calc(100vh-5rem)] w-full flex items-center nav-blur-bottom">
            <Footer/>
        </footer>
     </ThemeProvider>
    </>
  )
}

export default App