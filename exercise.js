const button = document.getElementById("menuBtn");
const menu = document.getElementById("menu");
const yearEl = document.getElementById("year");

if (button && menu) {
  button.addEventListener("click", (e) => {
    e.stopPropagation();
    const isOpen = menu.classList.toggle("open");
    button.setAttribute("aria-expanded", String(isOpen));
  });

  menu.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => {
      menu.classList.remove("open");
      button.setAttribute("aria-expanded", "false");
    });
  });

  document.addEventListener("click", (e) => {
    if (!menu.contains(e.target) && !button.contains(e.target)) {
      menu.classList.remove("open");
      button.setAttribute("aria-expanded", "false");
    }
  });
}

if (yearEl) {
  yearEl.textContent = String(new Date().getFullYear());
}

const hero = document.querySelector(".hero");
const title = hero ? hero.querySelector("h1") : null;
const intro = hero ? hero.querySelector("h1 + p") : null;
const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

function move(x, y) {
  if (title) {
    title.style.translate = `${x * 30}px ${y * 20}px`;
  }
  if (intro) {
    intro.style.translate = `${x * 15}px ${y * 10}px`;
  }
}

if (hero && !still) {
  hero.addEventListener("pointermove", (e) => {
    const box = hero.getBoundingClientRect();
    if (!box.width || !box.height) return;
    move((e.clientX - box.left) / box.width - 0.5, (e.clientY - box.top) / box.height - 0.5);
  });

  const reset = () => move(0, 0);
  hero.addEventListener("pointerleave", reset);
  hero.addEventListener("pointercancel", reset);
}