import React from 'react'
import { TypographyH1 } from "@/components/typography/TypographyH1";
import { TypographyH2 } from "@/components/typography/TypographyH2";
import { TypographyP }  from "@/components/typography/TypographyP";
import {ReviewCard} from '@/components/ReviewCard';
import AboutCard from '@/components/AboutCard';

export default function About() {
  return (
    <section className='self-center overflow-x-hidden min-h-screen'>
      <div className="mb-20">
        <TypographyH1 className="text-left">About</TypographyH1>
      </div>
      <div>
         <AboutCard/>
      </div>
    </section>
  )
}
