export const calculateCartTotals = (items) => {
  const subtotal = items.reduce((sum, item) => sum + (item.price * item.quantity), 0);
  const tax = 0; // Removed default tax
  const deliveryFee = 0; // Removed default delivery fee
  const grandTotal = subtotal;
  
  return {
    subtotal,
    tax,
    deliveryFee,
    grandTotal
  };
};
