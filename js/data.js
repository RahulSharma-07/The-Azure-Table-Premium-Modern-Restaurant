/* ============================================================
   THE AZURE TABLE – DATA FILE
   js/data.js
   All food products, gallery images, and testimonials.
   Now referencing local assets stored in assets/images/
   ============================================================ */

// ===== FOOD PRODUCTS =====
const FOOD_DATA = [
  // ---- POPULAR (also in menu) ----
  {
    id: 1,
    name: "Classic Italian Pizza",
    category: "pizza",
    price: 299,
    rating: 4.8,
    ratingCount: 324,
    description: "Hand-tossed pizza with rich tomato base, fresh mozzarella, basil leaves, and a drizzle of olive oil. Baked in our wood-fired oven for the perfect crispy crust.",
    image: "assets/images/food/pizza-classic.jpg",
    veg: true,
    bestseller: true,
    popular: true,
    tags: ["vegetarian", "classic", "wood-fired"]
  },
  {
    id: 2,
    name: "Creamy Alfredo Pasta",
    category: "pasta",
    price: 249,
    rating: 4.7,
    ratingCount: 215,
    description: "Silky fettuccine tossed in our signature creamy Alfredo sauce with Parmesan, butter, and freshly cracked black pepper. Rich, comforting perfection.",
    image: "assets/images/food/pasta-alfredo.jpg",
    veg: true,
    bestseller: true,
    popular: true,
    tags: ["vegetarian", "creamy", "comfort food"]
  },
  {
    id: 3,
    name: "Gourmet Cheese Burger",
    category: "burger",
    price: 199,
    rating: 4.6,
    ratingCount: 289,
    description: "Juicy chicken patty with triple cheese, caramelised onions, crisp lettuce, tomato, and our special house sauce in a toasted brioche bun.",
    image: "assets/images/food/burger-gourmet.jpg",
    veg: false,
    bestseller: false,
    popular: true,
    tags: ["non-veg", "hearty", "classic"]
  },
  {
    id: 4,
    name: "Fresh Garden Salad",
    category: "salad",
    price: 149,
    rating: 4.5,
    ratingCount: 178,
    description: "A vibrant bowl of mixed greens, cherry tomatoes, cucumber, roasted peppers, and croutons, tossed in a tangy lemon-herb vinaigrette.",
    image: "assets/images/food/salad-garden.jpg",
    veg: true,
    bestseller: false,
    popular: true,
    tags: ["vegetarian", "healthy", "light"]
  },
  // ---- MORE PIZZAS ----
  {
    id: 5,
    name: "Pepperoni Feast Pizza",
    category: "pizza",
    price: 349,
    rating: 4.9,
    ratingCount: 412,
    description: "Generously topped with premium pepperoni slices, mozzarella cheese, and our secret tomato sauce on a golden crispy base.",
    image: "assets/images/food/pizza-pepperoni.jpg",
    veg: false,
    bestseller: true,
    popular: false,
    tags: ["non-veg", "pepperoni", "wood-fired"]
  },
  {
    id: 6,
    name: "BBQ Chicken Pizza",
    category: "pizza",
    price: 329,
    rating: 4.7,
    ratingCount: 198,
    description: "Smoky BBQ sauce base with grilled chicken, red onions, bell peppers, mozzarella, and a sweet BBQ glaze drizzle.",
    image: "assets/images/food/pizza-bbq.jpg",
    veg: false,
    bestseller: false,
    popular: false,
    tags: ["non-veg", "bbq", "smoky"]
  },
  {
    id: 7,
    name: "Veggie Supreme Pizza",
    category: "pizza",
    price: 279,
    rating: 4.5,
    ratingCount: 145,
    description: "Loaded with roasted bell peppers, mushrooms, olives, onions, and corn on a tangy tomato base with extra cheese.",
    image: "assets/images/food/pizza-veggie.jpg",
    veg: true,
    bestseller: false,
    popular: false,
    tags: ["vegetarian", "loaded", "healthy"]
  },
  // ---- BURGERS ----
  {
    id: 8,
    name: "Crispy Chicken Burger",
    category: "burger",
    price: 179,
    rating: 4.6,
    ratingCount: 234,
    description: "Crispy fried chicken thigh with coleslaw, pickles, and our signature honey-mustard sauce in a toasted sesame bun.",
    image: "assets/images/food/burger-crispy.jpg",
    veg: false,
    bestseller: false,
    popular: false,
    tags: ["non-veg", "crispy", "classic"]
  },
  {
    id: 9,
    name: "Veggie Bean Burger",
    category: "burger",
    price: 159,
    rating: 4.3,
    ratingCount: 92,
    description: "House-made black bean patty with avocado spread, fresh lettuce, tomato, and pickled jalapeño in a multigrain bun.",
    image: "assets/images/food/burger-veggie.jpg",
    veg: true,
    bestseller: false,
    popular: false,
    tags: ["vegetarian", "healthy", "plant-based"]
  },
  {
    id: 10,
    name: "Double Smash Burger",
    category: "burger",
    price: 239,
    rating: 4.8,
    ratingCount: 301,
    description: "Two smashed beef patties, American cheese, diced onions, pickles, and our special burger sauce in a toasted brioche bun.",
    image: "assets/images/food/burger-smash.jpg",
    veg: false,
    bestseller: true,
    popular: false,
    tags: ["non-veg", "double", "indulgent"]
  },
  // ---- PASTA ----
  {
    id: 11,
    name: "Penne Arrabbiata",
    category: "pasta",
    price: 199,
    rating: 4.5,
    ratingCount: 167,
    description: "Penne in a fiery tomato-garlic sauce with fresh herbs, red chillies, and a generous sprinkle of Parmesan cheese.",
    image: "assets/images/food/pasta-arrabbiata.jpg",
    veg: true,
    bestseller: false,
    popular: false,
    tags: ["vegetarian", "spicy", "classic"]
  },
  {
    id: 12,
    name: "Chicken Pesto Pasta",
    category: "pasta",
    price: 269,
    rating: 4.7,
    ratingCount: 203,
    description: "Spiral fusilli with grilled chicken, fresh basil pesto, cherry tomatoes, and toasted pine nuts, finished with shaved Parmesan.",
    image: "assets/images/food/pasta-pesto.jpg",
    veg: false,
    bestseller: true,
    popular: false,
    tags: ["non-veg", "pesto", "fresh"]
  },
  // ---- STARTERS ----
  {
    id: 13,
    name: "Crispy Calamari",
    category: "starter",
    price: 189,
    rating: 4.4,
    ratingCount: 112,
    description: "Tender calamari rings lightly battered and fried to golden perfection. Served with garlic aioli and lemon wedges.",
    image: "assets/images/food/starter-calamari.jpg",
    veg: false,
    bestseller: false,
    popular: false,
    tags: ["non-veg", "seafood", "crunchy"]
  },
  {
    id: 14,
    name: "Loaded Nachos",
    category: "starter",
    price: 169,
    rating: 4.6,
    ratingCount: 198,
    description: "Crispy tortilla chips loaded with melted cheddar, jalapeños, sour cream, pico de gallo, and guacamole.",
    image: "assets/images/food/starter-nachos.jpg",
    veg: true,
    bestseller: false,
    popular: false,
    tags: ["vegetarian", "sharing", "cheesy"]
  },
  {
    id: 15,
    name: "Chicken Satay Skewers",
    category: "starter",
    price: 199,
    rating: 4.7,
    ratingCount: 156,
    description: "Marinated chicken skewers grilled to perfection, served with a rich peanut dipping sauce and cucumber salad.",
    image: "assets/images/food/starter-satay.jpg",
    veg: false,
    bestseller: true,
    popular: false,
    tags: ["non-veg", "grilled", "asian"]
  },
  {
    id: 16,
    name: "Paneer Tikka Bites",
    category: "starter",
    price: 179,
    rating: 4.6,
    ratingCount: 134,
    description: "Spiced paneer cubes marinated in yogurt and tandoori masala, grilled in a hot oven. Served with mint chutney.",
    image: "assets/images/food/starter-paneer.jpg",
    veg: true,
    bestseller: false,
    popular: false,
    tags: ["vegetarian", "Indian", "grilled"]
  },
  // ---- DESSERTS ----
  {
    id: 17,
    name: "Chocolate Lava Cake",
    category: "dessert",
    price: 149,
    rating: 4.9,
    ratingCount: 356,
    description: "Warm dark chocolate cake with a molten liquid centre, served with a scoop of Madagascar vanilla bean ice cream.",
    image: "assets/images/food/dessert-lava-cake.jpg",
    veg: true,
    bestseller: true,
    popular: false,
    tags: ["vegetarian", "chocolate", "indulgent"]
  },
  {
    id: 18,
    name: "Classic Tiramisu",
    category: "dessert",
    price: 169,
    rating: 4.8,
    ratingCount: 221,
    description: "Italian classic with mascarpone cream, espresso-soaked ladyfinger biscuits, and a generous dusting of cocoa powder.",
    image: "assets/images/food/dessert-tiramisu.jpg",
    veg: true,
    bestseller: false,
    popular: false,
    tags: ["vegetarian", "Italian", "coffee"]
  },
  {
    id: 19,
    name: "Mango Panna Cotta",
    category: "dessert",
    price: 139,
    rating: 4.6,
    ratingCount: 145,
    description: "Silky smooth vanilla panna cotta topped with fresh mango coulis and a sprig of mint. Light and refreshing.",
    image: "assets/images/food/dessert-panna-cotta.jpg",
    veg: true,
    bestseller: false,
    popular: false,
    tags: ["vegetarian", "fruity", "light"]
  },
  // ---- BEVERAGES ----
  {
    id: 20,
    name: "Azure Blue Lemonade",
    category: "beverage",
    price: 99,
    rating: 4.7,
    ratingCount: 289,
    description: "Our signature refreshing drink with fresh lemon juice, butterfly pea flower infusion, and a hint of mint. Changes colour when mixed!",
    image: "assets/images/food/beverage-azure-lemonade.jpg",
    veg: true,
    bestseller: true,
    popular: false,
    tags: ["vegetarian", "signature", "refreshing"]
  },
  {
    id: 21,
    name: "Fresh Mango Lassi",
    category: "beverage",
    price: 89,
    rating: 4.8,
    ratingCount: 312,
    description: "Thick and creamy chilled yogurt drink blended with fresh Alphonso mango pulp and a pinch of cardamom.",
    image: "assets/images/food/beverage-mango-lassi.jpg",
    veg: true,
    bestseller: false,
    popular: false,
    tags: ["vegetarian", "Indian", "creamy"]
  },
  {
    id: 22,
    name: "Cold Brew Coffee",
    category: "beverage",
    price: 119,
    rating: 4.6,
    ratingCount: 178,
    description: "Smooth, rich cold brew coffee steeped for 18 hours. Served over ice with your choice of milk or black.",
    image: "assets/images/food/beverage-cold-brew.jpg",
    veg: true,
    bestseller: false,
    popular: false,
    tags: ["vegetarian", "coffee", "refreshing"]
  },
  // ---- SALADS ----
  {
    id: 23,
    name: "Caesar Salad",
    category: "salad",
    price: 169,
    rating: 4.5,
    ratingCount: 134,
    description: "Crisp romaine lettuce, Parmesan shavings, crunchy croutons, and anchovies tossed in our homemade Caesar dressing.",
    image: "assets/images/food/salad-caesar.jpg",
    veg: false,
    bestseller: false,
    popular: false,
    tags: ["non-veg", "classic", "healthy"]
  },
  {
    id: 24,
    name: "Greek Salad",
    category: "salad",
    price: 159,
    rating: 4.4,
    ratingCount: 98,
    description: "Juicy tomatoes, cucumber, kalamata olives, red onion, and crumbled feta cheese with a simple olive oil and oregano dressing.",
    image: "assets/images/food/salad-greek.jpg",
    veg: true,
    bestseller: false,
    popular: false,
    tags: ["vegetarian", "Mediterranean", "refreshing"]
  }
];

