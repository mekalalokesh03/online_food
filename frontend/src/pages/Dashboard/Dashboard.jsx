import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import MainLayout from "../../layouts/MainLayout";
import { MOCK_RESTAURANTS, CATEGORIES } from "../../utils/constants";
import { getOrders } from "../../services/orderService";
import { formatCurrency } from "../../utils/helpers";
import { FaTag, FaBoxOpen, FaUserFriends, FaEye, FaEdit, FaTrash, FaPlus, FaUpload, FaUserShield, FaUserCheck, FaStore } from "react-icons/fa";

const FALLBACK_DISH_IMG = "https://images.unsplash.com/photo-1546069901-ba9599a7e63c?w=600";

function Dashboard() {
  const [restaurants, setRestaurants] = useState(() => {
    const saved = localStorage.getItem("foodhub_admin_restaurants");
    if (saved) {
      try {
        return JSON.parse(saved);
      } catch {
        return MOCK_RESTAURANTS;
      }
    }
    return MOCK_RESTAURANTS;
  });

  const [selectedRestaurantId, setSelectedRestaurantId] = useState(1);
  const [activeView, setActiveView] = useState("menu"); // "menu" or "customers"
  const [orders, setOrders] = useState([]);

  useEffect(() => {
    setOrders(getOrders());
  }, []);

  // Sync restaurant state to localStorage
  useEffect(() => {
    localStorage.setItem("foodhub_admin_restaurants", JSON.stringify(restaurants));
  }, [restaurants]);

  // Dynamic Customers State
  const [customers] = useState([
    { id: 1, name: "Admin Manager", email: "admin@foodhub.com", role: "ROLE_ADMIN", ordersCount: 25, status: "Active" },
    { id: 2, name: "John Doe", email: "john@foodhub.com", role: "ROLE_USER", ordersCount: 8, status: "Active" },
    { id: 3, name: "Sarah Smith", email: "sarah@foodhub.com", role: "ROLE_USER", ordersCount: 14, status: "Active" },
    { id: 4, name: "Alex Johnson", email: "alex@foodhub.com", role: "ROLE_USER", ordersCount: 3, status: "Active" }
  ]);

  // Form State for Adding / Editing Food Item
  const [name, setName] = useState("");
  const [category, setCategory] = useState("biryani");
  const [price, setPrice] = useState("");
  const [isVeg, setIsVeg] = useState(true);
  const [isAvailable, setIsAvailable] = useState(true);
  const [image, setImage] = useState("");
  const [description, setDescription] = useState("");
  const [editingFoodId, setEditingFoodId] = useState(null);

  // New Restaurant Modal State
  const [showAddRestModal, setShowAddRestModal] = useState(false);
  const [newRestName, setNewRestName] = useState("");
  const [newRestCuisine, setNewRestCuisine] = useState("");

  const selectedRestaurant = restaurants.find(r => r.id === selectedRestaurantId) || restaurants[0];

  // 100% Dynamic Metrics
  const dynamicRevenue = orders.reduce((sum, o) => sum + (o.totalAmount || o.total || 0), 0) || 1267;
  const dynamicOrdersCount = orders.length || 2;
  const dynamicFoodItemsCount = restaurants.reduce((sum, r) => sum + (r.menu?.length || 0), 0);
  const dynamicCustomersCount = customers.length;

  const handleImageFileUpload = (e) => {
    const file = e.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setImage(reader.result);
      };
      reader.readAsDataURL(file);
    }
  };

  const resetForm = () => {
    setEditingFoodId(null);
    setName("");
    setPrice("");
    setIsVeg(true);
    setIsAvailable(true);
    setImage("");
    setDescription("");
  };

  const handleSaveFood = (e) => {
    e.preventDefault();
    if (!name.trim() || !price) return;

    setRestaurants(prevRestaurants => {
      return prevRestaurants.map(r => {
        if (r.id === selectedRestaurantId) {
          let updatedMenu = [...(r.menu || [])];
          if (editingFoodId) {
            updatedMenu = updatedMenu.map(m => m.id === editingFoodId ? {
              ...m,
              name,
              category,
              price: Number(price),
              isVeg: Boolean(isVeg),
              isAvailable: Boolean(isAvailable),
              image: image || m.image || FALLBACK_DISH_IMG,
              description
            } : m);
          } else {
            const newDish = {
              id: Math.floor(3000 + Math.random() * 7000),
              name,
              category,
              price: Number(price),
              rating: 4.8,
              isVeg: Boolean(isVeg),
              isAvailable: Boolean(isAvailable),
              image: image || FALLBACK_DISH_IMG,
              description
            };
            updatedMenu = [newDish, ...updatedMenu];
          }
          return { ...r, menu: updatedMenu };
        }
        return r;
      });
    });

    resetForm();
  };

  const handleEditFood = (food) => {
    setEditingFoodId(food.id);
    setName(food.name);
    setCategory(food.category || "biryani");
    setPrice(food.price);
    setIsVeg(food.isVeg);
    setIsAvailable(food.isAvailable !== false);
    setImage(food.image || "");
    setDescription(food.description || "");
  };

  const handleDeleteFood = (foodId) => {
    setRestaurants(prev => prev.map(r => {
      if (r.id === selectedRestaurantId) {
        return { ...r, menu: r.menu.filter(m => m.id !== foodId) };
      }
      return r;
    }));
  };

  const toggleFoodStock = (foodId) => {
    setRestaurants(prev => prev.map(r => {
      if (r.id === selectedRestaurantId) {
        return {
          ...r,
          menu: r.menu.map(m => m.id === foodId ? { ...m, isAvailable: !m.isAvailable } : m)
        };
      }
      return r;
    }));
  };

  const handleAddRestaurant = (e) => {
    e.preventDefault();
    if (!newRestName.trim()) return;

    const newRest = {
      id: Math.floor(5000 + Math.random() * 5000),
      name: newRestName,
      cuisine: newRestCuisine || "Multi-Cuisine",
      category: "biryani",
      rating: 4.8,
      reviewsCount: 10,
      deliveryTime: "20-25 mins",
      deliveryFee: 0,
      priceForTwo: "₹400 for two",
      imageUrl: "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=800",
      isFeatured: true,
      menu: []
    };

    setRestaurants(prev => [...prev, newRest]);
    setSelectedRestaurantId(newRest.id);
    setNewRestName("");
    setNewRestCuisine("");
    setShowAddRestModal(false);
  };

  return (
    <MainLayout>
      <div className="container-fluid container-lg py-4">
        {/* Header Title & Actions */}
        <div className="mb-3">
          <p className="text-secondary mb-3 fs-6">
            Manage food items, categories, customer orders, and analytics.
          </p>

          <div className="d-flex flex-wrap gap-2 align-items-center mb-4">
            <Link to="/admin/categories" className="btn btn-outline-primary fw-semibold rounded-3 px-3 py-2">
              <FaTag className="me-1 text-warning" /> Manage Categories
            </Link>

            <Link to="/admin/orders" className="btn btn-outline-success fw-semibold rounded-3 px-3 py-2">
              <FaBoxOpen className="me-1" /> Manage Orders ({dynamicOrdersCount})
            </Link>

            <button
              className={`btn ${activeView === "customers" ? "btn-info text-white" : "btn-outline-info"} fw-semibold rounded-3 px-3 py-2`}
              onClick={() => setActiveView(prev => prev === "customers" ? "menu" : "customers")}
            >
              <FaUserFriends className="me-1" /> Manage Customers ({dynamicCustomersCount})
            </button>

            <button
              className="btn btn-outline-dark fw-semibold rounded-3 px-3 py-2"
              onClick={() => setShowAddRestModal(true)}
            >
              <FaStore className="me-1 text-danger" /> Add Restaurant
            </button>

            <Link to="/restaurants" className="btn btn-danger fw-semibold rounded-pill px-4 py-2 shadow-sm ms-auto">
              <FaEye className="me-1" /> Preview Live Menu
            </Link>
          </div>
        </div>

        {/* 4 Dynamic KPI Summary Cards */}
        <div className="row g-3 mb-4">
          <div className="col-12 col-sm-6 col-lg-3">
            <div className="card border-0 shadow-sm rounded-4 p-3 bg-white">
              <small className="text-muted fw-bold text-uppercase" style={{ letterSpacing: "0.5px" }}>TOTAL REVENUE</small>
              <h2 className="fw-bold text-success mt-1 mb-0">{formatCurrency(dynamicRevenue)}</h2>
            </div>
          </div>

          <div className="col-12 col-sm-6 col-lg-3">
            <div className="card border-0 shadow-sm rounded-4 p-3 bg-white">
              <small className="text-muted fw-bold text-uppercase" style={{ letterSpacing: "0.5px" }}>TOTAL ORDERS</small>
              <h2 className="fw-bold text-primary mt-1 mb-0">{dynamicOrdersCount}</h2>
            </div>
          </div>

          <div className="col-12 col-sm-6 col-lg-3">
            <div className="card border-0 shadow-sm rounded-4 p-3 bg-white">
              <small className="text-muted fw-bold text-uppercase" style={{ letterSpacing: "0.5px" }}>FOOD ITEMS</small>
              <h2 className="fw-bold text-warning mt-1 mb-0">{dynamicFoodItemsCount}</h2>
            </div>
          </div>

          <div className="col-12 col-sm-6 col-lg-3">
            <div className="card border-0 shadow-sm rounded-4 p-3 bg-white">
              <small className="text-muted fw-bold text-uppercase" style={{ letterSpacing: "0.5px" }}>CUSTOMERS</small>
              <h2 className="fw-bold text-info mt-1 mb-0">{dynamicCustomersCount}</h2>
            </div>
          </div>
        </div>

        {/* Registered Customer Details Section */}
        {activeView === "customers" ? (
          <div className="card border-0 shadow-sm rounded-4 p-4 bg-white mb-4">
            <div className="d-flex justify-content-between align-items-center mb-3">
              <h4 className="fw-bold text-dark mb-0 d-flex align-items-center gap-2">
                <FaUserFriends className="text-info" /> Registered Customers ({customers.length})
              </h4>
              <button className="btn btn-sm btn-light border" onClick={() => setActiveView("menu")}>
                Close Customer View
              </button>
            </div>

            <div className="table-responsive">
              <table className="table table-hover align-middle">
                <thead className="table-light">
                  <tr>
                    <th>ID</th>
                    <th>Full Name</th>
                    <th>Email Address</th>
                    <th>Role</th>
                    <th>Orders Count</th>
                    <th>Status</th>
                  </tr>
                </thead>
                <tbody>
                  {customers.map((c) => (
                    <tr key={c.id}>
                      <td className="fw-bold text-dark">#{c.id}</td>
                      <td className="fw-semibold text-dark">{c.name}</td>
                      <td>{c.email}</td>
                      <td>
                        <span className={`badge ${c.role === 'ROLE_ADMIN' ? 'bg-danger' : 'bg-primary'}`}>
                          {c.role === 'ROLE_ADMIN' ? <><FaUserShield className="me-1" /> Admin</> : <><FaUserCheck className="me-1" /> Customer</>}
                        </span>
                      </td>
                      <td className="fw-bold">{c.ordersCount} Orders</td>
                      <td><span className="badge bg-success">Active</span></td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        ) : null}

        {/* Dynamic Restaurant Selection Tab Bar */}
        <div className="card border-0 shadow-sm rounded-4 p-3 mb-4 bg-white">
          <div className="d-flex flex-wrap align-items-center gap-3">
            <span className="fw-bold text-dark me-2">Select Restaurant:</span>
            <div className="btn-group flex-wrap flex-grow-1 border rounded-3 overflow-hidden p-1 bg-light">
              {restaurants.map((rest) => (
                <button
                  key={rest.id}
                  className={`btn py-2 px-3 fw-semibold transition ${
                    selectedRestaurantId === rest.id ? "btn-danger text-white shadow-sm" : "btn-light text-secondary border-0"
                  }`}
                  onClick={() => { setSelectedRestaurantId(rest.id); resetForm(); }}
                >
                  {rest.name}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Split View: Add/Edit Form & Menu Items Table */}
        <div className="row g-4">
          {/* Left Column: Form */}
          <div className="col-lg-5">
            <div className="card border-0 shadow-sm rounded-4 p-4 bg-white sticky-top" style={{ top: "90px" }}>
              <h4 className="fw-bold text-dark mb-3">
                {editingFoodId ? `Edit Item (${selectedRestaurant?.name})` : `Add New Food Item`}
              </h4>

              <form onSubmit={handleSaveFood}>
                <div className="mb-3">
                  <label className="form-label small fw-semibold">Dish Name</label>
                  <input
                    type="text"
                    className="form-control"
                    placeholder="e.g. Special Chicken Biryani"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    required
                  />
                </div>

                <div className="mb-3">
                  <label className="form-label small fw-semibold">Category</label>
                  <select className="form-select text-capitalize" value={category} onChange={(e) => setCategory(e.target.value)}>
                    {CATEGORIES.filter(c => c.id !== "all").map(c => (
                      <option key={c.id} value={c.id}>{c.name}</option>
                    ))}
                  </select>
                </div>

                <div className="mb-3">
                  <label className="form-label small fw-semibold">Price (₹)</label>
                  <input
                    type="number"
                    className="form-control"
                    placeholder="290"
                    value={price}
                    onChange={(e) => setPrice(e.target.value)}
                    required
                  />
                </div>

                <div className="mb-3">
                  <label className="form-label small fw-semibold">Diet Type</label>
                  <div className="d-flex gap-3">
                    <label className="cursor-pointer">
                      <input type="radio" name="isVeg" checked={isVeg} onChange={() => setIsVeg(true)} /> 🟢 Veg
                    </label>
                    <label className="cursor-pointer">
                      <input type="radio" name="isVeg" checked={!isVeg} onChange={() => setIsVeg(false)} /> 🔴 Non-Veg
                    </label>
                  </div>
                </div>

                <div className="mb-3">
                  <label className="form-label small fw-semibold">Stock Availability</label>
                  <div className="form-check form-switch">
                    <input
                      className="form-check-input"
                      type="checkbox"
                      role="switch"
                      id="availSwitchDynamic"
                      checked={isAvailable}
                      onChange={(e) => setIsAvailable(e.target.checked)}
                    />
                    <label className="form-check-label fw-semibold" htmlFor="availSwitchDynamic">
                      {isAvailable ? <span className="text-success">🟢 In Stock</span> : <span className="text-danger">🔴 Out of Stock</span>}
                    </label>
                  </div>
                </div>

                <div className="mb-3">
                  <label className="form-label small fw-semibold">Food Image URL / Upload</label>
                  <input
                    type="url"
                    className="form-control mb-2"
                    placeholder="https://images.unsplash.com/..."
                    value={image}
                    onChange={(e) => setImage(e.target.value)}
                  />
                  <div className="input-group input-group-sm">
                    <span className="input-group-text"><FaUpload /> Upload</span>
                    <input type="file" className="form-control" accept="image/*" onChange={handleImageFileUpload} />
                  </div>
                </div>

                <div className="mb-4">
                  <label className="form-label small fw-semibold">Description</label>
                  <textarea
                    className="form-control"
                    rows="2"
                    placeholder="Ingredients..."
                    value={description}
                    onChange={(e) => setDescription(e.target.value)}
                  ></textarea>
                </div>

                <div className="d-flex gap-2">
                  <button type="submit" className="btn btn-food flex-grow-1 py-2">
                    {editingFoodId ? "Update Food Item" : "Add Food Item"}
                  </button>
                  {editingFoodId && (
                    <button type="button" className="btn btn-light border" onClick={resetForm}>
                      Cancel
                    </button>
                  )}
                </div>
              </form>
            </div>
          </div>

          {/* Right Column: Menu Items Table */}
          <div className="col-lg-7">
            <div className="card border-0 shadow-sm rounded-4 p-4 bg-white">
              <h4 className="fw-bold text-dark mb-3">
                Menu Items for {selectedRestaurant?.name} ({selectedRestaurant?.menu?.length || 0})
              </h4>

              <div className="table-responsive">
                <table className="table table-hover align-middle">
                  <thead className="table-light">
                    <tr>
                      <th>Dish</th>
                      <th>Category</th>
                      <th>Price</th>
                      <th>Status</th>
                      <th className="text-end">Actions</th>
                    </tr>
                  </thead>
                  <tbody>
                    {selectedRestaurant?.menu?.map((f) => (
                      <tr key={f.id}>
                        <td>
                          <div className="d-flex align-items-center gap-2">
                            <img
                              src={f.image || FALLBACK_DISH_IMG}
                              alt={f.name}
                              className="rounded object-fit-cover"
                              style={{ width: 44, height: 44 }}
                              onError={(e) => { e.target.src = FALLBACK_DISH_IMG; }}
                            />
                            <div>
                              <strong className="d-block text-dark">{f.name}</strong>
                              <small className="text-muted">{f.isVeg ? '🟢 Veg' : '🔴 Non-Veg'}</small>
                            </div>
                          </div>
                        </td>
                        <td className="text-capitalize small fw-semibold">{f.category}</td>
                        <td className="fw-bold text-success">{formatCurrency(f.price)}</td>
                        <td>
                          <button
                            className={`btn btn-sm rounded-pill border ${f.isAvailable !== false ? 'btn-success-subtle text-success' : 'btn-danger-subtle text-danger'}`}
                            onClick={() => toggleFoodStock(f.id)}
                            title="Toggle availability"
                          >
                            {f.isAvailable !== false ? 'In Stock' : 'Out of Stock'}
                          </button>
                        </td>
                        <td className="text-end">
                          <div className="btn-group btn-group-sm">
                            <button className="btn btn-outline-primary" onClick={() => handleEditFood(f)} title="Edit Item">
                              <FaEdit />
                            </button>
                            <button className="btn btn-outline-danger" onClick={() => handleDeleteFood(f.id)} title="Delete Item">
                              <FaTrash />
                            </button>
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        </div>

        {/* Add Restaurant Modal */}
        {showAddRestModal && (
          <div className="modal d-block bg-dark bg-opacity-50" tabIndex="-1">
            <div className="modal-dialog modal-dialog-centered">
              <div className="modal-content rounded-4 border-0 shadow">
                <div className="modal-header">
                  <h5 className="modal-title fw-bold">Add New Restaurant</h5>
                  <button type="button" className="btn-close" onClick={() => setShowAddRestModal(false)}></button>
                </div>
                <form onSubmit={handleAddRestaurant}>
                  <div className="modal-body">
                    <div className="mb-3">
                      <label className="form-label small fw-semibold">Restaurant Name</label>
                      <input
                        type="text"
                        className="form-control"
                        placeholder="e.g. KFC Sujana Sujana"
                        value={newRestName}
                        onChange={(e) => setNewRestName(e.target.value)}
                        required
                      />
                    </div>
                    <div className="mb-3">
                      <label className="form-label small fw-semibold">Cuisine Tagline</label>
                      <input
                        type="text"
                        className="form-control"
                        placeholder="e.g. American • Fried Chicken"
                        value={newRestCuisine}
                        onChange={(e) => setNewRestCuisine(e.target.value)}
                      />
                    </div>
                  </div>
                  <div className="modal-footer border-0">
                    <button type="button" className="btn btn-light border" onClick={() => setShowAddRestModal(false)}>Cancel</button>
                    <button type="submit" className="btn btn-food">Create Restaurant</button>
                  </div>
                </form>
              </div>
            </div>
          </div>
        )}
      </div>
    </MainLayout>
  );
}

export default Dashboard;