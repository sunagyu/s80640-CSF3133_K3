// 4. Automatic Slideshow + Manual Controls
let slideIndex = 0;
let autoSlideTimer;

const slides = document.querySelectorAll(".slide");
const dots = document.querySelectorAll(".dot");
const prevBtn = document.getElementById("prevSlide");
const nextBtn = document.getElementById("nextSlide");

function showSlide(index) {
  if (slides.length === 0) return;

  if (index >= slides.length) {
    slideIndex = 0;
  } else if (index < 0) {
    slideIndex = slides.length - 1;
  } else {
    slideIndex = index;
  }

  slides.forEach((slide) => {
    slide.style.display = "none";
  });

  dots.forEach((dot) => {
    dot.classList.remove("active");
  });

  slides[slideIndex].style.display = "block";
  if (dots[slideIndex]) {
    dots[slideIndex].classList.add("active");
  }
}

function startAutoSlideshow() {
  clearInterval(autoSlideTimer);
  autoSlideTimer = setInterval(() => {
    showSlide(slideIndex + 1);
  }, 4000);
}

if (prevBtn && nextBtn) {
  prevBtn.addEventListener("click", () => {
    showSlide(slideIndex - 1);
    startAutoSlideshow();
  });

  nextBtn.addEventListener("click", () => {
    showSlide(slideIndex + 1);
    startAutoSlideshow();
  });
}

dots.forEach((dot) => {
  dot.addEventListener("click", () => {
    const targetIndex = Number(dot.dataset.index);
    showSlide(targetIndex);
    startAutoSlideshow();
  });
});

showSlide(slideIndex);
startAutoSlideshow();

// 6. Progress Bar Animation & Interactive Updates
const progressBar = document.getElementById("progressBar");
const progressText = document.getElementById("progressText");
const progressTrack = document.querySelector(".progress-track");
const boostProgressBtn = document.getElementById("boostProgressBtn");
const resetProgressBtn = document.getElementById("resetProgressBtn");

const defaultProgress = Number(progressBar?.dataset.target) || 75;
let currentProgress = defaultProgress;

function updateProgressBar(value) {
  currentProgress = Math.max(0, Math.min(100, value));
  if (progressBar) {
    progressBar.style.width = `${currentProgress}%`;
  }
  if (progressText) {
    progressText.textContent = `${currentProgress}%`;
  }
  if (progressTrack) {
    progressTrack.setAttribute("aria-valuenow", String(currentProgress));
  }
}

window.addEventListener("load", () => {
  setTimeout(() => updateProgressBar(currentProgress), 200);
});

if (boostProgressBtn) {
  boostProgressBtn.addEventListener("click", () => {
    updateProgressBar(currentProgress + 5);
  });
}

if (resetProgressBtn) {
  resetProgressBtn.addEventListener("click", () => {
    updateProgressBar(defaultProgress);
  });
}

// 7. Collapsible Sections (Accordion)
const accordionButtons = document.querySelectorAll(".accordion-btn");

accordionButtons.forEach((btn) => {
  btn.addEventListener("click", () => {
    const panel = btn.nextElementSibling;
    const icon = btn.querySelector(".icon");
    const isOpen = panel.classList.contains("open");

    panel.classList.toggle("open");
    btn.setAttribute("aria-expanded", String(!isOpen));
    if (icon) {
      icon.textContent = isOpen ? "+" : "−";
    }
  });
});

// 2. Sign-Up Form Feedback
const newsletterForm = document.getElementById("newsletterForm");
const formFeedback = document.getElementById("formFeedback");

if (newsletterForm && formFeedback) {
  newsletterForm.addEventListener("submit", (event) => {
    event.preventDefault();
    const nameInput = document.getElementById("fullName");
    const emailInput = document.getElementById("email");

    const userName = nameInput?.value.trim() || "Traveler";
    const userEmail = emailInput?.value.trim() || "";

    formFeedback.textContent = `Thanks, ${userName}! We've added ${userEmail} to the dispatch list.`;
    newsletterForm.reset();
  });
}
