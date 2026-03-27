// ==========================================
// ViWoWeb - Scroll-Telling & Animations Base
// ==========================================

// 1. Initialize Lenis for buttery smooth scrolling
const lenis = new Lenis({
    lerp: 0.1, // Smoothness (lower = smoother)
    smoothWheel: true,
    wheelMultiplier: 1,
});
window.lenis = lenis;

// 2. Synchronize Lenis with GSAP ScrollTrigger
lenis.on('scroll', ScrollTrigger.update);

gsap.ticker.add((time) => {
    lenis.raf(time * 1000); // synchronize Lenis' requestAnimationFrame with GSAP's ticker
});
gsap.ticker.lagSmoothing(0); // prevent GSAP from trying to catch up on dropped frames

// 3. Global Setup
gsap.registerPlugin(ScrollTrigger, ScrollToPlugin, Draggable);

// Helper: Device Detection (match our CSS breakpoint)
const isDesktop = () => window.innerWidth >= 768;

// 4. Main Animation Logic
document.addEventListener("DOMContentLoaded", () => {
    console.log("Scroll-Telling Engine System Ready (GSAP + Lenis)");

    // Define MatchMedia for responsive animations
    let mm = gsap.matchMedia();

    // -----------------------------------------------------------------
    // DESKTOP ONLY ANIMATIONS (>= 768px)
    // -----------------------------------------------------------------
    mm.add("(min-width: 768px)", () => {
        // --- 1. Bridge Transition & Glitch Cards (Merged Sektion) ---
        const bridgeSection = document.querySelector('.bridge-section');
        if (bridgeSection) {
            let tl = gsap.timeline({
                scrollTrigger: {
                    trigger: bridgeSection,
                    start: "top top",
                    end: "+=450%",
                    scrub: 1,
                    pin: true,
                    refreshPriority: 5,
                }
            });

            tl.to(".bridge-text-1", { opacity: 1, duration: 1 })
                .to({}, { duration: 0.5 }) // Pause for a beat
                // Second sentence fades in (starts black, which creates a transparent hole through the white mask)
                .to(".bridge-text-2", { opacity: 1, duration: 1 })
                .to({}, { duration: 0.8 }) // Pause for reading both

                // THE REVEAL:
                // Fade out the white mask to transparent by animating background to #000000 (screen mode + black = transparent)
                // Simultaneously turn both texts white
                .to(".bridge-cutout-bg", { backgroundColor: "#000000", duration: 2 }, "reveal")
                .to(".bridge-text-1", { color: "#ffffff", duration: 2 }, "reveal")
                .to(".bridge-text-2", { color: "#ffffff", duration: 2 }, "reveal")

                .to({}, { duration: 1 }) // Brief pause on final thought
                // Both sentences fade out into the darkness
                .to([".bridge-text-1", ".bridge-text-2"], { opacity: 0, duration: 1 })
                // FIX Safari completely by removing the mask entirely!
                .set(".bridge-cutout-container", { display: "none" });

            // --- Glitch Fact Cards Reveal (while still pinned!) ---
            const cards = gsap.utils.toArray(bridgeSection.querySelectorAll('.glitch-card'));
            if (cards.length > 0) {
                // Pre-assign a random animation delay to each card so the CSS glitches fire completely out of sync
                cards.forEach(c => {
                    const randomDelay = (Math.random() * -3).toFixed(2);
                    c.style.setProperty('--glitch-delay', `${randomDelay}s`);
                });

                tl.fromTo(cards,
                    { opacity: 0, y: 15, skewX: 2 },
                    {
                        opacity: 1,
                        y: 0,
                        skewX: 0,
                        duration: 1.5,
                        stagger: 0.6, // Stagger them one by one as user scrolls
                        ease: "power2.out",
                        onStart: () => {
                            // Turn on glitch CSS effect permanently when timeline reaches here
                            cards.forEach(c => c.classList.add('is-glitching'));
                        }
                    }
                )
                .to({}, { duration: 1.5 }) // Pause to let user read the final card
                // --- THE FLASH MORPH ---
                // Overexpose the entire screen to #fafafa to perfectly match the next section
                .to(".bridge-whiteout-overlay", { opacity: 1, duration: 2, ease: "power2.inOut" })
                .to({}, { duration: 0.5 }); // Hold pure white right before unpinning
            }
        }

        // --- 2. Horizontal GSAP Roadmap (Die stoische Trias) ---
        const roadmapSection = document.querySelector('#how');
        const roadmapTrack = document.querySelector('.roadmap-track');
        if (roadmapSection && roadmapTrack) {
            
            // Phase 1: Intro Freeze -> 50vw
            // Phase 2: Movement -> 300vw 
            // Phase 3: Outro Freeze -> 50vw
            const introVw = 50;
            const trackVw = 300;
            const outroVw = 50;
            const totalVw = introVw + trackVw + outroVw;

            const getEndDistance = () => `+=${window.innerWidth * (totalVw / 100)}`;
            const getScrollAmount = () => -(roadmapTrack.scrollWidth - window.innerWidth);

            const tween = gsap.timeline();
            tween.to({}, { duration: introVw }) // Phase 1: Wait
                 .to(roadmapTrack, {            // Phase 2: Move Track
                     x: getScrollAmount,
                     ease: "none",
                     duration: trackVw
                 })
                 .to({}, { duration: outroVw }); // Phase 3: Wait

            ScrollTrigger.create({
                trigger: ".roadmap-sticky-container",
                start: "top top",
                end: getEndDistance,
                pin: true,
                animation: tween,
                scrub: 1,
                refreshPriority: 3,
                invalidateOnRefresh: true
            });

            const lineTween = gsap.timeline({
                scrollTrigger: {
                    trigger: ".roadmap-sticky-container",
                    start: "top top",
                    end: getEndDistance,
                    scrub: 1,
                    invalidateOnRefresh: true
                }
            });

            lineTween.to(".roadmap-progress-line-fill", {
                width: (50 / 350 * 100) + "%", // Grow line to 50vw explicitly
                ease: "none",
                duration: introVw
            })
            .to(".roadmap-progress-line-fill", {
                width: "100%", // Line continues to grow concurrently with track
                ease: "none",
                duration: trackVw
            })
            .to({}, { duration: outroVw });

            // Mathematical Node Triggering
            const nodes = gsap.utils.toArray('.roadmap-node');
            const thresholds = [
                introVw / totalVw,
                (introVw + 100) / totalVw,
                (introVw + 200) / totalVw,
                (introVw + 300) / totalVw
            ];

            // Points Counter Logic (Node 3)
            const counterEl = document.querySelector('.points-counter-val');
            let pointsTween = null;
            if (counterEl) {
                let pointsObj = { val: 0 };
                pointsTween = gsap.to(pointsObj, {
                    val: 500,
                    duration: 2,
                    ease: "power3.out",
                    paused: true,
                    onUpdate: () => {
                        counterEl.innerHTML = "+" + Math.round(pointsObj.val);
                    }
                });
            }

            const ctaBtn = document.querySelector('.roadmap-cta-btn');

            lineTween.eventCallback("onUpdate", function() {
                const p = this.progress();
                nodes.forEach((node, i) => {
                    const isActive = p >= thresholds[i];
                    node.classList.toggle("active", isActive);
                    
                    const step = node.closest('.roadmap-step');
                    if (step) {
                        step.classList.toggle("active", isActive);
                    }

                    // Trophy Counter Logic (Node index 2)
                    if (i === 2 && pointsTween) {
                        if (isActive) {
                            pointsTween.play();
                        } else {
                            pointsTween.pause(0);
                        }
                    }
                });

                // CTA glow at 4th threshold (separate, since CTA is no longer a .roadmap-node)
                if (ctaBtn) {
                    ctaBtn.classList.toggle("glow-active", p >= thresholds[3]);
                }
            });
        }

        // --- 3. Impact Marquee with GSAP Draggable & Infinite Loop ---
        const marqueeTrack = document.querySelector('.marquee-track');
        const impactGrid = document.querySelector('.impact-grid');

        if (marqueeTrack && impactGrid) {
            marqueeTrack.classList.add('gsap-active');

            const initMarquee = () => {
                const totalWidth = marqueeTrack.scrollWidth;
                const halfWidth = totalWidth / 2;

                if (halfWidth <= 0) {
                    setTimeout(initMarquee, 500);
                    return;
                }

                // Create the loop tween
                const loop = gsap.to(marqueeTrack, {
                    x: -halfWidth,
                    duration: 50,
                    ease: "none",
                    repeat: -1,
                    modifiers: {
                        x: gsap.utils.unitize(x => parseFloat(x) % halfWidth)
                    }
                });

                // Make it draggable
                Draggable.create(marqueeTrack, {
                    type: "x",
                    inertia: true,
                    allowNativeTouchScrolling: true,
                    dragClickables: true,
                    onPress: () => {
                        loop.pause();
                        impactGrid.style.cursor = 'grabbing';
                    },
                    onRelease: () => {
                        impactGrid.style.cursor = 'grab';
                        gsap.delayedCall(1, () => loop.play());
                    },
                    onDrag: function() {
                        gsap.set(this.target, { x: this.x % halfWidth });
                    },
                    onThrowUpdate: function() {
                        gsap.set(this.target, { x: this.x % halfWidth });
                    }
                });

                // Hover pause (desktop)
                impactGrid.addEventListener('mouseenter', () => loop.pause());
                impactGrid.addEventListener('mouseleave', () => loop.play());
            };

            if (document.readyState === 'complete') initMarquee();
            else window.addEventListener('load', initMarquee);
        }

        // --- 4. Card Stack Peel (Rollout) ---
        const peelSection = document.querySelector('.peel-section');
        if (peelSection) {
            const cards = gsap.utils.toArray('.peel-card');

            gsap.set(cards[0], { zIndex: 3 });
            gsap.set(cards[1], { zIndex: 2, y: 12, scale: 0.96 });
            gsap.set(cards[2], { zIndex: 1, y: 24, scale: 0.92 });

            const peelTl = gsap.timeline({
                scrollTrigger: {
                    trigger: peelSection,
                    start: 'top top',
                    end: '+=200%',
                    scrub: 0.6,
                    pin: true,
                    refreshPriority: 1,
                    invalidateOnRefresh: true
                }
            });

            peelTl
                .to({}, { duration: 0.8 })
                .to(cards[0], { rotateX: -60, y: -180, opacity: 0, scale: 0.8, duration: 2, ease: 'power2.in' })
                .to(cards[1], { y: 0, scale: 1, zIndex: 3, duration: 2, ease: 'power2.out' }, '<')
                .to({}, { duration: 0.8 })
                .to(cards[1], { rotateX: -60, y: -180, opacity: 0, scale: 0.8, duration: 2, ease: 'power2.in' })
                .to(cards[2], { y: 0, scale: 1, zIndex: 3, duration: 2, ease: 'power2.out' }, '<')
                .to({}, { duration: 1 });
        }

        // --- 5. Horizon Shift (Day-in-the-Life) ---
        const horizonSection = document.querySelector('.horizon-section');
        if (horizonSection) {
            const panels = gsap.utils.toArray('.horizon-panel');
            const dot = document.querySelector('.horizon-dot');
            const pinned = horizonSection;
            const pointsEl = document.querySelector('.horizon-points-val');

            const phases = [
                { bg: '#fef3c7', dotPos: '5%' },
                { bg: '#dbeafe', dotPos: '35%' },
                { bg: '#ffedd5', dotPos: '65%' },
                { bg: '#ede9fe', dotPos: '95%' }
            ];

            // Initial state: first panel visible (set via CSS + GSAP)
            gsap.set(panels[0], { opacity: 1, scale: 1 });

            const horizonTl = gsap.timeline({
                scrollTrigger: {
                    trigger: horizonSection,
                    start: 'top top',
                    end: '+=300%',
                    scrub: 0.6,
                    pin: true,
                    refreshPriority: 0,
                    invalidateOnRefresh: true
                }
            });

            horizonTl
                .to({}, { duration: 1 })
                // -> Midday
                .to(pinned, { backgroundColor: phases[1].bg, duration: 1.5, ease: 'none' })
                .to(dot, { left: phases[1].dotPos, duration: 1.5, ease: 'none' }, '<')
                .to(panels[0], { opacity: 0, scale: 0.92, duration: 0.5, ease: 'power2.in' }, '<')
                .to(panels[1], { opacity: 1, scale: 1, duration: 0.5, ease: 'power2.out' }, '<+=0.3')
                .to({}, { duration: 1 })
                // -> Afternoon
                .to(pinned, { backgroundColor: phases[2].bg, duration: 1.5, ease: 'none' })
                .to(dot, { left: phases[2].dotPos, duration: 1.5, ease: 'none' }, '<')
                .to(panels[1], { opacity: 0, scale: 0.92, duration: 0.5, ease: 'power2.in' }, '<')
                .to(panels[2], { opacity: 1, scale: 1, duration: 0.5, ease: 'power2.out' }, '<+=0.3')
                .to({}, { duration: 1 })
                // -> Evening
                .to(pinned, { backgroundColor: phases[3].bg, duration: 1.5, ease: 'none' })
                .to(dot, { left: phases[3].dotPos, duration: 1.5, ease: 'none' }, '<')
                .to(panels[2], { opacity: 0, scale: 0.92, duration: 0.5, ease: 'power2.in' }, '<')
                .to(panels[3], { opacity: 1, scale: 1, duration: 0.5, ease: 'power2.out' }, '<+=0.3');

            if (pointsEl) {
                let pointsObj = { val: 0 };
                horizonTl.to(pointsObj, {
                    val: 45, duration: 1, ease: 'power3.out',
                    onUpdate: () => { pointsEl.textContent = '+' + Math.round(pointsObj.val); }
                }, '-=0.5');
            }

            horizonTl.to({}, { duration: 1.5 });
        }

        return () => {};
    });

    // -----------------------------------------------------------------
    // MOBILE ONLY ANIMATIONS (< 768px)
    // -----------------------------------------------------------------
    mm.add("(max-width: 767px)", () => {


        return () => {};
    });

    // -----------------------------------------------------------------
    // ALL DEVICES: TEE Section + Typewriter (shared animations)
    // -----------------------------------------------------------------

    // Safe Card SVG Draw-In on Scroll
    const safeCards = gsap.utils.toArray('.data-safe-grid .safe-card');
    if (safeCards.length > 0) {
        ScrollTrigger.create({
            trigger: '.data-safe-grid',
            start: 'top 80%',
            once: true,
            onEnter: () => {
                gsap.to('.tee-check', { strokeDashoffset: 0, duration: 0.8, delay: 0.3, ease: 'power2.out' });
                gsap.to('.bracket-left', { strokeDashoffset: 0, duration: 0.5, delay: 0.5, ease: 'power2.out' });
                gsap.to('.bracket-right', { strokeDashoffset: 0, duration: 0.5, delay: 0.7, ease: 'power2.out' });
                gsap.from(safeCards, {
                    y: 30, opacity: 0, duration: 0.6,
                    stagger: 0.15, ease: 'power2.out'
                });
            }
        });
    }

    // Terminal Code Block Typewriter Effect
    const typewriterBlocks = document.querySelectorAll('[data-typewriter]');
    typewriterBlocks.forEach(block => {
        const lines = block.querySelectorAll('.typewriter-line');
        if (!lines.length) return;

        ScrollTrigger.create({
            trigger: block,
            start: "top 80%",
            once: true,
            onEnter: () => {
                let totalDelay = 0;
                lines.forEach((line, i) => {
                    const fullText = line.dataset.text || '';
                    line.textContent = '';
                    const startDelay = totalDelay;

                    setTimeout(() => {
                        line.classList.add('typing');
                        let charIndex = 0;
                        const speed = 30;
                        const interval = setInterval(() => {
                            line.textContent = fullText.slice(0, charIndex + 1);
                            charIndex++;
                            if (charIndex >= fullText.length) {
                                clearInterval(interval);
                                line.classList.remove('typing');
                                line.classList.add('done');
                            }
                        }, speed);
                    }, startDelay);

                    totalDelay += fullText.length * 30 + 200;
                });
            }
        });
    });

});
