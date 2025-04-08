document.addEventListener("DOMContentLoaded", () => {
    console.log("Document is ready.");

    const popup = document.getElementById("popup");
    const collapseBtn = document.querySelector(".collapse-btn");
    const sidebar = document.querySelector(".sidebar");
    const menuItems = document.querySelectorAll(".menu li");
    const welcomeSection = document.getElementById("welcome-section");
    const passwordListSection = document.querySelector("#main-content > div:last-child");

    // Collapse/Expand Sidebar
    collapseBtn.addEventListener("click", () => {
        sidebar.classList.toggle("collapsed");
    });

    // Sidebar navigation functionality
    menuItems.forEach(item => {
        item.addEventListener("click", () => {
            // Remove active class from all items
            menuItems.forEach(i => i.classList.remove("active"));
            
            // Add active class to clicked item
            item.classList.add("active");
            
            // Get the section name from the item's text
            const sectionName = item.querySelector("span").textContent.toLowerCase();
            
            // Handle section visibility
            if (sectionName === "dashboard") {
                welcomeSection.style.display = "block";
                passwordListSection.style.display = "none";
            } else {
                welcomeSection.style.display = "none";
                passwordListSection.style.display = "block";
                passwordListSection.querySelector("h2").textContent = `Saved ${sectionName}`;
                
                // Filter and display items based on type
                const filteredItems = savedPasswords.filter(p => 
                    (sectionName === "passwords" && p.type === ITEM_TYPES.LOGIN) ||
                    (sectionName === "payment cards" && p.type === ITEM_TYPES.CARD) ||
                    (sectionName === "secure notes" && p.type === ITEM_TYPES.NOTE)
                );
                
                // Temporarily replace the full list with filtered items
                const originalPasswords = [...savedPasswords];
                savedPasswords = filteredItems;
                displayPasswords();
                savedPasswords = originalPasswords;
            }
        });
    });

}); // Close DOMContentLoaded callback

// Elements
const importSection = document.getElementById("import-passwords-section");
const importButton = document.getElementById("import-passwords");
let fileInput = document.getElementById("csv-file-input"); // Add file input for CSV
const passwordList = document.getElementById("password-list"); // Element to display saved passwords

let savedPasswords = []; // Array to store passwords
// Item type definitions
const ITEM_TYPES = {
LOGIN: 'login',
CARD: 'card',
IDENTITY: 'identity',
NOTE: 'note',
SSH: 'ssh'
};

// Test data for functionality
// savedPasswords.push({ 
//   type: ITEM_TYPES.LOGIN,
//   title: 'Test Website',
//   username: 'testuser',
//   password: 'TestPassword',
//   date: new Date().toLocaleDateString()
// });



importButton.addEventListener("click", () => {
    console.log("Import button clicked.");
    welcomeSection.style.display = "none";
    importSection.style.display = "block";
    // Clear previous file selection
    fileInput.value = '';
    // Show import instructions
    importSection.innerHTML = `
        <h2>Import Passwords</h2>
        <p>Select a CSV file containing your passwords:</p>
        <input type="file" id="csv-file-input" accept=".csv" style="display:none">
        <button onclick="document.getElementById('csv-file-input').click()">
            Select CSV File
        </button>
        <div id="import-status"></div>
    `;
    const newFileInput = document.getElementById('csv-file-input');
    newFileInput.addEventListener('change', handleFileSelect);
    newFileInput.click();
});

// Handle file selection for import
function handleFileSelect(event) {
    console.log("File input changed.");
    const file = event.target.files[0];
    const statusDiv = document.getElementById('import-status');
    
    if (file && file.name.endsWith('.csv')) {
        statusDiv.innerHTML = '<p>Importing passwords...</p>';
        const reader = new FileReader();
        reader.onload = (e) => {
            const contents = e.target.result;
            processCSV(contents);
            statusDiv.innerHTML = '<p>Import completed successfully!</p>';
            setTimeout(() => {
                document.getElementById("welcome-section").style.display = "block";
                document.getElementById("import-passwords-section").style.display = "none";
                document.getElementById("import-passwords-section").innerHTML = '';
            }, 2000);
        };
        reader.onerror = () => {
            statusDiv.innerHTML = '<p>Error reading file. Please try again.</p>';
        };
        reader.readAsText(file);
    } else {
        statusDiv.innerHTML = '<p>Please select a valid .csv file.</p>';
    }
}

fileInput.addEventListener("change", handleFileSelect);

