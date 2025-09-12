import React from 'react'
import { Card, CardContent, CardDescription, CardFooter, CardTitle } from "@/components/ui/card"
import { TypographyH2 } from './typography/TypographyH2'
import { FaInstagram, FaLinkedinIn, FaGlobe } from 'react-icons/fa';

export default function FooterMenu() {
  return (
        <div className="flex justify-center items-stretch gap-8 p-4 w-full">
          <div className="flex-1 space-y-4">
           <TypographyH2>Navigation</TypographyH2>
              <ul>
              <li><a href="#" className="text-gray-800 dark:text-gray-200 hover:text-yellow-500">Home</a></li>
              <li><a href="#" className="text-gray-800 dark:text-gray-200 hover:text-yellow-500">Book</a></li>
              <li><a href="#" className="text-gray-800 dark:text-gray-200 hover:text-yellow-500 ">Order</a></li>
              <li><a href="#" className="text-gray-800 dark:text-gray-200 hover:text-yellow-500">Sign in</a></li>
              </ul>
          </div>
          <div className="flex-1 space-y-4">
              <TypographyH2>Contact</TypographyH2>
              <ul>
              <li><a href="#" className="text-gray-800 dark:text-gray-200 hover:text-yellow-500">Phone</a></li>
              <li><a href="#" className="text-gray-800 dark:text-gray-200 hover:text-yellow-500">Email</a></li>
              <li><a href="#" className="text-gray-800 dark:text-gray-200 hover:text-yellow-500 ">Directions</a></li>
              </ul>
          </div>
        </div>
  )
}
