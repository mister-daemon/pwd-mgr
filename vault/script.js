document.addEventListener("DOMContentLoaded", () => {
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
const backButton = document.getElementById("back-button");

    // // Show Popup
    // window.showPopup = () => {
    //     popup.style.display = "block";
    // };

    // // Close Popup
    // window.closePopup = () => {
    //     popup.style.display = "none";
    //     document.getElementById("form-container").innerHTML = ""; // Clear the form container
    // };



  function togglePopup() {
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
                formHTML = `<h3>Card Details</h3><form>...</form>`;
                break;
            case 'login':
                formHTML = `<h3>Login Details</h3><form>...</form>`;
                break;
            case 'identity':
                formHTML = `<h3>Identity Details</h3><form>...</form>`;
                break;
            case 'notes':
                formHTML = `<h3>Notes</h3><form>...</form>`;
                break;
            case 'ssh':
                formHTML = `<h3>SSH Details</h3><form>...</form>`;
                break;
        }
        document.getElementById("form-container").innerHTML = formHTML;
    };

importButton.addEventListener("click", () => {
  welcomeSection.style.display = "none";
  importSection.style.display = "block";
});

// Back to Welcome Section
backButton.addEventListener("click", () => {
  importSection.style.display = "none";
  welcomeSection.style.display = "block";
});