// ===== GALLERY IMAGES =====
const GALLERY_DATA = [
  {
    id: 1,
    src: "assets/images/gallery/gallery-1.jpg",
    thumb: "assets/images/gallery/gallery-1.jpg",
    alt: "Elegant Azure Table restaurant interior with warm lighting",
    caption: "Our elegant dining room"
  },
  {
    id: 2,
    src: "assets/images/gallery/gallery-2.jpg",
    thumb: "assets/images/gallery/gallery-2.jpg",
    alt: "Wood-fired artisan pizza fresh from the oven",
    caption: "Wood-fired pizza perfection"
  },
  {
    id: 3,
    src: "assets/images/gallery/gallery-3.jpg",
    thumb: "assets/images/gallery/gallery-3.jpg",
    alt: "Chef preparing fresh gourmet dish in kitchen",
    caption: "Our chef at work"
  },
  {
    id: 4,
    src: "assets/images/gallery/gallery-4.jpg",
    thumb: "assets/images/gallery/gallery-4.jpg",
    alt: "Decadent chocolate lava cake with vanilla ice cream",
    caption: "Chocolate lava cake"
  },
  {
    id: 5,
    src: "assets/images/gallery/gallery-5.jpg",
    thumb: "assets/images/gallery/gallery-5.jpg",
    alt: "Beautiful dining experience with couple enjoying meal",
    caption: "Perfect dining moments"
  },
  {
    id: 6,
    src: "assets/images/gallery/gallery-6.jpg",
    thumb: "assets/images/gallery/gallery-6.jpg",
    alt: "Classic Italian tiramisu dessert",
    caption: "Homemade tiramisu"
  },
  {
    id: 7,
    src: "assets/images/gallery/gallery-7.jpg",
    thumb: "assets/images/gallery/gallery-7.jpg",
    alt: "Cosy restaurant bar area with blue ambient lighting",
    caption: "Our signature bar"
  },
  {
    id: 8,
    src: "assets/images/gallery/gallery-8.jpg",
    thumb: "assets/images/gallery/gallery-8.jpg",
    alt: "Fresh colourful garden salad with vegetables",
    caption: "Fresh garden salad"
  }
];

