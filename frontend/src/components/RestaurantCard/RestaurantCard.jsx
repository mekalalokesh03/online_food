import { Link } from "react-router-dom";
import { FaStar, FaClock, FaTag } from "react-icons/fa";

const FALLBACK_IMAGE = "https://images.unsplash.com/photo-1513104890138-7c749659a591?w=800";

function RestaurantCard({ restaurant }) {
  if (!restaurant) return null;

  const handleImgError = (e) => {
    e.target.src = FALLBACK_IMAGE;
  };

  return (
    <div className="col-12 col-md-6 col-lg-4 mb-4">
      <div className="card food-card h-100 border-0 shadow-sm">
        <div className="position-relative">
          <img
            src={restaurant.imageUrl || restaurant.image || FALLBACK_IMAGE}
            className="card-img-top object-fit-cover"
            alt={restaurant.name}
            style={{ height: "200px" }}
            onError={handleImgError}
          />
          {restaurant.isFeatured && (
            <span className="position-absolute top-0 start-0 bg-danger text-white px-3 py-1 m-2 rounded-pill small fw-semibold">
              Featured
            </span>
          )}
          <span className="position-absolute bottom-0 end-0 bg-dark text-white px-2 py-1 m-2 rounded small opacity-75">
            {restaurant.priceForTwo || "₹350 for two"}
          </span>
        </div>

        <div className="card-body d-flex flex-column">
          <div className="d-flex justify-content-between align-items-start mb-2">
            <h5 className="card-title fw-bold text-dark mb-0 text-truncate">{restaurant.name}</h5>
            <span className="badge-rating d-flex align-items-center gap-1">
              <FaStar size={12} /> {restaurant.rating}
            </span>
          </div>

          <p className="text-secondary small mb-2 text-truncate">
            <FaTag className="me-1 text-muted" size={11} />
            {restaurant.cuisine}
          </p>

          <div className="d-flex align-items-center justify-content-between mt-auto pt-2 border-top">
            <span className="badge-time d-flex align-items-center gap-1 small">
              <FaClock size={12} /> {restaurant.deliveryTime}
            </span>

            <Link
              to={`/restaurants/${restaurant.id}`}
              className="btn btn-food-outline btn-sm px-3 fw-semibold"
            >
              View Menu
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}

export default RestaurantCard;