import React from 'react'
import { ModeToggle } from "./mode-toggle"

export default function NavBar() {
  return (
    <nav className='flex mb-8 mx-auto border-b border-gray-200 dark:border-gray-700 py-4 px-8 justify-between items-center w-full'>
       <a href="#" className="font-semibold text-lg">
        <img src="/logo.png" alt="Little Lemon Logo"  className="h-12 w-auto"/>
        </a>
        <ul>
          <li className="inline-block mx-4"><a href="#" className="text-gray-800 dark:text-gray-200 hover:text-yellow-500">Home</a></li>
          <li className="inline-block mx-4"><a href="#" className="text-gray-800 dark:text-gray-200 hover:text-yellow-500">About</a></li>
          <li className="inline-block mx-4"><a href="#" className="text-gray-800 dark:text-gray-200 hover:text-yellow-500">Menu</a></li>
          <li className="inline-block mx-4"><a href="#" className="text-gray-800 dark:text-gray-200 hover:text-yellow-500">Reservations</a></li>
          <li className="inline-block mx-4"><a href="#" className="text-gray-800 dark:text-gray-200 hover:text-yellow-500">Order Online</a></li>
          <li className="inline-block mx-4"><a href="#" className="text-gray-800 dark:text-gray-200 hover:text-yellow-500">Login</a></li>
        </ul>
        <ModeToggle />
    </nav>
  )
}
