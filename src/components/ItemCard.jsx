import React from 'react'
import { Button } from '@/components/ui/button'
import { formatGBP } from '@/lib/formatPrice'
import { useCart } from '@/context/cart-context.jsx'
import { Card } from './ui/card'
import { CircleX } from 'lucide-react';

export default function ItemCard({ item }) {
  const { increment, decrement, removeItem } = useCart();

  return (
    <Card className="flex items-center gap-4 p-3 rounded-2xl bg-black/5 border border-white/10">
      {item.imageUrl && (
        <img
          src={item.imageUrl}
          alt={item.imageAlt || item.title}
          className="w-16 h-16 rounded-xl object-cover"
        />
      )}
      <div className="flex-1 min-w-0">
        <div className="font-semibold text-white/90 truncate">{item.title}</div>
        <div className="text-sm text-white/60">{formatGBP(item.pricePence)}</div>
      </div>
      <div className="flex items-center gap-1">
        <Button
          type="button"
          variant="outline"
          size="round"
          aria-label={`Decrease ${item.title}`}
          onClick={() => decrement(item.id)}
          className=""
        >
          −
        </Button>
        <div className="w-8 text-center font-semibold">{item.quantity}</div>
        <Button
          type="button"
          variant="outline"
          size="round"
          aria-label={`Increase ${item.title}`}
          onClick={() => increment(item.id)}
        >
          +
        </Button>
      </div>
      {/* <Button
        type="button"
        variant="ghost"
        aria-label={`Remove ${item.title}`}
        onClick={() => removeItem(item.id)}
      >
        <CircleX className="text-red-500"/>
      </Button> */}
    </Card>
  )
}

