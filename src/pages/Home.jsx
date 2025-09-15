import React, { useEffect, useRef } from "react"
import { useLocation, useNavigate } from "react-router-dom"
import NavBar from "../components/NavBar"
import Hero from "../pages/Hero"
import Menu from "../pages/Menu"
import Reviews from "../pages/Reviews"
import About from "../pages/About"
import Footer from "../pages/Footer"


function Home() {
  const menuRef = useRef(null)
  const navigate = useNavigate()
  const location = useLocation()

  // Keep URL hash in sync with whether the #menu section is in view.
  // When leaving the order section, reset to home (no hash).
  useEffect(() => {
    const el = menuRef.current
    if (!el) return

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry) return
        if (entry.isIntersecting) {
          if (location.hash !== "#menu") navigate("/#menu", { replace: true })
        } else {
          if (location.hash === "#menu") navigate("/", { replace: true })
        }
      },
      { threshold: 0.4 }
    )

    observer.observe(el)
    return () => observer.disconnect()
  }, [navigate, location.hash])
  return (
    <>
        <main className="container mx-auto px-4 justify-between pt-20">
          <section className="min-h-[calc(100vh-5rem)] flex items-center">
            <Hero />
          </section>
          <section id="menu" ref={menuRef} className="min-h-[calc(100vh-5rem)] flex items-center">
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
