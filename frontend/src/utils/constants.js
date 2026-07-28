// Mock Data & Application Constants

export const CATEGORIES = [
  { id: "all", name: "All Foods", icon: "🍽️", image: "https://images.unsplash.com/photo-1504674900247-0877df9cc836?w=400" },
  { id: "pizza", name: "Pizza", icon: "🍕", image: "https://images.unsplash.com/photo-1513104890138-7c749659a591?w=400" },
  { id: "burger", name: "Burger", icon: "🍔", image: "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=400" },
  { id: "biryani", name: "Biryani", icon: "🍲", image: "https://images.unsplash.com/photo-1563379091339-03246963d29a?w=400" },
  { id: "chinese", name: "Chinese", icon: "🥢", image: "https://images.unsplash.com/photo-1585032226651-759b368d7246?w=400" },
  { id: "dessert", name: "Desserts", icon: "🍰", image: "https://images.unsplash.com/photo-1551024709-8f23befc6f87?w=400" },
  { id: "drinks", name: "Cool Drinks", icon: "🥤", image: "https://images.unsplash.com/photo-1513558161293-cdaf765ed2fd?w=400" }
];

export const MOCK_RESTAURANTS = [
  {
    id: 1,
    name: "Paradise Biryani",
    cuisine: "Hyderabadi • Biryani",
    category: "biryani",
    rating: 4.8,
    reviewsCount: 1240,
    deliveryTime: "25-30 mins",
    deliveryFee: 0,
    priceForTwo: "₹400 for two",
    imageUrl: "https://images.unsplash.com/photo-1563379091339-03246963d29a?w=800",
    isFeatured: true,
    address: "Banjara Hills, Road No. 3, Hyderabad",
    menu: [
      { id: 101, name: "Special Chicken Biryani", category: "biryani", price: 290, rating: 4.9, isVeg: false, isAvailable: true, description: "Fragrant basmati rice cooked with tender chicken and authentic spices.", image: "https://images.unsplash.com/photo-1631515243349-e0cb75fb8d3a?w=600" },
      { id: 102, name: "Mutton Dum Biryani", category: "biryani", price: 380, rating: 4.8, isVeg: false, isAvailable: true, description: "Succulent mutton pieces layered with saffron spiced rice.", image: "https://images.unsplash.com/photo-1642821373181-696a54913e93?w=600" },
      { id: 103, name: "Paneer Biryani", category: "biryani", price: 250, rating: 4.6, isVeg: true, isAvailable: true, description: "Fresh cottage cheese cubes marinated in spices and dum cooked with rice.", image: "https://images.unsplash.com/photo-1563379091339-03246963d29a?w=600" },
      { id: 104, name: "Chicken 65", category: "starters", price: 240, rating: 4.7, isVeg: false, isAvailable: true, description: "Spicy, deep-fried chicken bites tossed with curry leaves.", image: "https://images.unsplash.com/photo-1610057099443-f63a157790b8?w=600" },
      { id: 105, name: "Double Ka Meetha", category: "dessert", price: 120, rating: 4.5, isVeg: true, isAvailable: true, description: "Traditional Hyderabadi bread pudding dessert.", image: "https://images.unsplash.com/photo-1551024709-8f23befc6f87?w=600" },
      { id: 106, name: "Chilled Mango Lassi", category: "drinks", price: 90, rating: 4.8, isVeg: true, isAvailable: true, description: "Sweet & refreshing mango yogurt smoothie.", image: "https://images.unsplash.com/photo-1546173159-315724a31696?w=600" }
    ]
  },
  {
    id: 2,
    name: "Domino's Pizza",
    cuisine: "Italian • Pizza",
    category: "pizza",
    rating: 4.6,
    reviewsCount: 2150,
    deliveryTime: "20-25 mins",
    deliveryFee: 0,
    priceForTwo: "₹500 for two",
    imageUrl: "https://images.unsplash.com/photo-1513104890138-7c749659a591?w=800",
    isFeatured: true,
    address: "Jubilee Hills, Main Road, Hyderabad",
    menu: [
      { id: 201, name: "Peppy Paneer Pizza", category: "pizza", price: 349, rating: 4.7, isVeg: true, isAvailable: true, description: "Juicy paneer cubes, crisp capsicum, and red paprika with cheese.", image: "https://images.unsplash.com/photo-1513104890138-7c749659a591?w=600" },
      { id: 202, name: "Non-Veg Supreme Pizza", category: "pizza", price: 459, rating: 4.8, isVeg: false, isAvailable: true, description: "Pepperoni, grilled chicken breast, spicy chicken sausage, and mushrooms.", image: "https://images.unsplash.com/photo-1534308983496-4fabb1a015ee?w=600" },
      { id: 203, name: "Garlic Breadsticks", category: "starters", price: 149, rating: 4.5, isVeg: true, isAvailable: true, description: "Freshly baked garlic breadsticks served with creamy dip.", image: "https://images.unsplash.com/photo-1573140247632-f8fd74997d5c?w=600" },
      { id: 204, name: "Choco Lava Cake", category: "dessert", price: 109, rating: 4.9, isVeg: true, isAvailable: true, description: "Warm chocolate cake filled with gooey molten chocolate center.", image: "https://images.unsplash.com/photo-1606313564200-e75d5e30476c?w=600" },
      { id: 205, name: "Iced Cold Cola", category: "drinks", price: 60, rating: 4.6, isVeg: true, isAvailable: true, description: "Chilled fizzy cola cool drink.", image: "https://images.unsplash.com/photo-1513558161293-cdaf765ed2fd?w=600" }
    ]
  },
  {
    id: 3,
    name: "Burger King",
    cuisine: "American • Fast Food",
    category: "burger",
    rating: 4.5,
    reviewsCount: 1890,
    deliveryTime: "15-20 mins",
    deliveryFee: 0,
    priceForTwo: "₹350 for two",
    imageUrl: "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=800",
    isFeatured: true,
    address: "Cyber Towers, Hitech City, Hyderabad",
    menu: [
      { id: 301, name: "Crispy Veg Whopper", category: "burger", price: 179, rating: 4.5, isVeg: true, isAvailable: true, description: "Flame-grilled crunchy veg patty with fresh lettuce and tomatoes.", image: "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=600" },
      { id: 302, name: "Chicken Double Whopper", category: "burger", price: 269, rating: 4.8, isVeg: false, isAvailable: true, description: "Two flame-grilled chicken patties layered with cheese and mayo.", image: "https://images.unsplash.com/photo-1586190848861-99aa4a171e90?w=600" },
      { id: 303, name: "Peri Peri Fries", category: "starters", price: 119, rating: 4.6, isVeg: true, isAvailable: true, description: "Crispy french fries tossed in spicy peri peri seasoning.", image: "https://images.unsplash.com/photo-1576107232684-1279f3908594?w=600" },
      { id: 304, name: "Cold Coffee Shake", category: "drinks", price: 99, rating: 4.4, isVeg: true, isAvailable: true, description: "Rich, chilled espresso coffee blended with creamy milk.", image: "https://images.unsplash.com/photo-1517701604599-bb29b565090c?w=600" }
    ]
  }
];

export const MOCK_ORDERS = [
  {
    id: 1001,
    restaurantName: "Paradise Biryani",
    date: "28 July 2026",
    items: [
      { id: 101, name: "Special Chicken Biryani", price: 290, quantity: 2 },
      { id: 105, name: "Double Ka Meetha", price: 120, quantity: 1 }
    ],
    subtotal: 700,
    deliveryFee: 0,
    tax: 0,
    totalAmount: 700,
    status: "Delivered",
    deliveryAddress: "Flat 402, Highrise Apartments, Hitech City, Hyderabad"
  },
  {
    id: 1002,
    restaurantName: "Domino's Pizza",
    date: "28 July 2026",
    items: [
      { id: 201, name: "Peppy Paneer Pizza", price: 349, quantity: 1 },
      { id: 204, name: "Choco Lava Cake", price: 109, quantity: 2 }
    ],
    subtotal: 567,
    deliveryFee: 0,
    tax: 0,
    totalAmount: 567,
    status: "Preparing",
    deliveryAddress: "Flat 402, Highrise Apartments, Hitech City, Hyderabad"
  }
];
