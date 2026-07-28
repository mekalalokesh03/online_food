import { useState } from "react";
import MainLayout from "../../layouts/MainLayout";
import { CATEGORIES } from "../../utils/constants";
import { FaTrash, FaEdit, FaList } from "react-icons/fa";

function ManageCategories() {
  const [categories, setCategories] = useState(CATEGORIES);
  const [name, setName] = useState("");
  const [icon, setIcon] = useState("🍛");
  const [image, setImage] = useState("");
  const [editingId, setEditingId] = useState(null);

  const handleSave = (e) => {
    e.preventDefault();
    if (!name.trim()) return;

    if (editingId) {
      setCategories(prev => prev.map(c => c.id === editingId ? { ...c, name, icon, image: image || c.image } : c));
      setEditingId(null);
    } else {
      const newCat = {
        id: name.toLowerCase().replace(/\s+/g, "-"),
        name,
        icon: icon || "🍱",
        image: image || "https://images.unsplash.com/photo-1504674900247-0877df9cc836?w=300"
      };
      setCategories(prev => [...prev, newCat]);
    }

    setName("");
    setIcon("🍛");
    setImage("");
  };

  const handleEdit = (cat) => {
    setEditingId(cat.id);
    setName(cat.name);
    setIcon(cat.icon);
    setImage(cat.image);
  };

  const handleDelete = (id) => {
    setCategories(prev => prev.filter(c => c.id !== id));
  };

  return (
    <MainLayout>
      <div className="container-fluid container-lg py-5">
        <div className="d-flex justify-content-between align-items-center mb-4">
          <h2 className="fw-bold text-dark mb-0 d-flex align-items-center gap-2">
            <FaList className="text-danger" /> Manage Food Categories
          </h2>
          <span className="badge bg-danger fs-6 px-3 py-2">Admin Portal</span>
        </div>

        <div className="row g-4">
          {/* Add / Edit Category Form */}
          <div className="col-md-5">
            <div className="card border-0 shadow-sm rounded-4 p-4 bg-white">
              <h4 className="fw-bold text-dark mb-3">
                {editingId ? "Edit Category" : "Add New Category"}
              </h4>

              <form onSubmit={handleSave}>
                <div className="mb-3">
                  <label className="form-label small fw-semibold">Category Name</label>
                  <input
                    type="text"
                    className="form-control"
                    placeholder="e.g. Seafood, Tacos"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    required
                  />
                </div>

                <div className="mb-3">
                  <label className="form-label small fw-semibold">Emoji Icon</label>
                  <input
                    type="text"
                    className="form-control"
                    placeholder="e.g. 🍕, 🍔, 🍲"
                    value={icon}
                    onChange={(e) => setIcon(e.target.value)}
                    required
                  />
                </div>

                <div className="mb-4">
                  <label className="form-label small fw-semibold">Image URL (Optional)</label>
                  <input
                    type="url"
                    className="form-control"
                    placeholder="https://images.unsplash.com/..."
                    value={image}
                    onChange={(e) => setImage(e.target.value)}
                  />
                </div>

                <div className="d-flex gap-2">
                  <button type="submit" className="btn btn-food px-4 flex-grow-1">
                    {editingId ? "Update Category" : "Create Category"}
                  </button>
                  {editingId && (
                    <button
                      type="button"
                      className="btn btn-light border"
                      onClick={() => { setEditingId(null); setName(""); setIcon("🍛"); setImage(""); }}
                    >
                      Cancel
                    </button>
                  )}
                </div>
              </form>
            </div>
          </div>

          {/* Existing Categories Table */}
          <div className="col-md-7">
            <div className="card border-0 shadow-sm rounded-4 p-4 bg-white">
              <h4 className="fw-bold text-dark mb-3">Categories List ({categories.length})</h4>

              <div className="table-responsive">
                <table className="table table-hover align-middle">
                  <thead className="table-light">
                    <tr>
                      <th>Icon</th>
                      <th>Category Name</th>
                      <th>Slug ID</th>
                      <th className="text-end">Actions</th>
                    </tr>
                  </thead>
                  <tbody>
                    {categories.map((cat) => (
                      <tr key={cat.id}>
                        <td className="fs-3">{cat.icon}</td>
                        <td className="fw-bold text-dark">{cat.name}</td>
                        <td><code>{cat.id}</code></td>
                        <td className="text-end">
                          <div className="btn-group btn-group-sm">
                            <button className="btn btn-outline-primary" onClick={() => handleEdit(cat)}>
                              <FaEdit />
                            </button>
                            <button className="btn btn-outline-danger" onClick={() => handleDelete(cat.id)}>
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

export default ManageCategories;
