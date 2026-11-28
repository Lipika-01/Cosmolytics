
// COSMOLYTICS - COMMON WEBSITE SCRIPT

document.addEventListener("DOMContentLoaded", function () {

    // Current page
    const currentPage = window.location.pathname.split("/").pop() || "index.html";

    // Navigation links
    const pages = [
        { name: "Home", file: "index.html" },
        { name: "About", file: "about.html" },
        { name: "Dashboard", file: "dashboard.html" },
        { name: "Insights", file: "insights.html" },
        { name: "Dataset", file: "dataset.html" },
        { name: "Contact", file: "contact.html" }
    ];

    // Create header
    const header = document.getElementById("site-header");

    if (header) {
        header.innerHTML = `
            <header class="navbar">
                <a href="index.html" class="logo">
                    COSMOLYTICS<span>.</span>
                </a>

                <button class="menu-toggle" id="menuToggle" aria-label="Toggle navigation">
                    ☰
                </button>

                <nav class="nav-links" id="navLinks">
                    ${pages.map(page => `
                        <a href="${page.file}"
                           class="${currentPage === page.file ? "active" : ""}">
                           ${page.name}
                        </a>
                    `).join("")}
                </nav>

                <a href="dashboard.html" class="nav-button">
                    Explore Dashboard ↗
                </a>
            </header>
        `;
    }

    // Mobile navigation
    const menuToggle = document.getElementById("menuToggle");
    const navLinks = document.getElementById("navLinks");

    if (menuToggle && navLinks) {
        menuToggle.addEventListener("click", function () {
            navLinks.classList.toggle("open");
        });
    }

    // Create footer
    const footer = document.getElementById("site-footer");

    if (footer) {
        footer.innerHTML = `
            <footer class="footer">
                <div>
                    <div class="footer-brand">
                        COSMOLYTICS<span>.</span>
                    </div>
                    <p>Decoding the Beauty Industry.</p>
                </div>

                <p>
                    © ${new Date().getFullYear()} Cosmolytics.
                    All rights reserved.
                </p>
            </footer>
        `;
    }

    // Contact form - opens the visitor's email application
    const contactForm = document.getElementById("contactForm");

    if (contactForm) {
        contactForm.addEventListener("submit", function (event) {
            event.preventDefault();

            const name = document.getElementById("name").value.trim();
            const email = document.getElementById("email").value.trim();
            const message = document.getElementById("message").value.trim();

            if (!name || !email || !message) {
                return;
            }

            const subject = encodeURIComponent("Cosmolytics Website Enquiry");
            const body = encodeURIComponent(
                `Name: ${name}\nEmail: ${email}\n\nMessage:\n${message}`
            );

            document.getElementById("formMessage").textContent =
                "Opening your email application...";

            window.location.href =
                `mailto:?subject=${subject}&body=${body}`;
        });
    }

    console.log("Cosmolytics website loaded successfully.");
});
