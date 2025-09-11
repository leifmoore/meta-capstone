import React from 'react'
import { TypographyH1 } from "@/components/typography/TypographyH1";
import { TypographyH2 } from "@/components/typography/TypographyH2";
import MenuCard         from "@/components/MenuCard";
import { menu }         from "@/data/menu";

export default function Menu() {
  return (
    <section className='self-center'>
      <div className="mb-20">
        <TypographyH1 className="text-left">Menu</TypographyH1>
        <TypographyH2 className="text-left">
          Experience the essence of Italy with our authentically crafted, fully plant-based dishes.
        </TypographyH2>
      </div>
       
      <div className="grid min-h-screen w-full grid-cols-1 gap-8 md:grid-cols-2">
          {menu.filter(d => d.available !== false).map(dish => (
          <MenuCard key={dish.id} dish={dish}/>
          ))}
      </div>
    </section>
  )
}
