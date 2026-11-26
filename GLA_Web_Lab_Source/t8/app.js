const express = require("express");
const path = require("path");
const app = express();

app.set("view engine", "ejs");                       // template engine
app.set("views", path.join(__dirname, "views"));
app.use(express.urlencoded({ extended: true }));     // parse form data (POST)
app.use(express.static(path.join(__dirname, "public")));

const students = [{ name: "Aman", course: "B.Tech CSE" }, { name: "Riya", course: "BCA" }];
const messages = [];

app.get("/", (req, res) => res.render("index", { title: "Home" }));                       // 1 GET
app.get("/about", (req, res) => res.render("about", { title: "About" }));                 // 2 GET
app.get("/contact", (req, res) => res.render("contact", { title: "Contact" }));           // 3 GET
app.post("/contact", (req, res) => {                                                      // 4 POST
  messages.push(req.body);
  res.render("thanks", { title: "Thank you", name: req.body.name });
});
app.get("/students", (req, res) => res.render("students", { title: "Students", students })); // 5 GET
app.post("/students", (req, res) => {                                                     // 6 POST
  students.push({ name: req.body.name, course: req.body.course });
  res.redirect("/students");
});
app.get("/messages", (req, res) => res.render("messages", { title: "Messages", messages })); // 7 GET

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log("Server running on http://localhost:" + PORT));
