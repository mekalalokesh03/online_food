import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import MainLayout from "../../layouts/MainLayout";
import { useCart } from "../../context/CartContext";
import { useAuth } from "../../context/AuthContext";
import { calculateCartTotals } from "../../services/cartService";
import { placeOrder } from "../../services/orderService";
import { formatCurrency } from "../../utils/helpers";
import { FaTag, FaCheck, FaCreditCard, FaMapMarkerAlt, FaShieldAlt, FaShoppingBag, FaArrowLeft } from "react-icons/fa";

function Checkout() {
  const { cart, clearCart } = useCart();
  const { user } = useAuth();
  const navigate = useNavigate();

  const [address, setAddress] = useState(user?.address || "Flat 402, Highrise Apartments, Hitech City, Hyderabad");
  const [phone, setPhone] = useState(user?.phone || "+91 9876543210");
  const [paymentMethod, setPaymentMethod] = useState("COD");
  
  // Coupon State
  const [couponCode, setCouponCode] = useState("");
  const [appliedCoupon, setAppliedCoupon] = useState(null);
  const [couponError, setCouponError] = useState("");
  const [placingOrder, setPlacingOrder] = useState(false);

  const baseTotals = calculateCartTotals(cart);
  
  let discountAmount = 0;
  if (appliedCoupon?.type === "PERCENT") {
    discountAmount = Math.round(baseTotals.subtotal * (appliedCoupon.value / 100));
  }

  const finalGrandTotal = Math.max(0, baseTotals.grandTotal - discountAmount);

  const handleApplyCoupon = (e) => {
    e.preventDefault();
    setCouponError("");
    const code = couponCode.trim().toUpperCase();

    if (code === "FOODHUB50") {
      setAppliedCoupon({ code, name: "FOODHUB50 - 20% OFF", type: "PERCENT", value: 20 });
    } else if (code === "WELCOME10") {
      setAppliedCoupon({ code, name: "WELCOME10 - 10% OFF", type: "PERCENT", value: 10 });
    } else {
      setCouponError("Invalid coupon code. Try FOODHUB50 or WELCOME10");
    }
  };

  const handleRemoveCoupon = () => {
    setAppliedCoupon(null);
    setCouponCode("");
    setCouponError("");
  };

  const handlePlaceOrderSubmit = (e) => {
    e.preventDefault();
    if (cart.length === 0) return;

    setPlacingOrder(true);

    const orderPayload = {
      restaurantName: cart[0]?.restaurantName || "FoodHub Kitchen",
      items: cart.map(i => ({ id: i.id, name: i.name, price: i.price, quantity: i.quantity })),
      subtotal: baseTotals.subtotal,
      deliveryFee: 0,
      tax: 0,
      discount: discountAmount,
      totalAmount: finalGrandTotal,
      deliveryAddress: address,
      phone,
      paymentMethod,
      customerEmail: user?.email || "guest@foodhub.com"
    };

    setTimeout(() => {
      placeOrder(orderPayload);
      clearCart();
      setPlacingOrder(false);
      navigate("/orders");
    }, 900);
  };

  if (cart.length === 0) {
    return (
      <MainLayout>
        <div className="container py-5 text-center my-5">
          <div className="card border-0 shadow-sm rounded-4 p-5 max-w-600 mx-auto bg-white">
            <div className="fs-1 text-danger mb-3">🛒</div>
            <h3 className="fw-bold text-dark mb-2">No Items to Checkout</h3>
            <p className="text-muted mb-4">Please add items to your cart before proceeding to checkout.</p>
            <Link to="/restaurants" className="btn btn-food px-4 py-2">
              <FaShoppingBag className="me-2" /> Explore Restaurants
            </Link>
          </div>
        </div>
      </MainLayout>
    );
  }

  return (
    <MainLayout>
      <div className="container-fluid container-lg py-5">
        <div className="mb-4">
          <Link to="/cart" className="btn btn-sm btn-light border d-inline-flex align-items-center gap-2 mb-2">
            <FaArrowLeft /> Return to Cart
          </Link>
          <h2 className="fw-bold text-dark mb-0">💳 Order Checkout</h2>
        </div>

        <div className="row g-4">
          {/* Left Column: Delivery & Payment Info */}
          <div className="col-lg-7">
            <div className="card border-0 shadow-sm rounded-4 p-4 mb-4 bg-white">
              <h5 className="fw-bold text-dark mb-3 d-flex align-items-center gap-2">
                <FaMapMarkerAlt className="text-danger" /> 1. Delivery Details
              </h5>

              <form onSubmit={handlePlaceOrderSubmit} id="checkoutForm">
                <div className="mb-3">
                  <label className="form-label fw-semibold small">Full Address</label>
                  <textarea
                    className="form-control bg-light border"
                    rows="3"
                    value={address}
                    onChange={(e) => setAddress(e.target.value)}
                    required
                  ></textarea>
                </div>

                <div className="mb-3">
                  <label className="form-label fw-semibold small">Contact Phone Number</label>
                  <input
                    type="text"
                    className="form-control bg-light border"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    required
                  />
                </div>

                <h5 className="fw-bold text-dark mb-3 pt-3 border-top d-flex align-items-center gap-2">
                  <FaCreditCard className="text-danger" /> 2. Select Payment Method
                </h5>

                <div className="d-flex flex-column gap-2 mb-4">
                  <label className={`card border p-3 rounded-3 cursor-pointer transition ${paymentMethod === "COD" ? "border-danger bg-danger-subtle" : ""}`}>
                    <div className="d-flex align-items-center gap-3">
                      <input
                        type="radio"
                        name="paymentMethod"
                        value="COD"
                        checked={paymentMethod === "COD"}
                        onChange={(e) => setPaymentMethod(e.target.value)}
                      />
                      <div>
                        <strong className="text-dark">Cash on Delivery (COD)</strong>
                        <div className="small text-muted">Pay in cash or UPI when your food arrives</div>
                      </div>
                    </div>
                  </label>

                  <label className={`card border p-3 rounded-3 cursor-pointer transition ${paymentMethod === "UPI" ? "border-danger bg-danger-subtle" : ""}`}>
                    <div className="d-flex align-items-center gap-3">
                      <input
                        type="radio"
                        name="paymentMethod"
                        value="UPI"
                        checked={paymentMethod === "UPI"}
                        onChange={(e) => setPaymentMethod(e.target.value)}
                      />
                      <div>
                        <strong className="text-dark">UPI Instant Payment (GPay / PhonePe / Paytm)</strong>
                        <div className="small text-muted">Scan QR or enter UPI ID for zero-touch payment</div>
                      </div>
                    </div>
                  </label>

                  <label className={`card border p-3 rounded-3 cursor-pointer transition ${paymentMethod === "CARD" ? "border-danger bg-danger-subtle" : ""}`}>
                    <div className="d-flex align-items-center gap-3">
                      <input
                        type="radio"
                        name="paymentMethod"
                        value="CARD"
                        checked={paymentMethod === "CARD"}
                        onChange={(e) => setPaymentMethod(e.target.value)}
                      />
                      <div>
                        <strong className="text-dark">Credit / Debit Card</strong>
                        <div className="small text-muted">Visa, MasterCard, RuPay accepted</div>
                      </div>
                    </div>
                  </label>
                </div>
              </form>
            </div>
          </div>

          {/* Right Column: Order Items Summary & Coupon Code */}
          <div className="col-lg-5">
            {/* Coupon Code Card */}
            <div className="card border-0 shadow-sm rounded-4 p-4 mb-4 bg-white">
              <h6 className="fw-bold text-dark mb-3 d-flex align-items-center gap-2">
                <FaTag className="text-danger" /> Apply Promo Code / Coupon
              </h6>

              {appliedCoupon ? (
                <div className="alert alert-success d-flex justify-content-between align-items-center mb-0 rounded-3">
                  <div>
                    <strong className="d-block"><FaCheck className="me-1" /> {appliedCoupon.name}</strong>
                    <small>Applied successfully!</small>
                  </div>
                  <button className="btn btn-sm btn-outline-danger" onClick={handleRemoveCoupon}>
                    Remove
                  </button>
                </div>
              ) : (
                <form onSubmit={handleApplyCoupon}>
                  <div className="input-group mb-2">
                    <input
                      type="text"
                      className="form-control text-uppercase"
                      placeholder="e.g. FOODHUB50"
                      value={couponCode}
                      onChange={(e) => setCouponCode(e.target.value)}
                    />
                    <button type="submit" className="btn btn-dark">
                      Apply
                    </button>
                  </div>
                  {couponError && <small className="text-danger">{couponError}</small>}
                  <div className="small text-muted mt-2">
                    Available Coupons: <span className="badge bg-light text-danger border cursor-pointer" onClick={() => setCouponCode("FOODHUB50")}>FOODHUB50</span> <span className="badge bg-light text-danger border cursor-pointer" onClick={() => setCouponCode("WELCOME10")}>WELCOME10</span>
                  </div>
                </form>
              )}
            </div>

            {/* Order Items Breakdown */}
            <div className="card border-0 shadow-sm rounded-4 p-4 bg-white">
              <h5 className="fw-bold text-dark mb-3">Order Summary</h5>

              <ul className="list-group list-group-flush mb-3">
                {cart.map((item) => (
                  <li key={item.id} className="list-group-item px-0 d-flex justify-content-between align-items-center bg-transparent">
                    <div>
                      <span className="fw-semibold text-dark">{item.name}</span>
                      <small className="text-muted d-block">Qty: {item.quantity}</small>
                    </div>
                    <span className="fw-bold text-dark">
                      {formatCurrency(item.price * item.quantity)}
                    </span>
                  </li>
                ))}
              </ul>

              <hr />

              <div className="d-flex justify-content-between mb-2 text-secondary">
                <span>Subtotal</span>
                <span>{formatCurrency(baseTotals.subtotal)}</span>
              </div>

              {discountAmount > 0 && (
                <div className="d-flex justify-content-between mb-2 text-success fw-semibold">
                  <span>Coupon Discount</span>
                  <span>- {formatCurrency(discountAmount)}</span>
                </div>
              )}

              <hr className="my-3" />

              <div className="d-flex justify-content-between mb-4 fs-5 fw-bold text-dark">
                <span>Total Amount</span>
                <span className="text-danger">{formatCurrency(finalGrandTotal)}</span>
              </div>

              <button
                type="submit"
                form="checkoutForm"
                className="btn btn-food w-100 py-3 fs-6 shadow-sm"
                disabled={placingOrder}
              >
                {placingOrder ? (
                  <span className="spinner-border spinner-border-sm me-2" role="status"></span>
                ) : null}
                {placingOrder ? "Placing Order..." : "Confirm & Place Order"}
              </button>

              <div className="text-center text-muted small mt-3 d-flex align-items-center justify-content-center gap-1">
                <FaShieldAlt className="text-success" /> 100% Safe & Secure Checkout
              </div>
            </div>
          </div>
        </div>
      </div>
    </MainLayout>
  );
}

export default Checkout;
