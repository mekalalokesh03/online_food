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
    <footer className="bg-dark text-white pt-5 pb-4 mt-auto w-100">
      <div className="container-fluid container-lg">


        {/* Main Footer Links */}
        <div className="row g-4">
          {/* Brand & Mission */}
          <div className="col-lg-3 col-md-6">
            <Link className="d-flex align-items-center fw-bold fs-3 text-white text-decoration-none mb-3" to="/">
              <span className="bg-danger text-white p-2 rounded-circle me-2 d-inline-flex align-items-center justify-content-center" style={{ width: 38, height: 38 }}>
                <FaUtensils size={18} />
              </span>
              Food<span className="text-danger">Hub</span>
            </Link>
            <p className="text-muted small mb-3">
              FoodHub delivers fresh, piping-hot meals from your favorite top-rated restaurants straight to your doorstep in 30 minutes. 100% hygiene certified.
            </p>
            <div className="small text-muted d-flex align-items-center gap-2 mb-3">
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
              <li><Link to="/" className="text-muted text-decoration-none hover-white">Home</Link></li>
              <li><Link to="/restaurants" className="text-muted text-decoration-none hover-white">Explore Restaurants</Link></li>
              <li><Link to="/cart" className="text-muted text-decoration-none hover-white">Shopping Cart</Link></li>
              <li><Link to="/orders" className="text-muted text-decoration-none hover-white">Real-Time Tracking</Link></li>
              <li><Link to="/profile" className="text-muted text-decoration-none hover-white">User Profile & Wishlist</Link></li>
              <li><Link to="/dashboard" className="text-muted text-decoration-none hover-white">Admin Dashboard</Link></li>
            </ul>
          </div>

          {/* Popular Cuisines */}
          <div className="col-lg-2 col-md-6 col-6">
            <h6 className="text-white mb-3 fw-bold text-uppercase" style={{ letterSpacing: "0.5px" }}>Top Cuisines</h6>
            <ul className="list-unstyled d-flex flex-column gap-2 small text-muted">
              <li>Hyderabadi Dum Biryani</li>
              <li>Italian Cheese Pizzas</li>
              <li>Gourmet Burgers</li>
              <li>Crispy Fried Chicken</li>
              <li>Indo-Chinese Noodles</li>
              <li>Desserts & Shakes</li>
            </ul>
          </div>

          {/* Cities We Serve */}
          <div className="col-lg-2 col-md-6">
            <h6 className="text-white mb-3 fw-bold text-uppercase" style={{ letterSpacing: "0.5px" }}>Cities Served</h6>
            <ul className="list-unstyled d-flex flex-column gap-2 small text-muted">
              <li>Hyderabad</li>
              <li>Bengaluru</li>
              <li>Mumbai</li>
              <li>Delhi NCR</li>
              <li>Chennai</li>
              <li>Pune</li>
            </ul>
          </div>

          {/* Contact & Support */}
          <div className="col-lg-3 col-md-6">
            <h6 className="text-white mb-3 fw-bold text-uppercase" style={{ letterSpacing: "0.5px" }}>24x7 Customer Support</h6>
            <ul className="list-unstyled d-flex flex-column gap-2 small text-muted">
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

        <div className="row align-items-center small text-muted">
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