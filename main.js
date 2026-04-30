// Initialize Lenis for smooth scrolling
const lenis = new Lenis({
    duration: 1.2,
    easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
    direction: 'vertical',
    gestureDirection: 'vertical',
    smooth: true,
    mouseMultiplier: 1,
    smoothTouch: false,
    touchMultiplier: 2,
    infinite: false,
});

function raf(time) {
    lenis.raf(time);
    requestAnimationFrame(raf);
}
requestAnimationFrame(raf);

gsap.registerPlugin(ScrollTrigger);

document.addEventListener('DOMContentLoaded', () => {
    
    // Smooth Page Entry
    gsap.from('main, .showroom-section, .service-section, .page-header', {
        opacity: 0,
        y: 30,
        duration: 1,
        ease: 'power3.out',
        stagger: 0.1
    });
    
    // Mouse Glow
    const mouseGlow = document.querySelector('.mouse-glow');
    
    window.addEventListener('mousemove', (e) => {
        const posX = e.clientX;
        const posY = e.clientY;

        if (mouseGlow) {
            gsap.to(mouseGlow, {
                x: posX,
                y: posY,
                duration: 0.5,
                ease: 'power2.out'
            });
        }

        // Subtle Cinematic Mouse Parallax for Hero Image
        const heroVisual = document.querySelector('.hero-visual');
        if (heroVisual) {
            const xOffset = (posX / window.innerWidth - 0.5) * 30;
            const yOffset = (posY / window.innerHeight - 0.5) * 30;
            
            gsap.to(heroVisual, {
                x: -xOffset,
                y: -yOffset,
                duration: 2.5,
                ease: 'power2.out'
            });
        }
    });

    // Premium 3D Bike Preloader Animation
    const loaderTL = gsap.timeline();
    const preloader = document.querySelector('.preloader');

    if(preloader) {
        // Stop scrolling while loading
        document.body.style.overflow = 'hidden';

        // Check if this is the home page (has a bike) or a subpage
        const preloaderBike = document.querySelector('.preloader-bike');
        const loaderTextEl = document.querySelector('.preloader-text');
        
        // Split text for individual character reveal (Universal for all pages)
        if (loaderTextEl) {
            const text = loaderTextEl.innerText.trim();
            loaderTextEl.innerHTML = '';
            // Make sure the container holds the bouncing spans properly
            loaderTextEl.style.display = 'flex';
            loaderTextEl.style.justifyContent = 'center';
            text.split('').forEach(char => {
                const span = document.createElement('span');
                span.className = 'loader-char';
                span.innerHTML = char === ' ' ? '&nbsp;' : char;
                loaderTextEl.appendChild(span);
            });
        }

        if (preloaderBike) {
            // ----- HOME PAGE 3D BIKE PRELOADER -----
            gsap.set('.preloader-bike', { x: '-60vw', opacity: 0 });

            // Simulate Riding Motion (Wheels/Suspension bobbing)
            gsap.to('.preloader-bike', {
                y: '-=5',
                duration: 0.15,
                yoyo: true,
                repeat: -1,
                ease: 'sine.inOut'
            });

            // 1. Bike fades in from left
            loaderTL.to('.preloader-bike', {
                opacity: 1,
                duration: 0.4,
                ease: 'power2.out'
            })
            // 2. Bike drives across the screen horizontally
            .to('.preloader-bike', {
                x: '60vw',
                rotation: -2, 
                duration: 2.2,
                ease: 'none'
            }, 0.4)
            // 3. Letters FALL down exactly trailing the back wheel!
            .to('.loader-char', {
                opacity: 1,
                y: 0,
                rotation: 0,
                scale: 1,
                filter: 'blur(0px)',
                duration: 0.6,
                stagger: 0.1, 
                ease: 'bounce.out' 
            }, 1.3)
            // 4. Progress bar fills up
            .to('.preloader-progress-bar', {
                width: '100%',
                duration: 2.2,
                ease: 'power1.inOut'
            }, 0.4);
        } else {
            // ----- SUBPAGE TEXT-ONLY PRELOADER -----
            // Since there is no bike, just drop the text directly with the exact same heavy physics!
            loaderTL.to('.loader-char', {
                opacity: 1,
                y: 0,
                rotation: 0,
                scale: 1,
                filter: 'blur(0px)',
                duration: 0.8,
                stagger: 0.1,
                ease: 'bounce.out'
            }, 0.2); // Start almost immediately
        }

        // 5. Fade the entire preloader out cinematically
        loaderTL.to(preloader, {
            opacity: 0,
            duration: 0.8,
            ease: 'power2.inOut',
            onComplete: () => {
                preloader.style.display = 'none';
                document.body.style.overflow = '';
                initHeroAnimations();
            }
        }, '+=0.2');
    } else {
        initHeroAnimations();
    }

    // Navbar Scroll Effect
    window.addEventListener('scroll', () => {
        const nav = document.querySelector('.navbar');
        if (window.scrollY > 50) {
            nav.style.boxShadow = '0 2px 10px rgba(0,0,0,0.05)';
        } else {
            nav.style.boxShadow = 'none';
        }
    });

    // Smooth scroll for nav links
    document.querySelectorAll('.nav-link, .btn').forEach(link => {
        if (link.getAttribute('href') && link.getAttribute('href').startsWith('#')) {
            link.addEventListener('click', (e) => {
                e.preventDefault();
                const target = document.querySelector(link.getAttribute('href'));
                if(target) lenis.scrollTo(target);
            });
        }
    });

    function initHeroAnimations() {
        // Dynamic Bike Scroll Animation
        const tl = gsap.timeline();
        
        // Entrance
        tl.from('.hero-bike-dynamic', { x: '50vw', opacity: 0, duration: 1.5, ease: 'power3.out' })
          .from('.hero-text-bg.text-left', { x: '-50vw', opacity: 0, duration: 1.5, ease: 'power3.out' }, '-=1.2')
          .from('.hero-text-bg.text-right', { x: '-50vw', opacity: 0, duration: 1.5, ease: 'power3.out' }, '-=1.4')
          .from('.hero-content-overlay', { y: 30, opacity: 0, duration: 1, ease: 'power2.out' }, '-=1');

        // Scroll Parallax (Pulling apart on scroll, coming together on scroll up)
        gsap.to('.hero-bike-container', {
            scrollTrigger: {
                trigger: '.hero-section',
                start: 'top top',
                end: 'bottom top',
                scrub: 1.5 // Increased scrub for smoother follow
            },
            x: '30vw', /* Moves right, away from text */
            y: '10vh',
            scale: 1.15
        });

        gsap.to('.hero-typography', {
            scrollTrigger: {
                trigger: '.hero-section',
                start: 'top top',
                end: 'bottom top',
                scrub: 1.5
            },
            x: '-30vw' /* Moves left uniformly, away from bike */
        });

        // Split Text Preparation for other pages (like page-header)
        const splitTextElements = document.querySelectorAll('.page-header h1');
        splitTextElements.forEach(el => {
            const text = el.innerText.trim();
            el.innerHTML = '';
            const words = text.split(' ');
            words.forEach((word, index) => {
                const wordSpan = document.createElement('span');
                wordSpan.classList.add('split-word');
                wordSpan.style.display = 'inline-block';
                wordSpan.innerText = word + (index < words.length - 1 ? '\u00A0' : '');
                el.appendChild(wordSpan);
            });
        });
        
        gsap.from('.split-word', { y: 30, opacity: 0, filter: 'blur(10px)', duration: 1, stagger: 0.05, ease: 'power3.out', delay: 0.5 });
        gsap.from('.page-header p', { y: 20, opacity: 0, duration: 1, ease: 'power3.out', delay: 0.8 });
    }

    // Scroll Animations for Products with Blur
    const products = gsap.utils.toArray('.product-card');
    products.forEach((product, i) => {
        gsap.from(product, {
            scrollTrigger: {
                trigger: product,
                start: 'top 85%',
            },
            y: 50,
            opacity: 0,
            filter: 'blur(20px)', // Cinematic Blur Transition
            duration: 1,
            ease: 'back.out(1.2)',
            delay: (i % 4) * 0.1
        });

        // Image Parallax Effect
        const img = product.querySelector('.product-image');
        if(img) {
            gsap.to(img, {
                yPercent: 15,
                ease: 'none',
                scrollTrigger: {
                    trigger: product,
                    start: 'top bottom',
                    end: 'bottom top',
                    scrub: true
                }
            });
        }

        // 3D Tilt Effect on Hover
        product.addEventListener('mousemove', (e) => {
            const rect = product.getBoundingClientRect();
            const x = e.clientX - rect.left;
            const y = e.clientY - rect.top;
            
            const centerX = rect.width / 2;
            const centerY = rect.height / 2;
            
            const rotateX = ((y - centerY) / centerY) * -10; // Max 10 deg tilt
            const rotateY = ((x - centerX) / centerX) * 10;
            
            gsap.to(product, {
                rotationX: rotateX,
                rotationY: rotateY,
                transformPerspective: 1000,
                duration: 0.4,
                ease: 'power2.out'
            });
        });

        product.addEventListener('mouseleave', () => {
            gsap.to(product, {
                rotationX: 0,
                rotationY: 0,
                duration: 0.6,
                ease: 'elastic.out(1, 0.3)'
            });
        });
    });

    // Scroll Animations for Services
    const features = gsap.utils.toArray('.feature-item');
    if (features.length > 0) {
        gsap.from(features, {
            scrollTrigger: {
                trigger: '.service-grid',
                start: 'top 80%',
            },
            y: 40,
            opacity: 0,
            duration: 0.8,
            stagger: 0.15,
            ease: 'back.out(1.2)'
        });
    }

    // Scroll Animations for Contact Cards
    const contactCards = gsap.utils.toArray('.contact-card');
    if (contactCards.length > 0) {
        gsap.from(contactCards, {
            scrollTrigger: {
                trigger: '.contact-grid',
                start: 'top 85%',
            },
            y: 50,
            opacity: 0,
            filter: 'blur(10px)',
            duration: 0.8,
            stagger: 0.2,
            ease: 'power3.out'
        });
    }

    // Magnetic Buttons
    const magnets = document.querySelectorAll('.btn-primary, .btn-outline, .fab-whatsapp, .nav-link');
    magnets.forEach(btn => {
        btn.addEventListener('mousemove', (e) => {
            const rect = btn.getBoundingClientRect();
            const x = (e.clientX - rect.left - rect.width / 2) * 0.3;
            const y = (e.clientY - rect.top - rect.height / 2) * 0.3;
            gsap.to(btn, { x: x, y: y, duration: 0.3, ease: 'power2.out' });
        });
        btn.addEventListener('mouseleave', () => {
            gsap.to(btn, { x: 0, y: 0, duration: 0.5, ease: 'elastic.out(1, 0.3)' });
        });
    });

    // WhatsApp Buy Now Logic
    const buyButtons = document.querySelectorAll('.buy-now-btn');
    buyButtons.forEach(btn => {
        btn.addEventListener('click', (e) => {
            e.preventDefault();
            const product = btn.getAttribute('data-product');
            const phone = "918688750044";
            const message = encodeURIComponent(`Hello, I'm interested in buying the ${product}. Can you provide more details?`);
            window.open(`https://wa.me/${phone}?text=${message}`, '_blank');
        });
    });
});
