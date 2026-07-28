import { MOCK_ORDERS } from "../utils/constants";

const ORDERS_KEY = "foodhub_user_orders";

export const getOrders = () => {
  const saved = localStorage.getItem(ORDERS_KEY);
  if (saved) {
    try {
      return JSON.parse(saved);
    } catch {
      return MOCK_ORDERS;
    }
  }
  localStorage.setItem(ORDERS_KEY, JSON.stringify(MOCK_ORDERS));
  return MOCK_ORDERS;
};

export const placeOrder = (orderData) => {
  const currentOrders = getOrders();
  const newOrder = {
    id: Math.floor(1000 + Math.random() * 9000),
    date: new Date().toLocaleDateString("en-IN", { day: 'numeric', month: 'short', year: 'numeric' }),
    status: "Preparing",
    ...orderData
  };
  
  const updated = [newOrder, ...currentOrders];
  localStorage.setItem(ORDERS_KEY, JSON.stringify(updated));
  return newOrder;
};
