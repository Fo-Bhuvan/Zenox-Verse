// WhatsApp number (change to your café's number)
const whatsappNumber = "919876543210";

// Menu data
const menuItems = [
  { name: "Espresso", price: 120 },
  { name: "Cappuccino", price: 150 },
  { name: "Latte", price: 160 },
  { name: "Mocha", price: 180 },
  { name: "Blueberry Muffin", price: 90 },
  { name: "Chocolate Cake", price: 200 }
];

// Cart
let cart = [];

// Inject menu items into HTML
const menuGrid = document.getElementById("menuGrid");
menuItems.forEach((item, index) => {
  const div = document.createElement("div");
  div.classList.add("menu-item");
  div.innerHTML = `
    <h3>${item.name}</h3>
    <p>₹${item.price}</p>
    <button class="add-btn" onclick="addToCart(${index})">Add to Cart</button>
  `;
  menuGrid.appendChild(div);
});

// Add to cart
function addToCart(index) {
  cart.push(menuItems[index]);
  alert(`${menuItems[index].name} added to cart!`);
}

// Open WhatsApp with order
function openWhatsApp() {
  if (cart.length === 0) {
    alert("Your cart is empty! Please add items.");
    return;
  }
  let order = "Hello, I would like to order:\n";
  cart.forEach((item, i) => {
    order += `${i + 1}. ${item.name} - ₹${item.price}\n`;
  });
  const url = `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(order)}`;
  window.open(url, "_blank");
}
