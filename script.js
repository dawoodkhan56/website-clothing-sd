gsap.registerPlugin(ScrollTrigger);

// Header animation
gsap.from(".main-header", { duration: 1, y: -100, opacity: 0, ease: "power2.out" });
gsap.from(".main-header .logo", { duration: 1, x: -50, opacity: 0, ease: "power2.out", delay: 0.5 });
gsap.from(".main-nav ul li", { duration: 0.8, opacity: 0, y: -20, stagger: 0.2, ease: "power2.out", delay: 0.8 });

// Hero section animation
gsap.from(".hero-section h1", { duration: 1, y: 50, opacity: 0, ease: "power2.out", delay: 1 });
gsap.from(".hero-section p", { duration: 1, y: 50, opacity: 0, ease: "power2.out", delay: 1.2 });
gsap.from(".cta-button", { duration: 1, y: 50, opacity: 0, ease: "power2.out", delay: 1.4 });

// Scroll-triggered animations for clothing sections
gsap.utils.toArray(".clothing-section").forEach(section => {
    gsap.from(section.children, {
        opacity: 0,
        y: 50,
        stagger: 0.2,
        duration: 1,
        ease: "power2.out",
        scrollTrigger: {
            trigger: section,
            start: "top 80%",
            end: "bottom 20%",
            toggleActions: "play none none reverse",
            // markers: true, // Uncomment for debugging scroll trigger
        }
    });
});

// Animation for items within collection grids
gsap.utils.toArray(".collection-grid .item").forEach(item => {
    gsap.from(item, {
        opacity: 0,
        y: 50,
        duration: 0.8,
        ease: "power2.out",
        scrollTrigger: {
            trigger: item,
            start: "top 90%",
            toggleActions: "play none none reverse",
            // markers: true,
        }
    });
});

// Header scroll effect
window.addEventListener("scroll", () => {
    const header = document.querySelector(".main-header");
    if (window.scrollY > 50) {
        header.classList.add("scrolled");
    } else {
        header.classList.remove("scrolled");
    }
});