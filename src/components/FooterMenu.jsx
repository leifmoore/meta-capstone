import React from 'react'
import { Card, CardContent, CardDescription, CardFooter, CardTitle } from "@/components/ui/card"
import { TypographyH2 } from './typography/TypographyH2'

export default function FooterMenu() {
  return (
        <div className="grid grid-cols-3 gap-8">
          <div className="space-y-4">
           <TypographyH2>Navigation</TypographyH2>
              <ul>
              <li><a href="#" className="text-gray-800 dark:text-gray-200 hover:text-yellow-500">Link</a></li>
              <li><a href="#" className="text-gray-800 dark:text-gray-200 hover:text-yellow-500">Link</a></li>
              <li><a href="#" className="text-gray-800 dark:text-gray-200 hover:text-yellow-500 ">Link</a></li>
              <li><a href="#" className="text-gray-800 dark:text-gray-200 hover:text-yellow-500">Link</a></li>
              </ul>
          </div>
          <div className="space-y-4">
              <TypographyH2>Contact</TypographyH2>
              <ul>
              <li><a href="#" className="text-gray-800 dark:text-gray-200 hover:text-yellow-500">Link</a></li>
              <li><a href="#" className="text-gray-800 dark:text-gray-200 hover:text-yellow-500">Link</a></li>
              <li><a href="#" className="text-gray-800 dark:text-gray-200 hover:text-yellow-500 ">Link</a></li>
              </ul>
          </div>
          <div className="space-y-4">
              <TypographyH2>Social Media</TypographyH2>
              <ul>
              <li><a href="#" className="text-gray-800 dark:text-gray-200 hover:text-yellow-500">Link</a></li>
              <li><a href="#" className="text-gray-800 dark:text-gray-200 hover:text-yellow-500">Link</a></li>
              <li><a href="#" className="text-gray-800 dark:text-gray-200 hover:text-yellow-500 ">Link</a></li>
              </ul>
          </div>
        </div>
  )
}
