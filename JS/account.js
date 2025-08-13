// ========== Account Page ==========
function loadAccountPage() {
  const accountEmail = document.getElementById('accountEmail');
  const deleteBtn = document.getElementById('deleteAccountBtn');

  if (accountEmail && deleteBtn) {
    const email = localStorage.getItem('userEmail') || 'Not logged in';
    accountEmail.textContent = email;

    deleteBtn.addEventListener('click', () => {
      const confirmDelete = confirm("Are you sure you want to delete your account? This will log you out.");
      if (confirmDelete) {
        localStorage.removeItem('userEmail');
        localStorage.removeItem('loggedIn');
        alert("Account deleted successfully.");
        window.location.href = "login.html";
      }
    });
  }
}

// Call when account.html is open
if (window.location.pathname.includes("account.html")) {
  window.addEventListener("load", loadAccountPage);
}