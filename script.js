
// =========================================
// ANJALI VISHWAKARMA - PORTFOLIO JAVASCRIPT
// Vanilla JavaScript
// =========================================


document.addEventListener("DOMContentLoaded", () => {

    // ELEMENTS

    const themeToggle = document.getElementById("themeToggle");

    const themeIcon = document.getElementById("themeIcon");

    const menuToggle = document.getElementById("menuToggle");

    const navLinks = document.getElementById("navLinks");

    const currentYear = document.getElementById("currentYear");


    // =====================================
    // 1. DARK / LIGHT THEME
    // =====================================

    const savedTheme = localStorage.getItem("portfolio-theme");

    const systemPrefersDark =
        window.matchMedia &&
        window.matchMedia("(prefers-color-scheme: dark)").matches;

    const initialTheme =
        savedTheme || (systemPrefersDark ? "dark" : "light");


    function applyTheme(theme) {

        document.documentElement.setAttribute("data-theme", theme);

        localStorage.setItem("portfolio-theme", theme);

        if (theme === "dark") {

            themeIcon.textContent = "☀";

            themeToggle.setAttribute(
                "aria-label",
                "Switch to light mode"
            );

        } else {

            themeIcon.textContent = "☾";

            themeToggle.setAttribute(
                "aria-label",
                "Switch to dark mode"
            );

        }

    }


    // Apply saved theme when page loads

    applyTheme(initialTheme);


    // Toggle theme on button click

    themeToggle.addEventListener("click", () => {

        const currentTheme =
            document.documentElement.getAttribute("data-theme");

        const newTheme =
            currentTheme === "dark" ? "light" : "dark";

        applyTheme(newTheme);

    });


    // =====================================
    // 2. MOBILE NAVIGATION
    // =====================================

    function closeMenu() {

        navLinks.classList.remove("active");

        menuToggle.classList.remove("active");

        menuToggle.setAttribute("aria-expanded", "false");

        menuToggle.setAttribute("aria-label", "Open navigation");

    }


    menuToggle.addEventListener("click", () => {

        const isOpen = navLinks.classList.toggle("active");

        menuToggle.classList.toggle("active", isOpen);

        menuToggle.setAttribute(
            "aria-expanded",
            String(isOpen)
        );

        menuToggle.setAttribute(
            "aria-label",
            isOpen ? "Close navigation" : "Open navigation"
        );

    });


    // Close menu after selecting a navigation link

    const navigationLinks = navLinks.querySelectorAll("a");

    navigationLinks.forEach(link => {

        link.addEventListener("click", closeMenu);

    });


    // Close menu when Escape is pressed

    document.addEventListener("keydown", event => {

        if (event.key === "Escape") {

            closeMenu();

        }

    });


    // Close menu when screen becomes desktop-sized

    window.addEventListener("resize", () => {

        if (window.innerWidth > 760) {

            closeMenu();

        }

    });


    // =====================================
    // 3. SCROLL REVEAL ANIMATION
    // =====================================

    const revealElements = document.querySelectorAll(".reveal");

    const prefersReducedMotion = window.matchMedia(
        "(prefers-reduced-motion: reduce)"
    ).matches;


    if (prefersReducedMotion) {

        // Do not animate for users who prefer reduced motion.

        revealElements.forEach(element => {

            element.classList.add("visible");

        });

    } else if ("IntersectionObserver" in window) {

        const observer = new IntersectionObserver(
            (entries, observerInstance) => {

                entries.forEach(entry => {

                    if (entry.isIntersecting) {

                        entry.target.classList.add("visible");

                        observerInstance.unobserve(entry.target);

                    }

                });

            },
            {
                threshold: 0.12,
                rootMargin: "0px 0px -40px 0px"
            }
        );


        revealElements.forEach(element => {

            observer.observe(element);

        });

    } else {

        // Fallback for older browsers.

        revealElements.forEach(element => {

            element.classList.add("visible");

        });

    }


    // =====================================
    // 4. AUTOMATIC COPYRIGHT YEAR
    // =====================================

    currentYear.textContent = new Date().getFullYear();


    // =====================================
    // 5. EXTERNAL LINK SECURITY
    // =====================================

    document.querySelectorAll('a[target="_blank"]').forEach(link => {

        link.setAttribute("rel", "noopener noreferrer");

    });

});
