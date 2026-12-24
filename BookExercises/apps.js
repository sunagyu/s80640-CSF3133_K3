// Set current year in footer
const yearEl = document.getElementById("year");
if (yearEl) {
  yearEl.textContent = String(new Date().getFullYear());
}

// Collapse mobile navbar when a link is clicked
const navCollapseEl = document.getElementById("navMenu");
document.querySelectorAll("#navMenu .nav-link").forEach((link) => {
  link.addEventListener("click", () => {
    if (navCollapseEl && navCollapseEl.classList.contains("show")) {
      const instance = bootstrap.Collapse.getOrCreateInstance(navCollapseEl);
      instance.hide();
    }
  });
});

// Client-side validation & inquiry confirmation
const inquiryForm = document.getElementById("inquiryForm");
const formAlert = document.getElementById("formAlert");

if (inquiryForm && formAlert) {
  inquiryForm.addEventListener("submit", (event) => {
    event.preventDefault();

    if (!inquiryForm.checkValidity()) {
      inquiryForm.classList.add("was-validated");
      return;
    }

    const name = document.getElementById("clientName").value.trim();
    const topic = document.getElementById("serviceTopic").value;

    formAlert.textContent = `Thanks, ${name}. Your inquiry about "${topic}" has been recorded for this demo.`;
    formAlert.classList.remove("d-none");

    inquiryForm.reset();
    inquiryForm.classList.remove("was-validated");
  });
}
