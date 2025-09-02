// ...existing code...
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
    reviewText: "Absolutely loved the Margherita — the sourdough crust is crisp and the tomato sauce is perfectly seasoned. A new favourite!",
    rating: 5,
    dishId: "Pizza-Margherita",
    date: "2 days ago",
  },
  {
    id: "review-2",
    reviewerName: "John Smith",
    reviewerAvatar: "/review-avatars/john.png",
    reviewText: "Quattro Formaggi was rich and balanced. The mix of vegan cheeses worked brilliantly and the veggies added great texture.",
    rating: 4.5,
    dishId: "pizza-quattro-formaggi",
    date: "1 week ago",
  },
  {
    id: "review-3",
    reviewerName: "Florence Barnes",
    reviewerAvatar: "/review-avatars/flo.png",
    reviewText: "Pasta Carbonara had a creamy sauce without being heavy — plant-based bacon gave it a lovely smoky note. Will order again.",
    rating: 4,
    dishId: "pasta-carbonara",
    date: "4 days ago",
  },
  {
    id: "review-4",
    reviewerName: "Michael Lee",
    reviewerAvatar: "/review-avatars/michael.png",
    reviewText: "Calzone was dreamy: bubbly crust, gooey vegan cheese and plenty of filling. Great for sharing.",
    rating: 5,
    dishId: "calzone",
    date: "3 weeks ago",
  },
  {
    id: "review-5",
    reviewerName: "Sarah Patel",
    reviewerAvatar: "/review-avatars/sarah.png",
    reviewText: "Homemade Gelato is fantastic — creamy coconut base and the seasonal fruit sorbet was so fresh. Perfect finish to a meal.",
    rating: 4.5,
    dishId: "gelato",
    date: "1 month ago",
  },
  {
    id: "review-6",
    reviewerName: "Ava Thompson",
    reviewerAvatar: "/review-avatars/ava.png",
    reviewText: "Tiramisu felt indulgent and well balanced with coffee and cocoa. Excellent vegan take on a classic dessert.",
    rating: 5,
    dishId: "tiramisu",
    date: "2025-08-12",
  },
  {
    id: "review-7",
    reviewerName: "Carlos Mendez",
    reviewerAvatar: "/review-avatars/carlos.png",
    reviewText: "Tried the Margherita during lunch — light, bright flavours and a wonderfully crispy crust. Highly recommended.",
    rating: 4.5,
    dishId: "Pizza-Margherita",
    date: "6 days ago",
  },
  {
    id: "review-8",
    reviewerName: "Priya Nair",
    reviewerAvatar: "/review-avatars/priya.png",
    reviewText: "Gelato's pistachio was delightfully nutty and not overly sweet. A great vegan dessert option.",
    rating: 5,
    dishId: "gelato",
    date: "2 months ago",
  },
  {
    id: "review-9",
    reviewerName: "Tom O'Neil",
    reviewerAvatar: "/review-avatars/tom.png",
    reviewText: "Quattro Formaggi delivers on flavour — the combination of cheeses and roasted veggies made it memorable.",
    rating: 4,
    dishId: "pizza-quattro-formaggi",
    date: "3 days ago",
  }
];