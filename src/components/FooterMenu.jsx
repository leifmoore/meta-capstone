import React from 'react'
import { Card, CardContent, CardDescription, CardFooter, CardTitle } from "@/components/ui/card"
import { TypographyH2 } from './typography/TypographyH2'

export default function FooterMenu() {
  return (
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-8 pl-4">
          <div className="space-y-4">
           <TypographyH2>Navigation</TypographyH2>
              <ul>
              <li><a href="#" className="text-gray-800 dark:text-gray-200 hover:text-yellow-500">Home</a></li>
              <li><a href="#" className="text-gray-800 dark:text-gray-200 hover:text-yellow-500">Book</a></li>
              <li><a href="#" className="text-gray-800 dark:text-gray-200 hover:text-yellow-500 ">Order</a></li>
              <li><a href="#" className="text-gray-800 dark:text-gray-200 hover:text-yellow-500">Sign in</a></li>
              </ul>
          </div>
          <div className="space-y-4">
              <TypographyH2>Contact</TypographyH2>
              <ul>
              <li><a href="#" className="text-gray-800 dark:text-gray-200 hover:text-yellow-500">Phone</a></li>
              <li><a href="#" className="text-gray-800 dark:text-gray-200 hover:text-yellow-500">Email</a></li>
              <li><a href="#" className="text-gray-800 dark:text-gray-200 hover:text-yellow-500 ">Directions</a></li>
              </ul>
          </div>
          <div className="space-y-4">
              <TypographyH2>Social Media</TypographyH2>
              <ul>
              <li><a href="#" className="text-gray-800 dark:text-gray-200 hover:text-yellow-500">Instagram</a></li>
              <li><a href="#" className="text-gray-800 dark:text-gray-200 hover:text-yellow-500">TikTok</a></li>
              <li><a href="#" className="text-gray-800 dark:text-gray-200 hover:text-yellow-500 ">LinkedIn</a></li>
              </ul>
          </div>
        </div>
  )
}
