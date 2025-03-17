function signIn() {
    const email = document.getElementById('email').value;
    const password = document.getElementById('password').value;

// Dummy credentials
if (email === 'ninjavaultofficial@gmail.com' && password === 'ninja') {
    // Redirect to vault.html
    window.location.href = '../vault/vault.html';
}
}

function signUp() {
const newEmail = document.getElementById('new-email').value;
const newPassword = document.getElementById('new-password').value;

// Save the new user (for demo purposes, we'll just log it)
console.log('New User:', newEmail, newPassword);
alert('Sign up successful! Please sign in.');

// Redirect to signin.html
window.location.href = 'signin.html';
}