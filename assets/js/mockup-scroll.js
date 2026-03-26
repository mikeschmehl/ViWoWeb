// mockup-scroll.js
// Scroll-driven Video Mockup – steuert video.currentTime über GSAP ScrollTrigger
// NOTE: Lenis + GSAP integration is already handled in animations.js
// DO NOT add scrollerProxy here - it conflicts with the animations.js setup

document.addEventListener('DOMContentLoaded', () => {
    // Plugins registered in animations.js

    const splitSection = document.querySelector('.b2b-split-section');
    if (!splitSection) return;

    const video = document.querySelector('.device-screen-video');
    const introOverlay = document.querySelector('.app-screen-intro-overlay');
    const phoneFrame = document.querySelector('.device-mockup');
    const textBlocks = gsap.utils.toArray('.b2b-scroll-article');

    if (!video) return;

    // Only enable scroll-driven video on desktop/tablet (>, 900px matches the CSS breakpoint)
    const desktopMQ = window.matchMedia('(min-width: 768px)');
    if (!desktopMQ.matches) return;

    // CRITICAL for Chrome: Pause video immediately so manual currentTime scrubbing works
    video.pause();

    // Wait for video metadata so we know the duration
    function initScrollVideo() {
        const videoDuration = video.duration;
        if (!videoDuration || isNaN(videoDuration)) return;

        // Ensure video is paused for scrubbing (belt and suspenders)
        video.pause();
        video.currentTime = 0;

        // Define scene timestamps based on user input (cumulative)
        const scenes = [
            { id: 1, start: 0,    end: 5.2 },
            { id: 2, start: 5.2,  end: 10.1 },
            { id: 3, start: 10.1, end: 15.4 },
            { id: 4, start: 15.4, end: 20.4 },
            { id: 5, start: 20.4, end: 25.1 },
            { id: 6, start: 25.1, end: 27.4 }
        ];

        // 1. Master Timeline — same pattern as the working #how section in main.js
        const tl = gsap.timeline({
            scrollTrigger: {
                trigger: splitSection,
                start: "top top+=80",
                end: "+=500%",
                scrub: 1,
                pin: true,
                refreshPriority: 2,
                invalidateOnRefresh: true
            }
        });

        // 2. Video Sync — use onUpdate for cross-browser compatibility (Chrome + Safari)
        const videoProxy = { time: 0 };
        tl.to(videoProxy, {
            time: videoDuration,
            ease: "none",
            duration: videoDuration,
            onUpdate: function () {
                if (video.readyState >= 2) {
                    video.currentTime = videoProxy.time;
                }
            }
        }, 0);

        // 3. Narrative Text Choreography (Slide out RIGHT / Fade in)
        gsap.set(textBlocks, { autoAlpha: 0, x: -20, display: "none" });
        gsap.set(textBlocks[0], { autoAlpha: 1, x: 0, display: "block" });

        scenes.forEach((scene, index) => {
            const isLast = index === scenes.length - 1;

            if (!isLast) {
                tl.to(textBlocks[index], {
                    autoAlpha: 0,
                    x: 60,
                    duration: 0.6,
                    ease: "power2.in",
                    onComplete: () => gsap.set(textBlocks[index], { display: "none" }),
                    onReverseComplete: () => {
                        gsap.set(textBlocks[index], { display: "block" });
                        gsap.set(textBlocks[index + 1], { display: "none" });
                    }
                }, scene.end - 0.3);

                tl.fromTo(textBlocks[index + 1],
                    { autoAlpha: 0, x: -30, display: "none" },
                    {
                        autoAlpha: 1,
                        x: 0,
                        display: "block",
                        duration: 0.6,
                        ease: "power2.out"
                    },
                    scene.end + 0.1
                );
            }
        });

        // 4. Per-scene rotation: fromTo for each scene (no set/to collision)
        if (phoneFrame) {
            scenes.forEach((scene) => {
                const sceneDuration = scene.end - scene.start;
                tl.fromTo(phoneFrame,
                    { rotateY: 0, rotateX: 0 },
                    {
                        rotateY: 5,
                        rotateX: -2,
                        duration: sceneDuration,
                        ease: "power1.out"
                    },
                    scene.start
                );
            });
        }

        // 5. Intro Overlay fade out
        if (introOverlay) {
            tl.to(introOverlay, {
                autoAlpha: 0,
                duration: 0.5
            }, 0.2);
        }

        // Force all ScrollTriggers to recalculate now that this pin-spacer exists
        ScrollTrigger.refresh();
    }

    // Initialize once video metadata is ready
    if (video.readyState >= 1) {
        initScrollVideo();
    } else {
        video.addEventListener('loadedmetadata', initScrollVideo, { once: true });
    }
});
