document.addEventListener("DOMContentLoaded", () => {
    console.log("Document is ready.");

    const popup = document.getElementById("popup");
    const collapseBtn = document.querySelector(".collapse-btn");
    const sidebar = document.querySelector(".sidebar");

    // Collapse/Expand Sidebar
    collapseBtn.addEventListener("click", () => {
        sidebar.classList.toggle("collapsed");
    });
});

// Elements
const welcomeSection = document.getElementById("welcome-section");
const importSection = document.getElementById("import-passwords-section");
const importButton = document.getElementById("import-passwords");
const fileInput = document.getElementById("csv-file-input"); // Add file input for CSV
const passwordList = document.getElementById("password-list"); // Element to display saved passwords

let savedPasswords = []; // Array to store passwords

importButton.addEventListener("click", () => {
    console.log("Import button clicked.");
    welcomeSection.style.display = "none";
    importSection.style.display = "block";
    fileInput.style.display = "block"; // Ensure file input is visible
    fileInput.click(); // Trigger file input click
});

fileInput.addEventListener("change", (event) => {
    console.log("File input changed.");
    const file = event.target.files[0];
    if (file && file.name.endsWith('.csv')) {
        const reader = new FileReader();
        reader.onload = (e) => {
            const contents = e.target.result;
            processCSV(contents); // Process the CSV contents
        };
        reader.readAsText(file);
    } else {
        alert("Please upload a valid .csv file.");
    }
});

function processCSV(data) {
    console.log("Processing CSV data.");
    const rows = data.split('\n');
    rows.forEach(row => {
        const [key, password] = row.split(','); // Assuming CSV format: key,password
        if (key && password) {
            savePassword(key.trim(), password.trim()); // Save each password
        }
    });
}

function savePassword(key, password) {
    savedPasswords.push({ key, password });
    displayPasswords(); // Update the displayed list of passwords
}

function displayPasswords() {
    passwordList.innerHTML = ''; // Clear the current list
    savedPasswords.forEach(({ key, password }) => {
        const listItem = document.createElement('li');
        listItem.textContent = `${key}: ${password}`;
        passwordList.appendChild(listItem);
    });
}

const backButton = document.getElementById("back-button");

// Show Popup
function togglePopup() {
    console.log("Toggle Popup called");

    var popup = document.getElementById("popup");
    popup.style.display = popup.style.display === "block" ? "none" : "block";
}

function closePopup() {
    var popup = document.getElementById("popup");
    popup.style.display = "none";
}

// Show Form based on selection
window.showForm = (type) => {
    let formHTML = "";
    switch (type) {
        case 'card':
            formHTML = `<h3>Card Details</h3>
                        <input type="text" id="card-name" placeholder="Card Name" required>
                        <input type="text" id="card-number" placeholder="Card Number" required>
                        <input type="text" id="card-expiry" placeholder="Expiry Date" required>
                        <button onclick="addCard()">Save Card</button>`;
            break;
        case 'login':
            formHTML = `<h3>Login Details</h3>
                        <input type="text" id="login-username" placeholder="Username" required>
                        <input type="password" id="login-password" placeholder="Password" required>
                        <button onclick="addLogin()">Save Login</button>`;
            break;
        case 'identity':
            formHTML = `<h3>Identity Details</h3>
                        <input type="text" id="identity-name" placeholder="Full Name" required>
                        <input type="text" id="identity-email" placeholder="Email" required>
                        <button onclick="addIdentity()">Save Identity</button>`;
            break;
        case 'notes':
            formHTML = `<h3>Notes</h3>
                        <textarea id="note-content" placeholder="Enter your notes here..." required></textarea>
                        <button onclick="addNote()">Save Note</button>`;
            break;
        case 'ssh':
            formHTML = `<h3>SSH Details</h3>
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

//Add password section popup
const openModalButtons = document.querySelectorAll('[data-modal-target]')
const closeModalButtons = document.querySelectorAll('[data-close-button]')
const overlay = document.getElementById('overlay')

openModalButtons.forEach(button => {
  button.addEventListener('click', () => {
    const modal = document.querySelector(button.dataset.modalTarget)
    openModal(modal)
  })
})

overlay.addEventListener('click', (event) => {
    if (!popup.contains(event.target)) {
        const modals = document.querySelectorAll('.modal.active')
        modals.forEach(modal => {
            closeModal(modal)
        })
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
  if (modal == null) return
  modal.classList.remove('active')
  overlay.classList.remove('active')
}
