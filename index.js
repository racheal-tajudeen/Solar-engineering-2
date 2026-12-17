document.addEventListener("DOMContentLoaded", function () {
    const toggle = document.querySelector(".menu-toggle");
    const navtext = document.querySelector(".navtext");
    const overlay = document.querySelector(".nav-overlay");
    const dropdown = document.querySelector(".dropdown");
    const dropdownToggle = document.querySelector(".dropdown-toggle");

    // Same width where responsive.css switches to the phone menu
    const MOBILE_WIDTH = 900;

    function isPhone() {
        return window.innerWidth <= MOBILE_WIDTH;
    }

    // Name of the page we are on, e.g. "aircondition.html"
    function pageName(url) {
        const name = url.split("#")[0].split("?")[0].split("/").pop();
        return (name || "index.html").toLowerCase();
    }
    const currentPage = pageName(window.location.pathname);

    // Is the page we are on one of the product pages (Air Conditioning etc.)?
    function onProductPage() {
        if (!dropdown) return false;
        return Array.from(dropdown.querySelectorAll(".dropdown-menu a")).some(function (a) {
            return pageName(a.getAttribute("href") || "") === currentPage;
        });
    }

    function openMenu() {
        navtext.classList.add("active");
        toggle.classList.add("active");
        if (overlay) overlay.classList.add("active");
        document.body.classList.add("menu-open");
        // On a product page, show the products list straight away
        if (dropdown && onProductPage()) dropdown.classList.add("open");
    }

    function closeMenu() {
        if (navtext) navtext.classList.remove("active");
        if (toggle) toggle.classList.remove("active");
        if (overlay) overlay.classList.remove("active");
        if (dropdown) dropdown.classList.remove("open");
        document.body.classList.remove("menu-open");
    }

    // --- 1. Hamburger Menu Toggle ---
    if (toggle && navtext) {
        toggle.addEventListener("click", function () {
            if (navtext.classList.contains("active")) {
                closeMenu();
            } else {
                openMenu();
            }
        });
    }

    // --- 2. Close menu when the dark background is tapped ---
    if (overlay) {
        overlay.addEventListener("click", closeMenu);
    }

    // --- 3. "OUR PRODUCTS" opens/closes the list of product pages ---
    // Works on phones AND big screens.
    if (dropdownToggle && dropdown) {
        dropdownToggle.addEventListener("click", function (e) {
            e.preventDefault();      // "#" link: don't jump to the top
            e.stopPropagation();
            dropdown.classList.toggle("open");
        });

        // Big screens: clicking anywhere else closes the list
        document.addEventListener("click", function (e) {
            if (!isPhone() && !dropdown.contains(e.target)) {
                dropdown.classList.remove("open");
            }
        });
    }

    // --- 4. Links: go to the page and close the menu ---
    // This includes AIR CONDITIONING, HEAT PUMPS, etc. inside the list.
    const allLinks = document.querySelectorAll(".navtext a:not(.dropdown-toggle)");
    allLinks.forEach(function (link) {
        link.addEventListener("click", function () {
            closeMenu();     // the browser then opens the page as normal
        });

        // Highlight the page we are on
        if (pageName(link.getAttribute("href") || "") === currentPage) {
            link.classList.add("current");
        }
    });

    // On a product page, also highlight "OUR PRODUCTS"
    if (dropdownToggle && onProductPage()) {
        dropdownToggle.classList.add("current");
    }

    // --- 5. Escape key closes everything ---
    document.addEventListener("keydown", function (e) {
        if (e.key === "Escape") closeMenu();
    });

    // --- 6. Close Menu if the screen is made bigger again ---
    window.addEventListener("resize", function () {
        if (!isPhone() && navtext && navtext.classList.contains("active")) closeMenu();
    });

    // --- 7. Contact Form Handling ---
    const contactForm = document.querySelector(".contact-form");
    if (contactForm) {
        contactForm.addEventListener("submit", function (e) {
            e.preventDefault();

            const submitBtn = contactForm.querySelector(".submit-btn");
            const originalBtnText = submitBtn.innerText;

            // Show loading state
            submitBtn.innerText = "SENDING...";
            submitBtn.disabled = true;

            // Simulate server delay
            setTimeout(function () {
                contactForm.reset();

                // Success State
                submitBtn.innerText = "MESSAGE SENT! ✓";
                submitBtn.style.backgroundColor = "#28a745";
                submitBtn.style.color = "white";

                alert("Thank you for reaching out! Solar Engineering Ltd has received your message.");

                // Reset button after 3 seconds
                setTimeout(function () {
                    submitBtn.innerText = originalBtnText;
                    submitBtn.disabled = false;
                    submitBtn.style.backgroundColor = "";
                    submitBtn.style.color = "";
                }, 3000);
            }, 1500);
        });
    }
});