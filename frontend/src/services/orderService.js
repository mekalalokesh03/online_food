import api from "./api";
import { MOCK_ORDERS } from "../utils/constants";

export const getOrders = () => {
  const savedOrders = localStorage.getItem("foodhub_user_orders");
  if (savedOrders) {
    try {
      const parsed = JSON.parse(savedOrders);
      if (Array.isArray(parsed)) {
        return parsed;
      }
    } catch {
      return MOCK_ORDERS;
    }
  }
  return MOCK_ORDERS;
};

export const placeOrder = async (orderData) => {
  try {
    const response = await api.post("/orders", {
      customerName: orderData.customerName || "Customer",
      userEmail: orderData.userEmail || orderData.customerEmail,
      phone: orderData.phone,
      restaurantName: orderData.restaurantName,
      subtotal: orderData.subtotal,
      deliveryFee: orderData.deliveryFee || 0,
      tax: orderData.tax || 0,
      discount: orderData.discount || 0,
      totalAmount: orderData.totalAmount || orderData.total,
      deliveryAddress: orderData.deliveryAddress,
      paymentMethod: orderData.paymentMethod,
      orderDate: new Date().toLocaleDateString("en-GB", { day: "numeric", month: "long", year: "numeric" }),
      items: orderData.items
    });
    if (response.data) {
      console.log("Order saved to MySQL backend database:", response.data);
    }
  } catch {
    console.warn("Backend orders API unreachable. Saving locally.");
  }

  const currentOrders = getOrders();
  const newOrder = {
    id: Math.floor(1000 + Math.random() * 9000),
    date: new Date().toLocaleDateString("en-GB", { day: "numeric", month: "long", year: "numeric" }),
    status: "Preparing",
    customerName: orderData.customerName || "Customer",
    userEmail: orderData.userEmail || orderData.customerEmail,
    ...orderData
  };

  const updatedOrders = [newOrder, ...currentOrders];
  localStorage.setItem("foodhub_user_orders", JSON.stringify(updatedOrders));
  window.dispatchEvent(new Event("foodhub_orders_updated"));
  return newOrder;
};

export const updateOrderStatusLocal = (orderId, newStatus) => {
  const currentOrders = getOrders();
  const updated = currentOrders.map(o => o.id === orderId ? { ...o, status: newStatus } : o);
  localStorage.setItem("foodhub_user_orders", JSON.stringify(updated));
  window.dispatchEvent(new Event("foodhub_orders_updated"));

  // Also update backend
  api.put(`/orders/${orderId}/status`, null, { params: { status: newStatus } }).catch(() => {
    console.warn("Backend order status update offline.");
  });

  return updated;
};

export const fetchOrdersFromBackend = async () => {
  try {
    const response = await api.get("/orders");
    if (response.data && response.data.length > 0) {
      return response.data;
    }
  } catch {
    console.warn("Backend orders API offline.");
  }
  return getOrders();
};
