import React from 'react'
import { ModeToggle } from "./mode-toggle"
import { TypographyP } from './ui/TypographyP'

export default function NavBar() {
  return (
    <nav className='flex mb-8 mx-auto border-b border-gray-200 dark:border-gray-700 py-4 px-8 justify-between items-center w-full'>
       <a href="#" className="font-semibold text-lg">
        <img src="public/logo.png" alt="Little Lemon Logo"  className="h-12 w-auto"/>
        </a>
        <ModeToggle />
    </nav>
  )
}