function processCSV(data) {
    console.log("Processing CSV data.");
    const rows = data.split('\n');
    const headers = rows[0].split(',').map(h => h.trim());
    
    for (let i = 1; i < rows.length; i++) {
        if (!rows[i]) continue;
        
        const values = rows[i].split(',');
        const item = {};
        
        headers.forEach((header, index) => {
            if (values[index]) {
                item[header] = values[index].trim().replace(/^"|"$/g, '');
            }
        });

        // Determine item type based on available fields
        if (item.type) {
            saveItem(createItemByType(item));
        } else if (item.card_number) {
            saveItem(createCardItem(item));
        } else if (item.ssh_key) {
            saveItem(createSSHItem(item));
        } else if (item.identity_name) {
            saveItem(createIdentityItem(item));
        } else if (item.notes && !item.username) {
            saveItem(createNoteItem(item));
        } else {
            saveItem(createLoginItem(item));
        }
    }
}

function createItemByType(item) {
    switch(item.type) {
        case 'login': return createLoginItem(item);
        case 'card': return createCardItem(item);
        case 'identity': return createIdentityItem(item);
        case 'note': return createNoteItem(item);
        case 'ssh': return createSSHItem(item);
        default: return createLoginItem(item);
    }
}

function createLoginItem(item) {
    return {
        type: ITEM_TYPES.LOGIN,
        title: item.title || 'Website Login',
        username: item.username || '',
        password: item.password || '',
        url: item.url || '',
        notes: item.notes || '',
        date: new Date().toLocaleDateString()
    };
}

function createCardItem(item) {
    return {
        type: ITEM_TYPES.CARD,
        cardName: item.title || 'Credit Card',
        cardNumber: item.card_number || '',
        expiry: item.card_expiry || '',
        cvv: item.card_cvv || '',
        notes: item.notes || '',
        date: new Date().toLocaleDateString()
    };
}

function createIdentityItem(item) {
    return {
        type: ITEM_TYPES.IDENTITY,
        name: item.identity_name || '',
        address: item.identity_address || '',
        phone: item.identity_phone || '',
        notes: item.notes || '',
        date: new Date().toLocaleDateString()
    };
}

function createNoteItem(item) {
    return {
        type: ITEM_TYPES.NOTE,
        content: item.notes || item.title || '',
        date: new Date().toLocaleDateString()
    };
}

function createSSHItem(item) {
    return {
        type: ITEM_TYPES.SSH,
        host: item.title || 'SSH Server',
        username: item.username || '',
        key: item.ssh_key || '',
        notes: item.notes || '',
        date: new Date().toLocaleDateString()
    };
}

function saveItem(item) {
    savedPasswords.push(item);
    displayPasswords();
    closeModal(document.querySelector('.modal.active'));
}


// Save functions for each item type
window.addLogin = () => {
    const item = {
        type: ITEM_TYPES.LOGIN,
        title: document.getElementById('login-title')?.value || 'Website Login',
        username: document.getElementById('login-username').value,
        password: document.getElementById('login-password').value,
        date: new Date().toLocaleDateString()
    };
    saveItem(item);
};

window.addCard = () => {
    const item = {
        type: ITEM_TYPES.CARD,
        cardName: document.getElementById('card-name').value,
        cardNumber: document.getElementById('card-number').value,
        expiry: document.getElementById('card-expiry').value,
        date: new Date().toLocaleDateString()
    };
    saveItem(item);
};

window.addIdentity = () => {
    const item = {
        type: ITEM_TYPES.IDENTITY,
        name: document.getElementById('identity-name').value,
        email: document.getElementById('identity-email').value,
        date: new Date().toLocaleDateString()
    };
    saveItem(item);
};

window.addNote = () => {
    const item = {
        type: ITEM_TYPES.NOTE,
        content: document.getElementById('note-content').value,
        date: new Date().toLocaleDateString()
    };
    saveItem(item);
};

window.addSSH = () => {
    const item = {
        type: ITEM_TYPES.SSH,
        host: document.getElementById('ssh-host').value,
        username: document.getElementById('ssh-username').value,
        date: new Date().toLocaleDateString()
    };
    saveItem(item);
};

