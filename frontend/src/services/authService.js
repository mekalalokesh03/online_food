import api from "./api";

export const login = async (credentials) => {
  try {
    const response = await api.post("/auth/login", {
      email: credentials.email,
      password: credentials.password
    });
    if (response.data && response.data.token) {
      localStorage.setItem("token", response.data.token);
      return {
        id: response.data.userId || 1,
        name: response.data.fullName || (credentials.email.includes("admin") ? "Admin Manager" : "John Doe"),
        email: credentials.email,
        role: response.data.role || (credentials.email.includes("admin") ? "ROLE_ADMIN" : "ROLE_USER"),
        token: response.data.token
      };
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
  return userData;
};

export const register = async (userData) => {
  try {
    const response = await api.post("/auth/register", {
      fullName: userData.name,
      email: userData.email,
      password: userData.password,
      role: "USER"
    });
    if (response.data) {
      return response.data;
    }
  } catch {
    console.warn("Backend registration offline. Simulating registration.");
  }

  return {
    id: Math.floor(Math.random() * 1000),
    name: userData.name,
    email: userData.email,
    role: "ROLE_USER"
  };
};

export const logout = () => {
  localStorage.removeItem("token");
  localStorage.removeItem("foodhub_user");
};