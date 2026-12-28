const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

if (!prefersReducedMotion) {
    let targetY = window.scrollY;
    let frameId = null;
    let lastFrameTime = 0;

    const getMaxScrollY = () =>
        Math.max(0, document.documentElement.scrollHeight - window.innerHeight);

    const animateScroll = (time) => {
        const currentY = window.scrollY;
        const distance = targetY - currentY;

        if (Math.abs(distance) < 1) {
            window.scrollTo({ top: targetY, behavior: "instant" });
            frameId = null;
            lastFrameTime = 0;
            return;
        }

        const frameTime = lastFrameTime === 0 ? 16 : time - lastFrameTime;
        lastFrameTime = time;
        const progress = 1 - Math.exp(-frameTime / 180);

        window.scrollTo({
            top: currentY + distance * progress,
            behavior: "instant"
        });
        frameId = requestAnimationFrame(animateScroll);
    };

    window.addEventListener("wheel", (event) => {
        if (event.ctrlKey || event.deltaY === 0) {
            return;
        }

        event.preventDefault();

        let deltaY = event.deltaY;
        if (event.deltaMode === WheelEvent.DOM_DELTA_LINE) {
            deltaY *= 40;
        } else if (event.deltaMode === WheelEvent.DOM_DELTA_PAGE) {
            deltaY *= window.innerHeight;
        }

        if (frameId === null) {
            targetY = window.scrollY;
        }

        targetY = Math.max(0, Math.min(targetY + deltaY, getMaxScrollY()));
        if (frameId === null) {
            frameId = requestAnimationFrame(animateScroll);
        }
    }, { passive: false });
}