import React from 'react'
import { ModeToggle } from "./mode-toggle"
import { LucideShoppingCart } from 'lucide-react'
import { Link, NavLink } from 'react-router-dom'
import { useAuth } from '../context/auth-context.jsx'


export default function NavBar() {
  const { authMode } = useAuth();
  const active = "text-yellow-500 font-semibold"
  const base = "text-gray-800 dark:text-gray-200 hover:text-yellow-500 font-medium"
  
  
  return (
    <nav className='fixed nav-blur-top top-0 left-0 right-0 z-50 flex mx-auto  py-4 px-10 justify-between items-center w-full '>
        <Link to="/" className="font-semibold text-lg">
          <img src="/logo.png" alt="Little Lemon Logo"  className="h-12 w-auto"/>
        </Link>
        <ul>
          <li className="inline-block mx-4">
            <NavLink to="/" className={({ isActive }) => isActive ? active : base}>
              Home
            </NavLink>
          </li>
          <li className="inline-block mx-4">
            <NavLink to="/book" className={({ isActive}) => isActive ? active : base}>
              Book
            </NavLink>
          </li>
          <li className="inline-block mx-4">
            <NavLink to="/order" className={({ isActive}) => isActive ? active : base}>
              Order
            </NavLink>
          </li>
          <li className="inline-block mx-4">
            <NavLink to="/login" className={({ isActive }) => isActive ? active : base}>
             {authMode === "signin" ? "Sign In" : "Sign Up"}
            </NavLink>
          </li>        
          </ul>
        <div className='flex items-center'>
          {/* <ModeToggle /> */}
          <NavLink to="/checkout" className={({ isActive }) => isActive ? active : base}>
            <LucideShoppingCart size={24} />
          </NavLink>
        </div>
    </nav>
  )
}
