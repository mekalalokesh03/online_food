import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import MainLayout from "../../layouts/MainLayout";
import { getOrders } from "../../services/orderService";
import { formatCurrency, getStatusBadgeClass } from "../../utils/helpers";
import { FaShoppingBag, FaCheckCircle, FaMapMarkerAlt, FaFilePdf, FaClock, FaTruck, FaBan } from "react-icons/fa";

function Orders() {
  const [orders, setOrders] = useState([]);
  const [selectedInvoice, setSelectedInvoice] = useState(null);

  useEffect(() => {
    setOrders(getOrders());
    // Auto refresh order status every 10s for real-time tracking
    const interval = setInterval(() => {
      setOrders(getOrders());
    }, 10000);
    return () => clearInterval(interval);
  }, []);

  const handleGenerateInvoice = (order) => {
    setSelectedInvoice(order);
    setTimeout(() => {
      window.print();
    }, 300);
  };

  const getStepProgress = (status) => {
    switch (status?.toLowerCase()) {
      case "preparing":
        return 33;
      case "out for delivery":
        return 66;
      case "delivered":
        return 100;
      case "cancelled":
        return 0;
      default:
        return 33;
    }
  };

  if (orders.length === 0) {
    return (
      <MainLayout>
        <div className="container py-5 text-center my-5">
          <div className="card border-0 shadow-sm rounded-4 p-5 max-w-600 mx-auto bg-white">
            <div className="fs-1 text-danger mb-3">📦</div>
            <h3 className="fw-bold text-dark mb-2">No Past Orders Found</h3>
            <p className="text-muted mb-4">You haven't placed any orders yet. Try out some delicious meals today!</p>
            <div>
              <Link to="/restaurants" className="btn btn-food px-4 py-2">
                <FaShoppingBag className="me-2" /> Browse Restaurants
              </Link>
            </div>
          </div>
        </div>
      </MainLayout>
    );
  }

  return (
    <MainLayout>
      <div className="container-fluid container-lg py-5 max-w-900 mx-auto">
        <div className="d-flex justify-content-between align-items-center mb-4">
          <div>
            <h2 className="fw-bold text-dark mb-0">📦 Real-Time Order Tracking</h2>
            <small className="text-muted">Status updates live: Preparing ➔ Out for Delivery ➔ Delivered</small>
          </div>
          <span className="badge bg-light text-dark border fs-6 px-3 py-2">
            Total Orders: {orders.length}
          </span>
        </div>

        <div className="d-flex flex-column gap-4">
          {orders.map((order) => {
            const isCancelled = order.status?.toLowerCase() === "cancelled";
            const progress = getStepProgress(order.status);

            return (
              <div key={order.id} className="card border-0 shadow-sm rounded-4 bg-white overflow-hidden">
                <div className="card-header bg-light border-0 p-3 d-flex flex-wrap justify-content-between align-items-center gap-2">
                  <div>
                    <h5 className="fw-bold text-dark mb-0">{order.restaurantName || "FoodHub Restaurant"}</h5>
                    <small className="text-muted">Order ID: #{order.id} • {order.date}</small>
                  </div>
                  <div className="d-flex align-items-center gap-2">
                    <span className={`badge ${getStatusBadgeClass(order.status)} fs-6 px-3 py-2 rounded-pill`}>
                      {isCancelled ? <FaBan className="me-1" /> : <FaCheckCircle className="me-1" />}
                      {order.status}
                    </span>
                    <button
                      className="btn btn-sm btn-outline-danger d-flex align-items-center gap-1"
                      onClick={() => handleGenerateInvoice(order)}
                      title="Download PDF Tax Invoice"
                    >
                      <FaFilePdf /> PDF Invoice
                    </button>
                  </div>
                </div>

                <div className="card-body p-4">
                  {/* Real-time Order Tracking Stepper */}
                  {!isCancelled ? (
                    <div className="mb-4 bg-light p-3 rounded-4">
                      <div className="d-flex justify-content-between mb-2 small fw-bold text-dark">
                        <span className={progress >= 33 ? "text-warning" : "text-muted"}>
                          <FaClock className="me-1" /> 1. Preparing
                        </span>
                        <span className={progress >= 66 ? "text-info" : "text-muted"}>
                          <FaTruck className="me-1" /> 2. Out for Delivery
                        </span>
                        <span className={progress === 100 ? "text-success" : "text-muted"}>
                          <FaCheckCircle className="me-1" /> 3. Delivered
                        </span>
                      </div>
                      <div className="progress" style={{ height: "10px" }}>
                        <div
                          className={`progress-bar progress-bar-striped progress-bar-animated ${
                            progress === 100 ? "bg-success" : progress === 66 ? "bg-info" : "bg-warning"
                          }`}
                          style={{ width: `${progress}%` }}
                        ></div>
                      </div>
                    </div>
                  ) : (
                    <div className="alert alert-danger py-2 mb-4 small rounded-3 d-flex align-items-center gap-2">
                      <FaBan /> This order was marked as Cancelled by the restaurant/admin.
                    </div>
                  )}

                  {/* Items Summary */}
                  <h6 className="fw-bold text-dark mb-3">Items Ordered:</h6>
                  <ul className="list-group list-group-flush mb-3">
                    {order.items?.map((item, idx) => (
                      <li key={idx} className="list-group-item px-0 d-flex justify-content-between align-items-center bg-transparent">
                        <div>
                          <span className="fw-semibold text-dark">{item.name}</span>
                          <span className="text-muted ms-2">x {item.quantity}</span>
                        </div>
                        <span className="fw-semibold text-secondary">
                          {formatCurrency(item.price * item.quantity)}
                        </span>
                      </li>
                    ))}
                  </ul>

                  <hr />

                  <div className="row g-3 align-items-center">
                    <div className="col-md-7">
                      <small className="text-muted d-flex align-items-center gap-1">
                        <FaMapMarkerAlt className="text-danger" />
                        <strong>Delivery to:</strong> {order.deliveryAddress || "Standard Address"}
                      </small>
                    </div>
                    <div className="col-md-5 text-md-end">
                      <div className="text-muted small">Total Paid</div>
                      <div className="fs-4 fw-bold text-danger">
                        {formatCurrency(order.totalAmount || order.total)}
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Printable PDF Invoice Modal View */}
        {selectedInvoice && (
          <div className="d-none d-print-block p-4 bg-white" id="printableInvoice">
            <div className="text-center mb-4 pb-3 border-bottom">
              <h2 className="fw-bold text-danger">FoodHub System Tax Invoice</h2>
              <p className="text-muted mb-0">Official Purchase Receipt • GST Reg #29ABCDE1234F1Z5</p>
            </div>

            <div className="row mb-4">
              <div className="col-6">
                <strong>Invoice To:</strong>
                <div>{selectedInvoice.customerEmail || "Customer"}</div>
                <div>{selectedInvoice.deliveryAddress}</div>
              </div>
              <div className="col-6 text-end">
                <strong>Invoice Details:</strong>
                <div>Invoice #: INV-{selectedInvoice.id}</div>
                <div>Date: {selectedInvoice.date}</div>
                <div>Payment Method: {selectedInvoice.paymentMethod || "COD"}</div>
              </div>
            </div>

            <table className="table table-bordered mb-4">
              <thead>
                <tr>
                  <th>Item Name</th>
                  <th>Price</th>
                  <th>Qty</th>
                  <th className="text-end">Total</th>
                </tr>
              </thead>
              <tbody>
                {selectedInvoice.items?.map((item, idx) => (
                  <tr key={idx}>
                    <td>{item.name}</td>
                    <td>{formatCurrency(item.price)}</td>
                    <td>{item.quantity}</td>
                    <td className="text-end">{formatCurrency(item.price * item.quantity)}</td>
                  </tr>
                ))}
              </tbody>
            </table>

            <div className="row justify-content-end">
              <div className="col-5">
                <div className="d-flex justify-content-between mb-1">
                  <span>Subtotal:</span>
                  <span>{formatCurrency(selectedInvoice.subtotal || selectedInvoice.totalAmount)}</span>
                </div>
                <div className="d-flex justify-content-between mb-1">
                  <span>Delivery Fee:</span>
                  <span>{formatCurrency(selectedInvoice.deliveryFee || 35)}</span>
                </div>
                <div className="d-flex justify-content-between mb-1">
                  <span>GST Tax (5%):</span>
                  <span>{formatCurrency(selectedInvoice.tax || 25)}</span>
                </div>
                <hr />
                <div className="d-flex justify-content-between fs-5 fw-bold text-danger">
                  <span>Grand Total:</span>
                  <span>{formatCurrency(selectedInvoice.totalAmount || selectedInvoice.total)}</span>
                </div>
              </div>
            </div>

            <div className="text-center text-muted small mt-5 pt-4 border-top">
              Thank you for ordering with FoodHub! For support, email support@foodhub.com
            </div>
          </div>
        )}
      </div>
    </MainLayout>
  );
}

export default Orders;