// JS for admin dashboard
// admin.js
let currentApplications = [];
let currentMessages = [];

document.addEventListener('DOMContentLoaded', () => {
  const session = JSON.parse(localStorage.getItem('loggedInUser') || 'null');
  if (!session || session.role !== 'admin') {
    alert('Access denied. Admin only.');
    window.location.href = 'login.html';
    return;
  }
  loadApplications();
  loadMessages();
  loadUsers();
});

// Tabs
function openTab(evt, tabId) {
  document.querySelectorAll('.tab-btn').forEach(b => b.classList.remove('active'));
  document.querySelectorAll('.tab-content').forEach(c => c.classList.remove('active'));
  evt.currentTarget.classList.add('active');
  document.getElementById(tabId).classList.add('active');
}

// Applications
function loadApplications(){
  const apps = JSON.parse(localStorage.getItem('applications') || '[]');
  currentApplications = apps.slice();
  renderApplications(currentApplications);
}
function renderApplications(arr){
  const tbody = document.querySelector('#applicationsTable tbody');
  if (!arr.length) { tbody.innerHTML = '<tr><td colspan="5" style="text-align:center">No applications</td></tr>'; return; }
  tbody.innerHTML = arr.map((a,i) => `
    <tr>
      <td>${a.name}</td>
      <td>${a.email}</td>
      <td>${a.course}</td>
      <td>${a.date}</td>
      <td>
        <button class="btn small" onclick="editApplication(${i})">Edit</button>
        <button class="btn danger small" onclick="deleteApplication(${i})">Delete</button>
      </td>
    </tr>
  `).join('');
}
function deleteApplication(index){
  if (!confirm('Delete this application?')) return;
  const item = currentApplications[index];
  let apps = JSON.parse(localStorage.getItem('applications') || '[]');
  apps = apps.filter(a => !(a.name === item.name && a.email === item.email && a.course === item.course && a.date === item.date));
  localStorage.setItem('applications', JSON.stringify(apps));
  loadApplications();
}
function editApplication(index){
  const item = currentApplications[index];
  const name = prompt('Name:', item.name);
  if (name === null) return;
  const email = prompt('Email:', item.email);
  if (email === null) return;
  const course = prompt('Course:', item.course);
  if (course === null) return;
  let apps = JSON.parse(localStorage.getItem('applications') || '[]');
  const idx = apps.findIndex(a => a.name === item.name && a.email === item.email && a.course === item.course && a.date === item.date);
  if (idx > -1){
    apps[idx].name = name;
    apps[idx].email = email;
    apps[idx].course = course;
    localStorage.setItem('applications', JSON.stringify(apps));
    loadApplications();
  } else alert('Entry not found.');
}

// Messages
function loadMessages(){
  const msgs = JSON.parse(localStorage.getItem('contacts') || '[]');
  currentMessages = msgs.slice();
  renderMessages(currentMessages);
}
function renderMessages(arr){
  const tbody = document.querySelector('#messagesTable tbody');
  if (!arr.length) { tbody.innerHTML = '<tr><td colspan="5" style="text-align:center">No messages</td></tr>'; return; }
  tbody.innerHTML = arr.map((m,i) => `
    <tr>
      <td>${m.name}</td>
      <td>${m.email}</td>
      <td>${m.message}</td>
      <td>${m.date}</td>
      <td>
        <button class="btn small" onclick="editMessage(${i})">Edit</button>
        <button class="btn danger small" onclick="deleteMessage(${i})">Delete</button>
      </td>
    </tr>
  `).join('');
}
function deleteMessage(index){
  if (!confirm('Delete this message?')) return;
  const item = currentMessages[index];
  let msgs = JSON.parse(localStorage.getItem('contacts') || '[]');
  msgs = msgs.filter(m => !(m.name === item.name && m.email === item.email && m.message === item.message && m.date === item.date));
  localStorage.setItem('contacts', JSON.stringify(msgs));
  loadMessages();
}
function editMessage(index){
  const item = currentMessages[index];
  const name = prompt('Name:', item.name);
  if (name === null) return;
  const email = prompt('Email:', item.email);
  if (email === null) return;
  const message = prompt('Message:', item.message);
  if (message === null) return;
  let msgs = JSON.parse(localStorage.getItem('contacts') || '[]');
  const idx = msgs.findIndex(m => m.name === item.name && m.email === item.email && m.message === item.message && m.date === item.date);
  if (idx > -1){
    msgs[idx].name = name;
    msgs[idx].email = email;
    msgs[idx].message = message;
    localStorage.setItem('contacts', JSON.stringify(msgs));
    loadMessages();
  } else alert('Entry not found.');
}

// Users
function loadUsers(){
  const users = JSON.parse(localStorage.getItem('users') || '[]');
  const tbody = document.querySelector('#usersTable tbody');
  if (!users.length) { tbody.innerHTML = '<tr><td colspan="3" style="text-align:center">No users</td></tr>'; return; }
  tbody.innerHTML = users.map((u,i) => `
    <tr>
      <td>${u.name}</td>
      <td>${u.email}</td>
      <td><button class="btn danger small" onclick="deleteUser(${i})">Delete</button></td>
    </tr>
  `).join('');
}
function deleteUser(index){
  if (!confirm('Delete this user?')) return;
  const users = JSON.parse(localStorage.getItem('users') || '[]');
  users.splice(index,1);
  localStorage.setItem('users', JSON.stringify(users));
  loadUsers();
}

