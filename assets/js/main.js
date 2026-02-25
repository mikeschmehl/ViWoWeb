// FAQ Switch & Akkordeon Funktionalität
document.addEventListener('DOMContentLoaded', function () {
    // --- LENIS SMOOTH SCROLL ---
    if (typeof Lenis !== 'undefined') {
        const lenis = new Lenis({
            duration: 1.2,
            easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
            direction: 'vertical',
            gestureDirection: 'vertical',
            smooth: true,
            mouseMultiplier: 1,
            smoothTouch: false,
            touchMultiplier: 2,
        });



        // Integrate GSAP ScrollTrigger with Lenis
        if (typeof gsap !== 'undefined' && typeof ScrollTrigger !== 'undefined') {
            gsap.ticker.add((time) => {
                lenis.raf(time * 1000);
            });
            gsap.ticker.lagSmoothing(0);
        }

        // Anchor Link Support handled below in GSAP block
        // document.querySelectorAll('a[href^="#"]').forEach(...) REMOVED

        // Expose lenis to window if needed
        window.lenis = lenis;
    }

    // FAQ Daten
    // FAQ Daten (Whitepaper-Optimized)
    const faqs = {
        decision: [
            { q: 'Was unterscheidet VRP von klassischem BGM?', a: 'Unser Ansatz "Versäumnis-Reduktion & Prävention" (VRP) ist datengesteuert und kontinuierlich. Statt einmaliger Workshops bieten wir eine 360°-Lösung, die Fehlzeiten nachweislich um bis zu 25% senkt.' },
            { q: 'Welchen ROI können wir realistisch erwarten?', a: 'Studien belegen einen ROI zwischen 3:1 und 5:1 für digital unterstütztes BGM. Durch Senkung von Präsentismus und Fluktuation amortisiert sich die Investition oft in unter 4 Monaten.' },
            { q: 'Wie wirkt sich das auf das Employer Branding aus?', a: 'Sie positionieren sich als "Caring Company". Das digitale Benefit-System und die moderne Gesundheitskultur steigern die Attraktivität für Fachkräfte massiv.' },
            { q: 'Ist das System steuerlich förderbar?', a: 'Ja, Maßnahmen können oft über den Steuerfreibetrag (§ 3 Nr. 34 EStG, bis 600€/Jahr) oder die Sachbezugsfreigrenze (§ 8 Abs. 2 EStG, 50€/Monat) abgebildet werden.' }
        ],
        tech: [
            { q: 'Wie garantieren Sie Datensicherheit (ISO/TEE)?', a: 'Wir nutzen TEE (Trusted Execution Environments) für die Datenverarbeitung. Hosting erfolgt ausschließlich in Frankfurt (ISO 27001). Das Zero-Knowledge-Prinzip garantiert, dass Rohdaten nie unverschlüsselt einsehbar sind.' },
            { q: 'Wie funktioniert die Wearable-Integration?', a: 'Über unsere universelle OAuth-API binden wir Apple Health, Garmin, Fitbit und Google nativ an. Das ermöglicht "Bring Your Own Device" ohne Hardware-Rollout-Kosten.' },
            { q: 'Wie viel Aufwand hat die HR-Abteilung?', a: 'Minimal. Das Onboarding läuft automatisiert via Access-Keys. Reportings sind aggregiert und DSGVO-konform voreingestellt. Kein manueller Verwaltungsaufwand.' }
        ],
        employee: [
            { q: 'Wie setzen sich meine "Health Points" zusammen?', a: 'Fair und ganzheitlich: Wir messen nicht nur Schritte, sondern auch Schlafqualität, Herzfrequenzvariabilität (HRV) und aktive Zonenminuten. Erholung zählt genauso wie Sport.' },
            { q: 'Was bringt mir der KI-Health-Coach?', a: 'Dein persönlicher Assistent analysiert deine Stress- und Schlafwerte rund um die Uhr. Er gibt dir proaktive, wissenschaftlich fundierte Tipps, um Burnout vorzubeugen, bevor er entsteht.' },
            { q: 'Wer sieht meine Gesundheitsdaten?', a: 'Nur du. Dein Arbeitgeber erhält lediglich anonymisierte Gruppen-Durchschnitte (z.B. "Abteilung X schläft besser"). Deine Privatsphäre ist technisch durch Verschlüsselung garantiert.' }
        ]
    };

    function renderFaq(type) {
        const container = document.getElementById('faq-content');
        container.innerHTML = faqs[type].map(faq => `
            <div class="faq-item">
                <button class="faq-question">
                    <span>${faq.q}</span>
                    <span class="faq-icon-toggle">
                        <span class="faq-icon-line vertical"></span>
                        <span class="faq-icon-line horizontal"></span>
                    </span>
                </button>
                <div class="faq-answer">${faq.a}</div>
            </div>
        `).join('');
        addAccordionListeners();
    }

    function addAccordionListeners() {
        var questions = document.querySelectorAll('.faq-question');
        questions.forEach(function (btn) {
            btn.addEventListener('click', function () {
                var item = btn.closest('.faq-item');
                var isOpen = item.classList.contains('open');

                // Close all others
                document.querySelectorAll('.faq-item').forEach(function (el) {
                    el.classList.remove('open');
                });

                // Toggle current
                if (!isOpen) {
                    item.classList.add('open');
                }
            });
        });
    }

    // Switch Buttons (Liquid Sliding Pill)
    const switchBtns = document.querySelectorAll('.faq-switch-btn');
    const switchBg = document.querySelector('.faq-switch-bg');
    const switchContainer = document.querySelector('.faq-switch-container');

    function updateSwitchPill(activeBtn) {
        if (!switchBg || !activeBtn || !switchContainer) return;

        const containerRect = switchContainer.getBoundingClientRect();
        const btnRect = activeBtn.getBoundingClientRect();

        const left = btnRect.left - containerRect.left;
        const width = btnRect.width;

        switchBg.style.width = `${width}px`;
        switchBg.style.transform = `translateX(${left}px)`;
        switchBg.style.opacity = '1';
    }

    switchBtns.forEach(function (btn) {
        btn.addEventListener('click', function () {
            switchBtns.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');

            updateSwitchPill(btn);
            renderFaq(btn.dataset.faq);
        });
    });

    // Initial Pill Position
    const initialActive = document.querySelector('.faq-switch-btn.active');
    if (initialActive) {
        // Timeout to ensure layout is ready
        setTimeout(() => updateSwitchPill(initialActive), 100);
    }

    // Update on resize
    window.addEventListener('resize', () => {
        const active = document.querySelector('.faq-switch-btn.active');
        if (active) updateSwitchPill(active);
    });

    // Initial Render
    renderFaq('decision');
});
// Liquid Glass Navbar Effekte
document.addEventListener('DOMContentLoaded', () => {


    const header = document.getElementById('header');
    if (header) {
        window.addEventListener('scroll', () => {
            if (window.scrollY > 50) {
                header.classList.add('scrolled');
            } else {
                header.classList.remove('scrolled');
            }
        });
    }

    // Liquid Sliding Pill Effect (Enhanced with Scroll Spy)
    const navLinks = document.querySelector('.nav-links');
    const links = document.querySelectorAll('.nav-links a');
    let activeLink = null;

    function movePill(targetLink) {
        if (!navLinks || !targetLink) return;
        const rect = targetLink.getBoundingClientRect();
        const navRect = navLinks.getBoundingClientRect();

        navLinks.style.setProperty('--pill-left', `${rect.left - navRect.left}px`);
        navLinks.style.setProperty('--pill-width', `${rect.width}px`);
        navLinks.style.setProperty('--pill-height', `${rect.height}px`);
        navLinks.style.setProperty('--pill-top', `${rect.top - navRect.top}px`);
        navLinks.classList.add('has-active');
    }

    if (navLinks && links.length > 0) {
        links.forEach(link => {
            link.addEventListener('mouseenter', () => movePill(link));
        });

        navLinks.addEventListener('mouseleave', () => {
            if (activeLink) {
                movePill(activeLink);
            } else {
                navLinks.classList.remove('has-active');
            }
        });
    }

    // Scroll Spy
    const sections = document.querySelectorAll('section'); // Select all sections
    const spyOptions = {
        root: null,
        rootMargin: '-30% 0px -60% 0px', // Active when element is in the "visual center"
        threshold: 0
    };

    const scrollObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const id = entry.target.getAttribute('id');
                if (id) {
                    // Try to find matching link
                    const link = document.querySelector(`.nav-links a[href="#${id}"]`);
                    if (link) {
                        activeLink = link;
                        // Only move pill if NOT hovering
                        if (!navLinks.matches(':hover')) {
                            movePill(link);
                        }
                    }
                }
            }
        });
    }, spyOptions);

    sections.forEach(section => scrollObserver.observe(section));
});
// Scroll Animation Observer (Liquid Blur Reveal)
const observerOptions = {
    root: null,
    rootMargin: '0px 0px -10% 0px', // Trigger slightly before the bottom
    threshold: 0.1
};

