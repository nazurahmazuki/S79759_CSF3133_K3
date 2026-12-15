// 4. Automatic Slideshow
const slides = [
  {
    img: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=900",
    caption: "Sunny Coastlines & Calm Waters",
  },
  {
    img: "https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?w=900",
    caption: "Misty Mountain Trails",
  },
  {
    img: "https://images.unsplash.com/photo-1513635269975-59663e0ac1ad?w=900",
    caption: "Historic City Streets",
  },
];

let slideIndex = 0;

// Change slide every 3 seconds
setInterval(function () {
  slideIndex = (slideIndex + 1) % slides.length;
  document.getElementById("slide-img").src = slides[slideIndex].img;
  document.getElementById("slide-caption").textContent =
    slides[slideIndex].caption;
}, 3000);

// 6. Progress Bar
let currentProgress = 70;

function updateProgress() {
  if (currentProgress < 100) {
    currentProgress += 10;
  } else {
    currentProgress = 20; // Reset after reaching 100%
  }

  const bar = document.getElementById("progress-bar");
  bar.style.width = currentProgress + "%";
  bar.textContent = currentProgress + "%";
}

// 7. Collapsible Section
function toggleFaq() {
  const panel = document.getElementById("faq-content");
  if (panel.style.display === "block") {
    panel.style.display = "none";
  } else {
    panel.style.display = "block";
  }
}

// 2. Form on Image submission message
function handleSignup(event) {
  event.preventDefault(); // Prevents page reload
  const name = document.getElementById("name").value;
  document.getElementById("form-msg").textContent =
    "Thanks for signing up, " + name + "!";
  event.target.reset();
}
