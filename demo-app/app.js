// Shared helpers for the practice app.

// Pages behind the login call this first. Without a session you go back to the login page.
function requireSignIn() {
  if (sessionStorage.getItem('im-signed-in') !== '1') {
    window.location.replace('index.html');
  }
}

function signOut() {
  sessionStorage.removeItem('im-signed-in');
  window.location.replace('index.html');
}

document.addEventListener('DOMContentLoaded', () => {
  const out = document.querySelector('[data-action="sign-out"]');
  if (out) out.addEventListener('click', signOut);
});

// ---- login page ----
const loginForm = document.querySelector('#login-form');
if (loginForm) {
  loginForm.addEventListener('submit', (event) => {
    event.preventDefault();
    const email = document.querySelector('#email').value.trim();
    const password = document.querySelector('#password').value;
    const error = document.querySelector('#login-error');
    if (!email || !password) {
      error.textContent = 'Enter your email and password.';
      error.hidden = false;
      return;
    }
    sessionStorage.setItem('im-signed-in', '1');
    window.location.href = 'dashboard.html';
  });
}
