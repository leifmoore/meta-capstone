import React from 'react'
import { ModeToggle } from "./mode-toggle"
import { LucideShoppingCart } from 'lucide-react'


export default function NavBar() {
  return (
    <nav className='fixed nav-blur-top top-0 left-0 right-0 z-50 flex mx-auto  py-4 px-10 justify-between items-center w-full '>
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
          {/* <ModeToggle /> */}
          <LucideShoppingCart className="ml-4 text-gray-800 dark:text-gray-200 hover:text-yellow-500" size={24} />
        </div>
        

    </nav>
  )
}
