import React from "react"
import NavBar from "../components/NavBar"
import Hero from "../pages/Hero"
import Menu from "../pages/Menu"
import Reviews from "../pages/Reviews"
import About from "../pages/About"
import Footer from "../pages/Footer"


function Home() {
  return (
    <>
        <main className="container mx-auto px-4 justify-between pt-20">
          <section className="min-h-[calc(100vh-5rem)] flex items-center">
            <Hero />
          </section>
          <section id="menu" className="min-h-[calc(100vh-5rem)] flex items-center">
            <Menu/>
          </section>
           <section className="min-h-[calc(100vh-5rem)] flex items-center">
            <Reviews/>
          </section>
          <section className="min-h-[calc(100vh-5rem)] flex items-center">
            <About/>
          </section>
        </main>
    </>
  )
}

export default Home
