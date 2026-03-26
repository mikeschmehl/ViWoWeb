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

        // --- 3. Interactive Impact Marquee (Seamless Native) ---
        const marqueeCards = gsap.utils.toArray('.impact-grid .impact-card');
        if (marqueeCards.length > 0) {
            
            // GSAP Official Helper Function for seamless horizontal loops
            function horizontalLoop(items, config) {
                items = gsap.utils.toArray(items);
                config = config || {};
                let tl = gsap.timeline({repeat: config.repeat, paused: config.paused, defaults: {ease: "none"}, onReverseComplete: () => tl.totalTime(tl.rawTime() + tl.duration() * 100)}),
                    length = items.length,
                    startX = items[0].offsetLeft,
                    times = [],
                    widths = [],
                    xPercents = [],
                    curIndex = 0,
                    pixelsPerSecond = (config.speed || 1) * 100,
                    snap = config.snap === false ? v => v : gsap.utils.snap(config.snap || 1), // some browsers shift by a fraction of a pixel
                    totalWidth, curX, distanceToStart, distanceToLoop, item, i;
                
                gsap.set(items, { // convert "x" to "xPercent" to make things responsive
                    xPercent: (i, el) => {
                        let w = widths[i] = parseFloat(gsap.getProperty(el, "width", "px"));
                        xPercents[i] = snap(parseFloat(gsap.getProperty(el, "x", "px")) / w * 100 + gsap.getProperty(el, "xPercent"));
                        return xPercents[i];
                    }
                });
                
                gsap.set(items, {x: 0});
                totalWidth = items[length-1].offsetLeft + xPercents[length-1] / 100 * widths[length-1] - startX + items[length-1].offsetWidth * gsap.getProperty(items[length-1], "scaleX") + (parseFloat(config.paddingRight) || 0);

                for (i = 0; i < length; i++) {
                    item = items[i];
                    curX = xPercents[i] / 100 * widths[i];
                    distanceToStart = item.offsetLeft + curX - startX;
                    distanceToLoop = distanceToStart + widths[i] * gsap.getProperty(item, "scaleX");
                    tl.to(item, {xPercent: snap((curX - distanceToLoop) / widths[i] * 100), duration: distanceToLoop / pixelsPerSecond}, 0)
                      .fromTo(item, {xPercent: snap((curX - distanceToLoop + totalWidth) / widths[i] * 100)}, {xPercent: xPercents[i], duration: (curX - distanceToStart + totalWidth - distanceToLoop) / pixelsPerSecond, immediateRender: false}, distanceToLoop / pixelsPerSecond)
                      .add("label" + i, distanceToStart / pixelsPerSecond);
                    times[i] = distanceToStart / pixelsPerSecond;
                }
                
                function toIndex(index, vars) {
                    vars = vars || {};
                    (Math.abs(index - curIndex) > length / 2) && (index += index > curIndex ? -length : length); // always go in the shortest direction
                    let newIndex = gsap.utils.wrap(0, length, index),
                        time = times[newIndex];
                    if (time > tl.time() !== index > curIndex) { // if we're wrapping the timeline's playhead, make the proper adjustments
                        vars.modifiers = {time: gsap.utils.wrap(0, tl.duration())};
                        time += tl.duration() * (index > curIndex ? 1 : -1);
                    }
                    curIndex = newIndex;
                    vars.overwrite = true;
                    return tl.tweenTo(time, vars);
                }
                
                tl.next = vars => toIndex(curIndex+1, vars);
                tl.previous = vars => toIndex(curIndex-1, vars);
                tl.current = () => curIndex;
                tl.toIndex = (index, vars) => toIndex(index, vars);
                tl.times = times;
                tl.progress(1, true).progress(0, true); // pre-render for performance
                
                if (config.reversed) {
                  tl.vars.onReverseComplete();
                  tl.reverse();
                }
                
                if (config.draggable && typeof(Draggable) === "function") {
                    let proxy = document.createElement("div"),
                        wrap = gsap.utils.wrap(0, 1),
                        ratio, startProgress, draggable, dragSnap, roundFactor,
                        align = () => tl.progress(wrap(startProgress + (draggable.startX - draggable.x) * ratio)),
                        syncIndex = () => tl.closestIndex(true);
                    typeof(InertiaPlugin) === "undefined" && (config.inertia = false);
                    draggable = Draggable.create(proxy, {
                        trigger: items[0].parentNode,
                        type: "x",
                        onPress() {
                            startProgress = tl.progress();
                            tl.progress(0); // clear bounds
                            populateWidths(); // ensure accurate dimensions
                            totalWidth = getTotalWidth();
                            ratio = 1 / totalWidth;
                            dragSnap = totalWidth / items.length;
                            roundFactor = Math.pow(10, ((dragSnap + "").split(".")[1] || "").length);
                            tl.progress(startProgress); // restore state
                        },
                        onDrag: align,
                        onThrowUpdate: align,
                        inertia: true,
                        snap: value => {
                            let n = Math.round(parseFloat(value) / dragSnap) * dragSnap * roundFactor;
                            return (n - n % 1) / roundFactor;
                        },
                        onRelease() {
                            if (!config.inertia) syncIndex();
                        }
                    })[0];
                    tl.draggable = draggable;
                }
                return tl;
                
                // helper functions inside
                function populateWidths() {
                    items.forEach((el, i) => {
                        widths[i] = parseFloat(gsap.getProperty(el, "width", "px"));
                        xPercents[i] = snap(parseFloat(gsap.getProperty(el, "x", "px")) / widths[i] * 100 + gsap.getProperty(el, "xPercent"));
                    });
                }
                function getTotalWidth() {
                    let length = items.length;
                    return items[length-1].offsetLeft + xPercents[length-1] / 100 * widths[length-1] - startX + items[length-1].offsetWidth * gsap.getProperty(items[length-1], "scaleX") + (parseFloat(config.paddingRight) || 0);
                }
            }

            const loop = horizontalLoop(marqueeCards, {
                paused: false,
                repeat: -1,
                speed: 0.8,
                draggable: true,
                paddingRight: 32
            });
            
            let hoverTimeout = null;
            marqueeCards.forEach(card => {
                card.addEventListener("mouseenter", () => {
                    clearTimeout(hoverTimeout);
                    gsap.to(loop, { timeScale: 0, duration: 0.5, ease: "power2.out", overwrite: true });
                });
                card.addEventListener("mouseleave", () => {
                    clearTimeout(hoverTimeout);
                    hoverTimeout = setTimeout(() => {
                        gsap.to(loop, { timeScale: 1, duration: 0.5, ease: "power2.in", overwrite: true });
                    }, 100);
                });
            });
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

        // --- 6. Safe Card SVG Draw-In on Scroll ---
        const safeCards = gsap.utils.toArray('.data-safe-grid .safe-card');
        if (safeCards.length > 0) {
            ScrollTrigger.create({
                trigger: '.data-safe-grid',
                start: 'top 80%',
                once: true,
                onEnter: () => {
                    // TEE shield check draw
                    gsap.to('.tee-check', { strokeDashoffset: 0, duration: 0.8, delay: 0.3, ease: 'power2.out' });
                    // Code brackets draw
                    gsap.to('.bracket-left', { strokeDashoffset: 0, duration: 0.5, delay: 0.5, ease: 'power2.out' });
                    gsap.to('.bracket-right', { strokeDashoffset: 0, duration: 0.5, delay: 0.7, ease: 'power2.out' });
                    // Cards stagger fade-in
                    gsap.from(safeCards, {
                        y: 30, opacity: 0, duration: 0.6,
                        stagger: 0.15, ease: 'power2.out'
                    });
                }
            });
        }

        // --- 5. Terminal Code Block Typewriter Effect ---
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

        return () => {};
    });

    // -----------------------------------------------------------------
    // MOBILE ONLY ANIMATIONS (< 768px)
    // -----------------------------------------------------------------
    mm.add("(max-width: 767px)", () => {
        // Mobile fallback animations here if needed

        return () => { };
    });

});
