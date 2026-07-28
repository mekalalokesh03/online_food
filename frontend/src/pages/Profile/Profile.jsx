import { useState, useEffect } from "react";
import { useNavigate, Link } from "react-router-dom";
import MainLayout from "../../layouts/MainLayout";
import { useAuth } from "../../context/AuthContext";
import { formatCurrency } from "../../utils/helpers";
import { FaUser, FaEnvelope, FaPhone, FaMapMarkerAlt, FaSignOutAlt, FaCheckCircle, FaEdit, FaHeart, FaTrash, FaShoppingCart } from "react-icons/fa";
import { useCart } from "../../context/CartContext";

function Profile() {
  const { user, logout, updateUserProfile } = useAuth();
  const { addToCart } = useCart();
  const navigate = useNavigate();

  const [activeTab, setActiveTab] = useState("profile");
  const [fullName, setFullName] = useState(user?.fullName || "Foodie User");
  const [email, setEmail] = useState(user?.email || "user@foodhub.com");
  const [phone, setPhone] = useState(user?.phone || "+91 9876543210");
  const [address, setAddress] = useState(user?.address || "Flat 402, Highrise Apartments, Hitech City, Hyderabad");
  const [savedSuccess, setSavedSuccess] = useState(false);
  const [wishlist, setWishlist] = useState([]);

  useEffect(() => {
    const savedWishlist = JSON.parse(localStorage.getItem("foodhub_wishlist") || "[]");
    setWishlist(savedWishlist);
  }, []);

  const handleSave = (e) => {
    e.preventDefault();
    updateUserProfile({ fullName, email, phone, address });
    setSavedSuccess(true);
    setTimeout(() => setSavedSuccess(false), 3000);
  };

  const handleRemoveWishlist = (id) => {
    const updated = wishlist.filter(item => item.id !== id);
    setWishlist(updated);
    localStorage.setItem("foodhub_wishlist", JSON.stringify(updated));
  };

  const handleLogout = () => {
    logout();
    navigate("/login");
  };

  return (
    <MainLayout>
      <div className="container-fluid container-lg py-5 max-w-900 mx-auto">
        <div className="d-flex justify-content-between align-items-center mb-4">
          <h2 className="fw-bold text-dark mb-0">👤 User Account & Profile</h2>
          <button className="btn btn-outline-danger d-flex align-items-center gap-2" onClick={handleLogout}>
            <FaSignOutAlt /> Logout
          </button>
        </div>

        {/* Profile Nav Tabs */}
        <div className="d-flex gap-2 mb-4 border-bottom pb-2">
          <button
            className={`btn rounded-pill px-4 fw-semibold ${activeTab === "profile" ? "btn-danger" : "btn-light text-dark"}`}
            onClick={() => setActiveTab("profile")}
          >
            <FaUser className="me-2" /> Personal Info
          </button>
          <button
            className={`btn rounded-pill px-4 fw-semibold ${activeTab === "wishlist" ? "btn-danger" : "btn-light text-dark"}`}
            onClick={() => setActiveTab("wishlist")}
          >
            <FaHeart className="me-2" /> My Wishlist ({wishlist.length})
          </button>
        </div>

        {savedSuccess && (
          <div className="alert alert-success d-flex align-items-center gap-2 rounded-3 shadow-sm mb-4">
            <FaCheckCircle /> Profile details updated successfully!
          </div>
        )}

        {activeTab === "profile" ? (
          <div className="row g-4">
            {/* User Overview Card */}
            <div className="col-md-4">
              <div className="card border-0 shadow-sm rounded-4 text-center p-4 bg-white">
                <div className="bg-danger text-white rounded-circle mx-auto d-flex align-items-center justify-content-center mb-3" style={{ width: 80, height: 80 }}>
                  <FaUser size={36} />
                </div>
                <h5 className="fw-bold text-dark mb-1">{fullName}</h5>
                <p className="text-muted small mb-3">{email}</p>

                <div className="border-top pt-3 mt-2 text-start">
                  <div className="d-flex justify-content-between mb-2 small text-secondary">
                    <span>Role:</span>
                    <span className="fw-semibold text-dark">{user?.role || "Customer"}</span>
                  </div>
                  <div className="d-flex justify-content-between mb-2 small text-secondary">
                    <span>Member Since:</span>
                    <span className="fw-semibold text-dark">July 2026</span>
                  </div>
                  <div className="d-flex justify-content-between small text-secondary">
                    <span>FoodHub Cash:</span>
                    <span className="fw-bold text-success">₹150</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Edit Profile Form */}
            <div className="col-md-8">
              <div className="card border-0 shadow-sm rounded-4 p-4 bg-white">
                <h4 className="fw-bold text-dark mb-4 d-flex align-items-center gap-2">
                  <FaEdit className="text-danger" /> Edit Personal Information
                </h4>

                <form onSubmit={handleSave}>
                  <div className="mb-3">
                    <label className="form-label fw-semibold small">Full Name</label>
                    <div className="input-group">
                      <span className="input-group-text bg-light"><FaUser className="text-muted" /></span>
                      <input
                        type="text"
                        className="form-control"
                        value={fullName}
                        onChange={(e) => setFullName(e.target.value)}
                        required
                      />
                    </div>
                  </div>

                  <div className="mb-3">
                    <label className="form-label fw-semibold small">Email Address</label>
                    <div className="input-group">
                      <span className="input-group-text bg-light"><FaEnvelope className="text-muted" /></span>
                      <input
                        type="email"
                        className="form-control"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        required
                      />
                    </div>
                  </div>

                  <div className="mb-3">
                    <label className="form-label fw-semibold small">Phone Number</label>
                    <div className="input-group">
                      <span className="input-group-text bg-light"><FaPhone className="text-muted" /></span>
                      <input
                        type="text"
                        className="form-control"
                        value={phone}
                        onChange={(e) => setPhone(e.target.value)}
                        required
                      />
                    </div>
                  </div>

                  <div className="mb-4">
                    <label className="form-label fw-semibold small">Saved Delivery Address</label>
                    <div className="input-group">
                      <span className="input-group-text bg-light"><FaMapMarkerAlt className="text-muted" /></span>
                      <textarea
                        className="form-control"
                        rows="2"
                        value={address}
                        onChange={(e) => setAddress(e.target.value)}
                        required
                      ></textarea>
                    </div>
                  </div>

                  <button type="submit" className="btn btn-food px-4 py-2">
                    Save Changes
                  </button>
                </form>
              </div>
            </div>
          </div>
        ) : (
          /* Wishlist Tab */
          <div className="card border-0 shadow-sm rounded-4 p-4 bg-white">
            <h4 className="fw-bold text-dark mb-3">Saved Favorite Foods</h4>

            {wishlist.length === 0 ? (
              <div className="text-center py-5">
                <div className="fs-1 text-danger mb-2">❤️</div>
                <h5>Your Wishlist is Empty</h5>
                <p className="text-muted">Save your favorite dishes while browsing restaurants!</p>
                <Link to="/restaurants" className="btn btn-food mt-2">Explore Dishes</Link>
              </div>
            ) : (
              <div className="row g-3">
                {wishlist.map((item) => (
                  <div key={item.id} className="col-md-6">
                    <div className="card border p-3 rounded-4 d-flex flex-row align-items-center gap-3">
                      <img src={item.image} alt={item.name} className="rounded object-fit-cover" style={{ width: 80, height: 80 }} />
                      <div className="flex-grow-1">
                        <h6 className="fw-bold text-dark mb-1">{item.name}</h6>
                        <span className="fw-bold text-success d-block mb-2">{formatCurrency(item.price)}</span>
                        <button
                          className="btn btn-food btn-sm me-2"
                          onClick={() => addToCart(item, item.restaurantName || "FoodHub")}
                        >
                          <FaShoppingCart className="me-1" /> Add
                        </button>
                        <button
                          className="btn btn-link text-danger btn-sm p-0"
                          onClick={() => handleRemoveWishlist(item.id)}
                        >
                          <FaTrash /> Remove
                        </button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}
      </div>
    </MainLayout>
  );
}

export default Profile;