// Update displayPasswords to handle all item types
function displayPasswords() {
    passwordList.innerHTML = '';
    
    savedPasswords.forEach(item => {
        const listItem = document.createElement('li');
        listItem.className = `password-item ${item.type}`;
        
        let content = '';
        switch(item.type) {
            case ITEM_TYPES.LOGIN:
                content = `
                    <div class="password-card login">
                        <div class="card-header">
                            <i class="fas fa-key"></i>
                            <h3>${item.title || 'Login'}</h3>
                            ${item.url ? `<a href="${item.url}" target="_blank" class="url-link">Visit Site</a>` : ''}
                        </div>
                        <div class="card-body">
                            <div class="field">
                                <label>Username:</label>
                                <span>${item.username || 'N/A'}</span>
                            </div>
                            <div class="field password-field">
                                <label>Password:</label>
                                <span class="password-display">••••••••</span>
                                <span class="real-password" style="display:none">${item.password}</span>
                                <button class="show-password" onclick="togglePasswordVisibility(this)">Show</button>
                                <button class="copy-btn" onclick="copyToClipboard('${item.password}')">
                                    <i class="fas fa-copy"></i> Copy
                                </button>
                            </div>
                            ${item.notes ? `<div class="field notes">
                                <label>Notes:</label>
                                <p>${item.notes}</p>
                            </div>` : ''}
                        </div>
                        <div class="card-footer">
                            <span class="date">Saved: ${item.date}</span>
                        </div>
                    </div>
                `;
                break;
            case ITEM_TYPES.CARD:
                content = `
                    <div class="password-card card">
                        <div class="card-header">
                            <i class="fas fa-credit-card"></i>
                            <h3>${item.cardName || 'Credit Card'}</h3>
                        </div>
                        <div class="card-body">
                            <div class="field">
                                <label>Card Number:</label>
                                <span>**** **** **** ${item.cardNumber.slice(-4)}</span>
                            </div>
                            <div class="field">
                                <label>Expiry:</label>
                                <span>${item.expiry || 'N/A'}</span>
                            </div>
                            <div class="field">
                                <label>CVV:</label>
                                <span class="password-display">•••</span>
                                <span class="real-password" style="display:none">${item.cvv}</span>
                                <button class="show-password" onclick="togglePasswordVisibility(this)">Show</button>
                            </div>
                            ${item.notes ? `<div class="field notes">
                                <label>Notes:</label>
                                <p>${item.notes}</p>
                            </div>` : ''}
                        </div>
                        <div class="card-footer">
                            <span class="date">Saved: ${item.date}</span>
                        </div>
                    </div>
                `;
                break;
            case ITEM_TYPES.IDENTITY:
                content = `
                    <div class="password-card identity">
                        <div class="card-header">
                            <i class="fas fa-user"></i>
                            <h3>${item.name || 'Identity'}</h3>
                        </div>
                        <div class="card-body">
                            <div class="field">
                                <label>Email:</label>
                                <span>${item.email || 'N/A'}</span>
                            </div>
                            <div class="field">
                                <label>Phone:</label>
                                <span>${item.phone || 'N/A'}</span>
                            </div>
                            <div class="field">
                                <label>Address:</label>
                                <span>${item.address || 'N/A'}</span>
                            </div>
                            ${item.notes ? `<div class="field notes">
                                <label>Notes:</label>
                                <p>${item.notes}</p>
                            </div>` : ''}
                        </div>
                        <div class="card-footer">
                            <span class="date">Saved: ${item.date}</span>
                        </div>
                    </div>
                `;
                break;
            case ITEM_TYPES.NOTE:
                content = `
                    <div class="password-card note">
                        <div class="card-header">
                            <i class="fas fa-sticky-note"></i>
                            <h3>${item.title || 'Note'}</h3>
                        </div>
                        <div class="card-body">
                            <div class="field notes">
                                <p>${item.content}</p>
                            </div>
                        </div>
                        <div class="card-footer">
                            <span class="date">Saved: ${item.date}</span>
                        </div>
                    </div>
                `;
                break;
            case ITEM_TYPES.SSH:
                content = `
                    <div class="password-card ssh">
                        <div class="card-header">
                            <i class="fas fa-terminal"></i>
                            <h3>SSH: ${item.host}</h3>
                        </div>
                        <div class="card-body">
                            <div class="field">
                                <label>Username:</label>
                                <span>${item.username || 'N/A'}</span>
                            </div>
                            <div class="field">
                                <label>Key:</label>
                                <span class="password-display">•••••••••••</span>
                                <span class="real-password" style="display:none">${item.key}</span>
                                <button class="show-password" onclick="togglePasswordVisibility(this)">Show</button>
                                <button class="copy-btn" onclick="copyToClipboard('${item.key}')">
                                    <i class="fas fa-copy"></i> Copy
                                </button>
                            </div>
                            ${item.notes ? `<div class="field notes">
                                <label>Notes:</label>
                                <p>${item.notes}</p>
                            </div>` : ''}
                        </div>
                        <div class="card-footer">
                            <span class="date">Saved: ${item.date}</span>
                        </div>
                    </div>
                `;
                break;
        }
        
        listItem.innerHTML = content;
        passwordList.appendChild(listItem);
    });
}

