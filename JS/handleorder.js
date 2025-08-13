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
  const order = {
    product,
    quantity,
    email,
    date: new Date().toLocaleString()
  };

  let orders = JSON.parse(localStorage.getItem('orders')) || [];
  orders.push(order);
  localStorage.setItem('orders', JSON.stringify(orders));

  alert("Order placed successfully!");
  document.getElementById('product').value = "Hot Latte";
  document.getElementById('quantity').value = "1";
}