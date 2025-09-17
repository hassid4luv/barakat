// JS for login validation
// login.js
document.addEventListener('DOMContentLoaded', () => {
  const form = document.getElementById('loginForm');
  if (!form) return;

  form.addEventListener('submit', e => {
    e.preventDefault();
    const email = document.getElementById('loginEmail').value.trim().toLowerCase();
    const password = document.getElementById('loginPassword').value;
    const remember = document.getElementById('rememberMe')?.checked;

    // Default admin
    if (email === 'admin@tastybee.com' && password === 'admin123') {
      const admin = { name: 'Admin', email, role: 'admin' };
      localStorage.setItem('loggedInUser', JSON.stringify(admin));
      if (remember) localStorage.setItem('rememberMe', 'true');
      window.location.href = 'admin.html';
      return;
    }

    const users = JSON.parse(localStorage.getItem('users') || '[]');
    const found = users.find(u => u.email === email && u.password === password);
    if (found) {
      const session = { name: found.name, email: found.email, role: 'student' };
      localStorage.setItem('loggedInUser', JSON.stringify(session));
      if (remember) localStorage.setItem('rememberMe', 'true');
      window.location.href = 'student.html';
    } else {
      alert('Invalid email or password.');
    }
  });
});
