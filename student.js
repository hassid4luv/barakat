// JS for student dashboard
// student.js
document.addEventListener('DOMContentLoaded', () => {
  const user = JSON.parse(localStorage.getItem('loggedInUser') || 'null');
  if (!user || user.role !== 'student') {
    window.location.href = 'login.html';
    return;
  }

  document.getElementById('studentName').textContent = user.name;
  document.getElementById('profileName').textContent = user.name;
  document.getElementById('profileEmail').textContent = user.email;

  // load student's applications
  const apps = JSON.parse(localStorage.getItem('applications') || '[]');
  const myApps = apps.filter(a => a.email.toLowerCase() === user.email.toLowerCase());
  const tbody = document.querySelector('#studentCourses tbody');
  tbody.innerHTML = myApps.length ? myApps.map(a => `<tr><td>${a.course}</td><td>${a.date}</td></tr>`).join('') : `<tr><td colspan="2">No registered courses</td></tr>`;

  // password update
  const passForm = document.getElementById('passwordForm');
  passForm.addEventListener('submit', e => {
    e.preventDefault();
    const newPass = document.getElementById('newPassword').value.trim();
    if (newPass.length < 4) { alert('Password must be at least 4 characters.'); return; }
    const users = JSON.parse(localStorage.getItem('users') || '[]');
    const idx = users.findIndex(u => u.email.toLowerCase() === user.email.toLowerCase());
    if (idx > -1) {
      users[idx].password = newPass;
      localStorage.setItem('users', JSON.stringify(users));
      // update session stored
      user.password = newPass;
      localStorage.setItem('loggedInUser', JSON.stringify(user));
      document.getElementById('passwordMsg').textContent = 'Password updated';
      document.getElementById('newPassword').value = '';
    } else {
      alert('User not found in records.');
    }
  });

  // logout
  document.getElementById('studentLogout').addEventListener('click', () => {
    localStorage.removeItem('loggedInUser');
    localStorage.removeItem('rememberMe');
    window.location.href = 'login.html';
  });
});
