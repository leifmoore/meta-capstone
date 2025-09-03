import React from 'react'
import { Card, CardContent, CardDescription, CardFooter, CardTitle } from "@/components/ui/card"

export default function FooterMenu() {
  return (
    <footer className='w-full height-auto'>
        <Card className="overflow-hidden">
            <a href="#" className="font-semibold text-lg">
            <img src="/logo.png" alt="Little Lemon Logo"  className="h-12 w-auto"/>
            </a>
            <div>
                <ul>
                <li className="inline-block mx-4"><a href="#" className="text-gray-800 dark:text-gray-200 hover:text-yellow-500">Link</a></li>
                <li className="inline-block mx-4"><a href="#" className="text-gray-800 dark:text-gray-200 hover:text-yellow-500">Link</a></li>
                <li className="inline-block mx-4"><a href="#" className="text-gray-800 dark:text-gray-200 hover:text-yellow-500 ">Link</a></li>
                <li className="inline-block mx-4"><a href="#" className="text-gray-800 dark:text-gray-200 hover:text-yellow-500">Link</a></li>
                </ul>
            </div>
        </Card>
      </footer>
  )
}
