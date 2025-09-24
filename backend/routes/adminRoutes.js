// backend/routes/adminRoutes.js
import express from "express";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import multer from "multer";
import Admin from "../models/Admin.js";
import User from "../models/User.js";
import Property from "../models/Property.js";
import adminAuth from "../middleware/adminAuth.js";

const router = express.Router();

// multer setup for image upload
const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, "uploads/");
  },
  filename: (req, file, cb) => {
    cb(null, Date.now() + "-" + file.originalname);
  },
});
const upload = multer({ storage });

/**
 * Admin Login
 */
router.post("/login", async (req, res) => {
  try {
    const { email, password } = req.body;

    const admin = await Admin.findOne({ email });
    if (!admin) return res.status(400).json({ error: "Invalid credentials" });

    const isMatch = await bcrypt.compare(password, admin.password);
    if (!isMatch) return res.status(400).json({ error: "Invalid credentials" });

    const token = jwt.sign(
      { id: admin._id, email: admin.email, isAdmin: true },
      process.env.JWT_SECRET,
      { expiresIn: "1d" }
    );

    res.json({
      token,
      admin: { id: admin._id, name: admin.name, email: admin.email },
    });
  } catch (err) {
    res.status(500).json({ error: "Server error" });
  }
});

/**
 * Get all users (Admin only)
 */
router.get("/users", adminAuth, async (req, res) => {
  try {
    const users = await User.find().select("-password");
    res.json(users);
  } catch (err) {
    res.status(500).json({ error: "Failed to fetch users" });
  }
});

/**
 * Delete user by ID (Admin only)
 */
router.delete("/users/:id", adminAuth, async (req, res) => {
  try {
    await User.findByIdAndDelete(req.params.id);
    res.json({ message: "User deleted" });
  } catch (err) {
    res.status(500).json({ error: "Failed to delete user" });
  }
});

/**
 * Get all properties (with buyer info)
 */
router.get("/properties", adminAuth, async (req, res) => {
  try {
    const properties = await Property.find().populate("buyer", "name email");
    res.json(properties);
  } catch (err) {
    res.status(500).json({ error: "Failed to fetch properties" });
  }
});

/**
 * Add property (Admin only)
 */
router.post("/properties", adminAuth, upload.array("images", 10), async (req, res) => {
  try {
    const newProperty = new Property({
      title: req.body.title,
      description: req.body.description,
      price: req.body.price,
      location: req.body.location,
      images: req.files.map((file) => `/uploads/${file.filename}`),
    });
    await newProperty.save();
    res.status(201).json(newProperty);
  } catch (err) {
    res.status(500).json({ error: "Failed to add property" });
  }
});

/**
 * Update property (Admin only)
 */
router.put("/properties/:id", adminAuth, upload.array("images", 10), async (req, res) => {
  try {
    const updateData = {
      title: req.body.title,
      description: req.body.description,
      price: req.body.price,
      location: req.body.location,
    };

    if (req.files && req.files.length > 0) {
      updateData.images = req.files.map((file) => `/uploads/${file.filename}`);
    }

    const property = await Property.findByIdAndUpdate(req.params.id, updateData, {
      new: true,
    });

    res.json(property);
  } catch (err) {
    res.status(500).json({ error: "Failed to update property" });
  }
});

/**
 * Delete property (Admin only)
 */
router.delete("/properties/:id", adminAuth, async (req, res) => {
  try {
    await Property.findByIdAndDelete(req.params.id);
    res.json({ message: "Property deleted" });
  } catch (err) {
    res.status(500).json({ error: "Failed to delete property" });
  }
});

export default router;
