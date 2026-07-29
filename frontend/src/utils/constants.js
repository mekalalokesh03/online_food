// Mock Data & Application Constants

export const CATEGORIES = [
  { id: "all", name: "All Foods", icon: "🍽️", image: "https://images.unsplash.com/photo-1504674900247-0877df9cc836?w=400" },
  { id: "biryani", name: "Biryani", icon: "🍲", image: "https://images.unsplash.com/photo-1563379091339-03246963d29a?w=400" },
  { id: "pizza", name: "Pizza", icon: "🍕", image: "https://images.unsplash.com/photo-1513104890138-7c749659a591?w=400" },
  { id: "burger", name: "Burger", icon: "🍔", image: "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=400" },
  { id: "chinese", name: "Chinese", icon: "🥢", image: "https://images.unsplash.com/photo-1585032226651-759b368d7246?w=400" },
  { id: "dessert", name: "Desserts", icon: "🍰", image: "https://images.unsplash.com/photo-1551024709-8f23befc6f87?w=400" },
  { id: "icecream", name: "Ice Creams", icon: "🍦", image: "https://images.unsplash.com/photo-1567206563064-6f60f4078b57?w=400" },
  { id: "drinks", name: "Cool Drinks", icon: "🥤", image: "https://images.unsplash.com/photo-1513558161293-cdaf765ed2fd?w=400" }
];

