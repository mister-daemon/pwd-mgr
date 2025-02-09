document.addEventListener("DOMContentLoaded", () => {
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

// Show Import Passwords Section
importButton.addEventListener("click", () => {
  welcomeSection.style.display = "none";
  importSection.style.display = "block";
});

// Back to Welcome Section
backButton.addEventListener("click", () => {
  importSection.style.display = "none";
  welcomeSection.style.display = "block";
});