const observer = new IntersectionObserver((entries, observer) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            // Add slight delay if desired or just direct
            entry.target.classList.add('visible');
            observer.unobserve(entry.target);
        }
    });
}, observerOptions);

// Wait for layout to settle before observing
setTimeout(() => {
    const animatedElements = document.querySelectorAll('.fade-in-up, .stagger-children');
    animatedElements.forEach(el => observer.observe(el));

    // Force GSAP Refresh
    if (typeof ScrollTrigger !== 'undefined') {
        ScrollTrigger.refresh();
    }
}, 500);

// GSAP Scroll Animation for Cycle Section
if (typeof gsap !== 'undefined' && typeof ScrollTrigger !== 'undefined') {
    gsap.registerPlugin(ScrollTrigger);
    if (typeof ScrollToPlugin !== 'undefined') {
        gsap.registerPlugin(ScrollToPlugin);
    }

    // Smooth Scroll for Navigation Links with Lenis Integration
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            const targetId = this.getAttribute('href');
            if (!targetId || targetId === '#' || targetId.indexOf('#') !== 0) return;

            const targetElement = document.querySelector(targetId);
            if (!targetElement) return;

            e.preventDefault();

            // FIXED: Use Lenis for scrolling if available
            if (window.lenis) {
                // Special handling for #science (pinned section)
                if (targetId === '#science') {
                    // Try to scroll to the trigger start point with a small offset
                    // We want to land exactly where the pinning starts logic is sensible 
                    // OR we want to land where the content is visible.

                    // Simple approach: The pin starts at "top top+=80".
                    // So we scroll to the element position roughly.
                    // But Lenis handles pins well. Let's just scroll to the section with offset.

                    window.lenis.scrollTo(targetElement, {
                        offset: -100, // Header offset
                        duration: 1.2,
                        lock: true // Prevent user interruption if needed, or false
                    });
                } else {
                    // Standard scroll for others
                    window.lenis.scrollTo(targetElement, {
                        offset: -100, // Standard header offset
                        duration: 1.2
                    });
                }
            } else {
                // Fallback GSAP implementation (if Lenis fails for some reason)
                const headerOffset = 100;
                gsap.to(window, {
                    duration: 1.0,
                    scrollTo: {
                        y: targetElement,
                        offsetY: headerOffset,
                        autoKill: false
                    },
                    ease: "power2.out"
                });
            }
        });
    });

    const cycleWrapper = document.querySelector('.cycle-wrapper');
    const benefitsGrid = document.querySelector('.benefits-grid');
    const sectionHeader = document.querySelector('#how .section-header');
    const scienceSection = document.querySelector('#science');

    if (cycleWrapper && benefitsGrid) {
        gsap.set(cycleWrapper, { transformOrigin: "center top", overflow: "hidden" });
        const cycleHeight = cycleWrapper.offsetHeight;

        const tl = gsap.timeline({
            scrollTrigger: {
                id: "how-pin",
                trigger: "#how",
                start: "top top+=80",
                end: "+=800",
                scrub: 1,
                pin: true,
                anticipatePin: 1,
                invalidateOnRefresh: true
            }
        });

        tl.to(cycleWrapper, {
            height: 0,
            opacity: 0,
            marginBottom: 0,
            marginTop: 0,
            scale: 0.8,
            duration: 1,
            ease: "none"
        })
            .to(cycleWrapper.querySelector('.cycle-container'), {
                scale: 0.5,
                duration: 1,
                ease: "none"
            }, "<");

        if (scienceSection) {
            tl.to(scienceSection, {
                marginTop: -cycleHeight,
                duration: 1,
                ease: "none"
            }, "<");
        }
    }
}

