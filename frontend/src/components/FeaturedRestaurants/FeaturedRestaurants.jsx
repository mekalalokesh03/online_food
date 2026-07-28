import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import RestaurantCard from "../RestaurantCard/RestaurantCard";
import { getRestaurants } from "../../services/restaurantService";
import { FaArrowRight } from "react-icons/fa";

function FeaturedRestaurants() {
  const [restaurants, setRestaurants] = useState([]);

  const loadData = () => {
    getRestaurants().then((data) => setRestaurants(data));
  };

  useEffect(() => {
    loadData();

    window.addEventListener("foodhub_restaurants_updated", loadData);
    window.addEventListener("storage", loadData);

    return () => {
      window.removeEventListener("foodhub_restaurants_updated", loadData);
      window.removeEventListener("storage", loadData);
    };
  }, []);

  return (
    <section className="py-5 bg-light w-100">
      <div className="container-fluid container-lg">
        <div className="d-flex flex-column flex-md-row justify-content-between align-items-center mb-4">
          <div>
            <h2 className="fw-bold text-dark mb-1">Featured Restaurants</h2>
            <p className="text-muted mb-0">Handpicked top dining spots in your neighborhood</p>
          </div>
          <Link to="/restaurants" className="btn btn-link text-danger text-decoration-none fw-semibold d-flex align-items-center gap-2 mt-3 mt-md-0 fs-6">
            View All Restaurants <FaArrowRight />
          </Link>
        </div>

        <div className="row g-4">
          {restaurants.slice(0, 3).map((restaurant) => (
            <RestaurantCard key={restaurant.id} restaurant={restaurant} />
          ))}
        </div>
      </div>
    </section>
  );
}

export default FeaturedRestaurants;