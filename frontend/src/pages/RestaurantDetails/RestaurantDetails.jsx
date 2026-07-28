import { useState, useEffect } from "react";
import { useParams, Link } from "react-router-dom";
import MainLayout from "../../layouts/MainLayout";
import FoodCard from "../../components/FoodCard/FoodCard";
import { getRestaurantById } from "../../services/restaurantService";
import { FaStar, FaClock, FaMapMarkerAlt, FaArrowLeft, FaSearch, FaTag } from "react-icons/fa";

function RestaurantDetails() {
  const { id } = useParams();
  const [restaurant, setRestaurant] = useState(null);
  const [loading, setLoading] = useState(true);
  const [activeTab, setActiveTab] = useState("all");
  const [searchFood, setSearchFood] = useState("");

  useEffect(() => {
    setLoading(true);
    getRestaurantById(id).then((data) => {
      setRestaurant(data);
      setLoading(false);
    });
  }, [id]);

  if (loading) {
    return (
      <MainLayout>
        <div className="text-center py-5">
          <div className="spinner-border text-danger" role="status">
            <span className="visually-hidden">Loading restaurant details...</span>
          </div>
        </div>
      </MainLayout>
    );
  }

  if (!restaurant) {
    return (
      <MainLayout>
        <div className="container text-center py-5">
          <h4>Restaurant not found</h4>
          <Link to="/restaurants" className="btn btn-food mt-3">Back to Restaurants</Link>
        </div>
      </MainLayout>
    );
  }

  const menuCategories = ["all", ...new Set(restaurant.menu?.map(item => item.category || "mains"))];

  const filteredMenu = restaurant.menu?.filter((item) => {
    const matchesTab = activeTab === "all" || item.category === activeTab;
    const matchesSearch = !searchFood || item.name.toLowerCase().includes(searchFood.toLowerCase()) || (item.description && item.description.toLowerCase().includes(searchFood.toLowerCase()));
    return matchesTab && matchesSearch;
  }) || [];

  return (
    <MainLayout>
      <div className="container-fluid container-lg py-4">
        {/* Back Link */}
        <Link to="/restaurants" className="btn btn-sm btn-light border mb-3 d-inline-flex align-items-center gap-2 fw-semibold">
          <FaArrowLeft /> Back to Restaurants
        </Link>

        {/* Restaurant Header Banner */}
        <div className="card border-0 shadow-sm rounded-4 overflow-hidden mb-5 bg-white">
          <div className="row g-0">
            <div className="col-md-5 col-lg-4 position-relative">
              <img
                src={restaurant.imageUrl || restaurant.image}
                alt={restaurant.name}
                className="w-100 h-100 object-fit-cover"
                style={{ minHeight: "260px" }}
              />
              <span className="position-absolute top-0 start-0 m-3 bg-danger text-white px-3 py-1 rounded-pill small fw-bold">
                Featured Partner
              </span>
            </div>

            <div className="col-md-7 col-lg-8 p-4 d-flex flex-column justify-content-center">
              <h2 className="fw-bold text-dark mb-2">{restaurant.name}</h2>
              
              <p className="text-secondary mb-3">
                <FaTag className="me-2 text-danger" /> {restaurant.cuisine}
              </p>

              <div className="d-flex flex-wrap align-items-center gap-4 mb-3">
                <span className="badge-rating d-inline-flex align-items-center gap-1 fs-6 px-3 py-1">
                  <FaStar size={14} /> {restaurant.rating} ({restaurant.reviewsCount || 500}+ Ratings)
                </span>

                <span className="badge-time d-inline-flex align-items-center gap-1 fs-6 px-3 py-1">
                  <FaClock size={14} /> {restaurant.deliveryTime}
                </span>

                <span className="text-muted fw-semibold">
                  {restaurant.priceForTwo}
                </span>
              </div>

              <div className="text-muted small d-flex align-items-center gap-2 pt-2 border-top">
                <FaMapMarkerAlt className="text-danger" /> {restaurant.address || "Main Road, Hyderabad"}
              </div>
            </div>
          </div>
        </div>

        {/* Menu Navigation & Search */}
        <div className="d-flex flex-column flex-md-row justify-content-between align-items-center mb-4 gap-3">
          <h3 className="fw-bold text-dark mb-0">Menu</h3>

          {/* Search Food Item */}
          <div className="input-group" style={{ maxWidth: "320px" }}>
            <span className="input-group-text bg-white border-end-0">
              <FaSearch className="text-muted" />
            </span>
            <input
              type="text"
              className="form-control border-start-0 shadow-none"
              placeholder="Search items in menu..."
              value={searchFood}
              onChange={(e) => setSearchFood(e.target.value)}
            />
          </div>
        </div>

        {/* Menu Category Pills */}
        <div className="d-flex flex-wrap gap-2 mb-4">
          {menuCategories.map((cat) => (
            <button
              key={cat}
              className={`btn btn-sm text-capitalize px-3 py-2 rounded-pill fw-semibold ${
                activeTab === cat ? "btn-danger" : "btn-light text-dark"
              }`}
              onClick={() => setActiveTab(cat)}
            >
              {cat === "all" ? "All Items" : cat}
            </button>
          ))}
        </div>

        {/* Food Items Grid */}
        {filteredMenu.length > 0 ? (
          <div className="row g-4">
            {filteredMenu.map((food) => (
              <FoodCard
                key={food.id}
                food={food}
                restaurantName={restaurant.name}
              />
            ))}
          </div>
        ) : (
          <div className="text-center py-5 bg-white rounded-4 shadow-sm my-3 p-4">
            <h5 className="text-muted">No menu items found for this filter</h5>
          </div>
        )}
      </div>
    </MainLayout>
  );
}

export default RestaurantDetails;