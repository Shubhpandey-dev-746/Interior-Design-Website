document.addEventListener("DOMContentLoaded", () => {

    const progressBar = document.createElement("div");
    progressBar.className = "scroll-progress-bar";
    document.body.appendChild(progressBar);

    window.addEventListener(
        "scroll",
        () => {
            const scrollTop = window.scrollY;
            const docHeight = document.documentElement.scrollHeight - window.innerHeight;
            const pct = docHeight > 0 ? (scrollTop / docHeight) * 100 : 0;
            progressBar.style.width = `${pct}%`;
        },
        { passive: true }
    );

    const selectors = [
        ".hero-showcase",
        ".trust-card",
        ".space-card",
        ".work-item",
        ".service-card",
        ".process-step",
        ".form-card",
        ".contact-card",
        ".canvas-wrapper",
        ".controls-panel",
        ".projects-closing",
        ".services-cta",
        ".section-header"
    ];

    const targets = document.querySelectorAll(selectors.join(", "));

    targets.forEach((el, idx) => {
        el.classList.add("reveal-up");
        const stagger = (idx % 4) + 1;
        el.classList.add(`reveal-delay-${stagger}`);
    });

    function animateCounter(el) {
        if (el.dataset.counted) return;
        el.dataset.counted = "true";

        const raw = el.textContent.trim();
        const match = raw.match(/^(\d+)(.*)$/);
        if (!match) return;

        const targetNum = parseInt(match[1], 10);
        const suffix = match[2] || "";
        const duration = 1200;
        const startTime = performance.now();

        function step(now) {
            const elapsed = now - startTime;
            const progress = Math.min(elapsed / duration, 1);
            // Ease-out cubic
            const eased = 1 - Math.pow(1 - progress, 3);
            const current = Math.round(eased * targetNum);
            el.textContent = `${current}${suffix}`;
            if (progress < 1) requestAnimationFrame(step);
        }

        requestAnimationFrame(step);
    }

    const observer = new IntersectionObserver(
        (entries, obs) => {
            entries.forEach((entry) => {
                if (entry.isIntersecting) {
                    entry.target.classList.add("is-visible");

                    // Trigger number roll-up if card has a metric heading
                    const metricHeading = entry.target.querySelector(".trust-header h3");
                    if (metricHeading) {
                        animateCounter(metricHeading);
                    }

                    obs.unobserve(entry.target);
                }
            });
        },
        {
            threshold: 0.12,
            rootMargin: "0px 0px -30px 0px"
        }
    );

    targets.forEach((el) => observer.observe(el));
});
