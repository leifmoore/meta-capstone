import { Star, StarHalf, Star as StarOutline } from "lucide-react";

/**
 * Return star icons for a rating
 * @param {number} rating - value between 0 and 5, supports half steps
 * @returns {JSX.Element[]} array of JSX star elements
 */

export function formatStars(rating) {
    const fullStars = Math.floor(rating);
    const halfStar = rating % 1 >= 0.5;
    const emptyStars = 5 - fullStars - (halfStar ? 1 : 0);
    
    const stars = [
        ...Array(fullStars).fill(<Star fill="currentColor" className="text-yellow-500 w-4 h-4" />),
        ...(halfStar ? [<StarHalf fill="currentColor" className="text-yellow-500 w-4 h-4" />] : []),
        ...Array(emptyStars).fill(<StarOutline className="text-yellow-500 w-4 h-4"/>),
    ];

    return stars.map((star,i) => <span key={i}>{star}</span>);

}