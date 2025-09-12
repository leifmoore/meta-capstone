import React from "react"
import Home from "./pages/Home"
import SignIn from "./pages/SignIn"
import Book from "./pages/Book"
import Order from "./pages/Order"
import Checkout from "./components/forms/CheckoutFormFlow"
import { Routes, Route } from "react-router-dom"
import NavBar from "./components/NavBar"
import Footer from "./pages/Footer"
import ScrollToTop from "./lib/ScrollToTop"


function App() {
  return (
    <>
    <div aria-hidden="true" className="fixed inset-0 -z-10 bg-[url('/bg-main.png')] bg-no-repeat bg-top bg-[length:auto_100svh] md:bg-cover md:bg-center" />
     <NavBar/>
        <ScrollToTop/>
        <Routes>
          <Route path ="/" element ={<Home/>}/>
          <Route path ="/login" element ={<SignIn/>}/>
          <Route path ="/book" element ={<Book/>}/>
          <Route path ="/order" element ={<Order/>}/>
          <Route path ="/checkout" element ={<Checkout/>}/>
        </Routes>
      <Footer/>
    </>
  )
}

export default App