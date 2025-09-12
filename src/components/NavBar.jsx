import React from 'react'
import { ModeToggle } from "./mode-toggle"
import { LucideShoppingCart, Home, Calendar, Utensils, User, ShoppingCart } from 'lucide-react'
import { Link, NavLink, useLocation } from 'react-router-dom'
import { useAuth } from '../context/auth-context.jsx'
import { useCart } from '@/context/cart-context.jsx'


export default function NavBar() {
  const { authMode } = useAuth();
  const { count } = useCart();
  const active = "text-yellow-500 font-semibold"
  const base = "text-gray-800 dark:text-gray-200 hover:text-yellow-500 font-medium"
  const { pathname, hash } = useLocation();
  const menuActive = pathname === '/' && hash === '#menu';
  const homeActive = pathname === '/' && (!hash || hash === '');

  const mobileItemClass = (isActive) =>
    `flex-1 flex flex-col items-center justify-center gap-1 py-2 rounded-full text-white ${isActive ? 'bg-white/10' : 'hover:bg-white/5'}`

  const handleHomeClick = (e) => {
    // If already on Home without a hash, force scroll to top smoothly
    if (homeActive) {
      e.preventDefault();
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  }
  
  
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
              <NavLink to="/" onClick={handleHomeClick} className={() => (homeActive ? active : base)} end>
                Home
              </NavLink>
            </li>
            <li className="inline-block mx-4">
              <NavLink to="/book" className={({ isActive}) => isActive ? active : base}>
                Book
              </NavLink>
            </li>
            <li className="inline-block mx-4">
              <NavLink to="/#menu" className={() => (menuActive ? active : base)}>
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
              <div className="relative">
                <LucideShoppingCart size={24} />
                {count > 0 && (
                  <span className="absolute -top-2 -right-2 min-w-5 h-5 px-1 rounded-full bg-red-500 text-white text-xs font-bold flex items-center justify-center">
                    {count}
                  </span>
                )}
              </div>
            </NavLink>
          </div>
      </nav>
    </div>

    {/* Mobile bottom nav */}
      <nav className="md:hidden fixed bottom-4 left-1/2 z-50 w-[92%] max-w-md -translate-x-1/2
                rounded-full bg-black/30 backdrop-blur-md pb-[env(safe-area-inset-bottom)] mb-5">
        <div className="flex items-center justify-between h-16 px-3">
          <NavLink to="/" onClick={handleHomeClick} className={() => mobileItemClass(homeActive)} aria-label="Home">
            <Home className="w-6 h-6" />
            <span className="text-xs font-bold">Home</span>
          </NavLink>
          <NavLink to="/book" className={({ isActive }) => mobileItemClass(isActive)} aria-label="Book">
            <Calendar className="w-6 h-6" />
            <span className="text-xs font-bold">Book</span>
          </NavLink>
          <NavLink to="/#menu" className={() => mobileItemClass(menuActive)} aria-label="Order">
            <Utensils className="w-6 h-6" />
            <span className="text-xs font-bold">Order</span>
          </NavLink>
          <NavLink to="/checkout" className={({ isActive }) => mobileItemClass(isActive)} aria-label="Basket">
            <div className="relative">
              <ShoppingCart className="w-6 h-6" />
              {count > 0 && (
                <span className="absolute -top-2 -right-3 min-w-5 h-5 px-1 rounded-full bg-red-500 text-white text-[10px] font-bold flex items-center justify-center">
                  {count}
                </span>
              )}
            </div>
            <span className="text-xs font-bold">Basket</span>
          </NavLink>
          <NavLink to="/login" className={({ isActive }) => mobileItemClass(isActive)} aria-label="Account">
            <User className="w-6 h-6" />
            <span className="text-xs font-bold">Account</span>
          </NavLink>
        </div>
      </nav>
    </>
  )
}
