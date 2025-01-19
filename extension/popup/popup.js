//functionality of popup.html 

//temp email generation
async function generateTemporaryEmail() {
    const response = await fetch('https://api.10minutemail.net/address', {
        method: 'GET'
    });
    const data = await response.json();
    document.getElementById('temp-email').textContent = data.email;
}
document.getElementById('generate-email').addEventListener('click', generateTemporaryEmail);
