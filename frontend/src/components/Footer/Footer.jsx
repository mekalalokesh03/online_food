import { useState } from "react";
import { Link } from "react-router-dom";
import { FaUtensils, FaFacebookF, FaTwitter, FaInstagram, FaLinkedinIn, FaPhoneAlt, FaEnvelope, FaMapMarkerAlt, FaShieldAlt, FaPaperPlane, FaCheck } from "react-icons/fa";

function Footer() {
  const [email, setEmail] = useState("");
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = (e) => {
    e.preventDefault();
    if (email) {
      setSubscribed(true);
      setEmail("");
      setTimeout(() => setSubscribed(false), 5000);
    }
  };

  return (
    <footer className="bg-dark text-white pt-5 pb-4 mt-auto w-100 border-top border-secondary">
      <div className="container-fluid container-lg">
        {/* Newsletter Bar */}
        <div className="card border-0 bg-secondary bg-opacity-25 text-white rounded-4 p-4 mb-5 shadow">
          <div className="row align-items-center g-3">
            <div className="col-lg-6">
              <h4 className="fw-bold mb-1 d-flex align-items-center gap-2 text-white">
                <FaPaperPlane className="text-danger" /> Subscribe for Exclusive Food Coupons!
              </h4>
              <p className="mb-0 text-white-50 small">Get up to 50% OFF on your first food orders with promo code <strong>FOODHUB50</strong>.</p>
            </div>
            <div className="col-lg-6">
              {subscribed ? (
                <div className="alert alert-success text-success fw-bold mb-0 d-flex align-items-center gap-2 rounded-3 py-2">
                  <FaCheck /> Thank you for subscribing! Check your inbox for secret discount codes.
                </div>
              ) : (
                <form onSubmit={handleSubscribe} className="d-flex gap-2">
                  <input
                    type="email"
                    className="form-control border-0 shadow-none text-dark"
                    placeholder="Enter your email address..."
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    required
                  />
                  <button type="submit" className="btn btn-danger px-4 fw-semibold text-nowrap">
                    Subscribe
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>

        {/* Main Footer Content */}
        <div className="row g-4">
          {/* Brand & Mission */}
          <div className="col-lg-3 col-md-6">
            <Link className="d-flex align-items-center fw-bold fs-3 text-white text-decoration-none mb-3" to="/">
              <span className="bg-danger text-white p-2 rounded-circle me-2 d-inline-flex align-items-center justify-content-center" style={{ width: 38, height: 38 }}>
                <FaUtensils size={18} />
              </span>
              Food<span className="text-danger">Hub</span>
            </Link>
            <p className="text-white-50 small mb-3">
              FoodHub delivers fresh, piping-hot meals from top-rated restaurants straight to your doorstep in 30 minutes. 100% hygiene certified.
            </p>
            <div className="small text-white-50 d-flex align-items-center gap-2 mb-3">
              <FaShieldAlt className="text-success" /> FSSAI Lic #10019042001234
            </div>
            <div className="d-flex gap-2">
              <a href="#facebook" className="btn btn-outline-light btn-sm rounded-circle p-2 d-flex align-items-center justify-content-center" style={{ width: 34, height: 34 }}>
                <FaFacebookF size={13} />
              </a>
              <a href="#twitter" className="btn btn-outline-light btn-sm rounded-circle p-2 d-flex align-items-center justify-content-center" style={{ width: 34, height: 34 }}>
                <FaTwitter size={13} />
              </a>
              <a href="#instagram" className="btn btn-outline-light btn-sm rounded-circle p-2 d-flex align-items-center justify-content-center" style={{ width: 34, height: 34 }}>
                <FaInstagram size={13} />
              </a>
              <a href="#linkedin" className="btn btn-outline-light btn-sm rounded-circle p-2 d-flex align-items-center justify-content-center" style={{ width: 34, height: 34 }}>
                <FaLinkedinIn size={13} />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div className="col-lg-2 col-md-6 col-6">
            <h6 className="text-white mb-3 fw-bold text-uppercase" style={{ letterSpacing: "0.5px" }}>Quick Links</h6>
            <ul className="list-unstyled d-flex flex-column gap-2 small">
              <li><Link to="/" className="text-white-50 text-decoration-none hover-white">Home</Link></li>
              <li><Link to="/restaurants" className="text-white-50 text-decoration-none hover-white">Explore Restaurants</Link></li>
              <li><Link to="/cart" className="text-white-50 text-decoration-none hover-white">Shopping Cart</Link></li>
              <li><Link to="/orders" className="text-white-50 text-decoration-none hover-white">Real-Time Tracking</Link></li>
              <li><Link to="/profile" className="text-white-50 text-decoration-none hover-white">User Profile & Wishlist</Link></li>
              <li><Link to="/dashboard" className="text-white-50 text-decoration-none hover-white">Admin Dashboard</Link></li>
            </ul>
          </div>

          {/* Popular Cuisines */}
          <div className="col-lg-2 col-md-6 col-6">
            <h6 className="text-white mb-3 fw-bold text-uppercase" style={{ letterSpacing: "0.5px" }}>Top Cuisines</h6>
            <ul className="list-unstyled d-flex flex-column gap-2 small text-white-50">
              <li>Hyderabadi Dum Biryani</li>
              <li>Italian Cheese Pizzas</li>
              <li>Gourmet Burgers</li>
              <li>Indo-Chinese Noodles</li>
              <li>Desserts & Sweets</li>
              <li>Baskin Robbins Ice Creams</li>
              <li>Chilled Cool Drinks</li>
            </ul>
          </div>

          {/* Cities We Serve */}
          <div className="col-lg-2 col-md-6">
            <h6 className="text-white mb-3 fw-bold text-uppercase" style={{ letterSpacing: "0.5px" }}>Cities Served</h6>
            <ul className="list-unstyled d-flex flex-column gap-2 small text-white-50">
              <li>Hyderabad</li>
              <li>Bengaluru</li>
              <li>Mumbai</li>
              <li>Delhi NCR</li>
              <li>Chennai</li>
              <li>Pune</li>
              <li>Kolkata</li>
            </ul>
          </div>

          {/* Contact & Support */}
          <div className="col-lg-3 col-md-6">
            <h6 className="text-white mb-3 fw-bold text-uppercase" style={{ letterSpacing: "0.5px" }}>24x7 Support Helpline</h6>
            <ul className="list-unstyled d-flex flex-column gap-2 small text-white-50">
              <li className="d-flex align-items-center gap-2">
                <FaMapMarkerAlt className="text-danger" /> Hitech City, Hyderabad, TG, India
              </li>
              <li className="d-flex align-items-center gap-2">
                <FaPhoneAlt className="text-danger" /> +91 1800-FOOD-HUB (Toll Free)
              </li>
              <li className="d-flex align-items-center gap-2">
                <FaEnvelope className="text-danger" /> support@foodhub.com
              </li>
            </ul>
          </div>
        </div>

        <hr className="my-4 border-secondary" />

        <div className="row align-items-center small text-white-50">
          <div className="col-md-6 text-center text-md-start mb-2 mb-md-0">
            © {new Date().getFullYear()} FoodHub Technologies Inc. All rights reserved.
          </div>
          <div className="col-md-6 text-center text-md-end d-flex justify-content-center justify-content-md-end gap-3">
            <span className="hover-white cursor-pointer">Privacy Policy</span>
            <span className="hover-white cursor-pointer">Terms of Service</span>
            <span className="hover-white cursor-pointer">Refund Policy</span>
            <span className="hover-white cursor-pointer">FSSAI Compliance</span>
          </div>
        </div>
      </div>
    </footer>
  );
}

export default Footer;