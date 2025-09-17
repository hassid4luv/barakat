// JS to load navbar/footer
// load.js
document.addEventListener('DOMContentLoaded', () => {
  Promise.all([
    fetch('navbar.html').then(r => r.ok ? r.text() : ''),
    fetch('footer.html').then(r => r.ok ? r.text() : '')
  ]).then(([navHtml, footerHtml]) => {
    if (navHtml) document.getElementById('navbar').innerHTML = navHtml;
    if (footerHtml) document.getElementById('footer').innerHTML = footerHtml;

    setupNav();
    updateNavAuthState();
    hideApplyIfLoggedIn();
    highlightActive();
  }).catch(err => console.error('Failed to load components', err));
});

function setupNav(){
  const toggle = document.getElementById('menu-toggle');
  const navLinks = document.getElementById('nav-links');
  if (toggle && navLinks){
    toggle.addEventListener('click', () => navLinks.classList.toggle('show'));
    navLinks.addEventListener('click', e => {
      if (e.target.tagName === 'A') navLinks.classList.remove('show');
    });
  }
}

function updateNavAuthState(){
  const user = JSON.parse(localStorage.getItem('loggedInUser') || 'null');
  const navLogin = document.getElementById('nav-login');
  const navSignup = document.getElementById('nav-signup');
  const navDashboard = document.getElementById('nav-dashboard');
  const navLogout = document.getElementById('nav-logout');

  if (!navLogin) return;
  if (user){
    if (navLogin) navLogin.style.display = 'none';
    if (navSignup) navSignup.style.display = 'none';

    if (navDashboard){
      navDashboard.style.display = 'inline-block';
      navDashboard.href = user.role === 'admin' ? 'admin.html' : 'student.html';
      navDashboard.textContent = user.name ? `Hi, ${user.name}` : 'Dashboard';
    }
    if (navLogout){
      navLogout.style.display = 'inline-block';
      navLogout.addEventListener('click', (e) => {
        e.preventDefault();
        localStorage.removeItem('loggedInUser');
        localStorage.removeItem('rememberMe');
        window.location.href = 'login.html';
      });
    }
  } else {
    if (navLogin) navLogin.style.display = '';
    if (navSignup) navSignup.style.display = '';
    if (navDashboard) navDashboard.style.display = 'none';
    if (navLogout) navLogout.style.display = 'none';
  }
}

function hideApplyIfLoggedIn(){
  const user = JSON.parse(localStorage.getItem('loggedInUser') || 'null');
  const apply = document.querySelector('.apply-now');
  if (user && apply) apply.style.display = 'none';
}

function highlightActive(){
  const links = document.querySelectorAll('.nav-links a');
  const current = window.location.pathname.split('/').pop() || 'index.html';
  links.forEach(a => {
    if (a.getAttribute('href') === current) a.classList.add('active');
  });
}
