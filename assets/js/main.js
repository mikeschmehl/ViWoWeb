// FAQ Switch & Akkordeon Funktionalität
document.addEventListener('DOMContentLoaded', function () {
    // Lenis is now globally initialized in animations.js

    // FAQ Daten
    // FAQ Daten (Whitepaper-Optimized)
    const faqs = {
        decision: [
            { q: 'Was unterscheidet VRP von klassischem BGM?', a: 'Unser Ansatz "Versäumnis-Reduktion & Prävention" (VRP) ist datengesteuert und kontinuierlich. Statt einmaliger Workshops bieten wir eine 360°-Lösung, die Fehlzeiten nachweislich um bis zu 25% senkt.' },
            { q: 'Welchen ROI können wir realistisch erwarten?', a: 'Studien belegen einen ROI zwischen 3:1 und 5:1 für digital unterstütztes BGM. Durch Senkung von Präsentismus und Fluktuation amortisiert sich die Investition oft in unter 4 Monaten.' },
            { q: 'Wie wirkt sich das auf das Employer Branding aus?', a: 'Du positionierst dich als "Caring Company". Das digitale Benefit-System und die moderne Gesundheitskultur steigern die Attraktivität für Fachkräfte massiv.' },
            { q: 'Ist das System steuerlich förderbar?', a: 'Ja, Maßnahmen können oft über den Steuerfreibetrag (§ 3 Nr. 34 EStG, bis 600€/Jahr) oder die Sachbezugsfreigrenze (§ 8 Abs. 2 EStG, 50€/Monat) abgebildet werden.' }
        ],
        tech: [
            { q: 'Wie garantiert ihr Datensicherheit (ISO/TEE)?', a: 'Wir nutzen TEE (Trusted Execution Environments) für die Datenverarbeitung. Hosting erfolgt ausschließlich in Frankfurt (ISO 27001). Das Zero-Knowledge-Prinzip garantiert, dass Rohdaten nie unverschlüsselt einsehbar sind.' },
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


    // Liquid Glass Navbar SCROLL Effekte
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
    // Plugins registered in animations.js

    // Smooth Scroll for Navigation Links with Lenis Integration
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            const targetId = this.getAttribute('href');
            if (!targetId || targetId === '#' || targetId.indexOf('#') !== 0) return;

            const targetElement = document.querySelector(targetId);
            if (!targetElement) return;

            e.preventDefault();

            // Check if this link is inside a GSAP-pinned section
            const isPinnedContext = !!this.closest('.roadmap-section, .roadmap-sticky-container');

            if (isPinnedContext && window.lenis) {
                // For links inside pinned sections: use GSAP ScrollToPlugin
                // which properly accounts for pin-spacer offsets
                const allTriggers = ScrollTrigger.getAll();
                allTriggers.forEach(st => st.refresh());

                window.lenis.scrollTo(targetElement, {
                    offset: -100,
                    duration: 2.0,
                    easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
                    force: true
                });
            } else if (window.lenis) {
                if (['#how', '#why', '#pricing', '#faq'].includes(targetId)) {
                    window.lenis.scrollTo(targetElement, {
                        offset: -100,
                        duration: 1.5,
                        easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
                        lock: true
                    });
                } else {
                    window.lenis.scrollTo(targetElement, {
                        offset: -100,
                        duration: 1.2
                    });
                }
            } else {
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

    // --- SCROLLSPY LOGIC ---
    const navLinks = document.querySelectorAll('.nav-links a[href^="#"]');
    
    // Define the ranges for each nav link
    const spySettings = [
        { id: '#why', next: '#how' },
        { id: '#how', next: '#pricing' },
        { id: '#pricing', next: '#faq' },
        { id: '#faq', next: null }
    ];

    spySettings.forEach(config => {
        const section = document.querySelector(config.id);
        const nextSection = config.next ? document.querySelector(config.next) : null;
        
        if (section) {
            ScrollTrigger.create({
                trigger: section,
                endTrigger: nextSection || section,
                start: "top center",
                end: nextSection ? "top center" : "bottom center",
                onToggle: self => {
                    if (self.isActive) {
                        navLinks.forEach(link => {
                            if (link.getAttribute('href') === config.id) {
                                link.classList.add('active');
                            } else {
                                link.classList.remove('active');
                            }
                        });
                    }
                },
                // For pinned sections, we must ensure the calculation accounts for the pin-spacer
                invalidateOnRefresh: true 
            });
        }
    });

    // Handle Hero Section (Reset)
    const heroSection = document.querySelector('#hero');
    if (heroSection) {
        ScrollTrigger.create({
            trigger: heroSection,
            start: "top top",
            end: "bottom top", 
            onToggle: self => {
                if (self.isActive) {
                    navLinks.forEach(link => link.classList.remove('active'));
                }
            }
        });
    }

    const cycleWrapper = document.querySelector('.cycle-wrapper');
    const benefitsGrid = document.querySelector('.benefits-grid');
    const sectionHeader = document.querySelector('#why .section-header');
    const roadmapSection = document.querySelector('#how');

    if (cycleWrapper && benefitsGrid) {
        gsap.set(cycleWrapper, { transformOrigin: "center top", overflow: "hidden" });
        const cycleHeight = cycleWrapper.offsetHeight;

        const tl = gsap.timeline({
            scrollTrigger: {
                id: "why-pin",
                trigger: "#why",
                start: "top top+=80",
                end: "+=800",
                scrub: 1,
                pin: true,
                refreshPriority: 4,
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

        if (roadmapSection) {
            tl.to(roadmapSection, {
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
        alert("Netzwerkfehler. Bitte prüfe deine Verbindung.");
        submitBtn.innerHTML = originalText;
        submitBtn.disabled = false;
    });
}

/* --- DATA SAFE SPOTLIGHT EFFECT --- */
document.addEventListener('DOMContentLoaded', () => {
    const dataSafeSection = document.getElementById('data-safe');
    if (!dataSafeSection) return;

    let ticking = false;

    dataSafeSection.addEventListener('mousemove', (e) => {
        if (!ticking) {
            window.requestAnimationFrame(() => {
                const rect = dataSafeSection.getBoundingClientRect();
                dataSafeSection.style.setProperty('--mouse-x', `${e.clientX - rect.left}px`);
                dataSafeSection.style.setProperty('--mouse-y', `${e.clientY - rect.top}px`);
                ticking = false;
            });
            ticking = true;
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
        gsap.set('.hero-title, .hero-sub-text, .hero-cta-group', { autoAlpha: 0, y: 30 });

        // Animation Sequence
        tl.to('.hero-title', { duration: 1, autoAlpha: 1, y: 0, delay: 0.2 })
            .to('.hero-sub-text', { duration: 1, autoAlpha: 1, y: 0 }, "-=0.8")
            .to('.hero-cta-group', { duration: 1, autoAlpha: 1, y: 0 }, "-=0.8");

        // Optional: Animate the circle separately via GSAP if CSS isn't enough, 
        // but CSS keyframes handle the continuous pulse loop better.
    }
});

// Final GSAP / ScrollTrigger refresh for all pinned offsets
setTimeout(() => {
    if (typeof ScrollTrigger !== 'undefined') ScrollTrigger.refresh();
}, 1000);

/* --- TYPEWRITER SUBTITLE EFFECT --- */
document.addEventListener('DOMContentLoaded', () => {
    const twElements = document.querySelectorAll('.typewriter-sub[data-typewriter-text]');
    if (!twElements.length) return;

    const twObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (!entry.isIntersecting) return;
            twObserver.unobserve(entry.target);
            const el = entry.target;
            const text = el.dataset.typewriterText;
            let i = 0;
            el.textContent = '';
            const interval = setInterval(() => {
                el.textContent = text.slice(0, i + 1);
                i++;
                if (i >= text.length) {
                    clearInterval(interval);
                    setTimeout(() => el.classList.add('done'), 1500);
                }
            }, 65);
        });
    }, { threshold: 0.5 });

    twElements.forEach(el => twObserver.observe(el));
});

/* --- PRICING CARDS ENTRANCE ANIMATION --- */
document.addEventListener('DOMContentLoaded', () => {
    const pricingCards = document.querySelectorAll('.pricing-col--animated');
    if (!pricingCards.length) return;

    const pricingObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('is-visible');
                pricingObserver.unobserve(entry.target);
            }
        });
    }, { threshold: 0.15, rootMargin: '0px 0px -50px 0px' });

    pricingCards.forEach(card => pricingObserver.observe(card));
});

