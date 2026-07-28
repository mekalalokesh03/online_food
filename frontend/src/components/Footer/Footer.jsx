import { Link } from "react-router-dom";
import { FaUtensils, FaFacebookF, FaTwitter, FaInstagram, FaLinkedinIn, FaPhoneAlt, FaEnvelope, FaMapMarkerAlt } from "react-icons/fa";

function Footer() {
  return (
    <footer className="bg-dark text-white pt-5 pb-4 mt-auto w-100">
      <div className="container-fluid container-lg">
        <div className="row g-4">
          {/* Brand & About */}
          <div className="col-lg-4 col-md-6">
            <Link className="d-flex align-items-center fw-bold fs-3 text-white text-decoration-none mb-3" to="/">
              <span className="bg-danger text-white p-2 rounded-circle me-2 d-inline-flex align-items-center justify-content-center" style={{ width: 38, height: 38 }}>
                <FaUtensils size={18} />
              </span>
              Food<span className="text-danger">Hub</span>
            </Link>
            <p className="text-muted small">
              FoodHub delivers fresh, piping-hot meals from your favorite local restaurants straight to your doorstep in minutes. Experience premium food delivery today!
            </p>
            <div className="d-flex gap-3 mt-3">
              <a href="#facebook" className="btn btn-outline-light btn-sm rounded-circle p-2 d-flex align-items-center justify-content-center" style={{ width: 36, height: 36 }}>
                <FaFacebookF size={14} />
              </a>
              <a href="#twitter" className="btn btn-outline-light btn-sm rounded-circle p-2 d-flex align-items-center justify-content-center" style={{ width: 36, height: 36 }}>
                <FaTwitter size={14} />
              </a>
              <a href="#instagram" className="btn btn-outline-light btn-sm rounded-circle p-2 d-flex align-items-center justify-content-center" style={{ width: 36, height: 36 }}>
                <FaInstagram size={14} />
              </a>
              <a href="#linkedin" className="btn btn-outline-light btn-sm rounded-circle p-2 d-flex align-items-center justify-content-center" style={{ width: 36, height: 36 }}>
                <FaLinkedinIn size={14} />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div className="col-lg-2 col-md-6 col-6">
            <h5 className="text-white mb-3 fw-semibold">Quick Links</h5>
            <ul className="list-unstyled d-flex flex-column gap-2 small">
              <li><Link to="/" className="text-muted text-decoration-none hover-white">Home</Link></li>
              <li><Link to="/restaurants" className="text-muted text-decoration-none hover-white">Restaurants</Link></li>
              <li><Link to="/cart" className="text-muted text-decoration-none hover-white">My Cart</Link></li>
              <li><Link to="/orders" className="text-muted text-decoration-none hover-white">Track Orders</Link></li>
              <li><Link to="/profile" className="text-muted text-decoration-none hover-white">User Profile</Link></li>
            </ul>
          </div>

          {/* Top Cuisines */}
          <div className="col-lg-3 col-md-6 col-6">
            <h5 className="text-white mb-3 fw-semibold">Popular Cuisines</h5>
            <ul className="list-unstyled d-flex flex-column gap-2 small text-muted">
              <li>Hyderabadi Dum Biryani</li>
              <li>Italian Cheese Pizza</li>
              <li>Crispy Burgers & Fries</li>
              <li>Chinese Schezwan Noodles</li>
              <li>Desserts & Shakes</li>
            </ul>
          </div>

          {/* Contact & Support */}
          <div className="col-lg-3 col-md-6">
            <h5 className="text-white mb-3 fw-semibold">Contact Us</h5>
            <ul className="list-unstyled d-flex flex-column gap-2 small text-muted">
              <li className="d-flex align-items-center gap-2">
                <FaMapMarkerAlt className="text-danger" /> Hitech City, Hyderabad, India
              </li>
              <li className="d-flex align-items-center gap-2">
                <FaPhoneAlt className="text-danger" /> +91 1800-FOOD-HUB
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
            © {new Date().getFullYear()} FoodHub Inc. All rights reserved.
          </div>
          <div className="col-md-6 text-center text-md-end d-flex justify-content-center justify-content-md-end gap-3">
            <span className="hover-white cursor-pointer">Privacy Policy</span>
            <span className="hover-white cursor-pointer">Terms of Service</span>
            <span className="hover-white cursor-pointer">Refund Policy</span>
          </div>
        </div>
      </div>
    </footer>
  );
}

export default Footer;