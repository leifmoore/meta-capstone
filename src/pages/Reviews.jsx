import React from 'react'
import { TypographyH1 } from "@/components/typography/TypographyH1";
import { TypographyH2 } from "@/components/typography/TypographyH2";
import { TypographyP }  from "@/components/typography/TypographyP";
import {ReviewCard} from '@/components/ReviewCard';

export default function Reviews() {
  return (
    <section className='min-h-[calc(100vh-5rem)] flex flex-col justify-center overflow-x-hidden'>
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
