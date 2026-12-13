document.addEventListener("DOMContentLoaded", () => {
    const bhkButtons = document.querySelectorAll("#bhkOptions .pill-btn");
    const areaRange = document.getElementById("areaRange");
    const areaValue = document.getElementById("areaValue");
    const tierRadios = document.querySelectorAll('input[name="tier"]');
    const tierItems = document.querySelectorAll(".tier-item");
    const roomCheckboxes = document.querySelectorAll('#roomOptions input[type="checkbox"]');
    const resetBtn = document.getElementById("resetEstimator");

    const estimateRangeEl = document.getElementById("estimateRange");
    const summaryBhkEl = document.getElementById("summaryBhk");
    const summaryAreaEl = document.getElementById("summaryArea");
    const summaryTierEl = document.getElementById("summaryTier");
    const baseCostTextEl = document.getElementById("baseCostText");
    const roomsCostTextEl = document.getElementById("roomsCostText");
    const roomCountEl = document.getElementById("roomCount");
    const timelineTextEl = document.getElementById("timelineText");

    let selectedBhkLabel = "2 BHK";

    function formatLakhs(amount) {
        const lakhs = amount / 100000;
        return `\u20B9${lakhs.toFixed(1)}L`;
    }

    function formatDetailedLakhs(amount) {
        const lakhs = amount / 100000;
        return `\u20B9${lakhs.toFixed(2)} Lakhs`;
    }

    function updateEstimate() {
        const area = Number(areaRange.value);
        areaValue.textContent = area;
        summaryAreaEl.textContent = area.toLocaleString("en-IN");
        summaryBhkEl.textContent = selectedBhkLabel;

        // Get active package rate
        const checkedTier = document.querySelector('input[name="tier"]:checked');
        const ratePerSqFt = checkedTier ? Number(checkedTier.dataset.rate) : 2100;
        const tierName = checkedTier ? checkedTier.value : "premium";
        summaryTierEl.textContent = tierName.charAt(0).toUpperCase() + tierName.slice(1);

        // Calculate base cost and selected rooms cost
        const baseCost = area * ratePerSqFt;

        let roomsCost = 0;
        let selectedRooms = 0;
        roomCheckboxes.forEach((box) => {
            if (box.checked) {
                roomsCost += Number(box.dataset.cost);
                selectedRooms += 1;
            }
        });

        const total = baseCost + roomsCost;
        const minEstimate = total * 0.9;
        const maxEstimate = total * 1.1;

        estimateRangeEl.textContent = `${formatLakhs(minEstimate)} \u2013 ${formatLakhs(maxEstimate)}`;
        baseCostTextEl.textContent = formatDetailedLakhs(baseCost);
        roomsCostTextEl.textContent = formatDetailedLakhs(roomsCost);
        roomCountEl.textContent = selectedRooms;

        // Simple timeline estimate based on area
        if (area <= 900) {
            timelineTextEl.textContent = "30 \u2013 45 Days";
        } else if (area <= 1800) {
            timelineTextEl.textContent = "45 \u2013 60 Days";
        } else {
            timelineTextEl.textContent = "60 \u2013 90 Days";
        }
    }

    // Home configuration pill click
    bhkButtons.forEach((btn) => {
        btn.addEventListener("click", () => {
            bhkButtons.forEach((b) => b.classList.remove("active"));
            btn.classList.add("active");
            selectedBhkLabel = btn.textContent.trim();
            areaRange.value = btn.dataset.area;
            updateEstimate();
        });
    });

    // Carpet area slider change
    areaRange.addEventListener("input", updateEstimate);

    // Finish tier change
    tierRadios.forEach((radio) => {
        radio.addEventListener("change", () => {
            tierItems.forEach((item) => item.classList.remove("active"));
            radio.closest(".tier-item").classList.add("active");
            updateEstimate();
        });
    });

    // Room checkbox toggle
    roomCheckboxes.forEach((box) => {
        box.addEventListener("change", updateEstimate);
    });

    // Reset back to defaults
    resetBtn.addEventListener("click", () => {
        bhkButtons.forEach((b) => b.classList.remove("active"));
        const defaultBhk = document.querySelector('#bhkOptions .pill-btn[data-bhk="2bhk"]');
        if (defaultBhk) {
            defaultBhk.classList.add("active");
            selectedBhkLabel = defaultBhk.textContent.trim();
        }

        areaRange.value = 1100;

        const defaultTier = document.querySelector('input[name="tier"][value="premium"]');
        if (defaultTier) {
            defaultTier.checked = true;
            tierItems.forEach((item) => item.classList.remove("active"));
            defaultTier.closest(".tier-item").classList.add("active");
        }

        const defaultRooms = ["living", "kitchen", "bedroom"];
        roomCheckboxes.forEach((box) => {
            box.checked = defaultRooms.includes(box.value);
        });

        updateEstimate();
    });

    updateEstimate();
});
