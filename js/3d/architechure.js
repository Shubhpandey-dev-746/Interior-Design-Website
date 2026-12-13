window.LS3D = window.LS3D || {};

LS3D.Architecture = {
    build(span, s) {
        const R = LS3D.Renderer;
        const T = LS3D.Textures;
        const half = span / 2;
        const wallH = s.room === "apartment" ? 1.55 : 2.75;

        // Floor Slab with PBR Texture & Bump
        const floorTex = T.makeFloorTexture(s.floor, s.floorPattern);
        const floorMat = new THREE.MeshStandardMaterial({
            map: floorTex,
            bumpMap: floorTex,
            bumpScale: 0.015,
            roughness: s.floorPattern === "marble" ? 0.18 : 0.55,
            metalness: s.floorPattern === "marble" ? 0.1 : 0.02
        });
        R.addMesh(new THREE.BoxGeometry(span, 0.18, span), floorMat, 0, -0.09, 0, false, true);

        // Wall PBR Material
        const wallTex = T.makeWallTexture(s.wall, s.wallPattern);
        const wallMat = new THREE.MeshStandardMaterial({
            map: wallTex,
            bumpMap: wallTex,
            bumpScale: s.wallPattern === "smooth" ? 0.005 : 0.03,
            roughness: 0.85
        });

        const trimMat = new THREE.MeshStandardMaterial({ color: s.trim, roughness: 0.45 });

        // Back & Left Outer Architectural Walls
        R.addMesh(new THREE.BoxGeometry(span + 0.16, wallH, 0.16), wallMat, 0, wallH / 2, -half - 0.08);
        R.addMesh(new THREE.BoxGeometry(0.16, wallH, span + 0.16), wallMat, -half - 0.08, wallH / 2, 0);

        // Baseboards / Skirting
        R.addMesh(new THREE.BoxGeometry(span, 0.12, 0.03), trimMat, 0, 0.06, -half + 0.015);
        R.addMesh(new THREE.BoxGeometry(0.03, 0.12, span), trimMat, -half + 0.015, 0.06, 0);

        // Warm LED Cove Light Strip & Panoramic Window (In single-room modes)
        if (s.room !== "apartment") {
            const coveMat = new THREE.MeshStandardMaterial({
                color: "#FFF3D6",
                emissive: "#FFD089",
                emissiveIntensity: s.mood === "night" ? 1.4 : 0.5
            });
            R.addMesh(new THREE.BoxGeometry(span - 0.2, 0.04, 0.04), coveMat, 0, wallH - 0.12, -half + 0.02, false, false);

            const winGlassMat = new THREE.MeshStandardMaterial({
                color: s.mood === "night" ? "#1D2836" : "#FFFDF8",
                emissive: s.mood === "daylight" ? "#FFF7E8" : "#111822",
                emissiveIntensity: s.mood === "daylight" ? 0.55 : 0.15,
                roughness: 0.1
            });
            R.addMesh(new THREE.BoxGeometry(1.45, 1.4, 0.05), trimMat, -span * 0.22, 1.48, -half + 0.01);
            R.addMesh(new THREE.BoxGeometry(1.3, 1.26, 0.06), winGlassMat, -span * 0.22, 1.48, -half + 0.02, false, false);

            const curtainMat = new THREE.MeshStandardMaterial({ color: "#ECE6DA", roughness: 0.95 });
            R.addMesh(new THREE.BoxGeometry(0.24, 2.55, 0.08), curtainMat, -span * 0.22 - 0.78, 1.4, -half + 0.06);
            R.addMesh(new THREE.BoxGeometry(0.24, 2.55, 0.08), curtainMat, -span * 0.22 + 0.78, 1.4, -half + 0.06);
        }
    }
};
