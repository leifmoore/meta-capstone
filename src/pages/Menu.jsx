import React from 'react'
import { TypographyH1 } from "@/components/typography/TypographyH1";
import { TypographyH2 } from "@/components/typography/TypographyH2";
import { TypographyP }  from "@/components/typography/TypographyP";
import { Button }       from "@/components/ui/button";
import MenuCard       from "@/components/ui/MenuCard";

export default function Menu() {
  return (
    <section className="grid min-h-screen w-full grid-cols=1 gap-8 md:grid-cols-2">
        <div className='self-center'>
        <TypographyH1 className="text-left">
          Menu
        </TypographyH1>
        </div>
        <div>
          <MenuCard/>
        </div>
    </section>
  )
}
