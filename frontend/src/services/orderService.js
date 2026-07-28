import api from "./api";
import { MOCK_ORDERS } from "../utils/constants";

export const getOrders = () => {
  const savedOrders = localStorage.getItem("foodhub_user_orders");
  if (savedOrders) {
    try {
      return JSON.parse(savedOrders);
    } catch {
      return MOCK_ORDERS;
    }
  }
  return MOCK_ORDERS;
};

export const placeOrder = async (orderData) => {
  try {
    const response = await api.post("/orders", {
      restaurantName: orderData.restaurantName,
      totalAmount: orderData.totalAmount,
      deliveryAddress: orderData.deliveryAddress,
      paymentMethod: orderData.paymentMethod,
      items: orderData.items
    });
    if (response.data) {
      console.log("Order saved to backend database:", response.data);
    }
  } catch {
    console.warn("Backend orders API unreachable. Saving locally.");
  }

  const currentOrders = getOrders();
  const newOrder = {
    id: Math.floor(1000 + Math.random() * 9000),
    date: new Date().toLocaleDateString("en-GB", { day: "numeric", month: "long", year: "numeric" }),
    status: "Preparing",
    ...orderData
  };

  const updatedOrders = [newOrder, ...currentOrders];
  localStorage.setItem("foodhub_user_orders", JSON.stringify(updatedOrders));
  return newOrder;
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