// Slider Logic
const slides = document.querySelectorAll('.slide');
const prevBtn = document.querySelector('.nav-btn.prev');
const nextBtn = document.querySelector('.nav-btn.next');
const dots = document.querySelectorAll('.dot-nav');

// Timeline Elements
const timelineCircle = document.querySelector('.timeline-indicator');
const timelineText = document.querySelector('.timeline-svg text');

// Positions on flat line (M 100,80 L 900,80)
// Ball rolls ON the line (y=64 center). Text above it.
const timelinePositions = [
    { pct: "0%", x: 100, y: 35, label: "Kickoff" },
    { pct: "33%", x: 366, y: 35, label: "Setup" },
    { pct: "66%", x: 633, y: 35, label: "Active" },
    { pct: "100%", x: 900, y: 35, label: "Review" }
];

let currentSlide = 0;

// Init Logic to find active slide
slides.forEach((s, i) => {
    if (s.classList.contains('active')) currentSlide = i;
});
// Ensure initial CSS state matches
updateTimeline(currentSlide);

function updateTimeline(index) {
    // if (!timelineCircle || !timelineText) return; // Allow running even if elements missing for robustness
    const pos = timelinePositions[index];

    if (timelineCircle) {
        // Use CSS offset-distance for smooth path following
        timelineCircle.style.offsetDistance = pos.pct;
    }

    if (timelineText) {
        if (typeof gsap !== 'undefined') {
            gsap.to(timelineText, {
                attr: { x: pos.x, y: pos.y - 15 },
                duration: 0.6,
                ease: "power2.out"
            });
        } else {
            timelineText.setAttribute('x', pos.x);
            timelineText.setAttribute('y', pos.y - 15);
        }
        timelineText.textContent = pos.label;
    }
}

function showSlide(index) {
    // Wrap index (0 to 3)
    if (index >= slides.length) index = 0;
    if (index < 0) index = slides.length - 1;

    // Remove active class from all
    slides.forEach(slide => {
        slide.classList.remove('active');
    });

    // Add active class to new slide
    slides[index].classList.add('active');

    // Update dots
    if (dots && dots.length > 0) {
        dots.forEach(d => d.classList.remove('active'));
        if (dots[index]) dots[index].classList.add('active');
    }

    updateTimeline(index);
    currentSlide = index;
}

if (prevBtn && nextBtn) {
    prevBtn.addEventListener('click', () => {
        showSlide(currentSlide - 1);
    });

    nextBtn.addEventListener('click', () => {
        showSlide(currentSlide + 1);
    });

    // Dot Click Events
    if (dots && dots.length > 0) {
        dots.forEach((dot, idx) => {
            dot.addEventListener('click', () => {
                showSlide(idx);
            });
        });
    }
}

/* --- 3D Chip Card Tilt Effect --- */
const cards = document.querySelectorAll(".pricing-card-v2__image");

