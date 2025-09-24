import express from "express";
import Stripe from "stripe";
import dotenv from "dotenv";

dotenv.config();

const router = express.Router();
const stripe = new Stripe(process.env.STRIPE_SECRET_KEY);

// ✅ Stripe Checkout Route
router.post("/checkout", async (req, res) => {
  const { property } = req.body;

  try {
    if (!property || !property.title || !property.price) {
      return res.status(400).json({ error: "Invalid property details" });
    }

    const session = await stripe.checkout.sessions.create({
      payment_method_types: ["card"],
      line_items: [
        {
          price_data: {
            currency: "usd",
            product_data: {
              name: property.title,
              images: property.image ? [property.image] : [],
            },
            unit_amount: property.price * 100, // Stripe expects cents
          },
          quantity: 1,
        },
      ],
      mode: "payment",
      success_url: "http://localhost:5175/success",
      cancel_url: "http://localhost:5175/cancel",
    });

    res.json({ url: session.url });
  } catch (err) {
    console.error("Stripe Checkout Error:", err);
    res.status(500).json({ error: "Payment session creation failed" });
  }
});

export default router;
