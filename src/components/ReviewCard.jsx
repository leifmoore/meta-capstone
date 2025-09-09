import { Card, CardContent, CardFooter } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { formatStars } from "@/lib/formatStars.jsx";
import { reviews } from "@/data/reviews"; 
import { Link } from "react-router-dom";

export function ReviewCard() {
  return (
    <div className="flex gap-6 overflow-x-auto pb-4 px-2 scrollbar-thin scrollbar-thumb-gray-600 scrollbar-track-gray-900 w-full">
      {reviews.map((review) => (
        <Card
          key={review.id}
          className="bg-gray-900 text-white rounded-2xl shadow-lg max-w-xs flex-shrink-0 h-auto"
        >
          <CardContent className="p-2 flex flex-col h-full">
            <p className="text-sm mb-4 line-clamp-3">"{review.reviewText}"</p>

            <div
              className="flex items-start justify-between"
              aria-label={`Rating ${review.rating} out of 5`}
            >
              <span className="flex items-end ml-2">
                <span className="text-2xl font-semibold">{review.rating}</span>
                <span className="text-base ml-1 align-bottom"> / 5</span>
              </span>
              <span className="flex items-center" >{formatStars(review.rating)}</span>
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
            <div className="mt-auto">
              <Button asChild variant="outline" cursor="pointer" className="w-full bg-gray-700 hover:bg-gray-600 text-white mt-4">
                <Link to="/order">Order Now</Link>
              </Button>
            </div>
          </CardContent>
        </Card>
      ))}
    </div>
  );
}
