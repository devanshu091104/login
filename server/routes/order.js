const express = require("express");
const jwt = require("jsonwebtoken");

const Order = require("../models/Order");

const router = express.Router();

router.post("/", async (req, res) => {
  try {
    const authHeader = req.headers.authorization;

    if (!authHeader) {
      return res.status(401).json({
        message: "Please login first"
      });
    }

    const token = authHeader.split(" ")[1];

    if (!token) {
      return res.status(401).json({
        message: "Invalid token"
      });
    }

    const decoded = jwt.verify(
      token,
      process.env.JWT_SECRET
    );

    const { items, total } = req.body;

    if (!items || !Array.isArray(items) || items.length === 0) {
      return res.status(400).json({
        message: "Order items are required"
      });
    }

    if (total === undefined || total === null) {
      return res.status(400).json({
        message: "Order total is required"
      });
    }

    const order = await Order.create({
      userId: decoded.id,
      items,
      total
    });

    res.status(201).json({
      message: "Order placed successfully",
      order
    });

  } catch (error) {
    console.error("ORDER ERROR:", error);

    res.status(500).json({
      message: "Order failed",
      error: error.message
    });
  }
});

module.exports = router;