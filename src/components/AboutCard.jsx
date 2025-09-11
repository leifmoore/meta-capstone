import React from 'react'
import { Card, CardAction, CardContent, CardDescription, CardFooter,CardHeader,CardTitle,} from "@/components/ui/card";
import { Button } from '@/components/ui/button';
import { TypographyH4 } from './typography/TypographyH4';



export default function AboutCard() {
  return (
    <Card className="overflow-hidden">
      <div className="flex flex-col md:flex-row gap-6 items-stretch">
        {/* Left: image */}
        <div className="w-full md:w-1/2 aspect-video md:aspect-auto rounded-lg rounded-lg overflow-hidden shrink-0">
          <img
            src="/founders.png"
            alt={"Photo of the Founders of Little Lemon"}
            className="h-full w-full object-cover"
            loading="lazy"
          />
        </div>

        {/* Right: story text and founder profiles*/}
        <div className="w-full md:w-1/2 max-w-full flex flex-col min-w-0 p-4 md:p-6 align-center justify-start">
            <CardTitle className="w-full text-2xl font-bold">A Little Lemon Story</CardTitle>
            <CardDescription className="text-md line-clamp-3 md:line-clamp-4">
             Welcome to Little Lemon, where every dish tells a story! Nestled in the heart of Cambridge, we pride ourselves on serving authentic Italian cuisine made from the freshest ingredients. Our passion for food is reflected in our handcrafted pasta, rich sauces, and delightful desserts. Whether you're here for a casual meal or a special celebration, we aim to create a warm and inviting atmosphere that feels like home. Join us and experience the vibrant flavors of Italy, right in your neighborhood!
            </CardDescription>
            <CardTitle className="pt-4 w-full text-2xl font-bold">Our Founders</CardTitle>
            <CardFooter className="pt-4 grid grid-cols-1 sm:grid-cols-2 gap-4">
              <CardContent className="flex flex-col h-full px-0 ">
                  {/* Profile 1: Adrien Piccolo */}
                  <div className="flex flex-col xl:flex-row items-start md:items-center gap-3">
                    <img
                      src="/adrien.jpg"
                      alt={`adrien's avatar`}
                      className="rounded-full w-20 h-20 sm:w-24 sm:h-24 md:w-32 md:h-32 object-cover"
                      loading="lazy"
                    />
                    <div className="ml-0 md:ml-3">
                      <p className="font-semibold pb-2">Adrien Picollo</p>
                      <p className="text-xs text-card-foreground/80">Meet Adrien Piccolo, co-founder of Little Lemon Restaurant. With a passion for culinary arts and a vision for a cozy dining experience, Adrien has transformed the local food scene. His commitment to fresh ingredients and innovative recipes has made Little Lemon a beloved spot for food enthusiasts. </p>
                    </div>
                  </div>
               </CardContent>
               <CardContent className="flex flex-col h-full px-0">
                  {/* Profile 2: Mario Limonelli */}
                  <div className="flex flex-col xl:flex-row items-start md:items-center gap-3">
                    <img
                      src="/mario.jpg"
                      alt={`mario's avatar`}
                      className="rounded-full w-20 h-20 md:w-28 lg:h-28 lg:w-32 md:h-32 object-cover"
                      loading="lazy"
                    />
                    <div className="ml-0 sm:ml-3">
                      <p className="font-semibold pb-2">Mario Limonelli</p>
                      <p className="text-xs text-card-foreground/80">"Meet Mario Limonelli, co-founder of Little Lemon Restaurant. Mario Limonelli, the innovative co-founder of Little Lemon, recounted his remarkable path to establishing the restaurant. Growing up in a quaint Italian village, he envisioned a place where genuine flavors could be shared with the world. "</p>
                    </div>
                  </div>
              </CardContent>
            </CardFooter>
        </div>
      </div>
    </Card>
  );
}
