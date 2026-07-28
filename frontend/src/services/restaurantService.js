import { MOCK_RESTAURANTS } from "../utils/constants";

export const getRestaurants = async () => {
  return MOCK_RESTAURANTS;
};

export const getRestaurantById = async (id) => {
  const numId = Number(id);
  const found = MOCK_RESTAURANTS.find((r) => r.id === numId);
  return found || MOCK_RESTAURANTS[0];
};

export const searchRestaurants = async (query, category = "all") => {
  let list = MOCK_RESTAURANTS;
  
  if (category && category !== "all") {
    list = list.filter(r => r.category === category || r.cuisine.toLowerCase().includes(category.toLowerCase()));
  }
  
  if (query) {
    const q = query.toLowerCase();
    list = list.filter(r => 
      r.name.toLowerCase().includes(q) || 
      r.cuisine.toLowerCase().includes(q) ||
      r.menu.some(item => item.name.toLowerCase().includes(q))
    );
  }
  
  return list;
};
