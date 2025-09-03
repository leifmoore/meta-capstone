import React from "react"
import { ThemeProvider } from "@/components/theme-provider"
import Home from "./pages/Home"
import SignIn from "./pages/SignIn"
import Book from "./pages/Book"
import Order from "./pages/Order"
import Checkout from "./pages/Checkout"
import { Routes, Route } from "react-router-dom"


function App() {
  return (
    <>
      <ThemeProvider defaultTheme="dark" storageKey="vite-ui-theme">
        <Routes>
          <Route path ="/" element ={<Home/>}/>
          <Route path ="/login" element ={<SignIn/>}/>
          <Route path ="/book" element ={<Book/>}/>
          <Route path ="/order" element ={<Order/>}/>
          <Route path ="/checkout" element ={<Checkout/>}/>
        </Routes>
      </ThemeProvider>
    </>
  )
}

export default App