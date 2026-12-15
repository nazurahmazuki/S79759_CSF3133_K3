// 1. Coach Contact Button Interaction
const contactBtn = document.getElementById("contact-coach-btn");
const contactInfo = document.getElementById("contact-info");

contactBtn.addEventListener("click", function () {
  contactInfo.textContent =
    "Email: daniel.kampusfit@umt.edu.my | Gym Consultation: Thu, 4:00 PM";
});

// 2. Form Completion Progress Bar (25% per filled field)
const trackedFields = document.querySelectorAll(".track-field");
const progressBar = document.getElementById("form-progress-bar");
const formStatus = document.getElementById("form-status");
const membershipForm = document.getElementById("membership-form");
const submitFeedback = document.getElementById("submit-feedback");

function updateFormProgress() {
  let filledCount = 0;

  trackedFields.forEach(function (field) {
    if (field.value.trim() !== "") {
      filledCount++;
    }
  });

  const percentage = filledCount * 25;
  progressBar.style.width = percentage + "%";
  progressBar.textContent = percentage + "%";

  if (percentage === 100) {
    formStatus.textContent = "Ready to submit!";
  } else {
    formStatus.textContent = "";
  }
}

trackedFields.forEach(function (field) {
  field.addEventListener("input", updateFormProgress);
  field.addEventListener("change", updateFormProgress);
});

// 3. Form Submission Handling
membershipForm.addEventListener("submit", function (event) {
  event.preventDefault();
  submitFeedback.textContent =
    "Thank you for joining KampusFit! Your registration has been recorded.";
});
