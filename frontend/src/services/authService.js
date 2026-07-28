import api from "./api";

const DEFAULT_MEMBERS = [
  { id: 1, name: "Admin Manager", email: "admin@foodhub.com", password: "admin123", role: "ROLE_ADMIN", ordersCount: 25, status: "Active" },
  { id: 2, name: "John Doe", email: "user@foodhub.com", password: "password123", role: "ROLE_USER", ordersCount: 8, status: "Active" }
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
  // Initialize default members if first run
  localStorage.setItem("foodhub_registered_members", JSON.stringify(DEFAULT_MEMBERS));
  return DEFAULT_MEMBERS;
};

export const addRegisteredMember = (member) => {
  const currentMembers = getRegisteredMembers();
  const emailLower = member.email?.toLowerCase();
  
  const existing = currentMembers.find(m => m.email?.toLowerCase() === emailLower);
  if (existing) {
    return existing;
  }

  const newMember = {
    id: Math.floor(100 + Math.random() * 900),
    name: member.fullName || member.name || "Customer",
    email: emailLower,
    password: member.password || "password123",
    role: member.role || "ROLE_USER",
    ordersCount: 0,
    status: "Active"
  };

  const updated = [...currentMembers, newMember];
  localStorage.setItem("foodhub_registered_members", JSON.stringify(updated));
  return newMember;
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
        password: userData.password,
        role: "ROLE_USER"
      });
      return response.data;
    }
  } catch {
    console.warn("Backend registration offline. Persisting locally.");
  }

  const newRegisteredUser = addRegisteredMember({
    fullName: userData.fullName || userData.name,
    email: userData.email,
    password: userData.password,
    role: "ROLE_USER"
  });

  return newRegisteredUser;
};

export const login = async (credentials) => {
  const emailInput = credentials.email?.trim().toLowerCase();
  const passwordInput = credentials.password?.trim();

  // Check Spring Boot API first
  try {
    const response = await api.post("/auth/login", {
      email: emailInput,
      password: passwordInput
    });
    if (response.data && response.data.token) {
      localStorage.setItem("token", response.data.token);
      const userObj = {
        id: response.data.userId || 1,
        name: response.data.fullName || (emailInput.includes("admin") ? "Admin Manager" : "Customer"),
        email: emailInput,
        role: response.data.role || (emailInput.includes("admin") ? "ROLE_ADMIN" : "ROLE_USER"),
        token: response.data.token
      };
      return userObj;
    }
  } catch {
    console.warn("Backend auth offline. Validating registered accounts.");
  }

  // Strict verification against registered users list
  const members = getRegisteredMembers();
  const foundUser = members.find(m => m.email?.toLowerCase() === emailInput);

  if (!foundUser) {
    throw new Error("No account found with this email address. Please register first.");
  }

  if (foundUser.password !== passwordInput) {
    throw new Error("Invalid password. Access denied.");
  }

  const userData = {
    id: foundUser.id,
    name: foundUser.name,
    email: foundUser.email,
    role: foundUser.role,
    token: "demo-jwt-token-foodhub-" + foundUser.id
  };

  localStorage.setItem("token", userData.token);
  localStorage.setItem("foodhub_user", JSON.stringify(userData));
  return userData;
};

export const logout = () => {
  localStorage.removeItem("token");
  localStorage.removeItem("foodhub_user");
};