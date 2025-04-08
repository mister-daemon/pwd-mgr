document.addEventListener('DOMContentLoaded', () => {
    const unlockScreen = document.getElementById('unlock-screen');
    const manager = document.getElementById('manager');
    const masterPasswordInput = document.getElementById('master-password');
    const unlockButton = document.getElementById('unlock');
    const errorMessage = document.getElementById('error-message');

    document.getElementById('cards-form').addEventListener('submit', saveCard);
    document.getElementById('identity-form').addEventListener('submit', saveIdentity);
    document.getElementById('notes-form').addEventListener('submit', saveNote);
    document.getElementById('ssh-form').addEventListener('submit', saveSSHKey);

// Unlock the manager
unlockButton.addEventListener('click', () => {
    const masterPassword = masterPasswordInput.value;
    if (masterPassword === "qqq") { // Replace with secure hash in production
    unlockScreen.classList.add('hidden');
    manager.classList.remove('hidden');
    } else {
    errorMessage.textContent = "Incorrect master password.";
    }
});

// Tab switching
document.querySelectorAll('.tab-button').forEach(button => {
    button.addEventListener('click', () => {
    document.querySelectorAll('.tab-button').forEach(btn => btn.classList.remove('active'));
    document.querySelectorAll('.tab-content').forEach(content => content.classList.remove('active'));

    button.classList.add('active');
    document.getElementById(button.dataset.tab).classList.add('active');
    });
});

// Save login
document.getElementById('save-login').addEventListener('click', (event) => {
    event.preventDefault(); // Prevent default form submission

    const website = document.getElementById('login-website').value;
    const username = document.getElementById('login-username').value;
    const password = document.getElementById('login-password').value;
    const expiry = parseInt(document.getElementById('login-expiry').value);

    if (website && username && password && expiry) {
    chrome.storage.sync.get(['logins'], (result) => {
        const logins = result.logins || [];
        logins.push({ website, username, password, expiry: Date.now() + expiry * 60000 });
        chrome.storage.sync.set({ logins }, () => {
        loadLogins();
        });
    });
        // Clear the input fields after saving
        document.getElementById('login-website').value = '';
        document.getElementById('login-username').value = '';
        document.getElementById('login-password').value = '';
    }
});

// Load logins
function loadLogins() {
    chrome.storage.sync.get(['logins'], (result) => {
    const loginList = document.getElementById('login-list');
    loginList.innerHTML = '';
    result.logins?.forEach((login, index) => {
        const loginDiv = document.createElement('div');
        loginDiv.innerHTML = `
        <strong>${login.website}</strong><br>
        Username: ${login.username}<br>
        Password: ${login.password}<br>
        Expires in: ${Math.ceil((login.expiry - Date.now()) / 60000)} minutes
        <button onclick="deleteLogin(${index})">Delete</button>
        `;
        loginList.appendChild(loginDiv);
    });
    });
}

// Delete login
window.deleteLogin = (index) => {
    chrome.storage.sync.get(['logins'], (result) => {
    const logins = result.logins;
    logins.splice(index, 1);
    chrome.storage.sync.set({ logins }, () => {
        loadLogins();
    });
    });
};

// Check for expired logins
setInterval(() => {
    chrome.storage.sync.get(['logins'], (result) => {
    const logins = result.logins?.filter(login => login.expiry > Date.now());
    chrome.storage.sync.set({ logins }, () => {
        loadLogins();
    });
    });
}, 60000); // Check every minute
});

function saveCard(event) {
    event.preventDefault(); // Prevent default form submission

    const cardNumber = document.getElementById('card-number').value;
    const cardExpiry = document.getElementById('card-expiry').value;
    const cardCVV = document.getElementById('card-cvv').value;
    if (cardNumber && cardExpiry && cardCVV) {
        chrome.storage.sync.get(['cards'], (result) => {
            const cards = result.cards || [];
            cards.push({ cardNumber, cardExpiry, cardCVV });
            chrome.storage.sync.set({ cards }, () => {
                console.log('Card saved:', { cardNumber, cardExpiry, cardCVV });
                // Clear the input fields after saving
                document.getElementById('card-number').value = '';
                document.getElementById('card-expiry').value = '';
                document.getElementById('card-cvv').value = '';
            });
        });
    }
}

function saveIdentity(event) {
    event.preventDefault(); // Prevent default form submission

    const fullName = document.getElementById('full-name').value;
    const email = document.getElementById('email').value;
    const phone = document.getElementById('phone').value;
    if (fullName && email && phone) {
        chrome.storage.sync.get(['identities'], (result) => {
            const identities = result.identities || [];
            identities.push({ fullName, email, phone });
            chrome.storage.sync.set({ identities }, () => {
                console.log('Identity saved:', { fullName, email, phone });
                // Clear the input fields after saving
                document.getElementById('full-name').value = '';
                document.getElementById('email').value = '';
                document.getElementById('phone').value = '';
            });
        });
    }
}

function saveNote(event) {
    event.preventDefault(); // Prevent default form submission

    const noteTitle = document.getElementById('note-title').value;
    const noteContent = document.getElementById('note-content').value;
    if (noteTitle && noteContent) {
        chrome.storage.sync.get(['notes'], (result) => {
            const notes = result.notes || [];
            notes.push({ noteTitle, noteContent });
            chrome.storage.sync.set({ notes }, () => {
                console.log('Note saved:', { noteTitle, noteContent });
                // Clear the input fields after saving
                document.getElementById('note-title').value = '';
                document.getElementById('note-content').value = '';
            });
        });
    }
}

function saveSSHKey(event) {
    event.preventDefault(); // Prevent default form submission

    const sshKeyTitle = document.getElementById('ssh-key-title').value;
    const sshKey = document.getElementById('ssh-key').value;
    if (sshKeyTitle && sshKey) {
        chrome.storage.sync.get(['sshKeys'], (result) => {
            const sshKeys = result.sshKeys || [];
            sshKeys.push({ sshKeyTitle, sshKey });
            chrome.storage.sync.set({ sshKeys }, () => {
                console.log('SSH Key saved:', { sshKeyTitle, sshKey });
                // Clear the input fields after saving
                document.getElementById('ssh-key-title').value = '';
                document.getElementById('ssh-key').value = '';
            });
        });
    }
}
