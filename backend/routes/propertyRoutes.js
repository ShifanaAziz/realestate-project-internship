import express from "express";
import Property from "../models/Property.js";
import auth from "../middleware/auth.js";

const router = express.Router();

// Get all properties
router.get("/", async (req, res) => {
  try {
    const properties = await Property.find();
    res.json(properties);
  } catch (err) {
    res.status(500).json({ error: "Failed to fetch properties" });
  }
});

// Get single property
router.get("/:id", async (req, res) => {
  try {
    const property = await Property.findById(req.params.id);
    if (!property) return res.status(404).json({ error: "Property not found" });
    res.json(property);
  } catch (err) {
    res.status(500).json({ error: "Failed to fetch property" });
  }
});

// Send enquiry
router.post("/:id/enquiry", auth, async (req, res) => {
  try {
    const { message } = req.body;
    const property = await Property.findById(req.params.id);
    if (!property) return res.status(404).json({ error: "Property not found" });

    property.enquiries = property.enquiries || [];
    property.enquiries.push({
      user: req.user.id,
      message,
      date: new Date(),
    });

    await property.save();
    res.json({ message: "Enquiry sent successfully!" });
  } catch (err) {
    console.error("Enquiry error:", err);
    res.status(500).json({ error: "Failed to send enquiry" });
  }
});

export default router;
