import { useState, useEffect } from "react";
import { useParams, Link } from "react-router-dom";
import MainLayout from "../../layouts/MainLayout";
import { MOCK_RESTAURANTS } from "../../utils/constants";
import { useCart } from "../../context/CartContext";
import { formatCurrency } from "../../utils/helpers";
import { FaStar, FaHeart, FaRegHeart, FaShoppingCart, FaArrowLeft, FaPlus, FaMinus, FaCheck } from "react-icons/fa";

function FoodDetails() {
  const { id } = useParams();
  const { cart, addToCart, updateQuantity } = useCart();

  const [food, setFood] = useState(null);
  const [isWishlisted, setIsWishlisted] = useState(false);

  useEffect(() => {
    // Find food across mock restaurants
    let foundFood = null;
    const numId = Number(id);

    for (const rest of MOCK_RESTAURANTS) {
      const match = rest.menu.find(m => m.id === numId);
      if (match) {
        foundFood = { ...match, restaurantName: rest.name };
        break;
      }
    }

    if (!foundFood) {
      foundFood = MOCK_RESTAURANTS[0].menu[0];
    }

    setFood(foundFood);

    // Check wishlist
    const wishlist = JSON.parse(localStorage.getItem("foodhub_wishlist") || "[]");
    setIsWishlisted(wishlist.some(item => item.id === foundFood.id));
  }, [id]);

  const toggleWishlist = () => {
    if (!food) return;
    const wishlist = JSON.parse(localStorage.getItem("foodhub_wishlist") || "[]");
    let updated;
    if (isWishlisted) {
      updated = wishlist.filter(i => i.id !== food.id);
      setIsWishlisted(false);
    } else {
      updated = [...wishlist, food];
      setIsWishlisted(true);
    }
    localStorage.setItem("foodhub_wishlist", JSON.stringify(updated));
  };

  if (!food) return null;

  const cartItem = cart.find(i => i.id === food.id);
  const quantity = cartItem ? cartItem.quantity : 0;

  return (
    <MainLayout>
      <div className="container-fluid container-lg py-5">
        <Link to="/restaurants" className="btn btn-sm btn-light border mb-4 d-inline-flex align-items-center gap-2">
          <FaArrowLeft /> Back to Restaurants
        </Link>

        <div className="card border-0 shadow-lg rounded-4 overflow-hidden bg-white">
          <div className="row g-0">
            {/* Left Column: Image */}
            <div className="col-md-6 position-relative">
              <img
                src={food.image}
                alt={food.name}
                className="w-100 h-100 object-fit-cover"
                style={{ minHeight: "380px", maxHeight: "480px" }}
              />
              <span className={`position-absolute top-0 start-0 m-3 badge fs-6 ${food.isVeg ? 'bg-success' : 'bg-danger'}`}>
                {food.isVeg ? '🟢 Pure Veg' : '🔴 Non-Veg'}
              </span>
              <button
                className="btn btn-light rounded-circle position-absolute top-0 end-0 m-3 shadow"
                onClick={toggleWishlist}
                title="Wishlist item"
                style={{ width: 44, height: 44 }}
              >
                {isWishlisted ? <FaHeart className="text-danger fs-5" /> : <FaRegHeart className="text-muted fs-5" />}
              </button>
            </div>

            {/* Right Column: Information */}
            <div className="col-md-6 p-4 p-md-5 d-flex flex-column justify-content-center">
              <span className="badge bg-light text-dark border d-inline-block w-auto me-auto mb-2 text-capitalize">
                {food.category}
              </span>

              <h2 className="fw-bold text-dark mb-2">{food.name}</h2>
              
              <div className="d-flex align-items-center gap-3 mb-3">
                <span className="badge-rating d-inline-flex align-items-center gap-1 fs-6 px-3 py-1">
                  <FaStar size={14} /> {food.rating || 4.8} / 5.0
                </span>
                <span className="text-muted small">Prepared by: <strong>{food.restaurantName || "FoodHub Kitchen"}</strong></span>
              </div>

              <h3 className="fw-bold text-success mb-3">{formatCurrency(food.price)}</h3>

              <p className="text-secondary mb-4 leading-relaxed">
                {food.description || "Prepared fresh to order using premium ingredients, authentic spices, and hygienic cooking standards."}
              </p>

              <div className="d-flex align-items-center gap-3 pt-3 border-top">
                {quantity > 0 ? (
                  <div className="btn-group align-items-center border rounded-pill overflow-hidden bg-light p-1">
                    <button
                      className="btn btn-light border-0 px-3 py-2"
                      onClick={() => updateQuantity(food.id, -1)}
                    >
                      <FaMinus className="text-danger" />
                    </button>
                    <span className="px-3 fw-bold fs-5">{quantity} in cart</span>
                    <button
                      className="btn btn-light border-0 px-3 py-2"
                      onClick={() => updateQuantity(food.id, 1)}
                    >
                      <FaPlus className="text-success" />
                    </button>
                  </div>
                ) : (
                  <button
                    className="btn btn-food btn-lg px-4 d-flex align-items-center gap-2 shadow-sm"
                    onClick={() => addToCart(food, food.restaurantName)}
                  >
                    <FaShoppingCart /> Add To Cart
                  </button>
                )}

                <Link to="/cart" className="btn btn-outline-dark btn-lg px-4">
                  View Cart
                </Link>
              </div>

              <div className="mt-4 pt-3 border-top small text-muted d-flex align-items-center gap-4">
                <span><FaCheck className="text-success me-1" /> Freshly Cooked</span>
                <span><FaCheck className="text-success me-1" /> 30-Min Delivery</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </MainLayout>
  );
}

export default FoodDetails;
