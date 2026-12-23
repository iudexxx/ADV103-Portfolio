// WELCOME MESSAGE
window.addEventListener("load", function() {
    console.log("Welcome to Jose Rickinel Moraga Jr.'s Portfolio!");
});


// NAVIGATION LINKS
const navLinks = document.querySelectorAll(".nav-links a");

navLinks.forEach(function(link) {
    link.addEventListener("click", function() {
        console.log("Navigating to: " + link.textContent);
    });
});


// DARK MODE TOGGLE
const themeToggle = document.getElementById("theme-toggle");

const savedTheme = localStorage.getItem("portfolio-theme");

if (savedTheme === "dark") {
    document.body.classList.add("dark-mode");
}

function updateThemeButton() {

    if (!themeToggle) return;

    const isDarkMode = document.body.classList.contains("dark-mode");

    themeToggle.setAttribute(
        "aria-label",
        isDarkMode ? "Switch to light mode" : "Switch to dark mode"
    );

    themeToggle.setAttribute(
        "title",
        isDarkMode ? "Switch to light mode" : "Switch to dark mode"
    );
}

updateThemeButton();

if (themeToggle) {
    themeToggle.addEventListener("click", function() {

        document.body.classList.toggle("dark-mode");

        const currentTheme = document.body.classList.contains("dark-mode")
            ? "dark"
            : "light";

        localStorage.setItem("portfolio-theme", currentTheme);

        updateThemeButton();

    });
}


// TYPING ANIMATION
const typingText = document.getElementById("typing-text");

if (typingText) {

    const phrases = [
        "BS Information Technology Student",
        "Computer Enthusiast",
        "Technology Learner"
    ];

    let phraseIndex = 0;
    let charIndex = 0;
    let deleting = false;

    typingText.textContent = "";

    function typeEffect() {

        const currentPhrase = phrases[phraseIndex];

        if (deleting) {

            charIndex--;

        } else {

            charIndex++;

        }

        typingText.textContent = currentPhrase.substring(0, charIndex);

        let delay = deleting ? 45 : 85;

        if (!deleting && charIndex === currentPhrase.length) {

            deleting = true;
            delay = 1500;

        } else if (deleting && charIndex === 0) {

            deleting = false;

            phraseIndex = (phraseIndex + 1) % phrases.length;

            delay = 400;

        }

        setTimeout(typeEffect, delay);

    }

    typeEffect();

}


// BACK TO TOP BUTTON
const backToTop = document.getElementById("back-to-top");

if (backToTop) {

    window.addEventListener("scroll", function() {

        if (window.scrollY > 300) {

            backToTop.classList.add("show");

        } else {

            backToTop.classList.remove("show");

        }

    });

    backToTop.addEventListener("click", function() {

        window.scrollTo({
            top: 0,
            behavior: "smooth"
        });

    });

}


// ACTIVE NAVIGATION LINK ON SCROLL (only for same-page # hash links)
const sections = document.querySelectorAll("section[id]");

if (sections.length > 0) {

    window.addEventListener("scroll", function() {

        let currentSection = "";

        sections.forEach(function(section) {

            const sectionTop = section.offsetTop - 160;

            if (window.scrollY >= sectionTop) {
                currentSection = section.getAttribute("id");
            }

        });

        navLinks.forEach(function(link) {

            link.classList.remove("active-link");

            if (link.getAttribute("href") === "#" + currentSection) {
                link.classList.add("active-link");
            }

        });

    });

}