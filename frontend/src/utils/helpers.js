// Helper Utility Functions

export const formatCurrency = (amount) => {
  return new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 0
  }).format(amount);
};

export const formatDate = (dateString) => {
  if (!dateString) return new Date().toLocaleDateString("en-IN", { day: 'numeric', month: 'short', year: 'numeric' });
  return dateString;
};

export const calculateSubtotal = (items) => {
  if (!Array.isArray(items)) return 0;
  return items.reduce((sum, item) => sum + (item.price * item.quantity), 0);
};

export const getStatusBadgeClass = (status) => {
  switch (status?.toLowerCase()) {
    case "delivered":
      return "bg-success";
    case "out for delivery":
      return "bg-info text-dark";
    case "preparing":
      return "bg-warning text-dark";
    case "cancelled":
      return "bg-danger";
    default:
      return "bg-secondary";
  }
};
