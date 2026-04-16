const express = require("express");
const cors = require("cors");

const app = express();
app.use(cors());
app.use(express.json());

/* ================= PRODUCTS ================= */

let products = [
  {
    id: 1,
    name: "iPhone 14",
    price: 80000,
    image: "https://m.media-amazon.com/images/I/61cwywLZR-L._SX679_.jpg",
  },
  {
    id: 2,
    name: "Laptop",
    price: 60000,
    image: "https://m.media-amazon.com/images/I/71jG+e7roXL._SX679_.jpg",
  },
  {
    id: 3,
    name: "Headphones",
    price: 2000,
    image: "https://m.media-amazon.com/images/I/61CGHv6kmWL._SX679_.jpg",
  },
];

/* ================= CART ================= */

let cart = [];

/* ================= ADDRESS ================= */

let address = {
  name: "",
  phone: "",
  pincode: "",
  city: "",
  state: "",
  addressLine: "",
};

/* ================= APIs ================= */

// PRODUCTS
app.get("/products", (req, res) => {
  res.json(products);
});

// CART
app.get("/cart", (req, res) => {
  const detailedCart = cart.map((c) => {
    const product = products.find((p) => p.id === c.product_id);
    return { ...product, qty: c.qty };
  });
  res.json(detailedCart);
});

app.post("/cart", (req, res) => {
  const { product_id } = req.body;

  const existing = cart.find((c) => c.product_id === product_id);

  if (existing) {
    existing.qty += 1;
  } else {
    cart.push({ product_id, qty: 1 });
  }

  res.json({ message: "Added to cart" });
});

app.post("/cart/remove", (req, res) => {
  const { product_id } = req.body;
  cart = cart.filter((c) => c.product_id !== product_id);
  res.json({ message: "Removed" });
});

// ADDRESS
app.get("/address", (req, res) => {
  res.json(address);
});

// ADDRESS GET
app.get("/address", (req, res) => {
  res.json(address);
});

// ADDRESS SAVE
app.post("/address", (req, res) => {
  address = req.body;
  res.json({ message: "Address Saved" });
});

app.post("/address", (req, res) => {
  address = req.body;
  res.json({ message: "Saved" });
});

// PAYMENT
app.post("/payment", (req, res) => {
  cart = [];
  res.json({ message: "Payment success" });
});

/* ================= START ================= */

app.listen(5000, () => {
  console.log("🚀 Server running on http://localhost:5000");
});