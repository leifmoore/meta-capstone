import React from 'react'
import { ModeToggle } from "./mode-toggle"
import { LucideShoppingCart } from 'lucide-react'


export default function NavBar() {
  return (
    <nav className='flex mb-8 mx-auto border-b border-gray-200 dark:border-gray-700 py-4 px-8 justify-between items-center w-full'>
       <a href="#" className="font-semibold text-lg">
        <img src="/logo.png" alt="Little Lemon Logo"  className="h-12 w-auto"/>
        </a>
        <ul>
          <li className="inline-block mx-4"><a href="#" className="text-gray-800 dark:text-gray-200 hover:text-yellow-500">Home</a></li>
          <li className="inline-block mx-4"><a href="#" className="text-gray-800 dark:text-gray-200 hover:text-yellow-500">Book</a></li>
          <li className="inline-block mx-4"><a href="#" className="text-gray-800 dark:text-gray-200 hover:text-yellow-500 ">Order</a></li>
          <li className="inline-block mx-4"><a href="#" className="text-gray-800 dark:text-gray-200 hover:text-yellow-500">Login</a></li>
        </ul>
        <div className='flex items-center'>
          <ModeToggle />
          <LucideShoppingCart className="ml-4 text-gray-800 dark:text-gray-200 hover:text-yellow-500" size={24} />
        </div>
        

    </nav>
  )
}
