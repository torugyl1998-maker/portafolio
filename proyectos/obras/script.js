/**
 * Obras Civiles HG - Main JavaScript
 * Animations, interactions and functionality
 */

// Register GSAP Plugins
gsap.registerPlugin(ScrollTrigger);

/**
 * Typewriter Effect for Hero Title
 */
function initTypewriterEffect() {
    const heroTitle = document.getElementById('hero-title');
    if (!heroTitle) return;

    const text = heroTitle.textContent;
    heroTitle.textContent = '';
    let index = 0;

    function typeWriter() {
        if (index < text.length) {
            heroTitle.textContent += text.charAt(index);
            index++;
            setTimeout(typeWriter, 100);
        }
    }

    setTimeout(typeWriter, 500);
}

/**
 * Scroll Reveal Animation
 */
function initScrollReveals() {
    gsap.utils.toArray('.scroll-reveal').forEach((element) => {
        gsap.fromTo(
            element,
            {
                opacity: 0,
                y: 30
            },
            {
                opacity: 1,
                y: 0,
                duration: 0.8,
                ease: 'power2.out',
                scrollTrigger: {
                    trigger: element,
                    start: 'top 85%',
                    toggleActions: 'play none none reverse'
                }
            }
        );
    });
}

/**
 * Smooth Scroll for Navigation Links
 */
function initSmoothScroll() {
    document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
        anchor.addEventListener('click', (event) => {
            event.preventDefault();
            const target = document.querySelector(anchor.getAttribute('href'));
            if (target) {
                target.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        });
    });
}

/**
 * Parallax Effect for Hero Section
 */
function initParallaxEffect() {
    window.addEventListener('scroll', () => {
        const scrolled = window.pageYOffset;
        const parallax = document.querySelector('.parallax-road');
        if (parallax) {
            parallax.style.transform = `translateX(${-scrolled * 0.5}px)`;
        }
    });
}

/**
 * Initialize All Functions
 */
function initializeApp() {
    initTypewriterEffect();
    initScrollReveals();
    initSmoothScroll();
    initParallaxEffect();
}

// Initialize on DOM Ready
document.addEventListener('DOMContentLoaded', initializeApp);
