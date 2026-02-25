/* --- TEUFELSKREIS GSAP ANIMATION --- */
document.addEventListener('DOMContentLoaded', () => {
    if (typeof gsap !== 'undefined' && typeof ScrollTrigger !== 'undefined' && typeof MotionPathPlugin !== 'undefined') {
        gsap.registerPlugin(ScrollTrigger, MotionPathPlugin);

        // Ensure elements exist
        const glowCircle = document.querySelector('.glow-circle');
        const cyclePath = document.querySelector('#glowPath');

        if (!glowCircle || !cyclePath) return;

        // Create a timeline that is scrubbed by scroll
        const cycleTl = gsap.timeline({
            scrollTrigger: {
                trigger: '.cycle-container',
                start: 'top center',
                end: 'bottom center',
                scrub: 1, // Smooth scrubbing
                // markers: true // Debugging
            }
        });

        // 1. Move the Glow Circle along the path
        cycleTl.to(glowCircle, {
            motionPath: {
                path: "#glowPath",
                align: "#glowPath",
                alignOrigin: [0.5, 0.5],
                start: 0,
                end: 1
            },
            duration: 10,
            ease: "none"
        });

        // 2. Animate Pills Lighting Up (Synchronized with position)
        // Pill 1 (Start)
        cycleTl.to(['#pill-1', '#text-1'], { opacity: 1, duration: 0.5 }, 0);
        cycleTl.to(['#pill-1', '#text-1'], { opacity: 0.3, duration: 0.5 }, 1.5); // Fade out

        // Pill 2 (~25%)
        cycleTl.to(['#pill-2', '#text-2'], { opacity: 1, duration: 0.5 }, 2.2);
        cycleTl.to(['#pill-2', '#text-2'], { opacity: 0.3, duration: 0.5 }, 3.7);

        // Pill 3 (~50%)
        cycleTl.to(['#pill-3', '#text-3'], { opacity: 1, duration: 0.5 }, 4.8);
        cycleTl.to(['#pill-3', '#text-3'], { opacity: 0.3, duration: 0.5 }, 6.3);

        // Pill 4 (~75%)
        cycleTl.to(['#pill-4', '#text-4'], { opacity: 1, duration: 0.5 }, 7.3);
        cycleTl.to(['#pill-4', '#text-4'], { opacity: 0.3, duration: 0.5 }, 8.8);

        // Loop feel: Light up Pill 1 again at the end
        cycleTl.to(['#pill-1', '#text-1'], { opacity: 1, duration: 0.5 }, 9.5);

        // Initial Set
        gsap.set('.glow-circle', { opacity: 1 });
    }
});
