
document.addEventListener("DOMContentLoaded", () => {
    const importButton = document.getElementById("import-button");
    const goBackButton = document.getElementById("go-back-button");
    
    goBackButton.addEventListener("click", () => {
        window.location.href = "vault.html";
    });
    const fileInput = document.getElementById("csv-file-input"); // Add file input for CSV
    const passwordList = document.getElementById("password-list"); // Element to display imported passwords

    importButton.addEventListener("click", () => {
        console.log("Import button clicked.");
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
        const headers = rows[0].split(',').map(h => h.trim());
        const entries = [];
        
        // Parse all entries first
        for (let i = 1; i < rows.length; i++) {
            const values = rows[i].split(',');
            if (values.length >= headers.length) {
                const entry = {};
                headers.forEach((header, index) => {
                    entry[header] = values[index] ? values[index].trim() : '';
                });
                entries.push(entry);
            }
        }

        // Sort entries by type
        entries.sort((a, b) => a.type.localeCompare(b.type));

        // Clear existing list
        passwordList.innerHTML = '';

        // Group by type and display
        const grouped = {};
        entries.forEach(entry => {
            if (!grouped[entry.type]) {
                grouped[entry.type] = [];
            }
            grouped[entry.type].push(entry);
        });

        for (const [type, items] of Object.entries(grouped)) {
            const typeHeader = document.createElement('h3');
            typeHeader.className = 'password-type-header';
            typeHeader.textContent = type.charAt(0).toUpperCase() + type.slice(1);
            passwordList.appendChild(typeHeader);

            items.forEach(entry => {
                savePassword(entry);
            });
        }
    }

    function savePassword(entry) {
        const listItem = document.createElement('li');
        listItem.className = `password-entry ${entry.type}`;
        
        let content = '';
        if (entry.type === 'login') {
            content = `
                <div class="password-field"><span class="field-label">Service:</span> ${entry.service || 'N/A'}</div>
                <div class="password-field"><span class="field-label">Username:</span> ${entry.username || 'N/A'}</div>
                <div class="password-field"><span class="field-label">Password:</span> ${entry.password || 'N/A'}</div>
                ${entry.notes ? `<div class="password-field"><span class="field-label">Notes:</span> ${entry.notes}</div>` : ''}
            `;
        } 
        else if (entry.type === 'card') {
            // NEW: Try dedicated columns first, fallback to notes parsing
            const number = entry.card_number || (entry.notes?.match(/Card number: (.*?),/)?.[1] || 'N/A');
            const expiry = entry.expiry || (entry.notes?.match(/Expiry: (.*?),/)?.[1] || 'N/A');
            const cvv = entry.cvv || (entry.notes?.match(/CVV: (.*)/)?.[1] || 'N/A');
            
            content = `
            <div class="password-field"><span class="field-label">Card:</span> ${entry.service || 'N/A'}</div>
            <div class="password-field"><span class="field-label">Number:</span> •••• ${number.slice(-4)}</div>
            <div class="password-field"><span class="field-label">Expiry:</span> ${expiry}</div>
            <div class="password-field"><span class="field-label">CVV:</span> ${cvv}</div>
        `;
        }
        else {
            content = `
                <div class="password-field"><span class="field-label">${entry.type}:</span> ${entry.notes || entry.password || 'N/A'}</div>
            `;
        }
        
        listItem.innerHTML = content;
        passwordList.appendChild(listItem);
    }
});
//     function savePassword(entry) {
//         const listItem = document.createElement('li');
//         listItem.className = `password-entry ${entry.type}`;
        
//         let content = '';
//         if (entry.type === 'login') {
//             content = `
//                 <div class="password-field"><span class="field-label">Service:</span> ${entry.service || 'N/A'}</div>
//                 <div class="password-field"><span class="field-label">Username:</span> ${entry.username || 'N/A'}</div>
//                 <div class="password-field"><span class="field-label">Password:</span> ${entry.password || 'N/A'}</div>
//                 ${entry.notes ? `<div class="password-field"><span class="field-label">Notes:</span> ${entry.notes}</div>` : ''}
//             `;
//         } 
//         else if (entry.type === 'card') {
//             // Extract card details from notes field
//             const cardDetails = entry.notes.match(/Card number: (.*?), Expiry: (.*?), CVV: (.*)/);
//             if (cardDetails) {
//                 const [_, number, expiry, cvv] = cardDetails;
//                 content = `
//                     <div class="password-field"><span class="field-label">Card:</span> •••• ${number.trim().slice(-4)}</div>
//                     <div class="password-field"><span class="field-label">Expires:</span> ${expiry.trim() || 'N/A'}</div>
//                     <div class="password-field"><span class="field-label">CVV:</span> ${cvv.trim() || 'N/A'}</div>
//                 `;
//             } else {
//                 // Fallback if format doesn't match
//                 content = `
//                     <div class="password-field"><span class="field-label">Card:</span> ${entry.notes || 'N/A'}</div>
//                 `;
//             }
//         }
//         else {
//             content = `
//                 <div class="password-field"><span class="field-label">${entry.type}:</span> ${entry.notes || entry.password || 'N/A'}</div>
//             `;
//         }
        
//         listItem.innerHTML = content;
//         passwordList.appendChild(listItem);
//     }
// });