// ===== TESTIMONIALS =====
const TESTIMONIALS_DATA = [
  {
    id: 1,
    name: "Priya Sharma",
    role: "Food Blogger",
    avatar: "assets/images/customers/customer-1.jpg",
    rating: 5,
    text: "The Azure Table is an absolute gem! The food is exquisite — every dish feels thoughtfully crafted with the finest ingredients. The wood-fired pizza is simply the best I've had in Bangalore. The ambience is warm and inviting, perfect for a romantic evening."
  },
  {
    id: 2,
    name: "Rahul Mehta",
    role: "Corporate Professional",
    avatar: "assets/images/customers/customer-2.jpg",
    rating: 5,
    text: "Took my family here for our anniversary and we were blown away. The staff was incredibly attentive without being intrusive. The chocolate lava cake deserves its own award. We'll definitely be returning — this has become our go-to for special occasions!"
  },
  {
    id: 3,
    name: "Anjali Kapoor",
    role: "Interior Designer",
    avatar: "assets/images/customers/customer-3.jpg",
    rating: 5,
    text: "Not only is the food sensational but the interiors are absolutely stunning. As an interior designer, I appreciate the thoughtful aesthetics. The blue and cream palette creates a genuinely calming dining atmosphere. The creamy alfredo pasta was heavenly!"
  },
  {
    id: 4,
    name: "Vikram Singh",
    role: "Entrepreneur",
    avatar: "assets/images/customers/customer-4.jpg",
    rating: 4,
    text: "Great place for business lunches and casual dinners alike. The portion sizes are generous, service is quick, and the Azure Blue Lemonade is a must-try. I particularly enjoyed the chicken pesto pasta — fresh, vibrant and perfectly balanced."
  },
  {
    id: 5,
    name: "Meera Nair",
    role: "Teacher",
    avatar: "assets/images/customers/customer-5.jpg",
    rating: 5,
    text: "Came here for my birthday with friends and it was magical. The staff surprised me with a dessert — such a lovely touch! The garden salad and paneer tikka were outstanding. This restaurant perfectly blends premium dining with genuine warmth."
  }
];

// Export for modules (safe for plain JS)
if (typeof module !== 'undefined') {
  module.exports = { FOOD_DATA, GALLERY_DATA, TESTIMONIALS_DATA };
}
