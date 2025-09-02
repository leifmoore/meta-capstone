// src/data/menu.js

/**
 * @typedef {Object} Dish
 * @property {string} id
 * @property {string} title
 * @property {string} description
 * @property {number} pricePence          // store prices in pence to avoid float bugs
 * @property {string} imageUrl            // e.g. "/menu/bruschetta.jpg" (from /public)
 * @property {string} imageAlt
 * @property {string[]} [tags]            // e.g. ["vegan", "gluten-free"]
 * @property {boolean}  [available=true]  // false = sold out
 * @property {boolean}  [featured=false]  // true = show a badge/star, optional
 */

/** @type {Dish[]} */
export const menu = [
  {
    id: "Pizza-Margherita",
    title: "Margherita",
    description: "Savor our woodfired Vegan Margherita pizza on a crispy sourdough crust, topped with homemade tomato sauce, fresh basil, and a blend of local vegan cheeses.",
    pricePence: 850,
    imageUrl: "/menu-items/margherita.png",
    imageAlt: "Vegan Margherita pizza on a crispy sourdough crust",
    tags: ["vegan"],
    featured: true,
    available: true,
  },
  {
    id: "pizza-quattro-formaggi",
    title: "Quattro Formaggi",
    description: "Savor our woodfired Quattro Formaggi pizza on a sourdough crust, showcasing a rich combination of local vegan cheeses: creamy blue cheese, fresh mozzarella, a nutty hard cheese, and a tangy cashew-based ricotta. This delightful medley is complemented by artichokes, olives, mushrooms, and bell peppers, all finished with a sprinkle of fresh herbs.",
    pricePence: 1399,
    imageUrl: "/menu-items/quattro-formaggi.png",
    imageAlt: "Woodfired Quattro Formaggi pizza on a sourdough crust",
    tags: ["vegan"],
    available: true,
  },
  {
    id: "pasta-carbonara",
    title: "Pasta Carbonara",
    description: "Enjoy our Pasta Carbonara featuring plant-based bacon, tossed with al dente pasta and a creamy sauce, bringing a delightful twist to a classic dish.",
    pricePence: 950,
    imageUrl: "/menu-items/pasta-cabonara.png",
    imageAlt: "Pasta Carbonara with plant-based bacon",
    tags: ["vegan"],
    available: true,
  },
  {
    id: "calzone",
    title: "Calzone",
    description: "Enjoy our Vegan Calzone, now enhanced with zesty tomato sauce and savory vegan pepperoni, all encased in a golden, sourdough crust filled with rich, homemade vegan cheese and fresh vegetables for a truly delightful meal.",
    pricePence: 1000,
    imageUrl: "/menu-items/calzone.png",
    imageAlt: "Calzone with zesty tomato sauce and savory vegan pepperoni.",
    tags: ["vegan"],
    available: true,
  },
  {
    id: "gelato",
    title: "Homemade Gelato",
    description: "Indulge in our homemade gelato, crafted with a creamy coconut base or vibrant wild fruits. Enjoy rich flavors like chocolate, pistachio, and stracciatella, or refresh yourself with our seasonal fruit sorbets made from local ingredients.",
    pricePence: 450,
    imageUrl: "/menu-items/gelato.png",
    imageAlt: "Homemade gelato in a bowl with a spoon",
    tags: ["vegan" , "gluten-free"],
    available: true,
  },
  {
    id: "tiramisu",
    title: "Tiramisu",
    description: "Indulge in our luscious vegan tiramisu, a delightful dessert that layers rich coffee-soaked sponge with creamy filling, topped with a dusting of cocoa for a heavenly finish.",
    pricePence: 399,
    imageUrl: "/menu-items/tiramisu.png",
    imageAlt: "Slice of tiramisu dusted with cocoa",
    tags: ["vegan"],
    available: true,
  },
];
