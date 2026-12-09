// Coach Contact Button Interaction
const contactBtn = document.getElementById("contact-coach-btn");
const contactInfo = document.getElementById("coach-contact-info");

contactBtn.addEventListener("click", function () {
  contactInfo.textContent = "Email Coach Kim Tae Hyung at faris.kampusfit@umt.edu.my or visit the Sports Centre (Mon–Fri, 4 PM – 6 PM).";
});

// Form Completion Progress Bar (25% per filled required field)
const trackedFields = document.querySelectorAll(".track-field");
const progressBar = document.getElementById("form-progress-bar");
const progressText = document.getElementById("form-progress-text");
const readyMsg = document.getElementById("form-ready-msg");
const membershipForm = document.getElementById("membership-form");
const submitStatus = document.getElementById("form-submit-status");

function updateFormProgress() {
  let filledCount = 0;

  trackedFields.forEach(function (field) {
    if (field.value.trim() !== "") {
      filledCount++;
    }
  });

  // With 4 required fields, each field equals 25% (0%, 25%, 50%, 75%, 100%)
  const percentage = Math.round((filledCount / trackedFields.length) * 100);
  progressBar.style.width = percentage + "%";
  progressText.textContent = percentage + "%";

  if (percentage === 100) {
    readyMsg.textContent = "Ready to submit!";
  } else {
    readyMsg.textContent = "";
  }
}

trackedFields.forEach(function (field) {
  field.addEventListener("input", updateFormProgress);
  field.addEventListener("change", updateFormProgress);
});

// Form Submission Handler
membershipForm.addEventListener("submit", function (event) {
  event.preventDefault();
  const memberName = document.getElementById("member-name").value.trim();
  const activity = document.getElementById("preferred-activity").value;

  submitStatus.textContent = "Welcome to KampusFit, " + memberName + "! Registered for " + activity + ".";
  membershipForm.reset();
  updateFormProgress();
});
