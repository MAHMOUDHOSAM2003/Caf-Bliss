function loadDashboard() {
  const email = localStorage.getItem('userEmail') || 'Guest';
  const emailSpan = document.getElementById('userEmail');
  const orderList = document.getElementById('orderList');

  if (emailSpan && orderList) {
    emailSpan.textContent = email;

    const orders = JSON.parse(localStorage.getItem('orders')) || [];
    const userOrders = orders.filter(o => o.email === email);

    if (userOrders.length === 0) {
      orderList.innerHTML = "<li class='list-group-item'>No orders yet.</li>";
    } else {
      orderList.innerHTML = "";
      userOrders.forEach(order => {
        const li = document.createElement("li");
        li.className = "list-group-item";
        li.innerText = `${order.product} ×${order.quantity} – ${order.date}`;
        orderList.appendChild(li);
      });
    }
  }
}

if (window.location.pathname.includes("dashboard.html")) {
  window.addEventListener("load", loadDashboard);
}