// Set current year in footer (runs on all pages)
const yearSpan = document.getElementById("year");
if (yearSpan) {
  yearSpan.textContent = new Date().getFullYear();
}

// Services page: filter cards by category
const filterButtons = document.querySelectorAll(".filter-btn");
const serviceItems = document.querySelectorAll(".service-item");

if (filterButtons.length > 0 && serviceItems.length > 0) {
  filterButtons.forEach((btn) => {
    btn.addEventListener("click", () => {
      const category = btn.dataset.filter;

      filterButtons.forEach((b) => {
        b.classList.remove("active", "btn-dark");
        b.classList.add("btn-outline-dark");
      });
      btn.classList.add("active", "btn-dark");
      btn.classList.remove("btn-outline-dark");

      serviceItems.forEach((item) => {
        const matches =
          category === "all" || item.dataset.category === category;
        item.classList.toggle("d-none", !matches);
      });
    });
  });
}

// Services page: populate Bootstrap modal dynamically
const serviceModal = document.getElementById("serviceModal");
if (serviceModal) {
  serviceModal.addEventListener("show.bs.modal", (event) => {
    const trigger = event.relatedTarget;
    document.getElementById("modalTitle").textContent = trigger.dataset.title;
    document.getElementById("modalBody").textContent = trigger.dataset.desc;
  });
}

// Contact page: client-side form validation
const inquiryForm = document.getElementById("inquiryForm");
const formAlert = document.getElementById("formAlert");

if (inquiryForm && formAlert) {
  inquiryForm.addEventListener("submit", (event) => {
    event.preventDefault();
    inquiryForm.classList.add("was-validated");

    if (!inquiryForm.checkValidity()) {
      return;
    }

    formAlert.classList.remove("d-none");
    inquiryForm.reset();
    inquiryForm.classList.remove("was-validated");
  });
}
