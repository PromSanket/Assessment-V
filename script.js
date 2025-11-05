// Tables
const tables = [1, 2, 3, 4, 5];
let selectedTable = null;

// Menu Items
const menu = [
  { id: 1, name: "Margherita Pizza", price: 250 },
  { id: 2, name: "Pasta Alfredo", price: 200 },
  { id: 3, name: "Paneer Tikka", price: 180 },
  { id: 4, name: "Veg Burger", price: 120 },
  { id: 5, name: "French Fries", price: 100 },
  { id: 6, name: "Cold Coffee", price: 90 },
];

let order = [];

// Elements
const tableList = document.getElementById("table-list");
const selectedTableText = document.getElementById("selected-table");
const menuList = document.getElementById("menu-list");
const orderList = document.getElementById("order-list");
const totalItems = document.getElementById("total-items");
const subtotalText = document.getElementById("subtotal");
const taxText = document.getElementById("tax");
const finalTotalText = document.getElementById("final-total");
const tipInput = document.getElementById("tip-input");

//  table booking
tables.forEach(table => {
  const btn = document.createElement("button");
  btn.textContent = `Table ${table}`;
  btn.addEventListener("click", () => selectTable(table, btn));
  tableList.appendChild(btn);
});

function selectTable(table, btn) {
  selectedTable = table;
  document.querySelectorAll("#table-list button").forEach(b => b.classList.remove("selected"));
  btn.classList.add("selected");
  selectedTableText.textContent = `Selected Table: ${table}`;
  renderMenu();
}

// display menu
function renderMenu() {
  menuList.innerHTML = "";
  menu.forEach(item => {
    const div = document.createElement("div");
    div.classList.add("menu-item");
    div.innerHTML = `
      <h3>${item.name}</h3>
      <p>Price: ₹${item.price}</p>
      <button>Add to Order</button>
    `;
    div.querySelector("button").addEventListener("click", () => addToOrder(item));
    menuList.appendChild(div);
  });
}

// order cart management
function addToOrder(item) {
  if (!selectedTable) {
    alert("Please select a table before adding items!");
    return;
  }

  order.push(item);
  updateOrder();
}

function removeFromOrder(index) {
  order.splice(index, 1);
  console.log(updateOrder);
  updateOrder();
}

function updateOrder() {
  orderList.innerHTML = "";
  order.forEach((item, index) => {
    const li = document.createElement("li");
    li.innerHTML = `
      ${item.name} - ₹${item.price}
      <button onclick="removeFromOrder(${index})">Remove</button>
    `;
    orderList.appendChild(li);
  });

  // Update totals
  totalItems.textContent = order.length;
  const subtotal = order.reduce((sum, item) => sum + item.price, 0);
  const tax = subtotal * 0.05;
  // --- Correct Tip Calculation ---
  const tipPercent = parseFloat(tipInput.value) || 0;
  const tipDecimal = tipPercent / 100;         // Convert % to decimal
  const tipAmount = (subtotal + tax) * tipDecimal; // Calculate on total bill

  const finalTotal = subtotal + tax + tipAmount;

  subtotalText.textContent = subtotal.toFixed(2);
  taxText.textContent = tax.toFixed(2);
  finalTotalText.textContent = finalTotal.toFixed(2);
}

// tip calculation on input
tipInput.addEventListener("input", updateOrder);