import React from 'react'
import { Card, CardAction, CardContent, CardDescription, CardFooter,CardHeader,CardTitle,} from "@/components/ui/card";
import { Button } from '@/components/ui/button';
import {formatGBP} from '@/lib/formatPrice';
import { Link } from 'react-router-dom';
import { useCart } from '@/context/cart-context.jsx';


export default function MenuCard({dish}) {
  const { addItem } = useCart();
  return (
    <Card className="overflow-hidden">
      <div className="flex flex-col lg:flex-row">
        {/* Left: image */}
        <div className="w-full h-auto md:h-auto lg:w-48 md:basis-48 shrink-0 rounded-lg md:rounded-lg overflow-hidden">
          <img
            src={dish.imageUrl}
            alt={dish.imageAlt}
            className="h-full w-full object-cover"
            loading="lazy"
          />
        </div>

        {/* Right: text + price + CTA */}
        <div className="w-full max-w-full flex flex-col min-w-0 p-4 align-center justify-between">
            <CardTitle className="w-full text-2xl font-bold">{dish.title}</CardTitle>
            <CardDescription className="text-md line-clamp-2 md:line-clamp-4">
              {dish.description}
            </CardDescription>
            <CardFooter className="pt-4 flex items-center">
              <span className="text-lg font-semibold w-full">
                {formatGBP(dish.pricePence)}
              </span>
              <Button
                variant="outline"
                size="lg"
                className="px-5 align-right ml-auto w-fit"
                cursor="pointer"
                disabled={dish.available === false}
                aria-label={
                  dish.available === false
                    ? `Sold out: ${dish.title}`
                    : `Add to cart: ${dish.title}`
                }
                onClick={() => addItem(dish)}
              >
                {dish.available === false ? "Sold out" : "Add to Cart"}
              </Button>
            </CardFooter>
        </div>
      </div>
    </Card>
  );
}
