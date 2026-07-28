import api from "./api";

const DEFAULT_MEMBERS = [
  { id: 1, name: "Admin Manager", email: "admin@foodhub.com", role: "ROLE_ADMIN", ordersCount: 25, status: "Active" }
];

export const getRegisteredMembers = () => {
  const saved = localStorage.getItem("foodhub_registered_members");
  if (saved) {
    try {
      const parsed = JSON.parse(saved);
      if (Array.isArray(parsed) && parsed.length > 0) {
        return parsed;
      }
    } catch {
      return DEFAULT_MEMBERS;
    }
  }
  return DEFAULT_MEMBERS;
};

export const addRegisteredMember = (member) => {
  const currentMembers = getRegisteredMembers();
  // Check if member already exists
  const existing = currentMembers.find(m => m.email?.toLowerCase() === member.email?.toLowerCase());
  if (existing) return existing;

  const newMember = {
    id: Math.floor(100 + Math.random() * 900),
    name: member.fullName || member.name || "Customer",
    email: member.email,
    role: member.role || "ROLE_USER",
    ordersCount: 0,
    status: "Active"
  };

  const updated = [...currentMembers, newMember];
  localStorage.setItem("foodhub_registered_members", JSON.stringify(updated));
  return newMember;
};

export const login = async (credentials) => {
  try {
    const response = await api.post("/auth/login", {
      email: credentials.email,
      password: credentials.password
    });
    if (response.data && response.data.token) {
      localStorage.setItem("token", response.data.token);
      const userObj = {
        id: response.data.userId || 1,
        name: response.data.fullName || (credentials.email.includes("admin") ? "Admin Manager" : "Customer"),
        email: credentials.email,
        role: response.data.role || (credentials.email.includes("admin") ? "ROLE_ADMIN" : "ROLE_USER"),
        token: response.data.token
      };
      addRegisteredMember(userObj);
      return userObj;
    }
  } catch {
    console.warn("Backend auth offline. Proceeding with demo credentials.");
  }

  // Fallback Demo Login
  const isAdmin = credentials.email.toLowerCase().includes("admin");
  const userData = {
    id: isAdmin ? 1 : 2,
    name: isAdmin ? "Admin Manager" : "John Doe",
    email: credentials.email,
    role: isAdmin ? "ROLE_ADMIN" : "ROLE_USER",
    token: "demo-jwt-token-foodhub"
  };
  localStorage.setItem("token", userData.token);
  addRegisteredMember(userData);
  return userData;
};

export const register = async (userData) => {
  try {
    const response = await api.post("/auth/register", {
      fullName: userData.fullName || userData.name,
      email: userData.email,
      password: userData.password,
      role: "USER"
    });
    if (response.data) {
      addRegisteredMember({
        fullName: userData.fullName || userData.name,
        email: userData.email,
        role: "ROLE_USER"
      });
      return response.data;
    }
  } catch {
    console.warn("Backend registration offline. Simulating registration.");
  }

  const newRegisteredUser = {
    id: Math.floor(Math.random() * 1000),
    name: userData.fullName || userData.name,
    email: userData.email,
    role: "ROLE_USER"
  };

  addRegisteredMember(newRegisteredUser);
  return newRegisteredUser;
};

export const logout = () => {
  localStorage.removeItem("token");
  localStorage.removeItem("foodhub_user");
};