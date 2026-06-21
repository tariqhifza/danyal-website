// Login Function
document.getElementById('loginForm').addEventListener('submit', function(e) {
  e.preventDefault();
  const password = document.getElementById('password').value;
  if (password === 'dani1221') {
    document.getElementById('login').classList.add('hidden');
    document.getElementById('products').classList.remove('hidden');
  } else {
    alert('Incorrect password!');
  }
});

// Admin Login Function
document.getElementById('adminLogin').addEventListener('submit', function(e) {
  e.preventDefault();
  const password = document.getElementById('adminPassword').value;
  if (password === 'danyal1221') {
    document.getElementById('adminTable').classList.remove('hidden');
  } else {
    alert('Incorrect admin password!');
  }
});

// Generate Random Price
function getRandomPrice() {
  const prices = [1000, 2500, 3000, 4500, 6000, 7500, 9000, 10000];
  return prices[Math.floor(Math.random() * prices.length)];
}

// Display Products
const products = [
  "Other Country Passport",
  "Guns",
  "Drugs",
  "Flipper Zero (Hacking Device)",
  "Zero Mode Phone",
  "Custom Hacking Tools"
];

const productList = document.getElementById('productList');
products.forEach(product => {
  const productDiv = document.createElement('div');
  productDiv.className = 'product';
  productDiv.innerHTML = `
    <h3>${product}</h3>
    <p><strong>Price:</strong> $${getRandomPrice()}</p>
    <p><strong>Description:</strong> High-quality product for your needs.</p>
  `;
  productList.appendChild(productDiv);
});

// Log Visitor and Order
const adminData = document.getElementById('adminData');
const visitors = [];
const orders = [];

function logVisitor() {
  const visitor = {
    name: 'Visitor',
    date: new Date().toLocaleString()
  };
  visitors.push(visitor);
}

function logOrder(product, price) {
  const order = {
    product: product,
    price: price,
    date: new Date().toLocaleString()
  };
  orders.push(order);
}

// Add Visitor and Order to Admin Table
setInterval(() => {
  logVisitor();
  logOrder(products[Math.floor(Math.random() * products.length)], getRandomPrice());
  const tbody = document.createElement('tr');
  tbody.innerHTML = `
    <td>${products[Math.floor(Math.random() * products.length)]}</td>
    <td>$${getRandomPrice()}</td>
    <td>Visitor</td>
    <td>${new Date().toLocaleString()}</td>
  `;
  adminData.appendChild(tbody);
}, 5000);