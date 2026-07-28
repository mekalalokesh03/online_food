import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import MainLayout from "../../layouts/MainLayout";
import { useCart } from "../../context/CartContext";
import { useAuth } from "../../context/AuthContext";
import { calculateCartTotals } from "../../services/cartService";
import { formatCurrency } from "../../utils/helpers";
import { FaTrash, FaPlus, FaMinus, FaShoppingBag, FaArrowLeft } from "react-icons/fa";

function Cart() {
  const { cart, removeFromCart, updateQuantity, clearCart } = useCart();
  const { user } = useAuth();
  const navigate = useNavigate();

  const handleProceedToCheckout = () => {
    if (!user) {
      navigate("/login", { state: { from: { pathname: "/checkout" } } });
    } else {
      navigate("/checkout");
    }
  };

  const { subtotal, grandTotal } = calculateCartTotals(cart);

  if (cart.length === 0) {
    return (
      <MainLayout>
        <div className="container py-5 text-center my-5">
          <div className="card border-0 shadow-sm rounded-4 p-5 max-w-600 mx-auto bg-white">
            <div className="fs-1 text-danger mb-3">🛒</div>
            <h3 className="fw-bold text-dark mb-2">Your Cart is Empty</h3>
            <p className="text-muted mb-4">
              Looks like you haven't added any delicious food items to your cart yet.
            </p>
            <div>
              <Link to="/restaurants" className="btn btn-food px-4 py-2 fw-semibold">
                <FaShoppingBag className="me-2" /> Explore Restaurants
              </Link>
            </div>
          </div>
        </div>
      </MainLayout>
    );
  }

  return (
    <MainLayout>
      <div className="container-fluid container-lg py-5">
        <div className="d-flex justify-content-between align-items-center mb-4">
          <h2 className="fw-bold text-dark mb-0">🛒 Shopping Cart ({cart.length} items)</h2>
          <button className="btn btn-sm btn-outline-danger" onClick={clearCart}>
            Clear Cart
          </button>
        </div>

        <div className="row g-4">
          {/* Cart Items List */}
          <div className="col-lg-8">
            <div className="d-flex flex-column gap-3">
              {cart.map((item) => (
                <div key={item.id} className="card border-0 shadow-sm rounded-4 p-3 bg-white">
                  <div className="row g-3 align-items-center">
                    <div className="col-4 col-sm-3 col-md-2">
                      <img
                        src={item.image}
                        alt={item.name}
                        className="img-fluid rounded-3 object-fit-cover w-100"
                        style={{ height: "85px" }}
                      />
                    </div>

                    <div className="col-8 col-sm-4 col-md-5">
                      <h5 className="fw-bold text-dark mb-1 text-truncate">{item.name}</h5>
                      <small className="text-muted d-block mb-1">{item.restaurantName}</small>
                      <span className="fw-bold text-success">
                        {formatCurrency(item.price)}
                      </span>
                    </div>

                    {/* Quantity Controls */}
                    <div className="col-6 col-sm-3 col-md-3 d-flex align-items-center justify-content-start justify-content-sm-center">
                      <div className="btn-group align-items-center border rounded-pill overflow-hidden bg-light">
                        <button
                          className="btn btn-sm btn-light border-0 px-2 py-1"
                          onClick={() => updateQuantity(item.id, -1)}
                        >
                          <FaMinus size={10} className="text-danger" />
                        </button>
                        <span className="px-3 fw-bold small">{item.quantity}</span>
                        <button
                          className="btn btn-sm btn-light border-0 px-2 py-1"
                          onClick={() => updateQuantity(item.id, 1)}
                        >
                          <FaPlus size={10} className="text-success" />
                        </button>
                      </div>
                    </div>

                    {/* Remove Item */}
                    <div className="col-6 col-sm-2 col-md-2 text-end">
                      <button
                        className="btn btn-link text-danger p-0"
                        onClick={() => removeFromCart(item.id)}
                        title="Remove item"
                      >
                        <FaTrash />
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            <div className="mt-4">
              <Link to="/restaurants" className="btn btn-light border text-dark fw-semibold d-inline-flex align-items-center gap-2">
                <FaArrowLeft /> Add More Items
              </Link>
            </div>
          </div>

          {/* Order Summary */}
          <div className="col-lg-4">
            <div className="card border-0 shadow-sm rounded-4 p-4 bg-white sticky-top" style={{ top: "90px" }}>
              <h4 className="fw-bold text-dark mb-3">Order Summary</h4>

              <div className="d-flex justify-content-between mb-3 text-secondary">
                <span>Subtotal</span>
                <span className="fw-semibold text-dark">{formatCurrency(subtotal)}</span>
              </div>

              <hr className="my-3" />

              <div className="d-flex justify-content-between mb-4 fs-5 fw-bold text-dark">
                <span>Total Amount</span>
                <span className="text-danger">{formatCurrency(grandTotal)}</span>
              </div>

              <button
                className="btn btn-food w-100 py-2 fs-6 shadow-sm"
                onClick={handleProceedToCheckout}
              >
                Proceed To Checkout
              </button>
            </div>
          </div>
        </div>
      </div>
    </MainLayout>
  );
}

export default Cart;