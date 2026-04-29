document.addEventListener('DOMContentLoaded', () => {
    // 1. Register GSAP ScrollTrigger
    gsap.registerPlugin(ScrollTrigger);

    // Tell ScrollTrigger to watch our scroll-snap container instead of window
    ScrollTrigger.defaults({
        scroller: ".slide-container"
    });

    // 2. Initial Page Entry Transition
    const tl = gsap.timeline();

    tl.to('.page-transition', {
        yPercent: -100,
        duration: 1.5,
        ease: "power4.inOut",
        delay: 0.8 // give time to enjoy the doodle loader
    })
    .from('nav .logo, .nav-links a, .nav-actions', {
        y: -20,
        opacity: 0,
        duration: 0.6,
        stagger: 0.1,
        ease: "power2.out"
    }, "-=0.5")
    .from('.hero-title, .hero-subtitle', {
        y: 50,
        opacity: 0,
        duration: 0.8,
        stagger: 0.2,
        ease: "power3.out"
    }, "-=0.4")
    .fromTo('.marker-circle path', 
        { strokeDasharray: 600, strokeDashoffset: 600 },
        { strokeDashoffset: 0, duration: 1.5, ease: "power2.out" },
        "-=0.2"
    )
    .fromTo('.marker-underline path', 
        { strokeDasharray: 400, strokeDashoffset: 400 },
        { strokeDashoffset: 0, duration: 1, ease: "power2.out" },
        "-=1"
    );

    // 3. Eye Tracking Logic
    const massivePupils = document.querySelectorAll('.floating-eyes circle');
    
    document.addEventListener('mousemove', (e) => {
        const x = e.clientX / window.innerWidth;
        const y = e.clientY / window.innerHeight;

        massivePupils.forEach(pupil => {
            const moveX = (x - 0.5) * 15;
            const moveY = (y - 0.5) * 15;
            gsap.to(pupil, { x: moveX, y: moveY, duration: 0.2, ease: "power2.out" });
        });
    });

    // 4. Massive Text Parallax Scrolling
    const letters = document.querySelectorAll('.letter');
    
    letters.forEach((letter, index) => {
        const speed = (index % 2 === 0) ? 1.5 : -1.5;
        const yOffset = (index * 50) - 100;

        gsap.to(letter, {
            y: yOffset,
            x: speed * 50,
            rotation: speed * 10,
            ease: "none",
            scrollTrigger: {
                trigger: '.massive-text-section',
                start: "top bottom",
                end: "bottom top",
                scrub: 1
            }
        });
    });

    // 5. Fade in sections as you scroll down
    const blocks = document.querySelectorAll('.content-block');
    blocks.forEach(block => {
        gsap.from(block, {
            y: 50,
            opacity: 0,
            duration: 1,
            scrollTrigger: {
                trigger: block,
                start: "top 80%",
                toggleActions: "play none none reverse"
            }
        });
    });

    // 6. Smooth scroll for Nav links (hijack links to scroll inside container)
    document.querySelectorAll('nav a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const targetId = this.getAttribute('href');
            const targetEl = document.querySelector(targetId);
            const container = document.querySelector('.slide-container');
            if (targetEl && container) {
                // Scroll container to the target section
                container.scrollTo({
                    top: targetEl.offsetTop,
                    behavior: 'smooth'
                });
            }
        });
    });
});
