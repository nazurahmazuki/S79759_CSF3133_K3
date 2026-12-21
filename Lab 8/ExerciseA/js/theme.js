document.addEventListener("DOMContentLoaded", function () {
  const yearEl = document.getElementById("footerYear");
  if (yearEl) {
    yearEl.textContent = new Date().getFullYear();
  }

  const navCollapseEl = document.getElementById("mainNav");
  const navLinks = Array.from(document.querySelectorAll("#mainNav .nav-link"));

  navLinks.forEach(function (link) {
    link.addEventListener("click", function () {
      if (navCollapseEl && navCollapseEl.classList.contains("show")) {
        bootstrap.Collapse.getOrCreateInstance(navCollapseEl).hide();
      }
    });
  });

  // Highlight active nav link based on scroll position
  const sections = ["home", "about", "rooms", "contact"]
    .map(function (id) {
      return document.getElementById(id);
    })
    .filter(Boolean);

  function updateActiveNav() {
    const scrollPos = window.scrollY + 140;
    let currentId = "home";
    sections.forEach(function (sec) {
      if (sec.offsetTop <= scrollPos) {
        currentId = sec.id;
      }
    });
    navLinks.forEach(function (link) {
      const targetId = link.getAttribute("href").replace("#", "");
      link.classList.toggle("active", targetId === currentId);
    });
  }

  window.addEventListener("scroll", updateActiveNav, { passive: true });
  updateActiveNav();

  // Pre-select room from card Book buttons or modal Claim Offer
  const roomSelect = document.getElementById("roomType");
  document.querySelectorAll("[data-room]").forEach(function (btn) {
    btn.addEventListener("click", function () {
      if (roomSelect) {
        roomSelect.value = btn.getAttribute("data-room");
      }
    });
  });

  // Form validation + success alert
  const form = document.getElementById("bookingForm");
  const alertBox = document.getElementById("bookingSuccessAlert");
  if (form) {
    form.addEventListener("submit", function (event) {
      event.preventDefault();
      event.stopPropagation();

      form.classList.add("was-validated");
      if (!form.checkValidity()) {
        if (alertBox) alertBox.classList.add("d-none");
        return;
      }

      if (alertBox) {
        alertBox.classList.remove("d-none");
        alertBox.scrollIntoView({ behavior: "smooth", block: "nearest" });
      }
    });
  }
});