// Utility function to copy text to clipboard
window.copyToClipboard = (text) => {
    navigator.clipboard.writeText(text)
        .then(() => alert('Copied to clipboard!'))
        .catch(err => console.error('Failed to copy:', err));
};

const backButton = document.getElementById("back-button");

// Show Popup
function togglePopup() {
    console.log("Toggle Popup called");
    var modal = document.getElementById("modal");
    modal.classList.toggle("active"); // Use class to show/hide modal
    var overlay = document.getElementById("overlay");
    overlay.classList.toggle("active"); // Show/hide overlay
}

function closePopup() {
    var popup = document.getElementById("popup");
    popup.style.display = "none";
}

// Show password type selection menu
window.showPasswordTypes = function() {
    const formHTML = `
        <h2>Add Password</h2>
        <p>Select a type of password to store:</p>
        <ul>
            <li onclick="showForm('card')">Card</li>
            <li onclick="showForm('login')">Logins</li>
            <li onclick="showForm('identity')">Identity</li>
            <li onclick="showForm('notes')">Notes</li>
            <li onclick="showForm('ssh')">SSH</li>
        </ul>
    `;
    document.getElementById("form-container").innerHTML = formHTML;
}

// Show Form based on selection
window.showForm = (type) => {
    const formContainer = document.getElementById("form-container");
    let formHTML = `<button class="go-back-btn" onclick="window.showPasswordTypes()">← Go Back</button>`;
    switch (type) {
        case 'card':
            formHTML += `<h3>Card Details</h3>
                        <input type="text" id="card-name" placeholder="Card Name" required>
                        <input type="text" id="card-number" placeholder="Card Number" required>
                        <input type="text" id="card-expiry" placeholder="Expiry Date" required>
                        <button onclick="addCard()">Save Card</button>`;
            break;
        case 'login':
            formHTML += `<h3>Login Details</h3>
                        <input type="text" id="login-title" placeholder="Website/Service Name" required>
                        <input type="text" id="login-username" placeholder="Username" required>
                        <input type="password" id="login-password" placeholder="Password" required>
                        <button onclick="addLogin()">Save Login</button>`;
            break;
        case 'identity':
            formHTML += `<h3>Identity Details</h3>
                        <input type="text" id="identity-name" placeholder="Full Name" required>
                        <input type="text" id="identity-email" placeholder="Email" required>
                        <button onclick="addIdentity()">Save Identity</button>`;
            break;
        case 'notes':
            formHTML += `<h3>Notes</h3>
                        <textarea id="note-content" placeholder="Enter your notes here..." required></textarea>
                        <button onclick="addNote()">Save Note</button>`;
            break;
        case 'ssh':
            formHTML += `<h3>SSH Details</h3>
                        <input type="text" id="ssh-host" placeholder="Host" required>
                        <input type="text" id="ssh-username" placeholder="Username" required>
                        <button onclick="addSSH()">Save SSH</button>`;
            break;
    }
    document.getElementById("form-container").innerHTML = formHTML;
};

// Back to Welcome Section
backButton.addEventListener("click", () => {
    importSection.style.display = "none";
    welcomeSection.style.display = "block";
});

// Add password section popup
const openModalButtons = document.querySelectorAll('[data-modal-target]');

const closeModalButtons = document.querySelectorAll('[data-close-button]')
const overlay = document.getElementById('overlay')

openModalButtons.forEach(button => {
button.addEventListener('click', () => {
const modal = document.querySelector(button.dataset.modalTarget);
openModal(modal);
});
})

overlay.addEventListener('click', (event) => {
if (!modal.contains(event.target)) {
	const modals = document.querySelectorAll('.modal.active');
	modals.forEach(modal => {
		closeModal(modal);
	});
}
})

closeModalButtons.forEach(button => {
button.addEventListener('click', () => {
const modal = button.closest('.modal')
closeModal(modal)
})
})

function openModal(modal) {
if (modal == null) return
modal.classList.add('active')
overlay.classList.add('active')
}

function closeModal(modal) {
if (modal == null) return;
modal.classList.remove('active');
overlay.classList.remove('active');
}
