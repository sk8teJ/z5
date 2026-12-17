const menuToggle = document.getElementById("menu-toggle");
const menuLinks = document.querySelectorAll(".menu a");

function closeMenu() {
  menuToggle.checked = false;
}

menuLinks.forEach((link) => {
  link.addEventListener("click", closeMenu);
});

document.addEventListener("keydown", (event) => {
  if (event.key === "Escape") {
    closeMenu();
  }
});

