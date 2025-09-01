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
    reviewerAvatar: "/avatars/emily.jpg",
    reviewText: "This is, without a doubt, the most delightful Italian meal I've ever experienced! The flavors were so vibrant and genuine, it felt like I was in Italy.",
    rating: 5,
    dishId: "Pizza-Margherita",
    date: "3 days ago",
  },
  {
    id: "review-2",
    reviewerName: "James Lee",
    reviewerAvatar: "/avatars/james.jpg",
    reviewText: "Really tasty pizza and great service, though the crust was a little thicker than I usually prefer.",
    rating: 4.5,
    dishId: "Pizza-Margherita",
    date: "1 week ago",
  },
  {
    id: "review-2",
    reviewerName: "James Lee",
    reviewerAvatar: "/avatars/james.jpg",
    reviewText: "Really tasty pizza and great service, though the crust was a little thicker than I usually prefer.",
    rating: 4.5,
    dishId: "Pizza-Margherita",
    date: "1 week ago",
  },
  {
    id: "review-2",
    reviewerName: "James Lee",
    reviewerAvatar: "/avatars/james.jpg",
    reviewText: "Really tasty pizza and great service, though the crust was a little thicker than I usually prefer.",
    rating: 4.5,
    dishId: "Pizza-Margherita",
    date: "1 week ago",
  },
  {
    id: "review-2",
    reviewerName: "James Lee",
    reviewerAvatar: "/avatars/james.jpg",
    reviewText: "Really tasty pizza and great service, though the crust was a little thicker than I usually prefer.",
    rating: 4.5,
    dishId: "Pizza-Margherita",
    date: "1 week ago",
  },
  {
    id: "review-2",
    reviewerName: "James Lee",
    reviewerAvatar: "/avatars/james.jpg",
    reviewText: "Really tasty pizza and great service, though the crust was a little thicker than I usually prefer.",
    rating: 4.5,
    dishId: "Pizza-Margherita",
    date: "1 week ago",
  },
  {
    id: "review-2",
    reviewerName: "James Lee",
    reviewerAvatar: "/avatars/james.jpg",
    reviewText: "Really tasty pizza and great service, though the crust was a little thicker than I usually prefer.",
    rating: 4.5,
    dishId: "Pizza-Margherita",
    date: "1 week ago",
  },
  {
    id: "review-2",
    reviewerName: "James Lee",
    reviewerAvatar: "/avatars/james.jpg",
    reviewText: "Really tasty pizza and great service, though the crust was a little thicker than I usually prefer.",
    rating: 4.5,
    dishId: "Pizza-Margherita",
    date: "1 week ago",
  },
  {
    id: "review-2",
    reviewerName: "James Lee",
    reviewerAvatar: "/avatars/james.jpg",
    reviewText: "Really tasty pizza and great service, though the crust was a little thicker than I usually prefer.",
    rating: 4.5,
    dishId: "Pizza-Margherita",
    date: "1 week ago",
  }
];