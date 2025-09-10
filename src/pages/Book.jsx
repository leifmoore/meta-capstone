import React from 'react'
import { TypographyH1 } from "@/components/typography/TypographyH1";
import { TypographyH2 } from "@/components/typography/TypographyH2";
import { TypographyP }  from "@/components/typography/TypographyP";
import {ReviewCard} from '@/components/ReviewCard';
import AboutCard from '@/components/AboutCard';
import TableBookingFlow from '@/components/forms/TableBookingFlow';
import { Table } from 'lucide-react';

export default function Book() {
  return (
    <section className='self-center overflow-x-hidden min-h-screen'>
    <TableBookingFlow />
    </section>
  )
}
