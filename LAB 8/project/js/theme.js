(function () {
  "use strict";

  // 1. Update footer year automatically
  const yearEl = document.getElementById("footerYear");
  if (yearEl) {
    yearEl.textContent = String(new Date().getFullYear());
  }

  // 2. Collapse mobile navbar after tapping a section link
  const navCollapseEl = document.getElementById("resortNav");
  const navLinks = Array.from(document.querySelectorAll("#resortNav .nav-link[href^='#']"));

  navLinks.forEach((link) => {
    link.addEventListener("click", () => {
      if (navCollapseEl && navCollapseEl.classList.contains("show")) {
        const collapse = bootstrap.Collapse.getOrCreateInstance(navCollapseEl);
        collapse.hide();
      }
    });
  });

  // 3. Highlight active nav link based on section in view
  const sections = navLinks
    .map((link) => document.querySelector(link.getAttribute("href")))
    .filter(Boolean);

  function setActiveNavLink() {
    const offset = window.scrollY + 140;
    let currentId = "home";

    sections.forEach((section) => {
      if (section.offsetTop <= offset) {
        currentId = section.id;
      }
    });

    navLinks.forEach((link) => {
      const targetId = link.getAttribute("href").slice(1);
      link.classList.toggle("active", targetId === currentId);
    });
  }

  window.addEventListener("scroll", setActiveNavLink, { passive: true });
  setActiveNavLink();

  // 4. Bootstrap form validation + confirmation alert
  const form = document.getElementById("bookingForm");
  const successAlert = document.getElementById("bookingSuccess");

  if (form) {
    form.addEventListener("submit", (event) => {
      event.preventDefault();
      if (!form.checkValidity()) {
        event.stopPropagation();
        form.classList.add("was-validated");
        if (successAlert) successAlert.classList.add("d-none");
        return;
      }

      form.classList.add("was-validated");
      if (successAlert) {
        successAlert.classList.remove("d-none");
      }
    });
  }
})();