// Filters
function filterApplications(){
  const from = document.getElementById('appFromDate').value;
  const to = document.getElementById('appToDate').value;
  const apps = JSON.parse(localStorage.getItem('applications') || '[]');
  const filtered = apps.filter(a => {
    const d = new Date(a.date);
    return (!from || d >= new Date(from)) && (!to || d <= new Date(to));
  });
  currentApplications = filtered;
  renderApplications(filtered);
}
function resetApplications(){ document.getElementById('appFromDate').value=''; document.getElementById('appToDate').value=''; loadApplications(); }

function filterMessages(){
  const from = document.getElementById('msgFromDate').value;
  const to = document.getElementById('msgToDate').value;
  const msgs = JSON.parse(localStorage.getItem('contacts') || '[]');
  const filtered = msgs.filter(m => {
    const d = new Date(m.date);
    return (!from || d >= new Date(from)) && (!to || d <= new Date(to));
  });
  currentMessages = filtered;
  renderMessages(filtered);
}
function resetMessages(){ document.getElementById('msgFromDate').value=''; document.getElementById('msgToDate').value=''; loadMessages(); }

// CSV Export
function escapeCSV(val){ if (val === null || val === undefined) return ''; return (`${val}`).replace(/"/g,'""').replace(/[\n\r]+/g,' '); }
function exportCSV(type){
  let rows = [];
  if (type === 'applications') rows = currentApplications.length ? currentApplications : JSON.parse(localStorage.getItem('applications') || '[]');
  if (type === 'contacts') rows = currentMessages.length ? currentMessages : JSON.parse(localStorage.getItem('contacts') || '[]');
  if (type === 'users') rows = JSON.parse(localStorage.getItem('users') || '[]');

  if (!rows.length) { alert('No data to export.'); return; }

  let csv = '';
  if (type === 'applications') {
    csv += 'Name,Email,Course,Date\n';
    rows.forEach(r => csv += `"${escapeCSV(r.name)}","${escapeCSV(r.email)}","${escapeCSV(r.course)}","${escapeCSV(r.date)}"\n`);
  } else if (type === 'contacts') {
    csv += 'Name,Email,Message,Date\n';
    rows.forEach(r => csv += `"${escapeCSV(r.name)}","${escapeCSV(r.email)}","${escapeCSV(r.message)}","${escapeCSV(r.date)}"\n`);
  } else if (type === 'users') {
    csv += 'Name,Email\n';
    rows.forEach(r => csv += `"${escapeCSV(r.name)}","${escapeCSV(r.email)}"\n`);
  }

  const blob = new Blob([csv], { type: 'text/csv' });
  const link = document.createElement('a');
  link.href = URL.createObjectURL(blob);
  link.download = `${type}.csv`;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
}

// Export All (ZIP)
async function exportAllData(){
  if (!window.JSZip) { alert('JSZip not loaded.'); return; }
  const zip = new JSZip();
  const apps = JSON.parse(localStorage.getItem('applications') || '[]');
  const msgs = JSON.parse(localStorage.getItem('contacts') || '[]');
  const users = JSON.parse(localStorage.getItem('users') || '[]');

  let appsCSV = 'Name,Email,Course,Date\n';
  apps.forEach(a => appsCSV += `"${escapeCSV(a.name)}","${escapeCSV(a.email)}","${escapeCSV(a.course)}","${escapeCSV(a.date)}"\n`);
  zip.file('applications.csv', appsCSV);

  let msgsCSV = 'Name,Email,Message,Date\n';
  msgs.forEach(m => msgsCSV += `"${escapeCSV(m.name)}","${escapeCSV(m.email)}","${escapeCSV(m.message)}","${escapeCSV(m.date)}"\n`);
  zip.file('contacts.csv', msgsCSV);

  let usersCSV = 'Name,Email\n';
  users.forEach(u => usersCSV += `"${escapeCSV(u.name)}","${escapeCSV(u.email)}"\n`);
  zip.file('users.csv', usersCSV);

  const content = await zip.generateAsync({ type: 'blob' });
  const link = document.createElement('a');
  link.href = URL.createObjectURL(content);
  link.download = 'tastybee_data.zip';
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
}

// Clear functions
function clearApplications(){ if (confirm('Clear all applications?')) { localStorage.removeItem('applications'); loadApplications(); } }
function clearMessages(){ if (confirm('Clear all messages?')) { localStorage.removeItem('contacts'); loadMessages(); } }
function clearUsers(){ if (confirm('Clear all users?')) { localStorage.removeItem('users'); loadUsers(); } }

// Logout helper (also referenced in admin header)
function logout(){ localStorage.removeItem('loggedInUser'); localStorage.removeItem('rememberMe'); window.location.href = 'login.html'; }
