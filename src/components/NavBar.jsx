import React from 'react'
import { ModeToggle } from "./mode-toggle"
import { LucideShoppingCart, Home, Calendar, Utensils, User, ShoppingCart } from 'lucide-react'
import { Link, NavLink } from 'react-router-dom'
import { useAuth } from '../context/auth-context.jsx'


export default function NavBar() {
  const { authMode } = useAuth();
  const active = "text-yellow-500 font-semibold"
  const base = "text-gray-800 dark:text-gray-200 hover:text-yellow-500 font-medium"

  const mobileItem = ({ isActive }) =>
    `flex-1 flex flex-col items-center justify-center gap-1 py-2 rounded-full transition-all duration-200 text-white ${
      isActive ? 'bg-white/10' : 'hover:bg-white/5'
    }`
  
  
  return (
    <>
    {/* Desktop top nav */}
    <div className="hidden md:block">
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
    </div>

    {/* Mobile bottom nav */}
      <nav className="md:hidden fixed bottom-0 left-0 right-0 z-50 nav-blur-bottom bg-gradient-to-t from-black/40 via-black/20 to-transparent pb-[env(safe-area-inset-bottom)]">
        <div className="flex items-center justify-between h-20 px-2">
          <NavLink to="/" className={mobileItem} aria-label="Home">
            <Home className="w-6 h-6" />
            <span className="text-xs font-bold">Home</span>
          </NavLink>
          <NavLink to="/book" className={mobileItem} aria-label="Book">
            <Calendar className="w-6 h-6" />
            <span className="text-xs font-bold">Book</span>
          </NavLink>
          <NavLink to="/order" className={mobileItem} aria-label="Order">
            <Utensils className="w-6 h-6" />
            <span className="text-xs font-bold">Order</span>
          </NavLink>
          <NavLink to="/checkout" className={mobileItem} aria-label="Basket">
            <ShoppingCart className="w-6 h-6" />
            <span className="text-xs font-bold">Basket</span>
          </NavLink>
          <NavLink to="/login" className={mobileItem} aria-label="Account">
            <User className="w-6 h-6" />
            <span className="text-xs font-bold">Account</span>
          </NavLink>
        </div>
      </nav>
    </>
  )
}
