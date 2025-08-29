import React from 'react'
import { TypographyH1 } from "@/components/typography/TypographyH1";
import { TypographyH2 } from "@/components/typography/TypographyH2";
import { reviews }         from "@/data/reviews";

export default function Reviews() {
  return (
    <section className='self-center'>
      <div className="mb-20">
        <TypographyH1 className="text-left">Reviews</TypographyH1>
        <TypographyH2 className="text-left">
          Here's what our customers are saying about us
        </TypographyH2>
      </div>
       
      <div className="grid min-h-screen w-full grid-cols=1 gap-8 md:grid-cols-2">
      </div>
    </section>
  )
}
