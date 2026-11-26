const express = require("express");
const methodOverride = require("method-override");
const path = require("path");
const app = express();

app.set("view engine", "ejs");
app.set("views", path.join(__dirname, "views"));
app.use(express.urlencoded({ extended: true }));
app.use(methodOverride("_method"));                  // lets HTML forms send PUT / DELETE
app.use(express.static(path.join(__dirname, "public")));

let nextId = 4;
let products = [
  { id: 1, name: "Laptop", price: 55000, description: "14-inch, 16GB RAM, 512GB SSD" },
  { id: 2, name: "Headphones", price: 2499, description: "Wireless, noise cancelling" },
  { id: 3, name: "Smart Watch", price: 3999, description: "Heart-rate and sleep tracking" },
];
const find = (id) => products.find((p) => p.id === Number(id));

app.get("/", (req, res) => res.redirect("/products"));
app.get("/products", (req, res) => res.render("index", { products }));                 // READ all
app.get("/products/new", (req, res) => res.render("new"));                             // form
app.post("/products", (req, res) => {                                                  // CREATE
  const { name, price, description } = req.body;
  products.push({ id: nextId++, name, price: Number(price), description });
  res.redirect("/products");
});
app.get("/products/:id", (req, res) => {                                               // READ one
  const product = find(req.params.id);
  if (!product) return res.status(404).send("Product not found");
  res.render("show", { product });
});
app.get("/products/:id/edit", (req, res) => {                                         // edit form
  const product = find(req.params.id);
  if (!product) return res.status(404).send("Product not found");
  res.render("edit", { product });
});
app.put("/products/:id", (req, res) => {                                               // UPDATE
  const product = find(req.params.id);
  if (!product) return res.status(404).send("Product not found");
  const { name, price, description } = req.body;
  Object.assign(product, { name, price: Number(price), description });
  res.redirect("/products/" + product.id);
});
app.delete("/products/:id", (req, res) => {                                            // DELETE
  products = products.filter((p) => p.id !== Number(req.params.id));
  res.redirect("/products");
});

app.listen(process.env.PORT || 3000, () => console.log("Running on http://localhost:3000"));
