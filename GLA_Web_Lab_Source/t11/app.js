const express = require("express");
const mongoose = require("mongoose");
const methodOverride = require("method-override");
const path = require("path");
const app = express();

app.set("view engine", "ejs");
app.set("views", path.join(__dirname, "views"));
app.use(express.urlencoded({ extended: true }));
app.use(methodOverride("_method"));
app.use(express.static(path.join(__dirname, "public")));

mongoose.connect(process.env.MONGO_URI || "mongodb://127.0.0.1:27017/productsdb")
  .then(() => console.log("MongoDB connected"))
  .catch((err) => console.error("MongoDB error:", err.message));

const Product = mongoose.model("Product", new mongoose.Schema({
  name: { type: String, required: true },
  price: { type: Number, required: true },
  description: { type: String, default: "" },
}));

app.get("/", (req, res) => res.redirect("/products"));
app.get("/products", async (req, res) => res.render("index", { products: await Product.find() }));
app.get("/products/new", (req, res) => res.render("new"));
app.post("/products", async (req, res) => {
  await Product.create({ name: req.body.name, price: req.body.price, description: req.body.description });
  res.redirect("/products");
});
app.get("/products/:id", async (req, res) => {
  const product = await Product.findById(req.params.id).catch(() => null);
  if (!product) return res.status(404).send("Product not found");
  res.render("show", { product });
});
app.get("/products/:id/edit", async (req, res) => {
  const product = await Product.findById(req.params.id).catch(() => null);
  if (!product) return res.status(404).send("Product not found");
  res.render("edit", { product });
});
app.put("/products/:id", async (req, res) => {
  const { name, price, description } = req.body;
  await Product.findByIdAndUpdate(req.params.id, { name, price, description }, { runValidators: true });
  res.redirect("/products/" + req.params.id);
});
app.delete("/products/:id", async (req, res) => {
  await Product.findByIdAndDelete(req.params.id);
  res.redirect("/products");
});

app.listen(process.env.PORT || 3000, () => console.log("Running on http://localhost:3000"));
