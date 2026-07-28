import { useCart } from "../../context/CartContext";
import { formatCurrency } from "../../utils/helpers";
import { FaPlus, FaMinus, FaStar, FaShoppingCart, FaBan } from "react-icons/fa";

function FoodCard({ food, restaurantName = "FoodHub Kitchen" }) {
  const { cart, addToCart, updateQuantity } = useCart();

  if (!food) return null;

  const isAvailable = food.isAvailable !== false;
  const cartItem = cart.find((item) => item.id === food.id);
  const quantity = cartItem ? cartItem.quantity : 0;

  return (
    <div className="col-12 col-sm-6 col-md-4 col-lg-3 mb-4">
      <div className="card food-card h-100 border-0 shadow-sm position-relative">
        <div className="position-relative">
          <img
            src={food.image}
            alt={food.name}
            className={`card-img-top object-fit-cover ${!isAvailable ? 'opacity-50' : ''}`}
            style={{ height: "180px" }}
          />
          <span className={`position-absolute top-0 start-0 m-2 badge ${food.isVeg ? 'bg-success' : 'bg-danger'}`}>
            {food.isVeg ? '🟢 Veg' : '🔴 Non-Veg'}
          </span>

          {!isAvailable && (
            <span className="position-absolute top-50 start-50 translate-middle badge bg-dark text-white fs-6 px-3 py-2 shadow">
              <FaBan className="me-1" /> Out of Stock
            </span>
          )}

          {food.rating && (
            <span className="position-absolute bottom-0 end-0 m-2 bg-white text-dark px-2 py-1 rounded small fw-bold shadow-sm d-flex align-items-center gap-1">
              <FaStar className="text-warning" size={12} /> {food.rating}
            </span>
          )}
        </div>

        <div className="card-body d-flex flex-column">
          <h6 className="card-title fw-bold text-dark mb-1 text-truncate">{food.name}</h6>
          {food.description && (
            <p className="card-text text-muted small mb-3 text-truncate-2" style={{ fontSize: "0.85rem" }}>
              {food.description}
            </p>
          )}

          <div className="d-flex align-items-center justify-content-between mt-auto pt-2 border-top">
            <span className="fw-bold fs-5 text-dark">
              {formatCurrency(food.price)}
            </span>

            {!isAvailable ? (
              <button className="btn btn-secondary btn-sm px-3" disabled>
                Unavailable
              </button>
            ) : quantity > 0 ? (
              <div className="btn-group align-items-center border rounded-pill overflow-hidden bg-light">
                <button
                  className="btn btn-sm btn-light border-0 px-2 py-1"
                  onClick={() => updateQuantity(food.id, -1)}
                >
                  <FaMinus size={11} className="text-danger" />
                </button>
                <span className="px-2 fw-bold small">{quantity}</span>
                <button
                  className="btn btn-sm btn-light border-0 px-2 py-1"
                  onClick={() => updateQuantity(food.id, 1)}
                >
                  <FaPlus size={11} className="text-success" />
                </button>
              </div>
            ) : (
              <button
                className="btn btn-food btn-sm px-3 d-flex align-items-center gap-1"
                onClick={() => addToCart(food, restaurantName)}
              >
                <FaShoppingCart size={13} /> Add
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

export default FoodCard;