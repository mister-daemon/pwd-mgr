function signIn() {
    const email = document.getElementById('email-input').value;
    const password = document.getElementById('password-input').value;

    // Retrieve credentials from localStorage
    const storedEmail = localStorage.getItem('userEmail');
    const storedPassword = localStorage.getItem('userPassword');

    // Check if the input matches the dummy credentials
    if (email === 'nvofficial@gmail.com' && password === 'ninja') {
        window.location.href = '../vault/vault.html';
    }
    // Check if the input matches the stored credentials
    else if (email === storedEmail && password === storedPassword) {
        window.location.href = '../vault/vault.html';
    } else {
        console.log("Invalid credentials");
    }
}





function signUp() {
    const newEmail = document.getElementById('new-email').value;
    const newPassword = document.getElementById('new-password').value;

    // Save the new user credentials to localStorage
    localStorage.setItem('userEmail', newEmail);
    localStorage.setItem('userPassword', newPassword);

    // Save the new user (for demo purposes, we'll just log it)
    console.log('New User:', newEmail, newPassword);
    alert('Sign up successful! Please sign in.');

    // Redirect to signin.html
    window.location.href = 'signin.html';
}