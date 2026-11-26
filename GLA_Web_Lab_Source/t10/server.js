const express = require("express");
const path = require("path");
const app = express();
app.use(express.json());
app.use(express.static(path.join(__dirname, "public")));

let nextId = 4;
const products = [
  { id: 1, name: "Laptop", price: 55000, rating: 4.5 },
  { id: 2, name: "Headphones", price: 2499, rating: 4.2 },
  { id: 3, name: "Smart Watch", price: 3999, rating: 4.0 },
];

app.get("/api/products", (req, res) => res.json(products));
app.post("/api/products", (req, res) => {
  const { name, price, rating } = req.body;
  if (!name || isNaN(price) || isNaN(rating))
    return res.status(400).json({ error: "name, price and rating are required" });
  const product = { id: nextId++, name, price: Number(price), rating: Number(rating) };
  products.push(product);
  res.status(201).json(product);
});

app.listen(process.env.PORT || 3000, () => console.log("API on http://localhost:3000/api/products"));
