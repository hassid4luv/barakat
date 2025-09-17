// JS for signup validation
// signup.js
document.addEventListener('DOMContentLoaded', () => {
  const form = document.getElementById('signupForm');
  if (!form) return;

  form.addEventListener('submit', e => {
    e.preventDefault();
    const name = document.getElementById('sName').value.trim();
    const email = document.getElementById('sEmail').value.trim().toLowerCase();
    const password = document.getElementById('sPassword').value;

    if (!name || !email || !password) { alert('Please fill all fields.'); return; }

    const users = JSON.parse(localStorage.getItem('users') || '[]');
    if (users.find(u => u.email === email)) { alert('Email already registered.'); return; }

    const user = { name, email, password, role: 'student' };
    users.push(user);
    localStorage.setItem('users', JSON.stringify(users));
    // auto-login
    localStorage.setItem('loggedInUser', JSON.stringify({ name, email, role: 'student' }));
    window.location.href = 'student.html';
  });
});
