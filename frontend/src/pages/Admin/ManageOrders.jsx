import { useState, useEffect, useCallback } from "react";
import MainLayout from "../../layouts/MainLayout";
import { getOrders, updateOrderStatusLocal } from "../../services/orderService";
import { formatCurrency, getStatusBadgeClass } from "../../utils/helpers";
import { FaShoppingBag, FaSearch, FaBan, FaCheck, FaTruck, FaClock, FaUser } from "react-icons/fa";

function ManageOrders() {
  const [orders, setOrders] = useState([]);
  const [filterStatus, setFilterStatus] = useState("ALL");
  const [searchQuery, setSearchQuery] = useState("");

  const loadOrders = useCallback(() => {
    setOrders(getOrders());
  }, []);

  useEffect(() => {
    loadOrders();
    window.addEventListener("foodhub_orders_updated", loadOrders);
    window.addEventListener("storage", loadOrders);
    return () => {
      window.removeEventListener("foodhub_orders_updated", loadOrders);
      window.removeEventListener("storage", loadOrders);
    };
  }, [loadOrders]);

  const updateStatus = (id, newStatus) => {
    const updated = updateOrderStatusLocal(id, newStatus);
    setOrders(updated);
  };

  const filteredOrders = orders.filter(o => {
    const matchesStatus = filterStatus === "ALL" || o.status.toUpperCase() === filterStatus;
    const matchesSearch = o.id.toString().includes(searchQuery) ||
      (o.restaurantName && o.restaurantName.toLowerCase().includes(searchQuery.toLowerCase())) ||
      (o.customerName && o.customerName.toLowerCase().includes(searchQuery.toLowerCase())) ||
      (o.userEmail && o.userEmail.toLowerCase().includes(searchQuery.toLowerCase()));
    return matchesStatus && matchesSearch;
  });

  return (
    <MainLayout>
      <div className="container-fluid container-lg py-5">
        <div className="d-flex justify-content-between align-items-center mb-4">
          <h2 className="fw-bold text-dark mb-0 d-flex align-items-center gap-2">
            <FaShoppingBag className="text-danger" /> Admin Order Management ({orders.length} Orders)
          </h2>
          <span className="badge bg-danger fs-6 px-3 py-2">Admin Portal</span>
        </div>

        {/* Filters */}
        <div className="card border-0 shadow-sm rounded-4 p-3 mb-4 bg-white">
          <div className="row g-3 align-items-center">
            <div className="col-md-4">
              <div className="input-group">
                <span className="input-group-text bg-light border-0"><FaSearch className="text-muted" /></span>
                <input
                  type="text"
                  className="form-control bg-light border-0 shadow-none"
                  placeholder="Search by order ID, customer name, or restaurant..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                />
              </div>
            </div>

            <div className="col-md-8 d-flex flex-wrap gap-2 justify-content-md-end">
              {["ALL", "PREPARING", "OUT FOR DELIVERY", "DELIVERED", "CANCELLED"].map((status) => (
                <button
                  key={status}
                  className={`btn btn-sm rounded-pill px-3 py-1 fw-semibold ${
                    filterStatus === status ? "btn-danger" : "btn-light text-dark border"
                  }`}
                  onClick={() => setFilterStatus(status)}
                >
                  {status}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Orders Table */}
        <div className="card border-0 shadow-sm rounded-4 p-4 bg-white">
          <div className="table-responsive">
            <table className="table table-hover align-middle">
              <thead className="table-light">
                <tr>
                  <th>Order ID</th>
                  <th>Date</th>
                  <th>Customer Name</th>
                  <th>Restaurant / Items</th>
                  <th>Total Amount</th>
                  <th>Current Status</th>
                  <th className="text-end">Update Status</th>
                </tr>
              </thead>
              <tbody>
                {filteredOrders.map((ord) => (
                  <tr key={ord.id}>
                    <td className="fw-bold text-dark">#{ord.id}</td>
                    <td className="small text-muted">{ord.date || ord.orderDate}</td>
                    <td className="fw-semibold text-dark">
                      <div className="d-flex align-items-center gap-2">
                        <FaUser className="text-danger small" />
                        <div>
                          <div>{ord.customerName || ord.userEmail?.split("@")[0] || "John Doe"}</div>
                          {ord.userEmail && <small className="text-muted d-block">{ord.userEmail}</small>}
                        </div>
                      </div>
                    </td>
                    <td>
                      <strong className="d-block text-dark">{ord.restaurantName || "FoodHub Kitchen"}</strong>
                      <small className="text-muted">{ord.items?.map(i => `${i.name} (x${i.quantity})`).join(", ")}</small>
                    </td>
                    <td className="fw-bold text-danger">{formatCurrency(ord.totalAmount || ord.total)}</td>
                    <td>
                      <span className={`badge ${getStatusBadgeClass(ord.status)}`}>
                        {ord.status}
                      </span>
                    </td>
                    <td className="text-end">
                      <div className="btn-group btn-group-sm">
                        <button
                          className="btn btn-outline-warning"
                          onClick={() => updateStatus(ord.id, "Preparing")}
                          title="Mark Preparing"
                        >
                          <FaClock className="me-1" /> Preparing
                        </button>
                        <button
                          className="btn btn-outline-info"
                          onClick={() => updateStatus(ord.id, "Out for Delivery")}
                          title="Mark Out for Delivery"
                        >
                          <FaTruck className="me-1" /> Dispatch
                        </button>
                        <button
                          className="btn btn-outline-success"
                          onClick={() => updateStatus(ord.id, "Delivered")}
                          title="Mark Delivered"
                        >
                          <FaCheck className="me-1" /> Delivered
                        </button>
                        <button
                          className="btn btn-outline-danger"
                          onClick={() => updateStatus(ord.id, "Cancelled")}
                          title="Mark Cancelled"
                        >
                          <FaBan className="me-1" /> Cancel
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
    </MainLayout>
  );
}

export default ManageOrders;
