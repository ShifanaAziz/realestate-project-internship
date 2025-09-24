// src/components/AdminRoute.jsx
import { Navigate } from "react-router-dom";

export default function AdminRoute({ children }) {
  try {
    const token = localStorage.getItem("adminToken");
    const adminInfoRaw = localStorage.getItem("adminInfo");

    if (!token || !adminInfoRaw) {
      return <Navigate to="/admin/login" replace />;
    }

    // Parse stored admin info
    const adminInfo = JSON.parse(adminInfoRaw);

    // ✅ Extra check: make sure it's an admin
    if (!adminInfo || !adminInfo.email) {
      return <Navigate to="/admin/login" replace />;
    }

    return children;
  } catch (err) {
    console.error("AdminRoute error:", err.message);
    return <Navigate to="/admin/login" replace />;
  }
}
