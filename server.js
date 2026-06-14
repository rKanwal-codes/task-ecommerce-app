const express = require("express");
const cors = require("cors");
const bcrypt = require("bcrypt");
const jwt = require("jsonwebtoken");

const app = express();
app.use(cors());
app.use(express.json());

const SECRET = "mysecretkey";

let users = [];
let cart = [];

let products = [
  { id: 1, name: "Mobile", price: 20000 },
  { id: 2, name: "Laptop", price: 80000 },
  { id: 3, name: "Headphones", price: 3000 }
];

// REGISTER
app.post("/register", async (req, res) => {
  const hash = await bcrypt.hash(req.body.password, 10);

  users.push({
    email: req.body.email,
    password: hash
  });

  res.json("User Registered");
});

// LOGIN
app.post("/login", async (req, res) => {
  const user = users.find(u => u.email === req.body.email);

  if (!user) return res.json("User not found");

  const match = await bcrypt.compare(req.body.password, user.password);

  if (!match) return res.json("Wrong password");

  const token = jwt.sign({ email: user.email }, SECRET);

  res.json({ token });
});

// GET PRODUCTS
app.get("/products", (req, res) => {
  res.json(products);
});

// ADD TO CART
app.post("/cart", (req, res) => {
  cart.push(req.body.item);
  res.json(cart);
});

// CHECKOUT (SANDBOX)
app.post("/checkout", (req, res) => {
  cart = [];
  res.json("Payment Successful (Sandbox)");
});

app.listen(5000, () => {
  console.log("E-Commerce Server running on http://localhost:5000");
});