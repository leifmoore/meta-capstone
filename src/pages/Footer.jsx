import React from 'react'
import { TypographyH1 } from "@/components/typography/TypographyH1";
import { TypographyH2 } from "@/components/typography/TypographyH2";
import { TypographyP }  from "@/components/typography/TypographyP";
import FooterMenu from '@/components/FooterMenu';


export default function Footer() {
  return (
    <section className='self-center overflow-x-hidden min-h-screen'>
      <div className="mb-20 flex">
        <img src="/logo.png" alt="Little Lemon Logo" className="h-1/2 w-auto mr-4"/>
        <div className="flex flex-col align-middle justify-center">
        <TypographyH1 className="text-left">
          Little
            <br />
          <span className="text-[#FFE8B2]">
          Lemon</span>
        </TypographyH1>
        </div>
      </div>
      <div>
         <FooterMenu/>
      </div>
    </section>
  )
}
