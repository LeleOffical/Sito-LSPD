// Toggle tema chiaro/scuro
const toggle = document.getElementById("themeToggle");
toggle.addEventListener("click", () => {
  const currentTheme = document.body.getAttribute("data-theme");
  document.body.setAttribute(
    "data-theme",
    currentTheme === "dark" ? "light" : "dark"
  );
});

// Form (demo)
document.getElementById("contactForm").addEventListener("submit", e => {
  e.preventDefault();
  alert("Messaggio inviato!");
});
