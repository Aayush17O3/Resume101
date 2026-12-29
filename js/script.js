// =========================================
// Theme Switcher (Light & Dark Buttons)
// =========================================
const rootElement = document.documentElement;
const themeButtons = document.querySelectorAll(".theme-btn");

function applyTheme(theme) {
  rootElement.setAttribute("data-theme", theme);
  localStorage.setItem("portfolio-theme", theme);

  themeButtons.forEach((btn) => {
    const isSelected = btn.dataset.themeValue === theme;
    btn.classList.toggle("active", isSelected);
    btn.setAttribute("aria-pressed", String(isSelected));
  });
}

// Load saved preference, or fall back to the visitor's system theme
const savedTheme = localStorage.getItem("portfolio-theme");
const prefersDark = window.matchMedia("(prefers-color-scheme: dark)").matches;
applyTheme(savedTheme || (prefersDark ? "dark" : "light"));

// Listen for clicks on the Light and Dark buttons
themeButtons.forEach((btn) => {
  btn.addEventListener("click", () => {
    applyTheme(btn.dataset.themeValue);
  });
});
// =========================================
// Mobile Navigation Menu
// =========================================
const menuToggle = document.getElementById("menu-toggle");
const navLinksContainer = document.getElementById("nav-links");
const navLinks = document.querySelectorAll(".nav-link");

function closeMenu() {
  navLinksContainer.classList.remove("open");
  menuToggle.classList.remove("open");
  menuToggle.setAttribute("aria-expanded", "false");
}

menuToggle.addEventListener("click", () => {
  const isOpen = navLinksContainer.classList.toggle("open");
  menuToggle.classList.toggle("open", isOpen);
  menuToggle.setAttribute("aria-expanded", String(isOpen));
});

// Close the mobile menu after tapping a navigation link
navLinks.forEach((link) => {
  link.addEventListener("click", closeMenu);
});

// Close the mobile menu if the user presses Escape
document.addEventListener("keydown", (event) => {
  if (event.key === "Escape") {
    closeMenu();
  }
});

// =========================================
// Active Navigation Link on Scroll
// =========================================
const sections = document.querySelectorAll("main section[id]");

function setActiveLink(sectionId) {
  navLinks.forEach((link) => {
    const isMatch = link.getAttribute("href") === `#${sectionId}`;
    link.classList.toggle("active", isMatch);
  });
}

setActiveLink("about");

const sectionObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        setActiveLink(entry.target.id);
      }
    });
  },
  {
    rootMargin: "-30% 0px -60% 0px",
  }
);

sections.forEach((section) => sectionObserver.observe(section));

// =========================================
// Automatic Footer Year
// =========================================
const yearElement = document.getElementById("year");
if (yearElement) {
  yearElement.textContent = new Date().getFullYear();
}
