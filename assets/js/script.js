
document.addEventListener("DOMContentLoaded", function () {


    // =====================================
    // MSK PRELOADER
    // =====================================


    // =====================================
    // MSK PRELOADER - MINIMUM 2 SECONDS
    // =====================================

    const mskPreloader = document.getElementById("mskPreloader");

    if (mskPreloader) {

        const minimumDisplayTime = 2000;
        const preloaderStartTime = Date.now();

        function hideMSKPreloader() {

            const elapsedTime = Date.now() - preloaderStartTime;
            const remainingTime = Math.max(
                0,
                minimumDisplayTime - elapsedTime
            );

            setTimeout(() => {

                mskPreloader.classList.add("hide-preloader");

                setTimeout(() => {
                    mskPreloader.remove();
                }, 750);

            }, remainingTime);
        }

        if (document.readyState === "complete") {
            hideMSKPreloader();
        } else {
            window.addEventListener("load", hideMSKPreloader, {
                once: true
            });
        }
    }


    // =====================================
    // 1. AUTOMATIC FOOTER YEAR
    // =====================================


    const year = new Date().getFullYear();

    ["currentYear", "footerYear"].forEach(id => {
        const element = document.getElementById(id);
        if (element) {
            element.textContent = year;
        }
    });


    // =====================================
    // 2. HERO BACKGROUND SLIDER
    // =====================================

    const slides = document.querySelectorAll(".hero-slide");
    const dots = document.querySelectorAll(".hero-dot");

    if (slides.length > 0) {

        let currentSlide = 0;
        let sliderInterval;

        const reducedMotion = window.matchMedia(
            "(prefers-reduced-motion: reduce)"
        ).matches;

        function showSlide(index) {
            slides.forEach((slide, i) => {
                slide.classList.toggle("active", i === index);
            });

            dots.forEach((dot, i) => {
                dot.classList.toggle("active", i === index);
            });

            currentSlide = index;
        }

        function nextSlide() {
            showSlide((currentSlide + 1) % slides.length);
        }

        function startSlider() {
            clearInterval(sliderInterval);

            if (reducedMotion || slides.length < 2) return;

            sliderInterval = setInterval(nextSlide, 5000);
        }

        dots.forEach(dot => {
            dot.addEventListener("click", function () {
                const index = Number(this.dataset.slide);

                if (Number.isInteger(index) && slides[index]) {
                    showSlide(index);
                    startSlider();
                }
            });
        });

        showSlide(0);
        startSlider();
    }


    // =====================================
    // 3. MOBILE NAVIGATION
    // =====================================

    const navigation = document.getElementById("mainNavigation");

    if (navigation && window.bootstrap) {

        navigation.querySelectorAll(".nav-link").forEach(link => {

            link.addEventListener("click", () => {

                if (
                    window.innerWidth < 992 &&
                    navigation.classList.contains("show")
                ) {
                    window.bootstrap.Collapse
                        .getOrCreateInstance(navigation)
                        .hide();
                }

            });

        });

    }


    // =====================================
    // 4. SCROLL REVEAL ANIMATIONS
    // =====================================

    const revealElements = document.querySelectorAll(".reveal");

    if ("IntersectionObserver" in window) {

        const observer = new IntersectionObserver((entries, observer) => {

            entries.forEach(entry => {

                if (entry.isIntersecting) {
                    entry.target.classList.add("visible");
                    observer.unobserve(entry.target);
                }

            });

        }, {
            threshold: 0.12,
            rootMargin: "0px 0px -40px 0px"
        });

        revealElements.forEach(element => {
            observer.observe(element);
        });

    } else {

        revealElements.forEach(element => {
            element.classList.add("visible");
        });

    }


    // =====================================
    // 5. CLICKABLE SERVICE CARDS
    // =====================================

    document.querySelectorAll(
        ".service-card[data-service-url]"
    ).forEach(card => {

        card.addEventListener("click", event => {

            if (event.target.closest("a, button")) return;

            window.location.href = card.dataset.serviceUrl;

        });

        card.addEventListener("keydown", event => {

            if (event.target !== card) return;

            if (event.key === "Enter" || event.key === " ") {
                event.preventDefault();
                window.location.href = card.dataset.serviceUrl;
            }

        });

    });


    // =====================================
    // 6. WHATSAPP ENQUIRY FORM
    // =====================================

    const enquiryForm = document.getElementById("mskEnquiryForm");

    if (enquiryForm) {

        enquiryForm.addEventListener("submit", function (event) {

            event.preventDefault();

            if (!enquiryForm.reportValidity()) return;

            const name = document.getElementById("mskName")?.value.trim() || "";
            const phone = document.getElementById("mskPhone")?.value.trim() || "";
            const service = document.getElementById("mskService")?.value || "";
            const location = document.getElementById("mskLocation")?.value.trim() || "";
            const message = document.getElementById("mskMessage")?.value.trim() || "";

            const whatsappMessage = [
                "Hello MSK Invisible Grills!",
                "",
                "I would like to make an enquiry.",
                `Name: ${name}`,
                `Phone: ${phone}`,
                `Service: ${service}`,
                `Location: ${location}`,
                `Requirements: ${message || "Not specified"}`
            ].join("\n");

            const whatsappURL =
                "https://wa.me/917995905335?text=" +
                encodeURIComponent(whatsappMessage);

            window.open(
                whatsappURL,
                "_blank",
                "noopener,noreferrer"
            );

        });

    }


    // =====================================
    // 7. BACK TO TOP BUTTON
    // =====================================

    const backToTop = document.getElementById("backToTop");

    if (backToTop) {

        function toggleBackToTop() {

            backToTop.classList.toggle(
                "show",
                window.scrollY > 250
            );

        }

        window.addEventListener("scroll", toggleBackToTop, {
            passive: true
        });

        backToTop.addEventListener("click", function () {

            window.scrollTo({
                top: 0,
                behavior: "smooth"
            });

        });

        // Check initial scroll position
        toggleBackToTop();

    }

// =========================================
// MSK CLOTH HANGER SCROLL ANIMATIONS
// =========================================

const hangerPageSections = [
    ".msk-hanger-showcase",
    ".msk-hanger-compare",
    ".msk-length-section",
    ".msk-hanger-process",
    ".msk-hanger-faq",
    ".msk-hanger-contact",
    ".msk-main-footer"
];

const hangerAnimatedElements = document.querySelectorAll(
    hangerPageSections.join(", ") +
    " h2, " +
    " .msk-hanger-card, " +
    " .msk-length-card, " +
    " .msk-process-step, " +
    " .msk-hanger-faq-list .accordion-item, " +
    " .msk-contact-form-card, " +
    " .msk-footer-column, " +
    " .msk-footer-brand"
);

const hangerReducedMotion = window.matchMedia(
    "(prefers-reduced-motion: reduce)"
).matches;

if (hangerReducedMotion || !("IntersectionObserver" in window)) {
    hangerAnimatedElements.forEach(element => {
        element.classList.add("is-visible");
    });
} else {
    hangerAnimatedElements.forEach((element, index) => {
        element.classList.add("hanger-reveal");

        const parent = element.parentElement;

        if (parent) {
            const siblings = Array.from(parent.children);
            const siblingIndex = siblings.indexOf(element);

            element.style.setProperty(
                "--hanger-delay",
                `${Math.min(siblingIndex, 5) * 100}ms`
            );
        }
    });

    const hangerObserver = new IntersectionObserver(
        (entries, observer) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add("is-visible");
                    observer.unobserve(entry.target);
                }
            });
        },
        {
            threshold: 0.12,
            rootMargin: "0px 0px -45px 0px"
        }
    );

    hangerAnimatedElements.forEach(element => {
        hangerObserver.observe(element);
    });
}


});
const backToTop = document.getElementById("backToTop");

