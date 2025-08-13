const modeToggle = document.getElementById('modeToggle');
modeToggle?.addEventListener('click', () => {
  document.body.classList.toggle('dark-mode');
  const theme = document.body.classList.contains('dark-mode') ? 'dark' : 'light';
  localStorage.setItem('theme', theme);
});

window.addEventListener('load', () => {
  const savedTheme = localStorage.getItem('theme');
  if (savedTheme === 'dark') {
    document.body.classList.add('dark-mode');
  }
});

// ========== تسجيل الدخول ==========
function saveLogin(email) {
  localStorage.setItem('loggedIn', 'true');
  localStorage.setItem('userEmail', email);
}

function handleLogin(event) {
  event.preventDefault();
  const email = document.getElementById("email").value;
  const password = document.getElementById("password").value;
  if (email && password) {
    saveLogin(email);
    alert("Login successful!");
    window.location.href = "dashboard.html";
  }
}

function handleSignup(event) {
  event.preventDefault();
  const email = document.getElementById("signupEmail").value;
  const password = document.getElementById("signupPassword").value;
  if (email && password) {
    alert("Account created successfully!");
    window.location.href = "login.html";
  }
}

// ========== نسيان كلمة المرور ==========
function handleReset(event) {
  event.preventDefault();
  alert("Password reset instructions sent to your email.");
  window.location.href = "login.html";
}

// ========== الطلب ==========
function handleOrder(e) {
  e.preventDefault();
  const loggedIn = localStorage.getItem('loggedIn');
  if (!loggedIn) {
    alert("You must be logged in to place an order.");
    window.location.href = "login.html";
    return;
  }

  const product = document.getElementById('product').value;
  const quantity = parseInt(document.getElementById('quantity').value);
  const email = localStorage.getItem('userEmail');
  const order = { product, quantity, email, date: new Date().toLocaleString() };

  let orders = JSON.parse(localStorage.getItem('orders')) || [];
  orders.push(order);
  localStorage.setItem('orders', JSON.stringify(orders));

  alert("Order placed successfully!");
  document.getElementById('product').value = "Hot Latte";
  document.getElementById('quantity').value = "1";
}

// ========== تسجيل الخروج ==========
function confirmLogout() {
  window.location.href = "logout-confirm.html";
}

function logout() {
  localStorage.removeItem('loggedIn');
  localStorage.removeItem('userEmail');
  alert("You have been logged out.");
  window.location.href = "login.html";
}