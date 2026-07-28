import { useState } from "react";
import { Link, NavLink, useNavigate } from "react-router-dom";
import { useAuth } from "../../context/AuthContext";
import { useCart } from "../../context/CartContext";
import { FaUtensils, FaShoppingCart, FaUser, FaSignOutAlt, FaTachometerAlt, FaClipboardList } from "react-icons/fa";

function Navbar() {
  const { user, logout } = useAuth();
  const { totalCount } = useCart();
  const navigate = useNavigate();
  const [isNavCollapsed, setIsNavCollapsed] = useState(true);

  const handleNavToggle = () => setIsNavCollapsed(!isNavCollapsed);
  const closeNav = () => setIsNavCollapsed(true);

  const handleLogout = () => {
    logout();
    closeNav();
    navigate("/");
  };

  return (
    <nav className="navbar navbar-expand-lg navbar-custom sticky-top py-2 shadow-sm">
      <div className="container-fluid container-lg">
        {/* Brand Logo */}
        <Link className="navbar-brand d-flex align-items-center fw-bold fs-4 text-danger" to="/" onClick={closeNav}>
          <span className="bg-danger text-white p-2 rounded-circle me-2 d-inline-flex align-items-center justify-content-center" style={{ width: 38, height: 38 }}>
            <FaUtensils size={18} />
          </span>
          Food<span className="text-dark">Hub</span>
        </Link>

        {/* Mobile Toggler */}
        <button
          className="navbar-toggler border-0"
          type="button"
          aria-expanded={!isNavCollapsed}
          aria-label="Toggle navigation"
          onClick={handleNavToggle}
        >
          <span className="navbar-toggler-icon"></span>
        </button>

        {/* Nav Links */}
        <div className={`collapse navbar-collapse ${!isNavCollapsed ? "show" : ""}`} id="navbarMain">
          <ul className="navbar-nav me-auto mb-2 mb-lg-0 ms-lg-4">
            <li className="nav-item">
              <NavLink className="nav-link nav-link-custom" to="/" onClick={closeNav} end>
                Home
              </NavLink>
            </li>
            <li className="nav-item">
              <NavLink className="nav-link nav-link-custom" to="/restaurants" onClick={closeNav}>
                Restaurants
              </NavLink>
            </li>
            {!(user?.role === 'ROLE_ADMIN' || user?.email?.includes("admin")) && (
              <li className="nav-item">
                <NavLink className="nav-link nav-link-custom" to="/orders" onClick={closeNav}>
                  Orders
                </NavLink>
              </li>
            )}
          </ul>

          {/* Right Action Items */}
          <div className="d-flex align-items-center gap-3 mt-3 mt-lg-0">
            {/* Cart Icon Button */}
            <Link to="/cart" className="btn btn-light position-relative d-flex align-items-center border" onClick={closeNav}>
              <FaShoppingCart className="text-danger fs-5" />
              <span className="ms-2 d-none d-sm-inline fw-semibold">Cart</span>
              {totalCount > 0 && (
                <span className="position-absolute top-0 start-100 translate-middle badge rounded-pill bg-danger">
                  {totalCount}
                  <span className="visually-hidden">unread messages</span>
                </span>
              )}
            </Link>

            {/* Auth State Menu */}
            {user ? (
              <div className="dropdown">
                <button
                  className="btn btn-outline-dark dropdown-toggle d-flex align-items-center gap-2 fw-semibold"
                  type="button"
                  id="userDropdown"
                  data-bs-toggle="dropdown"
                  aria-expanded="false"
                >
                  <FaUser className="text-danger" />
                  <span>{user.fullName || user.email?.split("@")[0] || "Account"}</span>
                </button>
                <ul className="dropdown-menu dropdown-menu-end shadow border-0 mt-2" aria-labelledby="userDropdown">
                  <li>
                    <Link className="dropdown-menu-item dropdown-item d-flex align-items-center gap-2 py-2" to="/profile" onClick={closeNav}>
                      <FaUser size={14} /> Profile
                    </Link>
                  </li>
                  <li>
                    <Link className="dropdown-menu-item dropdown-item d-flex align-items-center gap-2 py-2" to="/orders" onClick={closeNav}>
                      <FaClipboardList size={14} /> My Orders
                    </Link>
                  </li>
                  {user.role === "ROLE_ADMIN" || user.email?.includes("admin") ? (
                    <li>
                      <Link className="dropdown-menu-item dropdown-item d-flex align-items-center gap-2 py-2 text-primary" to="/dashboard" onClick={closeNav}>
                        <FaTachometerAlt size={14} /> Admin Dashboard
                      </Link>
                    </li>
                  ) : null}
                  <li><hr className="dropdown-divider" /></li>
                  <li>
                    <button className="dropdown-item d-flex align-items-center gap-2 py-2 text-danger" onClick={handleLogout}>
                      <FaSignOutAlt size={14} /> Logout
                    </button>
                  </li>
                </ul>
              </div>
            ) : (
              <div className="d-flex align-items-center gap-2">
                <Link to="/login" className="btn btn-food-outline px-3" onClick={closeNav}>
                  Login
                </Link>
                <Link to="/register" className="btn btn-food px-3" onClick={closeNav}>
                  Sign Up
                </Link>
              </div>
            )}
          </div>
        </div>
      </div>
    </nav>
  );
}

export default Navbar;