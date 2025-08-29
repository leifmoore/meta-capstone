import React from 'react'
import { TypographyH1 } from "./typography/TypographyH1"
import { TypographyH2 } from './typography/TypographyH2'  
import { TypographyP } from './typography/TypographyP'
import { Button } from './ui/button'

export default function Hero() {
  return (
    <section className="grid min-h-screen w-full grid-cols=1 gap-8 md:grid-cols-2">
        <div className='self-center'>
        <TypographyH1 className="text-left">
          Little
           <br />
          <span className="text-[#FFE8B2]">
          Lemon</span>
        </TypographyH1>
        <TypographyH2 className="text-left mt-4 max-w-lg">
          Chicago
        </TypographyH2>
        <TypographyP className="text-left mt-4 max-w-lg">
          Savor the zest of Italy at Little Lemon! 
        </TypographyP>
        </div>
        <div className=" flex items-center justify-center gap-4 w-full">
          <Button variant="blur" size="lg">
            Book a Table
          </Button>
          <Button variant="default" size="lg" className="px-10">
            Order Now
          </Button>
        </div>
    </section>
  )
}
