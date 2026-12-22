/* =========================================
   DARK / LIGHT MODE
========================================= */

const themeToggle = document.getElementById("themeToggle");

const themeIcon = document.querySelector(".theme-icon");

const rootElement = document.documentElement;


// Apply saved theme when the website loads

function loadTheme() {

    const savedTheme = localStorage.getItem("portfolio-theme");

    if (savedTheme) {

        rootElement.setAttribute("data-theme", savedTheme);

    } else {

        rootElement.setAttribute("data-theme", "light");

    }

    updateThemeButton();

}


// Update theme button appearance and accessibility label

function updateThemeButton() {

    const currentTheme = rootElement.getAttribute("data-theme");

    if (currentTheme === "dark") {

        themeIcon.textContent = "☼";

        themeToggle.setAttribute(
            "aria-label",
            "Switch to light mode"
        );

    } else {

        themeIcon.textContent = "◐";

        themeToggle.setAttribute(
            "aria-label",
            "Switch to dark mode"
        );

    }

}


// Toggle between light and dark mode

function toggleTheme() {

    const currentTheme = rootElement.getAttribute("data-theme");

    const newTheme = currentTheme === "dark"
        ? "light"
        : "dark";


    rootElement.setAttribute("data-theme", newTheme);


    // Save user preference

    localStorage.setItem("portfolio-theme", newTheme);


    // Update button

    updateThemeButton();

}


// Add click event to theme toggle button

themeToggle.addEventListener("click", toggleTheme);


// Load saved theme

loadTheme();



/* =========================================
   SCROLL REVEAL ANIMATION
========================================= */

const revealElements = document.querySelectorAll(".reveal");


// Check if user prefers reduced motion

const prefersReducedMotion = window.matchMedia(
    "(prefers-reduced-motion: reduce)"
).matches;


if (!prefersReducedMotion) {

    // Create Intersection Observer

    const revealObserver = new IntersectionObserver(

        (entries, observer) => {

            entries.forEach((entry) => {

                if (entry.isIntersecting) {

                    entry.target.classList.add("visible");

                    // Stop observing once the element is visible

                    observer.unobserve(entry.target);

                }

            });

        },

        {
            threshold: 0.15
        }

    );


    // Observe each reveal element

    revealElements.forEach((element) => {

        revealObserver.observe(element);

    });

} else {

    // Show all elements immediately if reduced motion is enabled

    revealElements.forEach((element) => {

        element.classList.add("visible");

    });

}



/* =========================================
   SMOOTH NAVIGATION
========================================= */

const navigationLinks = document.querySelectorAll(
    '.nav-links a, .logo, .text-link[href^="#"]'
);


navigationLinks.forEach((link) => {

    link.addEventListener("click", function (event) {

        const targetId = this.getAttribute("href");


        // Only process internal section links

        if (targetId && targetId.startsWith("#")) {

            const targetSection = document.querySelector(targetId);


            if (targetSection) {

                event.preventDefault();


                targetSection.scrollIntoView({

                    behavior: prefersReducedMotion
                        ? "auto"
                        : "smooth",

                    block: "start"

                });

            }

        }

    });

});



/* =========================================
   FOOTER YEAR
========================================= */

const footerYear = document.querySelector(
    ".footer-container p:last-child"
);


if (footerYear) {

    footerYear.textContent = "© " + new Date().getFullYear();

}