if (window.matchMedia("(hover: hover)").matches) {
    cards.forEach(card => {
        card.addEventListener("mousemove", (e) => {
            // Optimize: Use requestAnimationFrame
            requestAnimationFrame(() => {
                const rect = card.getBoundingClientRect();
                const x = e.clientX - rect.left;
                const y = e.clientY - rect.top;

                // Calculate center
                const centerX = rect.width / 2;
                const centerY = rect.height / 2;

                // Calculate tilt degrees (max 20deg)
                const rotateX = ((y - centerY) / centerY) * -20;
                const rotateY = ((x - centerX) / centerX) * 20;

                // Apply transform with perspective
                card.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale3d(1.05, 1.05, 1.05)`;
            });
        });

        card.addEventListener("mouseleave", () => {
            // Reset state
            card.style.transform = "perspective(1000px) rotateX(0) rotateY(0) scale3d(1, 1, 1)";
            // Add transition for smooth return
            card.style.transition = "transform 0.5s ease";
        });

        card.addEventListener("mouseenter", () => {
            // Remove transition during movement for instant response
            card.style.transition = "none";
        });
    });
}

/* --- FULL 3D CARD INTERACTION --- */
// Target the full card container now
const fullCards = document.querySelectorAll(".full-3d-card");

if (window.matchMedia("(hover: hover)").matches) {
    fullCards.forEach(card => {
        card.addEventListener("mousemove", (e) => {
            const rect = card.getBoundingClientRect();
            const x = e.clientX - rect.left;
            const y = e.clientY - rect.top;

            const centerX = rect.width / 2;
            const centerY = rect.height / 2;

            // Softer tilt for larger object (max 8deg)
            const rotateX = ((y - centerY) / centerY) * -8;
            const rotateY = ((x - centerX) / centerX) * 8;

            card.style.transition = "none";
            // 60px translateZ gives it "volume" in perspective
            card.style.transform = `rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale3d(1.02, 1.02, 1.02)`;

            // Adjust shine position based on mouse
            const shine = card.querySelector('.card-shine');
            if (shine) {
                const moveX = ((x - centerX) / centerX) * -20;
                const moveY = ((y - centerY) / centerY) * -20;
                shine.style.backgroundPosition = `${moveX}% ${moveY}%`;
            }
        });

        card.addEventListener("mouseleave", () => {
            card.style.transition = "transform 0.6s cubic-bezier(0.23, 1, 0.32, 1)";
            card.style.transform = "rotateX(0) rotateY(0) scale3d(1, 1, 1)";
        });

        card.addEventListener("mouseenter", () => {
            // instant engage
            card.style.transition = "none";
        });
    });
}

/* --- REALISTIC CREDIT CARD TILT EFFECT --- */
const creditCards = document.querySelectorAll(".credit-card-3d");

if (window.matchMedia("(hover: hover)").matches) {
    creditCards.forEach(card => {
        card.addEventListener("mousemove", (e) => {
            const rect = card.getBoundingClientRect();
            const x = e.clientX - rect.left;
            const y = e.clientY - rect.top;

            const centerX = rect.width / 2;
            const centerY = rect.height / 2;

            // Standard card tilt (approx 12deg max) - Reduced for "heavier" feel
            const rotateX = ((y - centerY) / centerY) * -12;
            const rotateY = ((x - centerX) / centerX) * 12;

            card.style.transition = "none";
            card.style.transform = `rotateX(${rotateX}deg) rotateY(${rotateY}deg)`;

            // Set CSS variables on the PARENT so all children (shine, border, pattern) can access them
            // Calculate percentage positions (0% to 100%)
            const perX = (x / rect.width) * 100;
            const perY = (y / rect.height) * 100;

            card.style.setProperty('--mouse-x', `${perX}%`);
            card.style.setProperty('--mouse-y', `${perY}%`);
        });

        card.addEventListener("mouseleave", () => {
            card.style.transition = "transform 0.6s cubic-bezier(0.23, 1, 0.32, 1)";
            card.style.transform = "rotateX(0) rotateY(0) scale3d(1, 1, 1)";

            // Fix blur: Remove transform after animation AND force flat rendering
            setTimeout(() => {
                if (!card.matches(':hover')) {
                    card.style.transform = "none";
                    card.style.transformStyle = "flat";
                }
            }, 600);
        });

        card.addEventListener("mouseenter", () => {
            card.style.transition = "none";
            card.style.transformStyle = "preserve-3d"; // Re-enable 3D for children
        });
    });
}

/* --- Continuous Marquee Loop for Impact Carousel (CSS Animation) --- */
document.addEventListener('DOMContentLoaded', function () {
    const carousel = document.querySelector('.impact-grid');
    if (!carousel) return;

    // Create a track wrapper if not already present
    // We want: .impact-grid (overflow hidden) -> .marquee-track (flex, animates) -> Items

    // Check if we already wrapped it (prevent double run)
    if (carousel.querySelector('.marquee-track')) return;

    const originalChildren = Array.from(carousel.children);

    // Create track
    const track = document.createElement('div');
    track.className = 'marquee-track';

    // Move originals to track
    originalChildren.forEach(child => track.appendChild(child));

    // Clone originals once for seamless loop (A + A)
    // If we animate from 0% -> -50%, we need 2 sets total.
    // If screen is huge, we might need more. Safe bet: Original + Clone + Clone (3 sets) 
    // and animate 0 -> -33.33%? Or just ensure the track is very long.
    // Standard: Original set width > screen width. 
    // Let's do Original + Original. If original is small, we duplicate more.

    // Simple heuristic: Duplicate enough to cover 2x screen width at least?
    // Let's correct the loop:
    // We want to translate -100% of the *original* content width.
    // So we need [Original][Clone] and we move to the left by width of [Original].
    // Then it snaps back to 0.

    // Append first set of clones
    originalChildren.forEach(child => {
        const clone = child.cloneNode(true);
        clone.setAttribute('aria-hidden', 'true');
        track.appendChild(clone);
    });

    // Append track to carousel
    carousel.appendChild(track);

    // Pause on hover
    carousel.addEventListener('mouseenter', () => track.style.animationPlayState = 'paused');
    carousel.addEventListener('mouseleave', () => track.style.animationPlayState = 'running');
    carousel.addEventListener('touchstart', () => track.style.animationPlayState = 'paused', { passive: true });
    carousel.addEventListener('touchend', () => { setTimeout(() => track.style.animationPlayState = 'running', 500); });
});


/* --- Mobile Menu Logic --- */
document.addEventListener('DOMContentLoaded', () => {
    const hamburger = document.querySelector('.hamburger-btn');
    const mobileLinks = document.querySelectorAll('.mobile-nav-links a');

    function toggleMenu() {
        document.body.classList.toggle('menu-open');
    }

    if (hamburger) {
        hamburger.addEventListener('click', toggleMenu);
    }

    mobileLinks.forEach(link => {
        link.addEventListener('click', () => {
            document.body.classList.remove('menu-open');
        });
    });
});

/* --- CONTACT MODAL LOGIC --- */
document.addEventListener('DOMContentLoaded', () => {
    const modal = document.getElementById('contact-modal');
    const openBtns = document.querySelectorAll('.open-contact-modal');
    const closeBtn = document.querySelector('.modal-close-btn');
    const modalGlass = document.querySelector('.modal-glass');

    if (!modal) return;

    // Open Modal
    openBtns.forEach(btn => {
        btn.addEventListener('click', (e) => {
            e.preventDefault();
            modal.classList.add('active');
            document.body.style.overflow = 'hidden'; // Prevent scrolling

            // Check for pre-filled message or subject if available
            const subject = btn.getAttribute('data-subject');
            if (subject) {
                const topicSelect = document.getElementById('contact-topic');
                if (topicSelect) {
                    // Try to match value, otherwise defaulting to 'partnerschaft' or appending text to message could be options
                    // For now let's set it to 'partnerschaft' if it's a pricing inquiry, or just add it to the message.
                    // A better way: Let's set the "Worum geht es" select to 'demo' or 'partnerschaft'
                    topicSelect.value = 'demo';
                }
                const messageArea = document.getElementById('contact-message');
                if (messageArea) {
                    messageArea.value = subject;
                }
            }
        });
    });

    // Close Modal Function
    const closeModal = () => {
        modal.classList.remove('active');
        document.body.style.overflow = '';

        // Reset form after closing (optional delay)
        setTimeout(() => {
            document.querySelector('.contact-form').style.display = 'block';
            document.querySelector('.success-message').style.display = 'none';
        }, 300);
    };

    // Close on X
    closeBtn.addEventListener('click', closeModal);

    // Close on background click
    modal.addEventListener('click', (e) => {
        if (e.target === modal) {
            closeModal();
        }
    });

    // Close on Escape key
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && modal.classList.contains('active')) {
            closeModal();
        }
    });
});

// Handle Form Submit
function handleContactSubmit() {
    const form = document.querySelector('.contact-form');
    const successMsg = document.querySelector('.success-message');

    // Simulate API call
    const submitBtn = form.querySelector('button[type="submit"]');
    const originalText = submitBtn.innerHTML;

    submitBtn.innerHTML = '<span>Wird gesendet...</span>';
    submitBtn.disabled = true;

    setTimeout(() => {
        form.style.display = 'none';
        successMsg.style.display = 'block';
        submitBtn.innerHTML = originalText;
        submitBtn.disabled = false;

        // Reset form fields
        form.reset();
    }, 1500);
}

// Handle Form Submit with Formspree
function handleContactSubmit() {
    const form = document.querySelector('.contact-form');
    const submitBtn = form.querySelector('button[type="submit"]');
    const successMsg = document.querySelector('.success-message');
    const originalText = submitBtn.innerHTML;

    // 1. Gather Data securely
    const formData = new FormData();
    formData.append('name', document.getElementById('contact-name').value);
    formData.append('company', document.getElementById('contact-company').value || '-');
    formData.append('email', document.getElementById('contact-email').value);
    formData.append('phone', document.getElementById('contact-phone').value || '-');
    formData.append('topic', document.getElementById('contact-topic').value);
    formData.append('message', document.getElementById('contact-message').value);

    // 2. UI Loading State
    submitBtn.innerHTML = '<span>Sendet...</span>';
    submitBtn.disabled = true;

    // 3. Send Request to Formspree
    fetch("https://formspree.io/f/xlgnrwby", {
        method: "POST",
        body: formData,
        headers: {
            'Accept': 'application/json'
        }
    }).then(response => {
        if (response.ok) {
            // Success
            form.style.display = 'none';
            successMsg.style.display = 'block';
            submitBtn.innerHTML = originalText;
            submitBtn.disabled = false;
            form.reset();
        } else {
            // Error from Server
            response.json().then(data => {
                if (Object.hasOwn(data, 'errors')) {
                    alert(data["errors"].map(error => error["message"]).join(", "));
                } else {
                    alert("Es gab ein Problem beim Senden. Bitte versuche es später noch einmal.");
                }
                submitBtn.innerHTML = originalText;
                submitBtn.disabled = false;
            });
        }
    }).catch(error => {
        // Network Error
        alert("Netzwerkfehler. Bitte prüfen Sie Ihre Verbindung.");
        submitBtn.innerHTML = originalText;
        submitBtn.disabled = false;
    });
}

/* --- ROI CALCULATOR LOGIC --- */
document.addEventListener('DOMContentLoaded', () => {
    const inputs = {
        employees: document.getElementById('roi-employees'),
        employeesSlider: document.getElementById('roi-employees-slider'),
        salary: document.getElementById('roi-salary'),
        factor: document.getElementById('roi-factor'),
        revenue: document.getElementById('roi-revenue')
    };

    const display = {
        total: document.getElementById('roi-total-savings'),
        directVal: document.getElementById('roi-direct-val'),
        directBar: document.getElementById('roi-direct-bar'),
        indirectVal: document.getElementById('roi-indirect-val'),
        indirectBar: document.getElementById('roi-indirect-bar'),
        turnoverVal: document.getElementById('roi-turnover-val'),
        turnoverBar: document.getElementById('roi-turnover-bar'),
        ratio: document.getElementById('roi-ratio'),
        breakeven: document.getElementById('roi-breakeven')
    };

    const advancedToggle = document.getElementById('roi-advanced-toggle'); // New Checkbox
    const advancedSection = document.getElementById('roi-advanced-inputs');

    // Store previous values for animation (Must be declared before usage)
    const previousValues = {
        total: 0,
        direct: 0,
        indirect: 0,
        turnover: 0
    };

    if (!inputs.employees) return; // Guard clause

    // Toggle Advanced
    if (advancedToggle) {
        advancedToggle.addEventListener('change', () => {
            const isChecked = advancedToggle.checked;
            advancedSection.style.display = isChecked ? 'block' : 'none';
            calculateROI(); // Recalculate immediately
        });
    }

    // Sync Slider & Input
    inputs.employeesSlider.addEventListener('input', (e) => {
        inputs.employees.value = e.target.value;
        triggerHaptic(); // Haptic Tick
        calculateROI();
    });

    inputs.employees.addEventListener('input', (e) => {
        inputs.employeesSlider.value = e.target.value;
        calculateROI();
    });

    // Event Listeners for other inputs
    inputs.salary.addEventListener('input', () => { calculateROI(); }); // No haptic on text input usually (keyboard handles it)
    inputs.factor.addEventListener('input', () => { calculateROI(); });
    inputs.revenue.addEventListener('input', () => { calculateROI(); });

    // Initial Calc
    calculateROI();

    function calculateROI() {
        // 1. Get Values
        const employees = parseFloat(inputs.employees.value) || 0;
        const salary = parseFloat(inputs.salary.value) || 0;

        // Advanced Logic: Check if toggle exists and is checked
        const useAdvanced = document.getElementById('roi-advanced-toggle')?.checked || false;

        const factor = useAdvanced ? (parseFloat(inputs.factor.value) || 1.25) : 1.2; // Default 20% overhead if simple
        const revenuePerEmp = useAdvanced ? (parseFloat(inputs.revenue.value) || 0) : 0; // No indirect if simple

        // 2. Constants / Assumptions
        const workDays = 250;
        const avgSickDays = 20.1; // Benchmark
        const reductionPotential = 0.25; // 25% Reduction

        // Turnover Assumptions (Advanced Only)
        let turnoverSavings = 0;
        if (useAdvanced) {
            const turnoverRate = 0.15; // 15% Fluktuation
            const turnoverReduction = 0.10; // 10% weniger Fluktuation
            const costToReplaceFactor = 0.5; // Kostet 50% eines Jahresgehalts

            const savedExits = employees * turnoverRate * turnoverReduction;
            const costPerExit = salary * costToReplaceFactor;
            turnoverSavings = savedExits * costPerExit;
        }

        // 3. Calculation Logic (Savings)

        // A) Direct Costs (Lohnfortzahlung)
        const probSickDaysSaved = employees * avgSickDays * reductionPotential;
        const dailyCost = (salary * factor) / workDays;
        const directSavings = dailyCost * probSickDaysSaved;

        // B) Indirect Costs (Produktivität / Umsatz) - Only if Advanced
        const dailyRevenue = revenuePerEmp / workDays;
        const indirectSavings = dailyRevenue * probSickDaysSaved;

        // Total
        const totalSavings = directSavings + indirectSavings + turnoverSavings;

        // ROI & Break-Even (Estimation)
        // Cost of Tool (Hypothetical: 25€ per Employee per Month - Vital Pionier)
        const annualCost = employees * 25 * 12;

        // ROI Ratio
        const roiRatio = annualCost > 0 ? (totalSavings / annualCost) : 0;

        // Break Even point (Months)
        // Monthly Savings = Total / 12
        // Monthly Cost = AnnualCost / 12
        // Actually: How many months of COST does it take to equal the SAVINGS? 
        // No, Break Even Time = Cost / (Savings / 12) -> Months until investment is paid back
        const monthsToBreakEven = totalSavings > 0 ? (annualCost / (totalSavings / 12)) : 0;


        // 4. Update UI with Animation
        animateValue(display.total, previousValues.total, totalSavings, 500);
        animateValue(display.directVal, previousValues.direct, directSavings, 400);
        animateValue(display.indirectVal, previousValues.indirect, indirectSavings, 400);
        animateValue(display.turnoverVal, previousValues.turnover, turnoverSavings, 400);

        // Update Stored Previous Values
        previousValues.total = totalSavings;
        previousValues.direct = directSavings;
        previousValues.indirect = indirectSavings;
        previousValues.turnover = turnoverSavings;

        // Bars (Normalize to 100% of Total for visual distribution)
        // Check for NaN or 0
        const totalForBars = totalSavings > 0 ? totalSavings : 1;

        display.directBar.style.width = `${(directSavings / totalForBars) * 100}%`;
        display.indirectBar.style.width = `${(indirectSavings / totalForBars) * 100}%`;
        display.turnoverBar.style.width = `${(turnoverSavings / totalForBars) * 100}%`;

        display.ratio.textContent = `1 : ${roiRatio.toFixed(1)}`;
        // If ROI is very high, Break Even is very low.
        display.breakeven.textContent = monthsToBreakEven < 0.1 ? "< 1 Monat" : `${monthsToBreakEven.toFixed(1)} Monate`;
    }

    function formatCurrency(val) {
        return new Intl.NumberFormat('de-DE', { style: 'currency', currency: 'EUR', maximumFractionDigits: 0 }).format(val);
    }

    function triggerHaptic() {
        if (navigator.vibrate) {
            navigator.vibrate(5); // Ultra short tick
        }
    }

    function animateValue(element, start, end, duration) {
        if (start === end) return;
        const startTime = performance.now();

        function update(currentTime) {
            const elapsed = currentTime - startTime;
            const progress = Math.min(elapsed / duration, 1);

            // EaseOutExpo or similar for smooth landing
            const ease = 1 - Math.pow(2, -10 * progress);

            const current = start + (end - start) * ease;
            element.textContent = formatCurrency(current);

            if (progress < 1) {
                requestAnimationFrame(update);
            }
        }
        requestAnimationFrame(update);
    }
});

/* --- DATA SAFE MOUSE EFFECT --- */
document.addEventListener('DOMContentLoaded', () => {
    const dataSafeSection = document.getElementById('data-safe');
    if (!dataSafeSection) return;

    let lastTime = 0;
    let ticking = false;
    let mouseX = 0;
    let mouseY = 0;

    // Correctly scoped variables outside the handler
    let rect = dataSafeSection.getBoundingClientRect();

    // Update rect on scroll/resize
    window.addEventListener('resize', () => { rect = dataSafeSection.getBoundingClientRect(); });
    window.addEventListener('scroll', () => { rect = dataSafeSection.getBoundingClientRect(); }, { passive: true });



    dataSafeSection.addEventListener('mousemove', (e) => {
        // Use cached rect
        mouseX = e.clientX - rect.left;
        mouseY = e.clientY - rect.top;

        // 1. Optimize Mask Update (CSS Variables)
        if (!ticking) {
            window.requestAnimationFrame(() => {
                dataSafeSection.style.setProperty('--mouse-x', `${mouseX}px`);
                dataSafeSection.style.setProperty('--mouse-y', `${mouseY}px`);
                ticking = false;
            });
            ticking = true;
        }

        // 2. Matrix Binary Trail (Throttled)
        const now = Date.now();
        // Throttle to 40ms (25fps) for better density without spamming
        if (now - lastTime > 40) {
            createMatrixDigit(e.clientX, e.clientY);
            lastTime = now;
        }
    });

    // Object Pooling or just lightweight creation?
    // Let's create a container once to avoid body reflows if possible, or just append to body but fixed
    // Since they are fixed, appending to body is fine, but let's batch if possible.
    // Actually, simple creation is fast enough if not forcing layout.

    function createMatrixDigit(x, y) {
        // Drop non-visible digits early or limit count?
        // Let's just keep it simple but ensure no layout reads happen here.

        const digit = document.createElement('span');
        digit.className = 'matrix-digit'; // usage simple className
        digit.textContent = Math.random() > 0.5 ? '1' : '0'; // textContent is faster than innerText

        // Random slight offset
        const offsetX = (Math.random() - 0.5) * 20;
        const offsetY = (Math.random() - 0.5) * 20;

        // Use CSS textContent/styles directly
        // Batch style writes
        digit.style.left = `${x + offsetX}px`;
        digit.style.top = `${y + offsetY}px`;

        if (Math.random() > 0.7) {
            digit.style.color = '#4ade80';
        }

        document.body.appendChild(digit);

        setTimeout(() => {
            digit.remove();
        }, 1000);
    }

    // Cookie Logic Disabled
    const cookieBanner = null;
    const cookieSettingsModal = null;
    const analyticsToggle = null;
    const marketingToggle = null;


    function hideBanner() {
        if (cookieBanner) cookieBanner.style.display = 'none';
    }

    function openCookieSettings() {
        return; // Disabled
        /*
        // Load current prefs
        const current = JSON.parse(localStorage.getItem('vitalCookieConsent'));
        if (current) {
            analyticsToggle.checked = current.analytics;
            marketingToggle.checked = current.marketing;
        }
        */
        if (cookieSettingsModal) {
            cookieSettingsModal.classList.add('active'); // Reusing modal logic if compatible, or just display block
            // Since we utilize the same modal-overlay class, we might need to handle visibility manually if unique
            cookieSettingsModal.style.visibility = 'visible';
            cookieSettingsModal.style.opacity = '1';
        }
    }

    function closeCookieSettings() {
        if (cookieSettingsModal) {
            cookieSettingsModal.style.opacity = '0';
            cookieSettingsModal.style.visibility = 'hidden';
        }
    }

    function saveCookiePreferences() {
        const consent = {
            essential: true,
            analytics: analyticsToggle.checked,
            marketing: marketingToggle.checked,
            timestamp: new Date().toISOString()
        };
        setCookieConsent(consent);
        closeCookieSettings();
    }

    // Event Listeners
    // Event Listeners (Disabled as variables are commented out above)
    /*
    if (acceptAllBtn) {
        acceptAllBtn.addEventListener('click', () => {
            setCookieConsent({ essential: true, analytics: true, marketing: true, timestamp: new Date().toISOString() });
        });
    }
     
    if (rejectBtn) {
        rejectBtn.addEventListener('click', () => {
            setCookieConsent({ essential: true, analytics: false, marketing: false, timestamp: new Date().toISOString() });
        });
    }
     
    if (openSettingsBtn) {
        openSettingsBtn.addEventListener('click', openCookieSettings);
    }
    */

    // Make sure global scope functions are available if used in HTML onclick (bad practice but robust here)
    window.closeCookieSettings = closeCookieSettings;
    window.saveCookiePreferences = saveCookiePreferences;
    window.openCookieSettings = openCookieSettings;
}); // Close DataSafe/Cookie DOMContentLoaded

// Hook up Footer Link
// We need to find the link. It currently has href="#" with text "Cookie-Einstellungen"
document.addEventListener('DOMContentLoaded', () => {
    const links = document.querySelectorAll('footer a');
    links.forEach(link => {
        if (link.textContent.includes('Cookie-Einstellungen')) {
            link.href = "javascript:void(0)";
            link.addEventListener('click', (e) => {
                e.preventDefault();
                openCookieSettings();
            });
        }
    });
});

/* --- KUGELBLITZ (Lightning) EFFECT --- */
/* --- KUGELBLITZ (Lightning) EFFECT (Delegated Event) --- */
document.addEventListener('mouseover', (e) => {
    const step = e.target.closest('.cycle-step');
    if (!step) return;

    const index = parseInt(step.dataset.index);
    const bolt = document.getElementById(`bolt-${index}`);
    const core = document.querySelector('.orbit-core');

    if (bolt) {
        bolt.classList.add('active');
        if (core) {
            core.style.transform = "scale(1.1)";
            core.style.filter = "brightness(1.5)";
            core.style.boxShadow = "0 0 80px rgba(255, 45, 143, 0.8)";
        }

        // --- Chain Reaction (Full Loop Propagation) ---
        // "Weitergeleitet" -> 1 -> 2 -> 3 -> 4 -> 1 ...
        // We trigger them sequentially to create a running current effect.

        const totalSteps = 4;
        let currentStep = index;

        // Clear any existing timeouts to prevent chaos if hopping quickly?
        // Actually, let's just let them run, it looks energetic.

        for (let i = 0; i < totalSteps; i++) {
            // Calculate connection to next step
            let nextStep = currentStep === totalSteps ? 1 : currentStep + 1;

            // Allow wrapping logic for ID: bolt-conn-{current}-{next}
            // But wait, my IDs are strictly: 1-2, 2-3, 3-4, 4-1.
            // If we are at 4, next is 1. The ID is 4-1. Correct.
            // If we are at 2, next is 3. ID is 2-3. Correct.

            const connId = `bolt-conn-${currentStep}-${nextStep}`;
            const connBolt = document.getElementById(connId);

            if (connBolt) {
                // Delay increases with distance
                // 100ms, 250ms, 400ms...
                setTimeout(() => {
                    // Check if we are still hovering? 
                    // Ideally yes, but "fire and forget" looks cool for lightning too.
                    // But to avoid "ghost lightning" after leaving, we check if the MAIN bolt is still active.
                    const mainBolt = document.getElementById(`bolt-${index}`);
                    if (mainBolt && mainBolt.classList.contains('active')) {
                        connBolt.classList.add('active');
                    }
                }, (i + 1) * 150); // 150ms intervals
            }

            // Move to next
            currentStep = nextStep;
        }

        // Optional: Also trigger backwards simultaneously? 
        // User said "rund herum" (around). Unidirectional is cleaner "flow". Bidirectional is "explosion".
        // Let's stick to Clockwise for now as "Forwarding".
    }
});

document.addEventListener('mouseout', (e) => {
    const step = e.target.closest('.cycle-step');
    if (!step) return;

    // Fix: Stickiness check. If we are moving to a child element, don't trigger mouseout.
    // Safe check for relatedTarget (defaults to safe if null/outside)
    if (e.relatedTarget && step.contains(e.relatedTarget)) return;

    const index = parseInt(step.dataset.index);
    const bolt = document.getElementById(`bolt-${index}`);
    const core = document.querySelector('.orbit-core');

    // Reset EVERYTHING
    // To be safe, we query all bolts, or just the ones we know.
    // Let's just remove 'active' from all lightning bolts to ensure clean slate.
    document.querySelectorAll('.lightning-bolt').forEach(b => b.classList.remove('active'));

    if (core) {
        core.style.transform = "";
        core.style.filter = "";
        core.style.boxShadow = "";
    }
});

/* --- HERO ENTRANCE ANIMATION --- */
document.addEventListener('DOMContentLoaded', () => {
    if (typeof gsap !== 'undefined') {
        const tl = gsap.timeline({ defaults: { ease: "power3.out" } });

        // Initial State
        gsap.set('.hero-title, .hero-sub, .hero-buttons', { autoAlpha: 0, y: 30 });

        // Animation Sequence
        tl.to('.hero-title', { duration: 1, autoAlpha: 1, y: 0, delay: 0.2 })
            .to('.hero-sub', { duration: 1, autoAlpha: 1, y: 0 }, "-=0.8")
            .to('.hero-buttons', { duration: 1, autoAlpha: 1, y: 0 }, "-=0.8");

        // Optional: Animate the circle separately via GSAP if CSS isn't enough, 
        // but CSS keyframes handle the continuous pulse loop better.
    }
});

