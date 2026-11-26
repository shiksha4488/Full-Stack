const express = require("express");
const session = require("express-session");
const mongoose = require("mongoose");
const path = require("path");
const { Product, Order } = require("./models");
const app = express();

app.set("view engine", "ejs");
app.set("views", path.join(__dirname, "views"));
app.use(express.urlencoded({ extended: true }));
app.use(express.static(path.join(__dirname, "public")));
app.use(session({ secret: "change-me", resave: false, saveUninitialized: true }));
app.use((req, res, next) => {                       // make cart count + seller flag available in every view
  req.session.cart = req.session.cart || {};
  res.locals.cartCount = Object.values(req.session.cart).reduce((a, b) => a + b, 0);
  res.locals.isSeller = !!req.session.seller;
  next();
});

mongoose.connect(process.env.MONGO_URI || "mongodb://127.0.0.1:27017/shopdb").then(async () => {
  console.log("MongoDB connected");
  if (!(await Product.countDocuments())) await Product.insertMany([
    { name: "Laptop", price: 55000, description: "14-inch, 16GB RAM", emoji: "💻" },
    { name: "Headphones", price: 2499, description: "Wireless, noise cancelling", emoji: "🎧" },
    { name: "Smart Watch", price: 3999, description: "Fitness tracking", emoji: "⌚" },
    { name: "Camera", price: 28999, description: "24MP mirrorless", emoji: "📷" },
  ]);
}).catch((e) => console.error("MongoDB error:", e.message));

/* ---------- Buyer side ---------- */
app.get("/", async (req, res) => res.render("home", { products: await Product.find() }));

app.post("/cart/add/:id", (req, res) => {
  req.session.cart[req.params.id] = (req.session.cart[req.params.id] || 0) + 1;
  res.redirect(req.get("referer") || "/");
});
app.post("/cart/remove/:id", (req, res) => { delete req.session.cart[req.params.id]; res.redirect("/cart"); });

async function cartItems(req) {
  const items = [];
  for (const [id, qty] of Object.entries(req.session.cart)) {
    const p = await Product.findById(id).catch(() => null);
    if (p) items.push({ productId: id, name: p.name, price: p.price, emoji: p.emoji, qty });
  }
  return items;
}
app.get("/cart", async (req, res) => {
  const items = await cartItems(req);
  res.render("cart", { items, total: items.reduce((s, i) => s + i.price * i.qty, 0) });
});

app.get("/checkout", async (req, res) => {
  const items = await cartItems(req);
  if (!items.length) return res.redirect("/cart");
  res.render("checkout", { total: items.reduce((s, i) => s + i.price * i.qty, 0), error: null });
});

// Simulated payment gateway. Replace this block with Razorpay/Stripe in production.
app.post("/pay", async (req, res) => {
  const items = await cartItems(req);
  const total = items.reduce((s, i) => s + i.price * i.qty, 0);
  const card = (req.body.card || "").replace(/\s/g, "");
  if (!items.length) return res.redirect("/cart");
  if (!/^\d{16}$/.test(card) || !/^\d{3}$/.test(req.body.cvv || "") || card.startsWith("0000"))
    return res.render("checkout", { total, error: "Payment failed. Check your card details." });
  await Order.create({
    buyerId: req.sessionID, customer: req.body.name, address: req.body.address,
    items, total, paymentId: "PAY-" + Math.random().toString(36).slice(2, 10).toUpperCase(),
  });
  req.session.cart = {};
  res.redirect("/orders?success=1");
});

app.get("/orders", async (req, res) => {
  const orders = await Order.find({ buyerId: req.sessionID }).sort({ createdAt: -1 });
  res.render("orders", { orders, success: req.query.success });
});

/* ---------- Seller master panel ---------- */
const requireSeller = (req, res, next) => (req.session.seller ? next() : res.redirect("/seller/login"));

app.get("/seller/login", (req, res) => res.render("login", { error: null }));
app.post("/seller/login", (req, res) => {
  if (req.body.password === (process.env.SELLER_PASSWORD || "admin123")) { req.session.seller = true; return res.redirect("/seller"); }
  res.render("login", { error: "Wrong password" });
});
app.post("/seller/logout", (req, res) => { req.session.seller = false; res.redirect("/"); });

app.get("/seller", requireSeller, async (req, res) =>
  res.render("seller", { products: await Product.find(), orders: await Order.find().sort({ createdAt: -1 }), edit: null }));
app.post("/seller/products", requireSeller, async (req, res) => {
  const { name, price, description, emoji, stock } = req.body;
  await Product.create({ name, price, description, emoji: emoji || "📦", stock });
  res.redirect("/seller");
});
app.get("/seller/products/:id/edit", requireSeller, async (req, res) =>
  res.render("seller", { products: await Product.find(), orders: await Order.find().sort({ createdAt: -1 }), edit: await Product.findById(req.params.id) }));
app.post("/seller/products/:id", requireSeller, async (req, res) => {
  const { name, price, description, emoji, stock } = req.body;
  await Product.findByIdAndUpdate(req.params.id, { name, price, description, emoji, stock });
  res.redirect("/seller");
});

app.listen(process.env.PORT || 3000, () => console.log("Shop running on http://localhost:3000"));
