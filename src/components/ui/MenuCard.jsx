import React from 'react'
import { Card, CardAction, CardContent, CardDescription, CardFooter,CardHeader,CardTitle,} from "@/components/ui/card";
import { Button } from '@/components/ui/button';


export default function MenuCard() {
  return (
    <Card>
        <CardContent>
            <img src='bg-main.png' alt='menu image' className='rounded-lg'/>
        </CardContent> 
        <div className='flex flex-col justify-between h-full'>
        <CardHeader>
            <CardTitle className='text-2xl font-bold'>Margherita</CardTitle>
            <CardDescription className='text-md'>£8.50</CardDescription>
        </CardHeader>
        <CardAction>
            <Button variant="default" size="md" className="px-10">Order a delivery</Button>
        </CardAction> 
        </div>
    </Card>
  )
}
