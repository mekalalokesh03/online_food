import { useState, useEffect, useMemo, useCallback } from "react";
import { useSearchParams } from "react-router-dom";
import MainLayout from "../../layouts/MainLayout";
import RestaurantCard from "../../components/RestaurantCard/RestaurantCard";
import FoodCard from "../../components/FoodCard/FoodCard";
import { searchRestaurants } from "../../services/restaurantService";
import { CATEGORIES } from "../../utils/constants";
import { FaSearch, FaTimes, FaUtensils, FaStore } from "react-icons/fa";

function Restaurants() {
  const [searchParams, setSearchParams] = useSearchParams();
  const initialCategory = searchParams.get("category") || "all";
  const initialQuery = searchParams.get("query") || "";

  const [search, setSearch] = useState(initialQuery);
  const [selectedCategory, setSelectedCategory] = useState(initialCategory);
  const [restaurants, setRestaurants] = useState([]);
  const [loading, setLoading] = useState(true);
  const [activeTab, setActiveTab] = useState("all"); // "all", "dishes", "restaurants"

  const fetchRestaurants = useCallback(() => {
    setLoading(true);
    searchRestaurants(selectedCategory, search).then((data) => {
      setRestaurants(data);
      setLoading(false);
    });
  }, [selectedCategory, search]);

  useEffect(() => {
    setSearch(initialQuery);
    setSelectedCategory(initialCategory);
  }, [initialQuery, initialCategory]);

  useEffect(() => {
    fetchRestaurants();

    window.addEventListener("foodhub_restaurants_updated", fetchRestaurants);
    window.addEventListener("storage", fetchRestaurants);

    return () => {
      window.removeEventListener("foodhub_restaurants_updated", fetchRestaurants);
      window.removeEventListener("storage", fetchRestaurants);
    };
  }, [fetchRestaurants]);

  // Extract all food items matching selectedCategory & search query
  const filteredFoodItems = useMemo(() => {
    const allDishes = [];
    restaurants.forEach(restaurant => {
      if (Array.isArray(restaurant.menu)) {
        restaurant.menu.forEach(item => {
          const matchCat = selectedCategory === "all" || item.category?.toLowerCase() === selectedCategory.toLowerCase();
          const matchSearch = !search || item.name?.toLowerCase().includes(search.toLowerCase()) || item.category?.toLowerCase().includes(search.toLowerCase());

          if (matchCat && matchSearch) {
            allDishes.push({
              ...item,
              restaurantName: restaurant.name
            });
          }
        });
      }
    });
    return allDishes;
  }, [restaurants, selectedCategory, search]);

  const categoryObject = CATEGORIES.find(c => c.id === selectedCategory) || CATEGORIES[0];

  const handleCategorySelect = (catId) => {
    setSelectedCategory(catId);
    setSearchParams((prev) => {
      if (catId === "all") prev.delete("category");
      else prev.set("category", catId);
      return prev;
    });
  };

  const handleSearchChange = (e) => {
    const val = e.target.value;
    setSearch(val);
    setSearchParams((prev) => {
      if (!val) prev.delete("query");
      else prev.set("query", val);
      return prev;
    });
  };

  const clearFilters = () => {
    setSearch("");
    setSelectedCategory("all");
    setSearchParams({});
  };

  return (
    <MainLayout>
      <div className="container-fluid container-lg py-5">
        <div className="text-center mb-4">
          <h2 className="fw-bold text-dark mb-2">
            {selectedCategory === "all" ? "🍽️ Explore All Foods & Restaurants" : `${categoryObject.icon} ${categoryObject.name} Menu & Dining Partners`}
          </h2>
          <p className="text-muted">Discover top-rated dishes, fast delivery, and premium restaurants</p>
        </div>

        {/* Search & Filter Control Header */}
        <div className="card border-0 shadow-sm p-3 mb-4 rounded-4 bg-white">
          <div className="row g-3 align-items-center">
            {/* Search Input */}
            <div className="col-12 col-md-5">
              <div className="input-group">
                <span className="input-group-text bg-light border-0">
                  <FaSearch className="text-muted" />
                </span>
                <input
                  type="text"
                  className="form-control border-0 bg-light shadow-none"
                  placeholder="Search biryani, pizza, burgers, ice creams, drinks..."
                  value={search}
                  onChange={handleSearchChange}
                />
                {search && (
                  <button className="btn btn-light border-0" onClick={() => setSearch("")}>
                    <FaTimes className="text-muted" />
                  </button>
                )}
              </div>
            </div>

            {/* Category Filter Pills */}
            <div className="col-12 col-md-7 d-flex flex-wrap gap-2 justify-content-md-end">
              {CATEGORIES.map((cat) => (
                <button
                  key={cat.id}
                  className={`btn btn-sm rounded-pill px-3 py-1 fw-semibold transition ${
                    selectedCategory === cat.id ? "btn-danger shadow-sm" : "btn-light text-dark border"
                  }`}
                  onClick={() => handleCategorySelect(cat.id)}
                >
                  {cat.icon} {cat.name}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* View Toggle Tabs */}
        <div className="d-flex align-items-center justify-content-between mb-4 flex-wrap gap-3">
          <div className="btn-group border rounded-pill bg-light p-1">
            <button
              className={`btn btn-sm rounded-pill px-4 fw-semibold ${activeTab === "all" ? "btn-danger text-white shadow-sm" : "btn-light text-dark"}`}
              onClick={() => setActiveTab("all")}
            >
              All Items ({filteredFoodItems.length} Dishes)
            </button>
            <button
              className={`btn btn-sm rounded-pill px-4 fw-semibold ${activeTab === "dishes" ? "btn-danger text-white shadow-sm" : "btn-light text-dark"}`}
              onClick={() => setActiveTab("dishes")}
            >
              <FaUtensils className="me-1" /> Food Dishes Only ({filteredFoodItems.length})
            </button>
            <button
              className={`btn btn-sm rounded-pill px-4 fw-semibold ${activeTab === "restaurants" ? "btn-danger text-white shadow-sm" : "btn-light text-dark"}`}
              onClick={() => setActiveTab("restaurants")}
            >
              <FaStore className="me-1" /> Restaurants ({restaurants.length})
            </button>
          </div>

          {(selectedCategory !== "all" || search) && (
            <button className="btn btn-sm btn-outline-secondary d-flex align-items-center gap-1 rounded-pill px-3" onClick={clearFilters}>
              <FaTimes /> Clear Filters
            </button>
          )}
        </div>

        {loading ? (
          <div className="text-center py-5">
            <div className="spinner-border text-danger" role="status">
              <span className="visually-hidden">Loading...</span>
            </div>
          </div>
        ) : (
          <>
            {/* Section 1: Food Items Grid */}
            {(activeTab === "all" || activeTab === "dishes") && (
              <div className="mb-5">
                <h4 className="fw-bold text-dark mb-3 d-flex align-items-center gap-2">
                  <FaUtensils className="text-danger" />
                  {selectedCategory === "all" ? "Popular Food Items Across All Categories" : `${categoryObject.name} Items (${filteredFoodItems.length})`}
                </h4>

                {filteredFoodItems.length > 0 ? (
                  <div className="row g-4">
                    {filteredFoodItems.map((food) => (
                      <FoodCard key={`${food.restaurantName}-${food.id}`} food={food} restaurantName={food.restaurantName} />
                    ))}
                  </div>
                ) : (
                  <div className="text-center py-4 bg-light rounded-4 my-3">
                    <p className="text-muted mb-0">No food items found for category "{categoryObject.name}".</p>
                  </div>
                )}
              </div>
            )}

            {/* Section 2: Restaurants Grid */}
            {(activeTab === "all" || activeTab === "restaurants") && (
              <div>
                <h4 className="fw-bold text-dark mb-3 d-flex align-items-center gap-2">
                  <FaStore className="text-danger" />
                  Restaurants & Dining Outlets ({restaurants.length})
                </h4>

                {restaurants.length > 0 ? (
                  <div className="row g-4">
                    {restaurants.map((restaurant) => (
                      <RestaurantCard key={restaurant.id} restaurant={restaurant} />
                    ))}
                  </div>
                ) : (
                  <div className="text-center py-5 card border-0 shadow-sm rounded-4 p-5 my-4">
                    <div className="fs-1 mb-3">🔍</div>
                    <h4 className="fw-bold text-dark mb-2">No Restaurants Found</h4>
                    <p className="text-muted mb-4">We couldn't find any match for your search criteria.</p>
                    <div>
                      <button className="btn btn-food px-4" onClick={clearFilters}>
                        View All Restaurants
                      </button>
                    </div>
                  </div>
                )}
              </div>
            )}
          </>
        )}
      </div>
    </MainLayout>
  );
}

export default Restaurants;