export const MOCK_RESTAURANTS = [
  {
    id: 1,
    name: "Paradise Biryani",
    cuisine: "Hyderabadi • Biryani • Mughlai",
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
      { id: 101, name: "Special Chicken Biryani", category: "biryani", price: 290, rating: 4.9, isVeg: false, isAvailable: true, description: "Fragrant basmati rice cooked with tender chicken and authentic Hyderabadi spices.", image: "https://images.unsplash.com/photo-1631515243349-e0cb75fb8d3a?w=600" },
      { id: 102, name: "Mutton Dum Biryani", category: "biryani", price: 380, rating: 4.8, isVeg: false, isAvailable: true, description: "Succulent mutton pieces layered with saffron spiced basmati rice.", image: "https://images.unsplash.com/photo-1642821373181-696a54913e93?w=600" },
      { id: 103, name: "Paneer Butter Biryani", category: "biryani", price: 250, rating: 4.6, isVeg: true, isAvailable: true, description: "Fresh cottage cheese cubes marinated in spices and dum cooked with rice.", image: "https://images.unsplash.com/photo-1563379091339-03246963d29a?w=600" },
      { id: 104, name: "Hyderabadi Egg Biryani", category: "biryani", price: 220, rating: 4.5, isVeg: false, isAvailable: true, description: "Boiled eggs cooked in rich spicy masala gravy and layered with aromatic rice.", image: "https://images.unsplash.com/photo-1601050690597-df0568f70950?w=600" },
      { id: 105, name: "Veg Dum Biryani", category: "biryani", price: 210, rating: 4.4, isVeg: true, isAvailable: true, description: "Assorted garden vegetables slow cooked with aromatic basmati rice.", image: "https://images.unsplash.com/photo-1589301760014-d929f3979dbc?w=600" },
      { id: 106, name: "Special Fish Biryani", category: "biryani", price: 340, rating: 4.7, isVeg: false, isAvailable: true, description: "Tender boneless fish fillets marinated in coastal spices and dum cooked.", image: "https://images.unsplash.com/photo-1626777552726-4a6b54c97e46?w=600" }
    ]
  },
  {
    id: 2,
    name: "Domino's Pizza",
    cuisine: "Italian • Pizza • Pastas",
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
      { id: 201, name: "Peppy Paneer Pizza", category: "pizza", price: 349, rating: 4.7, isVeg: true, isAvailable: true, description: "Juicy paneer cubes, crisp capsicum, and red paprika with mozzarella cheese.", image: "https://images.unsplash.com/photo-1513104890138-7c749659a591?w=600" },
      { id: 202, name: "Non-Veg Supreme Pizza", category: "pizza", price: 459, rating: 4.8, isVeg: false, isAvailable: true, description: "Pepperoni, grilled chicken breast, spicy chicken sausage, and mushrooms.", image: "https://images.unsplash.com/photo-1534308983496-4fabb1a015ee?w=600" },
      { id: 203, name: "Margherita Cheese Pizza", category: "pizza", price: 249, rating: 4.9, isVeg: true, isAvailable: true, description: "Classic tomato sauce topped with liquid cheese and fresh basil herbs.", image: "https://images.unsplash.com/photo-1604382354936-07c5d9983bd3?w=600" },
      { id: 204, name: "Chicken Pepperoni Pizza", category: "pizza", price: 429, rating: 4.8, isVeg: false, isAvailable: true, description: "Loaded with sliced chicken pepperoni and extra mozzarella cheese.", image: "https://images.unsplash.com/photo-1628840042765-356cda07504e?w=600" },
      { id: 205, name: "Farmhouse Veggie Pizza", category: "pizza", price: 329, rating: 4.6, isVeg: true, isAvailable: true, description: "Delightful combination of onion, capsicum, tomato, and grilled mushroom.", image: "https://images.unsplash.com/photo-1574071318508-1cdbab80d002?w=600" },
      { id: 206, name: "Garlic Cheese Crust Pizza", category: "pizza", price: 379, rating: 4.7, isVeg: true, isAvailable: true, description: "Stuffed crust loaded with garlic butter and melted cheddar cheese.", image: "https://images.unsplash.com/photo-1593560708920-61dd98c46a4e?w=600" }
    ]
  },
  {
    id: 3,
    name: "Burger King",
    cuisine: "American • Fast Food • Burgers",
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
      { id: 301, name: "Crispy Veg Whopper", category: "burger", price: 179, rating: 4.5, isVeg: true, isAvailable: true, description: "Flame-grilled crunchy veg patty with fresh lettuce, tomatoes, and mayo.", image: "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=600" },
      { id: 302, name: "Chicken Double Whopper", category: "burger", price: 269, rating: 4.8, isVeg: false, isAvailable: true, description: "Two flame-grilled chicken patties layered with cheese and creamy mayo.", image: "https://images.unsplash.com/photo-1586190848861-99aa4a171e90?w=600" },
      { id: 303, name: "Spicy Paneer Burger", category: "burger", price: 199, rating: 4.6, isVeg: true, isAvailable: true, description: "Crispy paneer patty topped with peri peri sauce and shredded lettuce.", image: "https://images.unsplash.com/photo-1550547660-d9450f859349?w=600" },
      { id: 304, name: "BBQ Bacon Cheeseburger", category: "burger", price: 289, rating: 4.7, isVeg: false, isAvailable: true, description: "Flame-grilled patty drizzled with smoky BBQ sauce and melted cheese slice.", image: "https://images.unsplash.com/photo-1572802419224-296b0aeee0d9?w=600" },
      { id: 305, name: "Crunchy Chicken Zinger", category: "burger", price: 219, rating: 4.9, isVeg: false, isAvailable: true, description: "Crispy fried chicken breast fillet in a soft toasted sesame bun.", image: "https://images.unsplash.com/photo-1625813506062-0aeb1d7a094b?w=600" }
    ]
  },
  {
    id: 4,
    name: "Dragon Wok Chinese",
    cuisine: "Chinese • Noodles • Dim Sum",
    category: "chinese",
    rating: 4.7,
    reviewsCount: 1680,
    deliveryTime: "20-25 mins",
    deliveryFee: 0,
    priceForTwo: "₹420 for two",
    imageUrl: "https://images.unsplash.com/photo-1585032226651-759b368d7246?w=800",
    isFeatured: true,
    address: "Kondapur X Roads, Hyderabad",
    menu: [
      { id: 401, name: "Schezwan Veg Noodles", category: "chinese", price: 199, rating: 4.6, isVeg: true, isAvailable: true, description: "Wok-tossed noodles in fiery schezwan garlic sauce with crisp vegetables.", image: "https://images.unsplash.com/photo-1585032226651-759b368d7246?w=600" },
      { id: 402, name: "Chilli Paneer Gravy", category: "chinese", price: 239, rating: 4.7, isVeg: true, isAvailable: true, description: "Crispy paneer cubes tossed with bell peppers and green chillies in soy sauce.", image: "https://images.unsplash.com/photo-1541696432-82c6da8ce7bf?w=600" },
      { id: 403, name: "Chicken Fried Rice", category: "chinese", price: 249, rating: 4.8, isVeg: false, isAvailable: true, description: "Fragrant jasmine rice fried with diced chicken, eggs, and spring onions.", image: "https://images.unsplash.com/photo-1603133872878-684f208fb84b?w=600" },
      { id: 404, name: "Veg Manchurian Dry", category: "chinese", price: 189, rating: 4.5, isVeg: true, isAvailable: true, description: "Crispy vegetable dumplings tossed in garlic coriander soy reduction.", image: "https://images.unsplash.com/photo-1569718212165-3a8278d5f624?w=600" },
      { id: 405, name: "Classic Hakka Noodles", category: "chinese", price: 179, rating: 4.6, isVeg: true, isAvailable: true, description: "Stir-fried noodles with shredded cabbage, carrots, and capsicum.", image: "https://images.unsplash.com/photo-1612927601601-6638404737ce?w=600" },
      { id: 406, name: "Steamed Chicken Momos (8 pcs)", category: "chinese", price: 169, rating: 4.9, isVeg: false, isAvailable: true, description: "Soft steamed dumplings stuffed with minced chicken, served with spicy red chutney.", image: "https://images.unsplash.com/photo-1534422298391-e4f8c172dddb?w=600" }
    ]
  },
  {
    id: 5,
    name: "Haldiram's Sweets & Desserts",
    cuisine: "Desserts • Indian Sweets • Mithai",
    category: "dessert",
    rating: 4.8,
    reviewsCount: 2890,
    deliveryTime: "20-25 mins",
    deliveryFee: 0,
    priceForTwo: "₹300 for two",
    imageUrl: "https://images.unsplash.com/photo-1551024709-8f23befc6f87?w=800",
    isFeatured: true,
    address: "Kachiguda X Roads, Hyderabad",
    menu: [
      { id: 501, name: "Choco Lava Cake", category: "dessert", price: 109, rating: 4.9, isVeg: true, isAvailable: true, description: "Warm chocolate cake filled with gooey molten chocolate fudge center.", image: "https://images.unsplash.com/photo-1606313564200-e75d5e30476c?w=600" },
      { id: 502, name: "Double Ka Meetha", category: "dessert", price: 120, rating: 4.5, isVeg: true, isAvailable: true, description: "Traditional Hyderabadi fried bread pudding dessert soaked in saffron milk.", image: "https://images.unsplash.com/photo-1587314168485-3236d6710814?w=600" },
      { id: 503, name: "Gulab Jamun (4 pcs)", category: "dessert", price: 110, rating: 4.9, isVeg: true, isAvailable: true, description: "Soft milk-solid dumplings fried golden and soaked in cardamom rose syrup.", image: "https://images.unsplash.com/photo-1601050690597-df0568f70950?w=600" },
      { id: 504, name: "Special Rasgulla (4 pcs)", category: "dessert", price: 120, rating: 4.8, isVeg: true, isAvailable: true, description: "Spongy cottage cheese balls soaked in light sugar syrup.", image: "https://images.unsplash.com/photo-1599785209707-a456fc1337bb?w=600" },
      { id: 505, name: "Chocolate Brownie Fudge", category: "dessert", price: 149, rating: 4.7, isVeg: true, isAvailable: true, description: "Rich chocolate brownie topped with warm dark chocolate ganache.", image: "https://images.unsplash.com/photo-1564355808539-22fda35bed7e?w=600" }
    ]
  },
  {
    id: 6,
    name: "Baskin Robbins & Ice Creams",
    cuisine: "Ice Creams • Sundaes • Shakes",
    category: "icecream",
    rating: 4.9,
    reviewsCount: 3400,
    deliveryTime: "15-20 mins",
    deliveryFee: 0,
    priceForTwo: "₹250 for two",
    imageUrl: "https://images.unsplash.com/photo-1567206563064-6f60f4078b57?w=800",
    isFeatured: true,
    address: "Himayatnagar Main Road, Hyderabad",
    menu: [
      { id: 601, name: "Belgian Chocolate Sundae", category: "icecream", price: 179, rating: 4.9, isVeg: true, isAvailable: true, description: "Rich Belgian dark chocolate scoop with hot fudge sauce and chocolate curls.", image: "https://images.unsplash.com/photo-1563805042-7684c019e1cb?w=600" },
      { id: 602, name: "Alphonso Mango Scoop", category: "icecream", price: 119, rating: 4.8, isVeg: true, isAvailable: true, description: "Real Ratnagiri mango pulp ice cream scoop.", image: "https://images.unsplash.com/photo-1570197788417-0e82375c9371?w=600" },
      { id: 603, name: "Vanilla Bean Ice Cream", category: "icecream", price: 99, rating: 4.7, isVeg: true, isAvailable: true, description: "Classic Madagascar vanilla bean ice cream scoop.", image: "https://images.unsplash.com/photo-1576506295286-5cda482453a2?w=600" },
      { id: 604, name: "Strawberry Cheesecake Slice", category: "icecream", price: 159, rating: 4.8, isVeg: true, isAvailable: true, description: "Creamy strawberry cheesecake flavoured ice cream with graham cracker bits.", image: "https://images.unsplash.com/photo-1497034825429-c343d7c6a68f?w=600" },
      { id: 605, name: "Butterscotch Crunch Scoop", category: "icecream", price: 129, rating: 4.6, isVeg: true, isAvailable: true, description: "Butterscotch ice cream loaded with crunchy caramelized praline nuts.", image: "https://images.unsplash.com/photo-1580915411954-282cb1b0d780?w=600" },
      { id: 606, name: "Cookies & Cream Delight", category: "icecream", price: 149, rating: 4.9, isVeg: true, isAvailable: true, description: "Vanilla ice cream blended with crushed Oreo cookie biscuits.", image: "https://images.unsplash.com/photo-1501443762994-82bd5dace89a?w=600" }
    ]
  },
  {
    id: 7,
    name: "Chilled Cool Drinks & Smoothies",
    cuisine: "Cool Drinks • Smoothies • Mocktails",
    category: "drinks",
    rating: 4.7,
    reviewsCount: 1950,
    deliveryTime: "10-15 mins",
    deliveryFee: 0,
    priceForTwo: "₹200 for two",
    imageUrl: "https://images.unsplash.com/photo-1513558161293-cdaf765ed2fd?w=800",
    isFeatured: true,
    address: "Gachibowli Flyover, Hyderabad",
    menu: [
      { id: 701, name: "Chilled Mango Lassi", category: "drinks", price: 90, rating: 4.8, isVeg: true, isAvailable: true, description: "Sweet & refreshing mango yogurt smoothie blended with cardamom.", image: "https://images.unsplash.com/photo-1546173159-315724a31696?w=600" },
      { id: 702, name: "Iced Cold Cola", category: "drinks", price: 60, rating: 4.6, isVeg: true, isAvailable: true, description: "Chilled fizzy cola cool drink served over ice.", image: "https://images.unsplash.com/photo-1622483767028-3f66f32aef97?w=600" },
      { id: 703, name: "Virgin Mint Mojito", category: "drinks", price: 119, rating: 4.7, isVeg: true, isAvailable: true, description: "Sparkling soda with crushed fresh mint leaves and lime juice.", image: "https://images.unsplash.com/photo-1513558161293-cdaf765ed2fd?w=600" },
      { id: 704, name: "Cold Coffee Shake", category: "drinks", price: 129, rating: 4.9, isVeg: true, isAvailable: true, description: "Rich, chilled espresso coffee blended with creamy milk and vanilla ice cream.", image: "https://images.unsplash.com/photo-1517701604599-bb29b565090c?w=600" },
      { id: 705, name: "Masala Lemonade Cooler", category: "drinks", price: 79, rating: 4.5, isVeg: true, isAvailable: true, description: "Fresh lemon juice infused with black salt and cumin spices.", image: "https://images.unsplash.com/photo-1523371054106-bbf80586c38c?w=600" },
      { id: 706, name: "Fresh Orange Juice", category: "drinks", price: 99, rating: 4.8, isVeg: true, isAvailable: true, description: "100% pure cold-pressed orange juice without added sugar.", image: "https://images.unsplash.com/photo-1613478223719-2ab802602423?w=600" }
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
      { id: 502, name: "Double Ka Meetha", price: 120, quantity: 1 }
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
      { id: 501, name: "Choco Lava Cake", price: 109, quantity: 2 }
    ],
    subtotal: 567,
    deliveryFee: 0,
    tax: 0,
    totalAmount: 567,
    status: "Preparing",
    deliveryAddress: "Flat 402, Highrise Apartments, Hitech City, Hyderabad"
  }
];
