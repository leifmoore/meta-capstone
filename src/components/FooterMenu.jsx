import React from 'react'
import { Card, CardContent, CardDescription, CardFooter, CardTitle } from "@/components/ui/card"
import { TypographyH2 } from './typography/TypographyH2'
import { FaInstagram, FaLinkedinIn, FaGlobe } from 'react-icons/fa'
import { NavLink } from 'react-router-dom'


export default function FooterMenu() {
  const active = "text-yellow-500 font-semibold"
  const base = "text-gray-800 dark:text-gray-200 hover:text-yellow-500 font-medium"

  return (
        <div className="flex justify-center items-stretch gap-8 p-4 w-full">
          <div className="flex-1 space-y-4">
           <TypographyH2>Navigation</TypographyH2>
              <ul>
                <li> 
                  <NavLink to="/" className={({ isActive }) => isActive ? active : base}>
                    Home
                  </NavLink>
                </li>
                <li>
                  <NavLink to="/book" className={({ isActive }) => isActive ? active : base }>
                    Book
                  </NavLink>
                </li>
                <li>
                  <NavLink to="/order" className={({ isActive }) => isActive ? active : base }>
                    Order
                  </NavLink>
                </li>
                  <li>
                  <NavLink to="/login" className={({ isActive }) => isActive ? active : base }>
                    Sign In
                  </NavLink>
                </li>              
              </ul>
          </div>
          <div className="flex-1 space-y-4">
              <TypographyH2>Contact</TypographyH2>
              <ul>
              <li><a href="tel:5551234567" className="text-gray-800 dark:text-gray-200 hover:text-yellow-500">Phone</a></li>
              <li><a href="mailto:hello@example.com" className="text-gray-800 dark:text-gray-200 hover:text-yellow-500">Email</a></li>
              <li><a href="https://maps.google.com/" className="text-gray-800 dark:text-gray-200 hover:text-yellow-500 ">Directions</a></li>
              </ul>
          </div>
        </div>
  )
}
