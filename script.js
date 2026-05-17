// =========================
// PRELOADER
// =========================

window.addEventListener("load", () => {
  const loader = document.querySelector(".loader");

  if (loader) {
    loader.style.opacity = "0";

    setTimeout(() => {
      loader.style.display = "none";
    }, 500);
  }
});



// =========================
// TYPING EFFECT
// =========================

const texts = [
  "Frontend Developer",
  "Creative Designer",
  "UI Enthusiast",
  "Future Full Stack Developer"
];

let count = 0;
let index = 0;
let currentText = "";
let letter = "";

(function type() {

  if (count === texts.length) {
    count = 0;
  }

  currentText = texts[count];
  letter = currentText.slice(0, ++index);

  document.querySelector(".typing").textContent = letter;

  if (letter.length === currentText.length) {

    count++;

    index = 0;

    setTimeout(type, 1500);

  } else {

    setTimeout(type, 100);

  }

})();



// =========================
// SCROLL PROGRESS BAR
// =========================

window.addEventListener("scroll", () => {

  const scrollTop =
    document.documentElement.scrollTop;

  const scrollHeight =
    document.documentElement.scrollHeight -
    document.documentElement.clientHeight;

  const progress =
    (scrollTop / scrollHeight) * 100;

  document.getElementById("progress-bar").style.width =
    progress + "%";

});



// =========================
// BACK TO TOP BUTTON
// =========================

const scrollBtn =
  document.getElementById("scrollBtn");

window.addEventListener("scroll", () => {

  if (window.scrollY > 300) {

    scrollBtn.style.opacity = "1";
    scrollBtn.style.visibility = "visible";

  } else {

    scrollBtn.style.opacity = "0";
    scrollBtn.style.visibility = "hidden";

  }

});

scrollBtn.addEventListener("click", () => {

  window.scrollTo({
    top: 0,
    behavior: "smooth"
  });

});



// =========================
// ACTIVE NAVBAR LINK
// =========================

const sections =
  document.querySelectorAll("section");

const navLinks =
  document.querySelectorAll(".nav-links a");

window.addEventListener("scroll", () => {

  let current = "";

  sections.forEach((section) => {

    const sectionTop =
      section.offsetTop - 200;

    if (pageYOffset >= sectionTop) {

      current =
        section.getAttribute("id");

    }

  });

  navLinks.forEach((link) => {

    link.classList.remove("active");

    if (
      link.getAttribute("href")
      .includes(current)
    ) {

      link.classList.add("active");

    }

  });

});



// =========================
// DARK MODE
// =========================

const themeToggle =
  document.querySelector(".theme-toggle");

themeToggle.addEventListener("click", () => {

  document.body.classList.toggle("dark-mode");

  if (
    document.body.classList.contains("dark-mode")
  ) {

    themeToggle.innerHTML =
      '<i class="fa-solid fa-sun"></i>';

  } else {

    themeToggle.innerHTML =
      '<i class="fa-solid fa-moon"></i>';

  }

});



// =========================
// SCROLL REVEAL
// =========================

ScrollReveal().reveal(
  ".hero-left",
  {
    origin: "left",
    distance: "50px",
    duration: 1200,
    reset: false
  }
);

ScrollReveal().reveal(
  ".hero-right",
  {
    origin: "right",
    distance: "50px",
    duration: 1200,
    reset: false
  }
);

ScrollReveal().reveal(
  ".card, .skills-box, .project-card, .stat-card, .contact-left, .contact-right",
  {
    origin: "bottom",
    distance: "40px",
    duration: 1000,
    interval: 120,
    reset: false
  }
);



// =========================
// PROJECT FILTER
// =========================

const filterButtons =
  document.querySelectorAll(".filter-btn");

const projectCards =
  document.querySelectorAll(".project-card");

filterButtons.forEach((button) => {

  button.addEventListener("click", () => {

    filterButtons.forEach((btn) => {
      btn.classList.remove("active");
    });

    button.classList.add("active");

    const filter =
      button.getAttribute("data-filter");

    projectCards.forEach((card) => {

      if (
        filter === "all" ||
        card.classList.contains(filter)
      ) {

        card.style.display = "block";

      } else {

        card.style.display = "none";

      }

    });

  });

});



// =========================
// NAVBAR BACKGROUND
// =========================

window.addEventListener("scroll", () => {

  const navbar =
    document.querySelector(".navbar");

  if (window.scrollY > 50) {

    navbar.style.background =
      "rgba(255,255,255,0.95)";

    navbar.style.boxShadow =
      "0 10px 30px rgba(0,0,0,0.08)";

  } else {

    navbar.style.background =
      "rgba(255,255,255,0.85)";

    navbar.style.boxShadow =
      "none";

  }

});



// =========================
// COUNTER ANIMATION
// =========================

const counters =
  document.querySelectorAll(".counter");

const speed = 200;

counters.forEach((counter) => {

  const updateCount = () => {

    const target =
      +counter.getAttribute("data-target");

    const count =
      +counter.innerText;

    const increment =
      target / speed;

    if (count < target) {

      counter.innerText =
        Math.ceil(count + increment);

      setTimeout(updateCount, 15);

    } else {

      counter.innerText = target;

    }

  };

  updateCount();

});



// =========================
// SIMPLE BUTTON HOVER EFFECT
// =========================

const buttons =
  document.querySelectorAll(".btn");

buttons.forEach((button) => {

  button.addEventListener("mouseenter", () => {

    button.style.transform =
      "translateY(-3px)";

  });

  button.addEventListener("mouseleave", () => {

    button.style.transform =
      "translateY(0px)";

  });

});



// =========================
// SMOOTH SECTION SPACING FIX
// =========================

document.querySelectorAll("section").forEach((section) => {

  section.style.scrollMarginTop = "120px";

});
