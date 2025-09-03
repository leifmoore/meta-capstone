// src/data/reviews.js

/**
 * @typedef {Object} Review
 * @property {string} id
 * @property {string} reviewerName
 * @property {string} reviewerAvatar   // path in /public
 * @property {string} reviewText
 * @property {number} rating           // e.g. 4.5, can be half stars
 * @property {string} dishId           // link to a Dish (optional)
 * @property {string} date             // ISO or relative ("3 days ago")
 */

/** @type {Review[]} */
export const reviews = [
  {
    id: "review-1",
    reviewerName: "Emily Johnson",
    reviewerAvatar: "/review-avatars/emily.png",
    reviewText: "The Margherita was spot on—fresh basil, tangy sauce, and a crust that was just the right amount of chewy. Tasted homemade in the best way.",
    rating: 5,
    dishId: "Pizza-Margherita",
    date: "2 days ago",
  },
  {
    id: "review-2",
    reviewerName: "John Smith",
    reviewerAvatar: "/review-avatars/john.png",
    reviewText: "Really enjoyed the Quattro Formaggi. The cheese blend was creamy and flavorful, and the veggies gave it a nice crunch. Would order again.",
    rating: 4.5,
    dishId: "pizza-quattro-formaggi",
    date: "1 week ago",
  },
  {
    id: "review-3",
    reviewerName: "Florence Barnes",
    reviewerAvatar: "/review-avatars/flo.png",
    reviewText: "The Pasta Carbonara was delicious—sauce was silky, and the plant-based bacon added a smoky kick. Portion size was perfect for lunch.",
    rating: 4,
    dishId: "pasta-carbonara",
    date: "4 days ago",
  },
  {
    id: "review-4",
    reviewerName: "Michael Lee",
    reviewerAvatar: "/review-avatars/michael.png",
    reviewText: "Loved the Calzone! The crust was golden and crisp, and the filling was generous and tasty. Great for sharing with friends.",
    rating: 5,
    dishId: "calzone",
    date: "3 weeks ago",
  },
  {
    id: "review-5",
    reviewerName: "Sarah Patel",
    reviewerAvatar: "/review-avatars/sarah.png",
    reviewText: "Gelato was super creamy and the fruit sorbet tasted really fresh. Not too sweet, which I appreciated. Perfect after a meal.",
    rating: 4.5,
    dishId: "gelato",
    date: "1 month ago",
  },
  {
    id: "review-6",
    reviewerName: "Ava Thompson",
    reviewerAvatar: "/review-avatars/ava.png",
    reviewText: "Tiramisu was rich and smooth, with just the right amount of coffee flavor. Hard to believe it’s vegan—will definitely get it again.",
    rating: 5,
    dishId: "tiramisu",
    date: "2025-08-12",
  },
  {
    id: "review-7",
    reviewerName: "Carlos Mendez",
    reviewerAvatar: "/review-avatars/carlos.png",
    reviewText: "Had the Margherita for lunch and it was excellent. The crust was crisp and the toppings tasted really fresh. Highly recommend.",
    rating: 4.5,
    dishId: "Pizza-Margherita",
    date: "6 days ago",
  },
  {
    id: "review-8",
    reviewerName: "Priya Nair",
    reviewerAvatar: "/review-avatars/priya.png",
    reviewText: "Pistachio gelato was fantastic—nutty, creamy, and not too sweet. It’s hard to find good vegan desserts, but this one nailed it.",
    rating: 5,
    dishId: "gelato",
    date: "2 months ago",
  },
  {
    id: "review-9",
    reviewerName: "Tom O'Neil",
    reviewerAvatar: "/review-avatars/tom.png",
    reviewText: "Quattro Formaggi was packed with flavor. The cheese was gooey and the roasted veggies made it stand out. Will order again soon.",
    rating: 4,
    dishId: "pizza-quattro-formaggi",
    date: "3 days ago",
  }
];