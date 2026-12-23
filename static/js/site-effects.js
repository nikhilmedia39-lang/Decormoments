(function () {
    "use strict";

    const header = document.querySelector(".site-header");
    const menuButton = document.querySelector(".hamburger");
    const nav = document.getElementById("navLinks");

    function setMenuOpen(isOpen) {
        if (!menuButton || !nav) {
            return;
        }

        nav.classList.toggle("mobile-open", isOpen);
        menuButton.classList.toggle("open", isOpen);
        menuButton.setAttribute("aria-expanded", String(isOpen));
        menuButton.setAttribute(
            "aria-label",
            isOpen ? "Close navigation menu" : "Open navigation menu"
        );
    }

    if (menuButton && nav) {
        menuButton.addEventListener("click", function () {
            setMenuOpen(menuButton.getAttribute("aria-expanded") !== "true");
        });

        nav.addEventListener("click", function (event) {
            if (event.target.closest("a")) {
                setMenuOpen(false);
            }
        });

        document.addEventListener("keydown", function (event) {
            if (event.key === "Escape" && menuButton.getAttribute("aria-expanded") === "true") {
                setMenuOpen(false);
                menuButton.focus();
            }
        });

        window.addEventListener("resize", function () {
            if (window.innerWidth > 992) {
                setMenuOpen(false);
            }
        });
    }

    const progressBar = document.querySelector("[data-scroll-progress]");
    const backToTop = document.querySelector("[data-back-to-top]");
    let scrollUpdateScheduled = false;

    function updateScrollUI() {
        const scrollableHeight = document.documentElement.scrollHeight - window.innerHeight;
        const progress = scrollableHeight > 0 ? window.scrollY / scrollableHeight : 0;

        if (progressBar) {
            progressBar.style.transform = "scaleX(" + Math.min(Math.max(progress, 0), 1) + ")";
        }

        if (backToTop) {
            backToTop.classList.toggle("is-visible", window.scrollY > window.innerHeight * 0.6);
        }

        if (header) {
            header.classList.toggle("is-scrolled", window.scrollY > 8);
        }

        scrollUpdateScheduled = false;
    }

    window.addEventListener("scroll", function () {
        if (!scrollUpdateScheduled) {
            scrollUpdateScheduled = true;
            window.requestAnimationFrame(updateScrollUI);
        }
    }, { passive: true });
    window.addEventListener("resize", updateScrollUI);
    updateScrollUI();

    if (backToTop) {
        backToTop.addEventListener("click", function () {
            window.scrollTo({
                top: 0,
                behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth"
            });
        });
    }

    function setFaqOpen(item, isOpen) {
        const trigger = item.querySelector(".faq-trigger");
        const answer = item.querySelector(".faq-answer");

        if (!trigger || !answer) {
            return;
        }

        if (isOpen) {
            const accordion = item.closest("[data-accordion='single']");
            if (accordion) {
                accordion.querySelectorAll(".faq-item.active").forEach(function (openItem) {
                    if (openItem !== item) {
                        setFaqOpen(openItem, false);
                    }
                });
            }

            item.classList.add("active");
            trigger.setAttribute("aria-expanded", "true");
            answer.setAttribute("aria-hidden", "false");
            answer.style.maxHeight = "none";
            return;
        }

        answer.style.maxHeight = answer.scrollHeight + "px";
        item.classList.remove("active");
        trigger.setAttribute("aria-expanded", "false");
        answer.setAttribute("aria-hidden", "true");
        window.requestAnimationFrame(function () {
            answer.style.maxHeight = "0px";
        });
    }

    document.addEventListener("click", function (event) {
        const trigger = event.target.closest(".faq-trigger");
        if (trigger) {
            const item = trigger.closest(".faq-item");
            setFaqOpen(item, trigger.getAttribute("aria-expanded") !== "true");
        }

    });

    function testimonialStep(track) {
        const card = track.querySelector(".testimonial-card");
        const gap = Number.parseFloat(window.getComputedStyle(track).columnGap) || 0;
        return (card ? card.getBoundingClientRect().width : track.clientWidth) + gap;
    }

    function scrollTestimonials(track, direction) {
        const step = testimonialStep(track);
        const currentIndex = Math.round(track.scrollLeft / step);
        const maxIndex = Math.round((track.scrollWidth - track.clientWidth) / step);
        const targetIndex = Math.min(Math.max(currentIndex + direction, 0), maxIndex);

        track.scrollTo({
            left: targetIndex * step,
            behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth"
        });
    }

    document.querySelectorAll("[data-testimonial-scroll]").forEach(function (control) {
        control.addEventListener("click", function () {
            const layout = control.closest(".testimonial-layout");
            const track = layout && layout.querySelector(".testimonial-right");
            if (!track) {
                return;
            }

            const direction = Number(control.dataset.testimonialScroll);
            scrollTestimonials(track, direction);
        });
    });

    window.addEventListener("resize", function () {
        document.querySelectorAll(".faq-item.active .faq-answer").forEach(function (answer) {
            answer.style.maxHeight = answer.scrollHeight + "px";
        });
    });

    document.querySelectorAll(".testimonial-right").forEach(function (track) {
        let dragStartX = 0;
        let dragStartScroll = 0;
        let isDragging = false;

        track.addEventListener("keydown", function (event) {
            if (event.key === "ArrowLeft" || event.key === "ArrowRight") {
                event.preventDefault();
                scrollTestimonials(track, event.key === "ArrowRight" ? 1 : -1);
            }
        });

        track.addEventListener("pointerdown", function (event) {
            if (event.pointerType === "mouse" && event.button !== 0) {
                return;
            }
            isDragging = true;
            dragStartX = event.clientX;
            dragStartScroll = track.scrollLeft;
            track.style.scrollBehavior = "auto";
            track.style.scrollSnapType = "none";
            track.style.userSelect = "none";
            track.setPointerCapture(event.pointerId);
        });

        track.addEventListener("pointermove", function (event) {
            if (!isDragging) {
                return;
            }
            event.preventDefault();
            track.scrollLeft = dragStartScroll - (event.clientX - dragStartX);
        });

        function endDrag(event) {
            if (!isDragging) {
                return;
            }
            isDragging = false;
            if (track.hasPointerCapture(event.pointerId)) {
                track.releasePointerCapture(event.pointerId);
            }

            const step = testimonialStep(track);
            const cancelled = event.type === "pointercancel";
            const distance = cancelled ? 0 : dragStartX - event.clientX;
            const startIndex = Math.round((cancelled ? track.scrollLeft : dragStartScroll) / step);
            const threshold = Math.min(70, step * 0.18);
            const direction = Math.abs(distance) > threshold ? Math.sign(distance) : 0;
            const maxIndex = Math.round((track.scrollWidth - track.clientWidth) / step);
            const targetIndex = Math.min(Math.max(startIndex + direction, 0), maxIndex);
            track.style.scrollBehavior = "";
            track.style.scrollSnapType = "";
            track.style.userSelect = "";
            track.scrollTo({
                left: targetIndex * step,
                behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth"
            });
        }

        track.addEventListener("pointerup", endDrag);
        track.addEventListener("pointercancel", endDrag);
    });

    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduceMotion) {
        return;
    }

    const canHover = window.matchMedia("(hover: hover) and (pointer: fine)").matches;
    const revealTargets = document.querySelectorAll(
        ".ga-home-hero .ga-hero-copy, " +
        ".ga-about-hero .ga-hero-copy, " +
        ".ga-person, " +
        ".ga-timeline-item, " +
        ".ga-beliefs, " +
        ".ga-stories, " +
        ".ga-cta-band, " +
        ".ga-final-line, " +
        ".category-detail-page .hero-content, " +
        ".category-detail-page .hero-visual, " +
        ".section-categories .celebration-header, " +
        ".section-categories .celebration-card, " +
        ".category-section .section-heading, " +
        ".service-grid .service-card, " +
        ".style-grid .style-card, " +
        ".pricing-box, " +
        ".features-grid .feature-item, " +
        ".gallery-grid .gallery-card, " +
        ".catoery_process-card, " +
        ".review-grid .review-card, " +
        ".section-dream-gift .dream-copy, " +
        ".section-dream-gift .dream-form-wrap, " +
        ".ga-trust .ga-section-head, " +
        ".ga-trust .ga-trust-card, " +
        ".section-testimonials .testimonial-left, " +
        ".section-testimonials .testimonial-card, " +
        ".section-faq .section-header, " +
        ".section-faq .faq-item, " +
        ".shop-header, " +
        ".product-grid .product-card, " +
        ".product-details-card, " +
        ".final-content"
    );

    if ("IntersectionObserver" in window && revealTargets.length) {
        const observer = new IntersectionObserver(function (entries) {
            entries.forEach(function (entry) {
                if (entry.isIntersecting) {
                    entry.target.classList.add("is-visible");
                    observer.unobserve(entry.target);
                }
            });
        }, {
            threshold: 0.12,
            rootMargin: "0px 0px -24px 0px"
        });

        revealTargets.forEach(function (element) {
            const siblings = Array.from(element.parentElement.children);
            const siblingIndex = siblings.indexOf(element);
            element.style.setProperty(
                "--motion-delay",
                Math.min(siblingIndex, 5) * 75 + "ms"
            );
            element.classList.add("motion-reveal");
            observer.observe(element);
        });
        document.documentElement.classList.add("motion-ready");
    }

    if (canHover) {
        const tiltTargets = document.querySelectorAll(
            ".section-categories .celebration-card, " +
            ".service-grid .service-card, " +
            ".style-grid .style-card, " +
            ".pricing-box, " +
            ".review-grid .review-card, " +
            ".section-dream-gift .dream-form-wrap, " +
            ".ga-trust-card, " +
            ".product-grid .product-card, " +
            ".product-details-card"
        );

        tiltTargets.forEach(function (element) {
            element.classList.add("motion-tilt");
            element.addEventListener("pointermove", function (event) {
                if (event.pointerType === "touch") {
                    return;
                }

                const bounds = element.getBoundingClientRect();
                const x = (event.clientX - bounds.left) / bounds.width - 0.5;
                const y = (event.clientY - bounds.top) / bounds.height - 0.5;

                element.style.setProperty("--tilt-x", (-y * 3.5).toFixed(2) + "deg");
                element.style.setProperty("--tilt-y", (x * 3.5).toFixed(2) + "deg");
            });
            element.addEventListener("pointerleave", function () {
                element.style.setProperty("--tilt-x", "0deg");
                element.style.setProperty("--tilt-y", "0deg");
            });
        });
    }

    const parallaxTargets = document.querySelectorAll(".hero:not(.category-hero), .final-cta");
    if (canHover) {
        parallaxTargets.forEach(function (element) {
            element.classList.add("motion-parallax");
            element.addEventListener("pointermove", function (event) {
                if (event.pointerType === "touch") {
                    return;
                }

                const bounds = element.getBoundingClientRect();
                const x = (event.clientX - bounds.left) / bounds.width - 0.5;
                const y = (event.clientY - bounds.top) / bounds.height - 0.5;
                element.style.setProperty("--parallax-x", (-x * 8).toFixed(2) + "px");
                element.style.setProperty("--parallax-y", (-y * 8).toFixed(2) + "px");
            });
            element.addEventListener("pointerleave", function () {
                element.style.setProperty("--parallax-x", "0px");
                element.style.setProperty("--parallax-y", "0px");
            });
        });
    }

    document.querySelectorAll(
        ".btn-primary, .btn-secondary, .ga-btn, .category-explore, " +
        ".section-categories .celebration-card, .service-grid .service-card, .pricing-box"
    ).forEach(function (element) {
        element.classList.add("motion-glow");
        if (element.matches(".celebration-card, .service-card, .pricing-box")) {
            element.classList.add("motion-shimmer");
        }
    });
})();
