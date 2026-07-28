import { useState, useEffect } from "react";
import { useSearchParams } from "react-router-dom";
import MainLayout from "../../layouts/MainLayout";
import RestaurantCard from "../../components/RestaurantCard/RestaurantCard";
import { searchRestaurants } from "../../services/restaurantService";
import { CATEGORIES } from "../../utils/constants";
import { FaSearch, FaTimes } from "react-icons/fa";

function Restaurants() {
  const [searchParams, setSearchParams] = useSearchParams();
  const initialCategory = searchParams.get("category") || "all";
  const initialQuery = searchParams.get("query") || "";

  const [search, setSearch] = useState(initialQuery);
  const [selectedCategory, setSelectedCategory] = useState(initialCategory);
  const [restaurants, setRestaurants] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    setSearch(initialQuery);
    setSelectedCategory(initialCategory);
  }, [initialQuery, initialCategory]);

  useEffect(() => {
    setLoading(true);
    searchRestaurants(selectedCategory, search).then((data) => {
      setRestaurants(data);
      setLoading(false);
    });
  }, [search, selectedCategory]);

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
          <h2 className="fw-bold text-dark mb-2">🍽️ Restaurants & Dining Partners</h2>
          <p className="text-muted">Find top restaurants, cuisines, and fast delivery near you</p>
        </div>

        {/* Search & Filter Control Header */}
        <div className="card border-0 shadow-sm p-3 mb-4 rounded-4 bg-white">
          <div className="row g-3 align-items-center">
            {/* Search Input */}
            <div className="col-12 col-md-6">
              <div className="input-group">
                <span className="input-group-text bg-light border-0">
                  <FaSearch className="text-muted" />
                </span>
                <input
                  type="text"
                  className="form-control border-0 bg-light shadow-none"
                  placeholder="Search restaurants, cuisines or food items..."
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
            <div className="col-12 col-md-6 d-flex flex-wrap gap-2 justify-content-md-end">
              {CATEGORIES.map((cat) => (
                <button
                  key={cat.id}
                  className={`btn btn-sm rounded-pill px-3 py-1 fw-semibold transition ${
                    selectedCategory === cat.id ? "btn-danger" : "btn-light text-dark"
                  }`}
                  onClick={() => handleCategorySelect(cat.id)}
                >
                  {cat.icon} {cat.name}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Active Filter Indicator */}
        {(selectedCategory !== "all" || search) && (
          <div className="d-flex align-items-center justify-content-between mb-4 bg-light p-3 rounded-3">
            <span className="small text-secondary">
              Showing results for: {selectedCategory !== "all" ? <strong>Category: {selectedCategory}</strong> : null} {search ? <strong>Search: "{search}"</strong> : null}
            </span>
            <button className="btn btn-sm btn-outline-secondary d-flex align-items-center gap-1" onClick={clearFilters}>
              <FaTimes /> Clear Filters
            </button>
          </div>
        )}

        {/* Restaurant Grid */}
        {loading ? (
          <div className="text-center py-5">
            <div className="spinner-border text-danger" role="status">
              <span className="visually-hidden">Loading...</span>
            </div>
          </div>
        ) : restaurants.length > 0 ? (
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
    </MainLayout>
  );
}

export default Restaurants;