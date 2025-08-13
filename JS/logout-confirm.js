function logout() {
  localStorage.removeItem('loggedIn');
  localStorage.removeItem('userEmail');
  alert("You have been logged out.");
  window.location.href = "login.html";
}