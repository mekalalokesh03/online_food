import api from "./api";
import { MOCK_RESTAURANTS, CATEGORIES } from "../utils/constants";

export const getRestaurants = async (category = "all", searchQuery = "") => {
  try {
    const response = await api.get("/foods", {
      params: { category, search: searchQuery }
    });
    if (response.data && response.data.length > 0) {
      return [{
        id: 1,
        name: "Paradise Biryani",
        cuisine: "Hyderabadi • Biryani • Multi-Cuisine",
        rating: 4.8,
        deliveryTime: "25-30 mins",
        deliveryFee: 0,
        priceForTwo: "₹400 for two",
        imageUrl: "https://images.unsplash.com/photo-1563379091339-03246963d29a?w=800",
        isFeatured: true,
        menu: response.data
      }];
    }
  } catch {
    console.warn("Backend server unreachable. Using local dataset.");
  }

  let result = [...MOCK_RESTAURANTS];
  if (category && category !== "all") {
    result = result.filter(r => r.category === category || r.menu.some(m => m.category === category));
  }
  if (searchQuery) {
    const q = searchQuery.toLowerCase();
    result = result.filter(r =>
      r.name.toLowerCase().includes(q) ||
      r.cuisine.toLowerCase().includes(q) ||
      r.menu.some(m => m.name.toLowerCase().includes(q))
    );
  }
  return result;
};

export const searchRestaurants = getRestaurants;

export const getRestaurantById = async (id) => {
  try {
    const response = await api.get("/foods");
    if (response.data && response.data.length > 0) {
      const rest = MOCK_RESTAURANTS.find(r => r.id === Number(id)) || MOCK_RESTAURANTS[0];
      return { ...rest, menu: response.data };
    }
  } catch {
    console.warn("Backend server unreachable. Using local restaurant data.");
  }
  return MOCK_RESTAURANTS.find(r => r.id === Number(id)) || MOCK_RESTAURANTS[0];
};

export const getCategories = async () => {
  try {
    const response = await api.get("/categories");
    if (response.data && response.data.length > 0) {
      return [{ id: "all", name: "All Foods", icon: "🍽️" }, ...response.data];
    }
  } catch {
    console.warn("Backend server unreachable. Using local categories.");
  }
  return CATEGORIES;
};
