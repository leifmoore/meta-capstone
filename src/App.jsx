import React from "react"
import Home from "./pages/Home"
import SignIn from "./pages/SignIn"
import Book from "./pages/Book"
import Order from "./pages/Order"
import Checkout from "./pages/Checkout"
import { Routes, Route } from "react-router-dom"
import NavBar from "./components/NavBar"
import Footer from "./pages/Footer"
import ScrollToTop from "./lib/ScrollToTop"


function App() {
  return (
    <>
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