if (backToTop) {
    window.addEventListener("scroll", () => {
        if (window.scrollY > 250) {
            backToTop.classList.add("show");
        } else {
            backToTop.classList.remove("show");
        }
    });

    backToTop.addEventListener("click", () => {
        window.scrollTo({
            top: 0,
            behavior: "smooth"
        });
    });
}
const footerYear = document.getElementById("footerYear");

if (footerYear) {
    footerYear.textContent = new Date().getFullYear();
}
document.querySelectorAll(".mobile-bottom-dock a").forEach(link => {
    const currentPage = window.location.pathname.split("/").pop() || "index.html";
    const linkPage = link.getAttribute("href");

    if (currentPage === linkPage) {
        link.classList.add("active");
    }
});

// CLOTH HANGER WHATSAPP ENQUIRY FORM

const hangerForm = document.getElementById("mskHangerEnquiryForm");

if (hangerForm) {
    hangerForm.addEventListener("submit", function (event) {
        event.preventDefault();

        if (!hangerForm.reportValidity()) return;

        const name = document.getElementById("hangerCustomerName").value.trim();
        const phone = document.getElementById("hangerCustomerPhone").value.trim();
        const type = document.getElementById("hangerCustomerType").value;
        const size = document.getElementById("hangerCustomerSize").value;
        const location = document.getElementById("hangerCustomerLocation").value.trim();
        const message = document.getElementById("hangerCustomerMessage").value.trim();

        const whatsappMessage = [
            "Hello MSK Invisible Grills!",
            "",
            "I would like to enquire about balcony cloth hanger installation.",
            "",
            `Name: ${name}`,
            `Phone: ${phone}`,
            `Hanger Type: ${type}`,
            `Preferred Length: ${size}`,
            `Location: ${location}`,
            `Additional Requirements: ${message || "Not specified"}`
        ].join("\n");

        const whatsappURL =
            "https://wa.me/917995905335?text=" +
            encodeURIComponent(whatsappMessage);

        window.open(whatsappURL, "_blank", "noopener,noreferrer");
    });
}
