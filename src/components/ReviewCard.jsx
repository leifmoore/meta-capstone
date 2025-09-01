// src/components/ReviewCard.jsx
import { Card, CardContent, CardFooter } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { formatStars } from "@/lib/formatStars.jsx";
import { reviews } from "@/data/reviews"; // 👈 import your data directly

export function ReviewCard() {
  return (
    <div className="flex gap-6 overflow-x-auto pb-4 px-2 scrollbar-thin scrollbar-thumb-gray-600 scrollbar-track-gray-900 w-full">
      {reviews.map((review) => (
        <Card
          key={review.id}
          className="bg-gray-900 text-white rounded-2xl shadow-lg max-w-sm flex-shrink-0 h-auto"
        >
          <CardContent className="pt-6">
            <p className="text-sm mb-4">"{review.reviewText}"</p>

            <div
              className="flex items-center"
              aria-label={`Rating ${review.rating} out of 5`}
            >
              {formatStars(review.rating)}
              <span className="ml-2 font-semibold">{review.rating} / 5</span>
            </div>

            <div className="flex items-center mt-4">
              <img
                src={review.reviewerAvatar}
                alt={`${review.reviewerName}'s avatar`}
                width={40}
                height={40}
                className="rounded-full w-10 h-10 object-cover"
                loading="lazy"
              />
              <div className="ml-3">
                <p className="font-semibold">{review.reviewerName}</p>
                <p className="text-xs text-gray-400">{review.date}</p>
              </div>
            </div>
          </CardContent>

          <CardFooter>
            <Button className="w-full bg-gray-700 hover:bg-gray-600 text-white">
              Order Now
            </Button>
          </CardFooter>
        </Card>
      ))}
    </div>
  );
}
