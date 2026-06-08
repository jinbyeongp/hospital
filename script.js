const slides = [...document.querySelectorAll(".hero-slide")];
const dots = [...document.querySelectorAll(".slide-dots button")];
const navLinks = [...document.querySelectorAll(".nav a")];
const sections = navLinks
  .map((link) => document.querySelector(link.getAttribute("href")))
  .filter(Boolean);
const revealItems = [...document.querySelectorAll(".reveal")];
const backToTop = document.querySelector(".back-to-top");
let currentSlide = 0;

document.body.classList.add("is-ready");

function showSlide(index) {
  currentSlide = (index + slides.length) % slides.length;
  slides.forEach((slide, slideIndex) => {
    slide.classList.toggle("is-active", slideIndex === currentSlide);
  });
  dots.forEach((dot, dotIndex) => {
    dot.classList.toggle("is-active", dotIndex === currentSlide);
  });
}

dots.forEach((dot) => {
  dot.addEventListener("click", () => showSlide(Number(dot.dataset.slide)));
});

setInterval(() => showSlide(currentSlide + 1), 5200);

function updateScrollState() {
  const scrollPoint = window.scrollY + 150;
  let currentId = "";

  for (const section of sections) {
    if (section.offsetTop <= scrollPoint) {
      currentId = section.id;
    }
  }

  navLinks.forEach((link) => {
    link.classList.toggle("is-active", link.getAttribute("href") === `#${currentId}`);
  });

  backToTop.classList.toggle("is-visible", window.scrollY > 600);
}

const observer = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("is-visible");
      }
    });
  },
  { threshold: 0.16 }
);

revealItems.forEach((item) => observer.observe(item));
window.addEventListener("scroll", updateScrollState, { passive: true });
window.addEventListener("load", updateScrollState);
