// ================= Theme Switcher =================
const body = document.body;
const toggleBtn = document.getElementById("theme-toggle-btn");
const themes = ["light", "dark", "white"];
let current = 0;

// Load saved theme
const saved = localStorage.getItem("theme");
if (saved && themes.includes(saved)) {
  body.setAttribute("data-theme", saved);
  current = themes.indexOf(saved);
} else {
  body.setAttribute("data-theme", themes[0]);
}

toggleBtn.addEventListener("click", () => {
  current = (current + 1) % themes.length;
  body.setAttribute("data-theme", themes[current]);
  localStorage.setItem("theme", themes[current]);
});

// ================= Typing Effect =================
const words = ["a Designer", "a Coder", "a Dreamer"];
let wordIndex = 0, charIndex = 0, isDeleting = false;
const typedText = document.getElementById("typed-text");

function typeEffect() {
  let currentWord = words[wordIndex];
  if (isDeleting) {
    typedText.textContent = currentWord.substring(0, charIndex--);
    if (charIndex < 0) {
      isDeleting = false;
      wordIndex = (wordIndex + 1) % words.length;
    }
  } else {
    typedText.textContent = currentWord.substring(0, charIndex++);
    if (charIndex > currentWord.length) {
      isDeleting = true;
      setTimeout(typeEffect, 1000);
      return;
    }
  }
  setTimeout(typeEffect, isDeleting ? 80 : 150);
}
typeEffect();

// ================= Skill Bars =================
document.addEventListener("DOMContentLoaded", () => {
  document.querySelectorAll(".progress-bar").forEach(bar => {
    const width = bar.getAttribute("data-width");
    bar.style.width = width;
  });
});

// ================= Lightbox =================
const galleryItems = document.querySelectorAll(".gallery-item img");
const lightbox = document.createElement("div");
lightbox.className = "lightbox";
lightbox.innerHTML = `<button class="lightbox-close">&times;</button><img class="lightbox-img" src="">`;
document.body.appendChild(lightbox);

const lightboxImg = lightbox.querySelector(".lightbox-img");
const closeBtn = lightbox.querySelector(".lightbox-close");

galleryItems.forEach(img => {
  img.addEventListener("click", () => {
    lightbox.classList.add("open");
    lightboxImg.src = img.src;
  });
});
closeBtn.addEventListener("click", () => {
  lightbox.classList.remove("open");
});
lightbox.addEventListener("click", (e) => {
  if (e.target === lightbox) {
    lightbox.classList.remove("open");
  }
});
