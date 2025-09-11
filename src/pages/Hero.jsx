import React from 'react'
import { TypographyH1 } from "../components/typography/TypographyH1"
import { TypographyH2 } from '../components/typography/TypographyH2'  
import { TypographyP } from '../components/typography/TypographyP'
import { Button } from '../components/ui/button'
import { Link } from 'react-router-dom'

export default function Hero() {
  return (
    <section className="min-h-screen w-full flex flex-col gap-8 pt-20 md:flex-row md:items-center md:justify-between md:gap-10 md:pt-0">
        <div className='self-start md:self-center'>
        <TypographyH1 className="text-left">
          Little
           <br />
          <span className="text-[#FFE8B2]">
          Lemon</span>
        </TypographyH1>
        <TypographyH2 className="text-left mt-4 max-w-lg">
          Cambridge
        </TypographyH2>
        <TypographyP className="text-left mt-4 max-w-lg">
          Savor the zest of Italy at Little Lemon! 
        </TypographyP>
        </div>
        <div className=" flex items-center justify-start md:justify-center gap-4 w-full">
          <Button asChild variant="blur" size="lg" cursor="pointer" className="px-10">
            <Link to="/book"> Book a Table </Link>
          </Button>
          <Button asChild variant="default" size="lg" cursor="pointer" className="px-10" >
            <Link to="/order">Order Now</Link>
          </Button>
        </div>
    </section>
  )
}
