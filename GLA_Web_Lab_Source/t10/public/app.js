const list = document.getElementById("list");
const icons = ["💻", "🎧", "⌚", "📱", "📷", "🎮"];

function render(products) {                       // client-side rendering
  list.innerHTML = "";
  products.forEach((p) => {
    const card = document.createElement("div");
    card.className = "box";
    card.innerHTML = `<div class="pic">${icons[p.id % icons.length]}</div>
      <h3></h3><p>₹${p.price}</p><p>⭐ ${p.rating} / 5</p><small>ID: ${p.id}</small>`;
    card.querySelector("h3").textContent = p.name;
    list.append(card);
  });
}
async function load() {
  const res = await fetch("/api/products");
  render(await res.json());
}
document.getElementById("form").addEventListener("submit", async (e) => {
  e.preventDefault();
  const data = Object.fromEntries(new FormData(e.target));
  const res = await fetch("/api/products", {
    method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(data),
  });
  if (res.ok) { e.target.reset(); load(); } else alert("Could not add product");
});
load();
