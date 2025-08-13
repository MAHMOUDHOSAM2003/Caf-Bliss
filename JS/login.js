// Login page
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