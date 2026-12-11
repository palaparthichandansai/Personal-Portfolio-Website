
/* =========================
   1. TYPING ANIMATION
========================= */

const roles = [
    "Aspiring Software Developer",
    "Python Programmer",
    "Web Developer",
    "Problem Solver"
];

const typingElement = document.getElementById("typing");

let roleIndex = 0;
let charIndex = 0;
let isDeleting = false;

function typeEffect() {

    const currentRole = roles[roleIndex];

    if (isDeleting) {
        charIndex--;
    } else {
        charIndex++;
    }

    typingElement.textContent =
        currentRole.substring(0, charIndex);

    let speed = isDeleting ? 50 : 100;

    if (!isDeleting && charIndex === currentRole.length) {
        isDeleting = true;
        speed = 1200;
    }

    else if (isDeleting && charIndex === 0) {
        isDeleting = false;
        roleIndex = (roleIndex + 1) % roles.length;
        speed = 400;
    }

    setTimeout(typeEffect, speed);
}

if (typingElement) {
    typeEffect();
}


/* =========================
   2. DARK / LIGHT MODE
========================= */

const themeButton = document.getElementById("theme-toggle");

function updateTheme(theme) {

    document.body.classList.toggle(
        "light-mode",
        theme === "light"
    );

    themeButton.textContent =
        theme === "light" ? "🌙 Dark Mode" : "☀️ Light Mode";

    localStorage.setItem("portfolioTheme", theme);
}

// Load previously selected theme

const savedTheme =
    localStorage.getItem("portfolioTheme") || "dark";

updateTheme(savedTheme);

// Switch theme on button click

themeButton.addEventListener("click", function () {

    const isLight =
        document.body.classList.contains("light-mode");

    updateTheme(isLight ? "dark" : "light");

});


/* =========================
   3. MOBILE NAVIGATION
========================= */

const menuButton = document.getElementById("menu-toggle");
const navbar = document.getElementById("navbar");

menuButton.addEventListener("click", function () {

    navbar.classList.toggle("active");

    menuButton.textContent =
        navbar.classList.contains("active") ? "✕" : "☰";

});

// Close mobile menu after clicking a link

const navLinks = document.querySelectorAll("#navbar a");

navLinks.forEach(function (link) {

    link.addEventListener("click", function () {

        navbar.classList.remove("active");
        menuButton.textContent = "☰";

    });

});


/* =========================
   4. CONTACT FORM VALIDATION
========================= */

const contactForm =
    document.getElementById("contact-form");

const formStatus =
    document.getElementById("form-status");

contactForm.addEventListener("submit", function (event) {

    event.preventDefault();

    const name =
        document.getElementById("name").value.trim();

    const email =
        document.getElementById("email").value.trim();

    const message =
        document.getElementById("message").value.trim();

    const emailPattern =
        /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (name === "" || email === "" || message === "") {

        formStatus.textContent =
            "Please fill in all fields.";

        return;
    }

    if (!emailPattern.test(email)) {

        formStatus.textContent =
            "Please enter a valid email address.";

        return;
    }

    formStatus.textContent =
        "Thank you, " + name + "! Your form is valid.";

    contactForm.reset();

});
