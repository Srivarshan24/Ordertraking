const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");

const app = express();
app.use(cors());
app.use(express.json());


const MONGO_URI = "mongodb+srv://srivarshanramesh1_db_user:varshan_007@merndev.wuw2yk3.mongodb.net/test?retryWrites=true&w=majority";

mongoose.connect(MONGO_URI)
  .then(() => {
    console.log("MongoDB Connected");
    Order.syncIndexes();
  })
  .catch((err) => console.log("DB Error:", err));

// 1. Schema with price and image added
const orderSchema = new mongoose.Schema({
  orderId: String,
  customerName: String,
  productName: String,
  price: String,
  image: String,
  status: { type: String, default: "Order Placed" }
});

const Order = mongoose.model("Order", orderSchema, "items");

// 2. Get all orders
app.get("/orders", async (req, res) => {
  try {
    const orders = await Order.find();
    res.json(orders);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// 3. Add a new order
app.post("/orders", async (req, res) => {
  try {
    const newOrder = new Order(req.body);
    await newOrder.save();
    res.json(newOrder);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// 4. Update order status
app.put("/orders/:id", async (req, res) => {
  try {
    const updated = await Order.findByIdAndUpdate(
      req.params.id,
      { status: req.body.status },
      { new: true }
    );
    res.json(updated);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

app.listen(5000, () => {
  console.log("Server running on http://localhost:5000");
});
