
document.addEventListener("DOMContentLoaded", () => {

    /* ==========================================
       1. HERO IMAGE SLIDESHOW
    ========================================== */

    const heroSlides = document.querySelectorAll(".lux-hero-slide");
    const progressBars = document.querySelectorAll(".lux-progress-bar");
    const slideCurrent = document.getElementById("luxSlideCurrent");

    let currentSlide = 0;
    let heroTimer = null;

    const heroInterval = 4500;

    function showHeroSlide(index) {

        if (!heroSlides.length) return;

        currentSlide = index % heroSlides.length;

        heroSlides.forEach((slide, i) => {
            slide.classList.toggle("active", i === currentSlide);
        });

        progressBars.forEach((bar, i) => {
            bar.classList.toggle("active", i === currentSlide);
        });

        if (slideCurrent) {
            slideCurrent.textContent = String(currentSlide + 1).padStart(2, "0");
        }
    }

    function startHeroSlideshow() {

        if (heroSlides.length <= 1) return;

        clearInterval(heroTimer);

        heroTimer = setInterval(() => {
            showHeroSlide(currentSlide + 1);
        }, heroInterval);
    }

    showHeroSlide(0);
    startHeroSlideshow();


    /* ==========================================
       2. GALLERY CATEGORY FILTER
    ========================================== */

    const filterButtons = document.querySelectorAll(".lux-filter-btn");
    const galleryItems = document.querySelectorAll(".lux-gallery-item");
    const visibleCount = document.getElementById("luxVisibleCount");

    function updateVisibleCount() {

        const count = Array.from(galleryItems).filter(item => {
            return !item.classList.contains("is-filtered");
        }).length;

        if (visibleCount) {
            visibleCount.textContent = count;
        }
    }

    filterButtons.forEach(button => {

        button.addEventListener("click", () => {

            const selectedCategory = button.dataset.filter;

            filterButtons.forEach(btn => {
                btn.classList.remove("active");
                btn.setAttribute("aria-pressed", "false");
            });

            button.classList.add("active");
            button.setAttribute("aria-pressed", "true");

            galleryItems.forEach(item => {

                const categories = (item.dataset.category || "").split(/\s+/);

                const shouldShow =
                    selectedCategory === "all" ||
                    categories.includes(selectedCategory);

                clearTimeout(item.hideTimer);

                if (shouldShow) {

                    item.classList.remove("is-filtering-out");
                    item.classList.remove("is-filtered");

                } else {

                    item.classList.add("is-filtering-out");

                    item.hideTimer = setTimeout(() => {
                        item.classList.add("is-filtered");
                    }, 400);

                }

            });

            updateVisibleCount();

        });

    });

    updateVisibleCount();


    /* ==========================================
       3. PREMIUM GALLERY LIGHTBOX
    ========================================== */

    const lightbox = document.getElementById("luxLightbox");
    const lightboxImage = document.getElementById("luxLightboxImage");
    const lightboxTitle = document.getElementById("luxLightboxTitle");
    const lightboxCategory = document.getElementById("luxLightboxCategory");
    const lightboxCounter = document.getElementById("luxLightboxCounter");

    const closeButton = document.getElementById("luxLightboxClose");
    const prevButton = document.getElementById("luxLightboxPrev");
    const nextButton = document.getElementById("luxLightboxNext");

    const galleryButtons = document.querySelectorAll(".lux-image-button");

    let currentImageIndex = 0;
    let visibleGalleryItems = [];
    let previousFocus = null;

    if (
        lightbox &&
        lightboxImage &&
        lightboxTitle &&
        lightboxCategory &&
        lightboxCounter &&
        closeButton &&
        prevButton &&
        nextButton
    ) {

        function updateGalleryItems() {

            visibleGalleryItems = Array.from(galleryButtons).filter(button => {

                const item = button.closest(".lux-gallery-item");

                return item && !item.classList.contains("is-filtered");

            });

        }

        function showLightboxImage(index) {

            if (!visibleGalleryItems.length) return;

            currentImageIndex =
                (index + visibleGalleryItems.length) %
                visibleGalleryItems.length;

            const button = visibleGalleryItems[currentImageIndex];
            const item = button.closest(".lux-gallery-item");
            const image = button.querySelector("img");

            if (!image) return;

            lightboxImage.classList.remove("is-loaded");

            lightboxImage.onload = () => {
                lightboxImage.classList.add("is-loaded");
            };

            lightboxImage.onerror = () => {
                lightboxImage.classList.remove("is-loaded");
            };

            lightboxImage.src = image.currentSrc || image.src;
            lightboxImage.alt = image.alt || "MSK project photograph";

            const title = item.querySelector(".lux-image-title");
            const category = item.querySelector(".lux-image-category");

            lightboxTitle.textContent =
                title ? title.textContent.trim() : image.alt;

            lightboxCategory.textContent =
                category ? category.textContent.trim() : "MSK PROJECT";

            lightboxCounter.textContent =
                `${currentImageIndex + 1} / ${visibleGalleryItems.length}`;

            if (lightboxImage.complete && lightboxImage.naturalWidth > 0) {
                lightboxImage.classList.add("is-loaded");
            }

        }

        function openLightbox(button) {

            updateGalleryItems();

            const index = visibleGalleryItems.indexOf(button);

            if (index === -1) return;

            previousFocus = document.activeElement;

            lightbox.classList.add("is-open");
            lightbox.setAttribute("aria-hidden", "false");

            document.body.classList.add("lux-lightbox-active");

            showLightboxImage(index);

            closeButton.focus();

        }

        function closeLightbox() {

            lightbox.classList.remove("is-open");
            lightbox.setAttribute("aria-hidden", "true");

            document.body.classList.remove("lux-lightbox-active");

            lightboxImage.onload = null;
            lightboxImage.onerror = null;

            if (previousFocus && previousFocus.isConnected) {
                previousFocus.focus();
            }

        }

        galleryButtons.forEach(button => {

            button.addEventListener("click", () => {
                openLightbox(button);
            });

        });

        closeButton.addEventListener("click", closeLightbox);

        prevButton.addEventListener("click", () => {
            showLightboxImage(currentImageIndex - 1);
        });

        nextButton.addEventListener("click", () => {
            showLightboxImage(currentImageIndex + 1);
        });

        lightbox.addEventListener("click", event => {

            if (event.target === lightbox) {
                closeLightbox();
            }

        });

        document.addEventListener("keydown", event => {

            if (!lightbox.classList.contains("is-open")) return;

            if (event.key === "Escape") {
                closeLightbox();
            }

            if (event.key === "ArrowRight") {
                showLightboxImage(currentImageIndex + 1);
            }

            if (event.key === "ArrowLeft") {
                showLightboxImage(currentImageIndex - 1);
            }

            if (event.key === "Tab") {

                const focusable = [
                    closeButton,
                    prevButton,
                    nextButton
                ];

                const first = focusable[0];
                const last = focusable[focusable.length - 1];

                if (event.shiftKey && document.activeElement === first) {
                    event.preventDefault();
                    last.focus();
                } else if (
                    !event.shiftKey &&
                    document.activeElement === last
                ) {
                    event.preventDefault();
                    first.focus();
                }

            }

        });

        /* MOBILE SWIPE */

        let touchStartX = 0;

        lightbox.addEventListener("touchstart", event => {
            touchStartX = event.changedTouches[0].screenX;
        }, { passive: true });

        lightbox.addEventListener("touchend", event => {

            const touchEndX = event.changedTouches[0].screenX;
            const distance = touchEndX - touchStartX;

            if (Math.abs(distance) < 60) return;

            if (distance < 0) {
                showLightboxImage(currentImageIndex + 1);
            } else {
                showLightboxImage(currentImageIndex - 1);
            }

        }, { passive: true });

    }


    /* ==========================================
       4. PREMIUM SCROLL REVEAL ANIMATIONS
    ========================================== */

    const revealElements = document.querySelectorAll(
        ".lux-hero-content, " +
        ".lux-hero-bottom, " +
        ".lux-collection-heading, " +
        ".lux-filter-wrap, " +
        ".lux-gallery-item, " +
        ".lux-gallery-footnote, " +
        ".lux-enquiry-left, " +
        ".lux-enquiry-right, " +
        ".lux-enquiry-bottom"
    );

    const prefersReducedMotion = window.matchMedia(
        "(prefers-reduced-motion: reduce)"
    ).matches;

    if (prefersReducedMotion || !("IntersectionObserver" in window)) {

        revealElements.forEach(element => {
            element.classList.add("is-visible");
        });

    } else {

        revealElements.forEach((element, index) => {

            element.classList.add("lux-reveal");

            if (element.classList.contains("lux-gallery-item")) {
                element.style.transitionDelay =
                    `${(index % 4) * 90}ms`;
            }

        });

        const revealObserver = new IntersectionObserver(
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
                rootMargin: "0px 0px -40px 0px"
            }
        );

        revealElements.forEach(element => {
            revealObserver.observe(element);
        });

    }


    /* ==========================================
       5. CLEANUP HERO SLIDER WHEN PAGE IS HIDDEN
    ========================================== */

    document.addEventListener("visibilitychange", () => {

        if (document.hidden) {
            clearInterval(heroTimer);
        } else {
            startHeroSlideshow();
        }

    });

});
