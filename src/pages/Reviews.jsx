import React from 'react'
import { TypographyH1 } from "@/components/typography/TypographyH1";
import { TypographyH2 } from "@/components/typography/TypographyH2";
import { TypographyP }  from "@/components/typography/TypographyP";
import {ReviewCard} from '@/components/ReviewCard';

export default function Reviews() {
  return (
    <section className='self-center overflow-x-hidden min-h-screen '>
      <div className="mb-20">
        <TypographyH1 className="text-left">Reviews</TypographyH1>
        <TypographyH2 className="text-left">
          Here's what our customers are saying about us
        </TypographyH2>
      </div>
      <div>
         <ReviewCard/>
      </div>
    </section>
  )
}
