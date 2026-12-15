const body = document.body;
const themeToggle = document.querySelector(".theme-toggle");
const themeIcon = document.querySelector(".theme-icon");
const menuToggle = document.querySelector(".menu-toggle");
const mainNav = document.querySelector(".main-nav");
const floatingField = document.querySelector(".floating-field");
const spiral = document.querySelector(".thought-spiral");
const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");

const savedTheme = localStorage.getItem("yapparna-theme");
if (savedTheme === "dark") {
  body.classList.add("dark-theme");
}

function updateThemeButton() {
  const isDark = body.classList.contains("dark-theme");
  themeIcon.textContent = isDark ? "☀" : "☾";
  themeToggle.setAttribute("aria-label", isDark ? "Switch to light theme" : "Switch to dark theme");
  document.querySelector('meta[name="theme-color"]').content = isDark ? "#111512" : "#fbf8f2";
}

updateThemeButton();
themeToggle.addEventListener("click", () => {
  body.classList.toggle("dark-theme");
  localStorage.setItem("yapparna-theme", body.classList.contains("dark-theme") ? "dark" : "light");
  updateThemeButton();
});

menuToggle.addEventListener("click", () => {
  const isOpen = menuToggle.getAttribute("aria-expanded") === "true";
  menuToggle.setAttribute("aria-expanded", String(!isOpen));
  menuToggle.setAttribute("aria-label", isOpen ? "Open menu" : "Close menu");
  mainNav.classList.toggle("is-open", !isOpen);
});

mainNav.querySelectorAll("a").forEach((link) => {
  link.addEventListener("click", () => {
    mainNav.classList.remove("is-open");
    menuToggle.setAttribute("aria-expanded", "false");
    menuToggle.setAttribute("aria-label", "Open menu");
  });
});

const floatingThings = [
  { text: "what's your favorite little thing?", type: "thought", x: 1, y: 29, delay: -1 },
  { text: "☕", type: "emoji", x: 93, y: 38, delay: -3 },
  { text: "one more story", type: "thought", x: 10, y: 72, delay: -5 },
  { text: "✳", type: "emoji", x: 88, y: 77, delay: -2 },
  { text: "🍊", type: "emoji", x: 6, y: 12, delay: -4 },
  { text: "so, tell me more", type: "thought", x: 77, y: 16, delay: -6 },
];

floatingThings.forEach((item) => {
  const element = document.createElement("span");
  element.className = `float-item float-${item.type}`;
  element.textContent = item.text;
  element.style.left = `${item.x}%`;
  element.style.top = `${item.y}%`;
  element.style.setProperty("--delay", `${item.delay}s`);
  element.style.setProperty("--duration", `${7 + Math.abs(item.delay) % 4}s`);
  floatingField.append(element);
});

document.querySelector("#year").textContent = new Date().getFullYear();

if ("IntersectionObserver" in window && !reducedMotion.matches) {
  const revealObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("revealed");
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.18 });

  document.querySelectorAll("[data-reveal]").forEach((element) => revealObserver.observe(element));

  let lastScrollY = window.scrollY;
  let scrollFrame = false;
  window.addEventListener("scroll", () => {
    if (scrollFrame) return;
    scrollFrame = true;
    window.requestAnimationFrame(() => {
      if (window.scrollY > lastScrollY + 5 && spiral) {
        spiral.classList.remove("is-spinning");
        void spiral.offsetWidth;
        spiral.classList.add("is-spinning");
        window.setTimeout(() => spiral.classList.remove("is-spinning"), 700);
      }
      lastScrollY = window.scrollY;
      scrollFrame = false;
    });
  }, { passive: true });
} else {
  document.querySelectorAll("[data-reveal]").forEach((element) => element.classList.add("revealed"));
}
