// backend/middleware/adminAuth.js
import jwt from "jsonwebtoken";

export default function adminAuth(req, res, next) {
  try {
    const token = req.headers.authorization?.split(" ")[1]; // Bearer <token>
    if (!token) return res.status(401).json({ error: "No token, access denied" });

    const decoded = jwt.verify(token, process.env.JWT_SECRET);

    if (!decoded.isAdmin) {
      return res.status(403).json({ error: "Not authorized as admin" });
    }

    req.admin = decoded; // store admin payload
    next();
  } catch (err) {
    console.error("AdminAuth error:", err.message);
    res.status(401).json({ error: "Invalid or expired token" });
  }
}
