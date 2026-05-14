// script.js

// TYPEWRITER

const words = [
  "Computer Science Student",
  "AI & Machine Learning",
  "Frontend Developer",
  "Problem Solver"
];

let wordIndex = 0;
let charIndex = 0;
let deleting = false;

const typewriter = document.getElementById("typewriter");

function typeEffect() {

  const current = words[wordIndex];

  if (!deleting) {
    typewriter.textContent = current.substring(0, charIndex++);
  } else {
    typewriter.textContent = current.substring(0, charIndex--);
  }

  if (!deleting && charIndex === current.length + 1) {
    deleting = true;
    setTimeout(typeEffect, 1200);
    return;
  }

  if (deleting && charIndex === 0) {
    deleting = false;
    wordIndex = (wordIndex + 1) % words.length;
  }

  setTimeout(typeEffect, deleting ? 50 : 100);
}

typeEffect();

// NAVBAR SCROLL

const navbar = document.getElementById("navbar");

window.addEventListener("scroll", () => {

  if (window.scrollY > 100) {
    navbar.classList.add("scrolled");
  } else {
    navbar.classList.remove("scrolled");
  }

  activateNav();
});

// MOBILE MENU

const hamburger = document.getElementById("hamburger");
const navLinks = document.getElementById("navLinks");

hamburger.addEventListener("click", () => {
  navLinks.classList.toggle("active");
});

// ACTIVE NAV LINKS

const sections = document.querySelectorAll("section");
const navItems = document.querySelectorAll(".nav-links a");

function activateNav() {

  let current = "";

  sections.forEach(section => {

    const sectionTop = section.offsetTop - 120;

    if (pageYOffset >= sectionTop) {
      current = section.getAttribute("id");
    }
  });

  navItems.forEach(link => {

    link.classList.remove("active");

    if (link.getAttribute("href").includes(current)) {
      link.classList.add("active");
    }
  });
}

// REVEAL ANIMATION

const observer = new IntersectionObserver((entries) => {

  entries.forEach(entry => {

    if (entry.isIntersecting) {
      entry.target.classList.add("visible");
    }

  });

}, {
  threshold: 0.15
});

document.querySelectorAll(
  ".reveal-left, .reveal-right, .reveal-up, .reveal-pop"
).forEach(el => {
  observer.observe(el);
});

// MODAL

const modalOverlay = document.getElementById("modalOverlay");
const modalContent = document.getElementById("modalContent");
const closeModalBtn = document.getElementById("closeModal");

function openModal(content) {
  modalContent.innerHTML = content;
  modalOverlay.classList.add("active");
  document.body.style.overflow = "hidden";
}

function closeModal() {
  modalOverlay.classList.remove("active");
  document.body.style.overflow = "auto";
}

closeModalBtn.addEventListener("click", closeModal);

modalOverlay.addEventListener("click", (e) => {
  if (e.target === modalOverlay) {
    closeModal();
  }
});

document.addEventListener("keydown", (e) => {
  if (e.key === "Escape") {
    closeModal();
  }
});

// PROJECT MODALS

const projectCards = document.querySelectorAll(".project-card");

projectCards.forEach(card => {

  card.addEventListener("click", () => {

    const title       = card.dataset.title;
    const tags        = card.dataset.tags;
    const description = card.dataset.description;
    const image       = card.dataset.image;
    const link        = card.dataset.link;

    openModal(`
      ${image ? `<img src="${image}" alt="${title}" style="width:100%;max-height:260px;object-fit:cover;border-radius:12px;margin-bottom:1.2rem;">` : ""}
      <p class="modal-tags">${tags}</p>
      <h3>${title}</h3>
      <p>${description}</p>
${link ? `<a href="${link}" target="_blank" rel="noopener noreferrer" class="modal-link" style="color: blue;">View Project</a>` : ""}    `);

  });

});

// VIDEO RESUME MODAL

const videoBtns = document.querySelectorAll(".video-btn");

videoBtns.forEach(btn => {

  btn.addEventListener("click", () => {

    openModal(`
      <h3>Video Resume</h3>

      <iframe
        src="https://drive.google.com/file/d/1hrJylHCj0XBjYSTJcJICDdH5kXCKOCA1/preview"
        width="100%"
        height="360"
        allow="autoplay"
        frameborder="0"
        allowfullscreen>
      </iframe>

      
       
      </a>
    `);

  });

});