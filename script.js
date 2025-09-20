// Navbar scroll effect
window.addEventListener("scroll", () => {
  const navbar = document.getElementById("navbar");
  navbar.classList.toggle("scrolled", window.scrollY > 50);
});

// Hamburger menu toggle
const hamburger = document.getElementById("hamburger");
const mobileMenu = document.getElementById("mobileMenu");

hamburger.addEventListener("click", () => {
  mobileMenu.classList.toggle("show");
  mobileMenu.classList.toggle("hidden");
});



// Search functionality
const searchInput = document.getElementById("searchInput");
const suggestionsBox = document.getElementById("suggestions");

const sectionMap = {
  "furniture works": "#services",
  "glass works": "#services",
  "tiling": "#services",
  "tv stand décor": "#services",
  "sofa chairs": "#services",
  "doors": "#services",
  "windows": "#services",
  "about": "#about",
  "gallery": "#gallery",
  "contact": "#contact"
};

const items = Object.keys(sectionMap);

function goToSection(query) {
  const sectionId = sectionMap[query.toLowerCase()];
  if (sectionId) {
    document.querySelector(sectionId).scrollIntoView({ behavior: "smooth" });
  }
}

searchInput.addEventListener("input", () => {
  const input = searchInput.value.toLowerCase();
  suggestionsBox.innerHTML = "";

  if (input) {
    const filtered = items.filter(item => item.includes(input));
    if (filtered.length === 0) {
      const li = document.createElement("li");
      li.textContent = "No results";
      suggestionsBox.appendChild(li);
    } else {
      filtered.forEach(item => {
        const li = document.createElement("li");
        li.textContent = item;
        li.addEventListener("click", () => {
          searchInput.value = item;
          suggestionsBox.style.display = "none";
          goToSection(item);
        });
        suggestionsBox.appendChild(li);
      });
    }
    suggestionsBox.style.display = "block";
  } else {
    suggestionsBox.style.display = "none";
  }
});

searchInput.addEventListener("keydown", (e) => {
  if (e.key === "Enter") {
    e.preventDefault();
    const firstSuggestion = suggestionsBox.querySelector("li");
    if (firstSuggestion && firstSuggestion.textContent !== "No results") {
      const selected = firstSuggestion.textContent;
      searchInput.value = selected;
      goToSection(selected);
    }
    suggestionsBox.style.display = "none";
  }
});

// Fade-in animations
const fadeEls = document.querySelectorAll(".fade-in");
const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) entry.target.classList.add("visible");
  });
});
fadeEls.forEach(el => observer.observe(el));

// Gallery lightbox

// Lightbox functionality
const lightbox = document.getElementById("lightbox");
const lightboxImg = document.getElementById("lightboxImg");
const lightboxClose = document.getElementById("lightboxClose");

// Attach click event to gallery images
document.querySelectorAll("#gallery img").forEach(img => {
  img.addEventListener("click", () => {
    lightboxImg.src = img.src;
    lightbox.classList.add("show");
  });
});

// Close lightbox on button click
lightboxClose.addEventListener("click", () => {
  lightbox.classList.remove("show");
});

// Close lightbox on overlay click
lightbox.addEventListener("click", (e) => {
  if (e.target === lightbox) {
    lightbox.classList.remove("show");
  }
});
