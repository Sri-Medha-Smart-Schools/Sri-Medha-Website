// HERO TYPING
const heroText = "Smart Learning for a Smarter Future";
let heroIndex = 0;

function typeHeroText() {
  if (heroIndex < heroText.length) {
    document.getElementById("typing-text").innerHTML += heroText.charAt(heroIndex);
    heroIndex++;
    setTimeout(typeHeroText, 50);
  }
}

// MULTI TEXT + IMAGE
const data = [
  { text: "Smart Learning Environment", image: "images/smart.jpg" },
  { text: "Digital Classrooms & Technology", image: "images/classroom.jpg" },
  { text: "Experienced Faculty & Guidance", image: "images/faculty.jpg" },
  { text: "Building Bright Futures", image: "images/schools.jpeg" }
];

let index = 0;
let charIndex = 0;
let isDeleting = false;

function changeImageSlide(newSrc) {
  const img = document.getElementById("slider-image");

  img.style.transform = "translateX(-100%)";
  img.style.opacity = "0";

  setTimeout(() => {
    img.src = newSrc;

    img.style.transform = "translateX(100%)";

    setTimeout(() => {
      img.style.transform = "translateX(0)";
      img.style.opacity = "1";
    }, 50);

  }, 500);
}

function typeMultiText() {
  let current = data[index];
  let fullText = current.text;

  document.getElementById("multi-text").innerHTML =
    fullText.substring(0, charIndex);

  if (charIndex === 0 && !isDeleting) {
    changeImageSlide(current.image);
  }

  if (!isDeleting && charIndex < fullText.length) {
    charIndex++;
    setTimeout(typeMultiText, 50);
  } else if (isDeleting && charIndex > 0) {
    charIndex--;
    setTimeout(typeMultiText, 30);
  } else {
    isDeleting = !isDeleting;

    if (!isDeleting) {
      index = (index + 1) % data.length;
    }

    setTimeout(typeMultiText, 1000);
  }
}

// MOBILE MENU
function toggleMenu() {
  document.getElementById("navMenu").classList.toggle("active");
}

// LOAD
window.addEventListener("load", function () {
  typeHeroText();
  typeMultiText();
});


// Show popup on load
window.addEventListener("load", function () {
  document.getElementById("popup").style.display = "flex";
});

// Close popup
function closePopup() {
  document.getElementById("popup").style.display = "none";
}