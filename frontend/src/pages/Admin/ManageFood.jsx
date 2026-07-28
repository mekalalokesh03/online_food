import { useState } from "react";
import MainLayout from "../../layouts/MainLayout";
import { MOCK_RESTAURANTS, CATEGORIES } from "../../utils/constants";
import { formatCurrency } from "../../utils/helpers";
import { FaUtensils, FaTrash, FaEdit, FaSearch, FaUpload, FaCheck, FaBan } from "react-icons/fa";

function ManageFood() {
  const initialFoods = MOCK_RESTAURANTS.flatMap(r => r.menu.map(m => ({
    ...m,
    isAvailable: m.isAvailable !== false,
    restaurantName: r.name
  })));

  const [foods, setFoods] = useState(initialFoods);
  const [search, setSearch] = useState("");

  const [name, setName] = useState("");
  const [category, setCategory] = useState("biryani");
  const [price, setPrice] = useState("");
  const [isVeg, setIsVeg] = useState(true);
  const [isAvailable, setIsAvailable] = useState(true);
  const [image, setImage] = useState("");
  const [description, setDescription] = useState("");
  const [editingId, setEditingId] = useState(null);

  // File Upload Handler for Food Image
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

  const handleSave = (e) => {
    e.preventDefault();
    if (!name.trim() || !price) return;

    if (editingId) {
      setFoods(prev => prev.map(f => f.id === editingId ? {
        ...f,
        name,
        category,
        price: Number(price),
        isVeg: Boolean(isVeg),
        isAvailable: Boolean(isAvailable),
        image: image || f.image,
        description
      } : f));
      setEditingId(null);
    } else {
      const newFood = {
        id: Math.floor(2000 + Math.random() * 8000),
        name,
        category,
        price: Number(price),
        rating: 4.8,
        isVeg: Boolean(isVeg),
        isAvailable: Boolean(isAvailable),
        image: image || "https://images.unsplash.com/photo-1546069901-ba9599a7e63c?w=600",
        description,
        restaurantName: "Paradise Biryani"
      };
      setFoods(prev => [newFood, ...prev]);
    }

    resetForm();
  };

  const resetForm = () => {
    setEditingId(null);
    setName("");
    setPrice("");
    setIsVeg(true);
    setIsAvailable(true);
    setImage("");
    setDescription("");
  };

  const handleEdit = (food) => {
    setEditingId(food.id);
    setName(food.name);
    setCategory(food.category || "biryani");
    setPrice(food.price);
    setIsVeg(food.isVeg);
    setIsAvailable(food.isAvailable !== false);
    setImage(food.image);
    setDescription(food.description || "");
  };

  const toggleAvailability = (id) => {
    setFoods(prev => prev.map(f => f.id === id ? { ...f, isAvailable: !f.isAvailable } : f));
  };

  const handleDelete = (id) => {
    setFoods(prev => prev.filter(f => f.id !== id));
  };

  const filteredFoods = foods.filter(f => f.name.toLowerCase().includes(search.toLowerCase()));

  return (
    <MainLayout>
      <div className="container-fluid container-lg py-5">
        <div className="d-flex justify-content-between align-items-center mb-4">
          <h2 className="fw-bold text-dark mb-0 d-flex align-items-center gap-2">
            <FaUtensils className="text-danger" /> Manage Food Menu Items
          </h2>
          <span className="badge bg-danger fs-6 px-3 py-2">Admin Portal</span>
        </div>

        <div className="row g-4">
          {/* Add / Edit Form */}
          <div className="col-lg-4">
            <div className="card border-0 shadow-sm rounded-4 p-4 bg-white sticky-top" style={{ top: "90px" }}>
              <h4 className="fw-bold text-dark mb-3">
                {editingId ? "Edit Food Item" : "Add New Food Dish"}
              </h4>

              <form onSubmit={handleSave}>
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

                {/* Diet Type */}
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

                {/* Stock Availability Toggle */}
                <div className="mb-3">
                  <label className="form-label small fw-semibold">Stock Availability</label>
                  <div className="form-check form-switch">
                    <input
                      className="form-check-input"
                      type="checkbox"
                      role="switch"
                      id="availSwitch"
                      checked={isAvailable}
                      onChange={(e) => setIsAvailable(e.target.checked)}
                    />
                    <label className="form-check-input-label fw-semibold" htmlFor="availSwitch">
                      {isAvailable ? <span className="text-success">🟢 In Stock (Available)</span> : <span className="text-danger">🔴 Out of Stock</span>}
                    </label>
                  </div>
                </div>

                {/* Food Image Upload / URL */}
                <div className="mb-3">
                  <label className="form-label small fw-semibold">Food Image URL or File Upload</label>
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
                  {image && (
                    <div className="mt-2 text-center">
                      <img src={image} alt="Preview" className="img-thumbnail object-fit-cover" style={{ height: 90, width: "100%" }} />
                    </div>
                  )}
                </div>

                <div className="mb-4">
                  <label className="form-label small fw-semibold">Description</label>
                  <textarea
                    className="form-control"
                    rows="2"
                    placeholder="Ingredients & cooking style..."
                    value={description}
                    onChange={(e) => setDescription(e.target.value)}
                  ></textarea>
                </div>

                <div className="d-flex gap-2">
                  <button type="submit" className="btn btn-food flex-grow-1">
                    {editingId ? "Update Dish" : "Add Dish"}
                  </button>
                  {editingId && (
                    <button type="button" className="btn btn-light border" onClick={resetForm}>
                      Cancel
                    </button>
                  )}
                </div>
              </form>
            </div>
          </div>

          {/* Food List Table */}
          <div className="col-lg-8">
            <div className="card border-0 shadow-sm rounded-4 p-4 bg-white">
              <div className="d-flex justify-content-between align-items-center mb-3">
                <h4 className="fw-bold text-dark mb-0">Menu Items ({filteredFoods.length})</h4>
                <div className="input-group" style={{ maxWidth: "250px" }}>
                  <span className="input-group-text bg-light border-0"><FaSearch className="text-muted" /></span>
                  <input
                    type="text"
                    className="form-control bg-light border-0 shadow-none"
                    placeholder="Search menu..."
                    value={search}
                    onChange={(e) => setSearch(e.target.value)}
                  />
                </div>
              </div>

              <div className="table-responsive">
                <table className="table table-hover align-middle">
                  <thead className="table-light">
                    <tr>
                      <th>Dish</th>
                      <th>Category</th>
                      <th>Price</th>
                      <th>Stock Status</th>
                      <th className="text-end">Actions</th>
                    </tr>
                  </thead>
                  <tbody>
                    {filteredFoods.map((f) => (
                      <tr key={f.id}>
                        <td>
                          <div className="d-flex align-items-center gap-2">
                            <img src={f.image} alt={f.name} className="rounded object-fit-cover" style={{ width: 48, height: 48 }} />
                            <div>
                              <strong className="d-block text-dark">{f.name}</strong>
                              <small className="text-muted">{f.restaurantName}</small>
                            </div>
                          </div>
                        </td>
                        <td className="text-capitalize small fw-semibold">{f.category}</td>
                        <td className="fw-bold text-success">{formatCurrency(f.price)}</td>
                        <td>
                          <button
                            className={`btn btn-sm rounded-pill border ${f.isAvailable !== false ? 'btn-success-subtle text-success' : 'btn-danger-subtle text-danger'}`}
                            onClick={() => toggleAvailability(f.id)}
                            title="Click to toggle stock status"
                          >
                            {f.isAvailable !== false ? '🟢 In Stock' : '🔴 Out of Stock'}
                          </button>
                        </td>
                        <td className="text-end">
                          <div className="btn-group btn-group-sm">
                            <button className="btn btn-outline-primary" onClick={() => handleEdit(f)} title="Edit Food Item">
                              <FaEdit />
                            </button>
                            <button className="btn btn-outline-danger" onClick={() => handleDelete(f.id)} title="Delete Food Item">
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
      </div>
    </MainLayout>
  );
}

export default ManageFood;
