function login() {
const user = document.getElementById('username').value;
const pass = document.getElementById('password').value;


if (user === 'admin' && pass === '123') {
window.location.href = 'dashboard.html';
} else {
document.getElementById('info').innerText = 'Login gagal!';
}
}


function logout() {
window.location.href = 'login.html';
}
