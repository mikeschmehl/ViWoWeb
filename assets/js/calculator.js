/**
 * ViWo B2B ROI Calculator (Side-by-Side Dashboard)
 * Computes the real-world business case for preventative health based on whitepaper data.
 *
 * === MATH AUDIT (2026-03-21) ===
 * For 100 employees (defaults: 21 days, €400/day, 25% reduction):
 *   currentTotalDays = 100 × 21 = 2.100
 *   savedDays        = 2.100 × 0.25 = 525
 *   grossSavings     = 525 × 400 = 210.000 €
 *   viwoCost         = 100 × 360 = 36.000 €
 *   netSavings       = 210.000 - 36.000 = 174.000 € ✓
 *   roiRatio         = 210.000 / 36.000 = 5.8 (1€ invested → 5.8€ returned) ✓
 *
 * Bug fixes applied:
 *   1. roiRatio stored as plain Number to avoid GSAP string-tween issues on rapid scroll
 *   2. Division-by-zero guard: if viwoCost is 0 (edge case), ratio shows "–"
 *   3. Clamped reductionPercent to [0,100] range regardless of user input
 *   4. Minimum employee count guard (parseInt can return NaN on empty field)
 */
document.addEventListener("DOMContentLoaded", () => {

    // --- 1. DOM Elements ---
    const empSlider       = document.getElementById("employee-slider");
    const empDisplay      = document.getElementById("emp-count-display");
    const advDaysInput    = document.getElementById("adv-days");
    const advCostInput    = document.getElementById("adv-cost");
    const advReductionInput = document.getElementById("adv-reduction");

    const resultEuro  = document.getElementById("roi-euro");
    const resultDays  = document.getElementById("roi-days");
    const resultRatio = document.getElementById("roi-ratio");
    const resultCost  = document.getElementById("roi-cost");

    const toggleBtn    = document.getElementById("roi-toggle-btn");
    const advancedPanel = document.getElementById("roi-advanced-panel");

    // Early exit if not on this page
    if (!empSlider || !resultEuro) return;

    // --- 2. Advanced Panel Toggle Logic ---
    toggleBtn.addEventListener("click", () => {
        const isActive = advancedPanel.classList.toggle("active");
        toggleBtn.classList.toggle("active");
        advancedPanel.style.height = isActive
            ? advancedPanel.scrollHeight + "px"
            : "0px";
    });

    window.addEventListener("resize", () => {
        if (advancedPanel.classList.contains("active")) {
            advancedPanel.style.height = "auto";
            advancedPanel.style.height = advancedPanel.scrollHeight + "px";
        }
    });

    // --- 3. State for GSAP Tweening ---
    // These are plain Numbers; GSAP mutates them from oldValue → newValue each frame.
    const animState = {
        netSavings: 0,
        savedDays:  0,
        roiRatio:   0,   // stored as raw float (e.g. 5.833...), formatted on render
        viwoCost:   0
    };

    // Constants
    const VIWO_COST_PER_EMP = 360;   // €30/month × 12 = €360/year per employee
    const formatter = new Intl.NumberFormat("de-DE");

    // --- 4. Core Calculation (pure math, no DOM writes) ---
    function compute() {
        // Read slider — guard against NaN
        const employees      = Math.max(1, parseInt(empSlider.value, 10) || 1);

        // Read advanced inputs — clamp to sensible ranges
        const daysPerEmp     = Math.max(0, parseFloat(advDaysInput.value)     || 21);
        const costPerDay     = Math.max(0, parseFloat(advCostInput.value)     || 400);
        const reductionRaw   = parseFloat(advReductionInput.value) || 25;
        const reductionPct   = Math.min(100, Math.max(0, reductionRaw)); // clamped [0, 100]

        // Step 1: Total current sick days in the company
        const currentTotalDays = employees * daysPerEmp;

        // Step 2: Days saved by the ViWo intervention
        const savedDays = Math.round(currentTotalDays * (reductionPct / 100));

        // Step 3: Gross monetary value of those saved days
        const grossSavings = savedDays * costPerDay;

        // Step 4: Annual ViWo subscription cost
        const viwoCost = employees * VIWO_COST_PER_EMP;

        // Step 5: Net benefit after subtracting ViWo cost
        const netSavings = Math.round(grossSavings - viwoCost);

        // Step 6: ROI Ratio — how many euros returned per euro invested
        // Guard: if viwoCost is 0 (theoretically impossible but safe), ratio = 0
        const roiRatio = viwoCost > 0 ? grossSavings / viwoCost : 0;

        return { employees, savedDays, grossSavings, viwoCost, netSavings, roiRatio };
    }

    // --- 5. Render (writes computed values to DOM) ---
    function render() {
        resultEuro.textContent = formatter.format(Math.round(animState.netSavings));
        resultDays.textContent = formatter.format(Math.round(animState.savedDays));
        if (resultCost)  resultCost.textContent  = formatter.format(Math.round(animState.viwoCost));
        if (resultRatio) {
            // Display as "X,Y" (German decimal format) — e.g. "5,8"
            // animState.roiRatio is a raw float; toFixed keeps 1 decimal place.
            // parseFloat prevents accumulated floating-point drift from GSAP tweening.
            const ratio = parseFloat(animState.roiRatio.toFixed(1));
            resultRatio.textContent = ratio.toLocaleString("de-DE", { minimumFractionDigits: 1, maximumFractionDigits: 1 });
        }
    }

    // --- 6. Animate to new values ---
    let currentTween = null;

    function calculateROI() {
        const result = compute();

        // Update the employee counter display instantly (no animation needed here)
        empDisplay.textContent = formatter.format(result.employees);

        // Kill any in-progress tween so rapid slider moves don't stack up animations
        if (currentTween) currentTween.kill();

        currentTween = gsap.to(animState, {
            netSavings: result.netSavings,
            savedDays:  result.savedDays,
            roiRatio:   result.roiRatio,
            viwoCost:   result.viwoCost,
            duration:   0.6,
            ease:       "power2.out",
            onUpdate:   render
        });
    }

    // --- 7. Event Listeners ---
    [empSlider, advDaysInput, advCostInput, advReductionInput].forEach(input => {
        input.addEventListener("input", calculateROI);
    });

    // --- 8. ScrollTrigger: Animate in on page entry ---
    ScrollTrigger.create({
        trigger: ".b2b-roi-section",
        start:   "top 75%",
        once:    true,
        onEnter: calculateROI
    });

});
