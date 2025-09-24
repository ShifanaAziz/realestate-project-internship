// src/context/AuthContext.jsx
import React, { createContext, useEffect, useState } from "react";

export const AuthContext = createContext();

export function AuthProvider({ children }) {
  const [admin, setAdmin] = useState(() => {
    const raw = localStorage.getItem("adminInfo");
    return raw ? JSON.parse(raw) : null;
  });

  useEffect(() => {
    // if adminInfo removed, clear token too
    if (!admin) {
      localStorage.removeItem("adminToken");
      localStorage.removeItem("adminInfo");
    }
  }, [admin]);

  const loginAdmin = (token, adminObj) => {
    localStorage.setItem("adminToken", token);
    localStorage.setItem("adminInfo", JSON.stringify(adminObj));
    setAdmin(adminObj);
  };

  const logout = () => {
    localStorage.removeItem("adminToken");
    localStorage.removeItem("adminInfo");
    setAdmin(null);
    // optional: redirect to login from component
  };

  return (
    <AuthContext.Provider value={{ admin, loginAdmin, logout }}>
      {children}
    </AuthContext.Provider>
  );
}
