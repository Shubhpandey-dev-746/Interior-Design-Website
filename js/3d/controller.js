document.addEventListener("DOMContentLoaded", () => {
    const container = document.getElementById("canvas3d");
    const specBadge = document.getElementById("roomSpecBadge");
    if (!container || !window.LS3D || typeof THREE === "undefined") return;

    const { State: s, Renderer: R, Architecture, Furniture } = window.LS3D;

    R.init(container);

    function updateCamera() {
        const dist = 10.5 / s.zoom;
        R.camera.position.x = dist * Math.sin(s.rotX) * Math.sin(s.rotY);
        R.camera.position.y = dist * Math.cos(s.rotX);
        R.camera.position.z = dist * Math.sin(s.rotX) * Math.cos(s.rotY);
        R.camera.lookAt(0, 0.65, 0);
        R.render();
    }

    function rebuildScene() {
        const span = s.sizes[s.size].span;
        if (specBadge) {
            specBadge.textContent = `${s.labels[s.room]} · ${s.sizes[s.size].label}`;
        }
        R.clearScene();
        R.setMood(s.mood);
        Architecture.build(span, s);
        Furniture.build(span, s);
        updateCamera();
    }

    // Smooth Orbit & Wheel Zoom
    let dragging = false, lastX = 0, lastY = 0;

    container.addEventListener("pointerdown", (e) => {
        dragging = true;
        lastX = e.clientX;
        lastY = e.clientY;
        container.setPointerCapture(e.pointerId);
    });

    container.addEventListener("pointerup", (e) => {
        dragging = false;
        container.releasePointerCapture(e.pointerId);
    });

    container.addEventListener("pointermove", (e) => {
        if (!dragging) return;
        s.rotY -= (e.clientX - lastX) * 0.008;
        s.rotX = Math.max(0.05, Math.min(1.48, s.rotX - (e.clientY - lastY) * 0.008));
        lastX = e.clientX;
        lastY = e.clientY;
        updateCamera();
    });

    container.addEventListener("wheel", (e) => {
        e.preventDefault();
        s.zoom = Math.max(0.55, Math.min(1.85, s.zoom - e.deltaY * 0.0008));
        updateCamera();
    }, { passive: false });

    function bindPills(id, attr, key) {
        const el = document.getElementById(id);
        if (!el) return;
        el.querySelectorAll("button").forEach((btn) => {
            btn.addEventListener("click", () => {
                el.querySelectorAll("button").forEach((b) => b.classList.remove("active"));
                btn.classList.add("active");
                s[key] = btn.dataset[attr];
                rebuildScene();
            });
        });
    }

    bindPills("roomTypeBtns", "room", "room");
    bindPills("roomSizeBtns", "size", "size");
    bindPills("floorPatternBtns", "pattern", "floorPattern");
    bindPills("wallPatternBtns", "wallpattern", "wallPattern");
    bindPills("lightBtns", "mood", "mood");

    const colorInputs = {
        wallColorPicker: "wall",
        floorColorPicker: "floor",
        accentColorPicker: "accent",
        trimColorPicker: "trim"
    };

    Object.entries(colorInputs).forEach(([id, key]) => {
        document.getElementById(id)?.addEventListener("input", (e) => {
            s[key] = e.target.value;
            rebuildScene();
        });
    });

    document.querySelectorAll("#quickPalettes .swatch").forEach((btn) => {
        btn.addEventListener("click", () => {
            document.querySelectorAll("#quickPalettes .swatch").forEach((b) => b.classList.remove("active"));
            btn.classList.add("active");
            s.wall = btn.dataset.wall;
            s.floor = btn.dataset.floor;
            s.accent = btn.dataset.accent;
            s.trim = btn.dataset.trim;

            document.getElementById("wallColorPicker").value = s.wall;
            document.getElementById("floorColorPicker").value = s.floor;
            document.getElementById("accentColorPicker").value = s.accent;
            document.getElementById("trimColorPicker").value = s.trim;
            rebuildScene();
        });
    });

    const moduleChecks = { modMedia: "media", modCenter: "center", modRug: "rug", modPlants: "plants" };
    Object.entries(moduleChecks).forEach(([id, modKey]) => {
        document.getElementById(id)?.addEventListener("change", (e) => {
            s.modules[modKey] = e.target.checked;
            rebuildScene();
        });
    });

    document.getElementById("topViewBtn")?.addEventListener("click", () => {
        s.rotX = 0.05;
        s.rotY = 0;
        s.zoom = 0.95;
        updateCamera();
    });

    document.getElementById("frontViewBtn")?.addEventListener("click", () => {
        s.rotX = 1.32;
        s.rotY = 0.45;
        s.zoom = 1.08;
        updateCamera();
    });

    document.getElementById("resetCamBtn")?.addEventListener("click", () => {
        s.rotY = 0.68;
        s.rotX = 0.96;
        s.zoom = 1.0;
        updateCamera();
    });

    window.addEventListener("resize", () => {
        R.camera.aspect = container.clientWidth / container.clientHeight;
        R.camera.updateProjectionMatrix();
        R.renderer.setSize(container.clientWidth, container.clientHeight);
        R.render();
    });

    s.rotY = 0.68;
    s.rotX = 0.96;
    rebuildScene();
});
