import api from "./api";
import { MOCK_RESTAURANTS, CATEGORIES } from "../utils/constants";

const getSavedAdminRestaurants = () => {
  const saved = localStorage.getItem("foodhub_admin_restaurants");
  if (saved) {
    try {
      const parsed = JSON.parse(saved);
      if (Array.isArray(parsed) && parsed.length > 0) {
        return parsed;
      }
    } catch {
      return MOCK_RESTAURANTS;
    }
  }
  return MOCK_RESTAURANTS;
};

export const getRestaurants = async (category = "all", searchQuery = "") => {
  let dataset = getSavedAdminRestaurants();

  try {
    const response = await api.get("/foods", {
      params: { category, search: searchQuery }
    });
    if (response.data && response.data.length > 0) {
      dataset = dataset.map(r => r.id === 1 ? { ...r, menu: response.data } : r);
    }
  } catch {
    console.warn("Backend server unreachable. Using local dataset.");
  }

  let result = [...dataset];
  if (category && category !== "all") {
    result = result.filter(r => r.category === category || r.menu?.some(m => m.category === category));
  }
  if (searchQuery) {
    const q = searchQuery.toLowerCase();
    result = result.filter(r =>
      r.name.toLowerCase().includes(q) ||
      r.cuisine.toLowerCase().includes(q) ||
      r.menu?.some(m => m.name.toLowerCase().includes(q))
    );
  }
  return result;
};

export const searchRestaurants = getRestaurants;

export const getRestaurantById = async (id) => {
  const dataset = getSavedAdminRestaurants();
  const rest = dataset.find(r => r.id === Number(id)) || dataset[0];

  try {
    const response = await api.get("/foods");
    if (response.data && response.data.length > 0 && Number(id) === 1) {
      return { ...rest, menu: response.data };
    }
  } catch {
    console.warn("Backend server unreachable. Using saved restaurant data.");
  }
  return rest;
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
