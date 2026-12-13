window.LS3D = window.LS3D || {};

LS3D.Furniture = {
    // Helper: Smooth Rounded Cushion / Mattress using Scaled Sphere + Cylinder Bevels
    addPlushBlock(R, mat, x, y, z, w, h, d) {
        const r = Math.min(w, h, d) * 0.18;
        R.addMesh(new THREE.BoxGeometry(w - r, h, d - r), mat, x, y, z);
        R.addMesh(new THREE.BoxGeometry(w, h - r, d - r), mat, x, y, z);
        R.addMesh(new THREE.BoxGeometry(w - r, h - r, d), mat, x, y, z);
    },

    // Realistic Fiddle-Leaf / Monstera Plant in Ceramic Planter
    addPlant(R, x, z, brassMat) {
        const potMat = new THREE.MeshStandardMaterial({ color: "#C67D5B", roughness: 0.65 });
        const soilMat = new THREE.MeshStandardMaterial({ color: "#2B2118", roughness: 1 });
        const stemMat = new THREE.MeshStandardMaterial({ color: "#4E3B2B", roughness: 0.85 });
        const leafMat = new THREE.MeshStandardMaterial({ color: "#3E5E38", roughness: 0.55 });
        const leafLightMat = new THREE.MeshStandardMaterial({ color: "#547A4B", roughness: 0.5 });

        // Tapered Ceramic Pot + Brass Stand Ring
        R.addMesh(new THREE.CylinderGeometry(0.22, 0.16, 0.36, 28), potMat, x, 0.22, z);
        R.addMesh(new THREE.CylinderGeometry(0.18, 0.18, 0.03, 24), soilMat, x, 0.39, z);
        R.addMesh(new THREE.TorusGeometry(0.21, 0.015, 12, 28), brassMat, x, 0.16, z).rotation.x = Math.PI / 2;

        // Wooden Stems
        R.addMesh(new THREE.CylinderGeometry(0.014, 0.022, 0.58, 10), stemMat, x, 0.62, z);
        const s2 = R.addMesh(new THREE.CylinderGeometry(0.01, 0.016, 0.42, 10), stemMat, x + 0.06, 0.56, z + 0.04);
        s2.rotation.z = -0.35;

        // Layered Botanical Leaves (Flattened Ellipsoids angled naturally)
        const leaves = [
            [0, 0.92, 0, 0.18, 0.3, 0.2],
            [-0.14, 0.82, 0.08, 0.16, 0.6, 0.5],
            [0.15, 0.84, -0.06, 0.17, -0.55, -0.4],
            [0.04, 0.74, 0.15, 0.15, 0.75, -0.2],
            [-0.12, 0.72, -0.13, 0.16, -0.65, 0.45],
            [0.16, 0.66, 0.12, 0.14, 0.5, -0.6]
        ];

        leaves.forEach(([ox, oy, oz, scale, rx, rz], idx) => {
            const geo = new THREE.SphereGeometry(scale, 16, 12);
            geo.scale(1.2, 0.14, 0.85);
            const leaf = R.addMesh(geo, idx % 2 === 0 ? leafMat : leafLightMat, x + ox, oy, z + oz);
            leaf.rotation.set(rx, idx * 1.1, rz);
        });
    },

    // Sculpted Floor Lamp with Tapered Linen Shade
    addFloorLamp(R, x, z, brassMat, mood) {
        R.addMesh(new THREE.CylinderGeometry(0.16, 0.18, 0.03, 28), brassMat, x, 0.015, z);
        R.addMesh(new THREE.CylinderGeometry(0.018, 0.022, 1.88, 16), brassMat, x, 0.94, z);
        const shadeMat = new THREE.MeshStandardMaterial({
            color: "#FFF9EE",
            emissive: "#FFD285",
            emissiveIntensity: mood === "night" ? 1.35 : 0.4,
            roughness: 0.9,
            side: THREE.DoubleSide
        });
        R.addMesh(new THREE.CylinderGeometry(0.15, 0.25, 0.34, 32, 1, true), shadeMat, x, 1.88, z, false, false);
        R.lampLight.position.set(x + 0.18, 1.82, z + 0.18);
    },

    // Plush Designer Sofa with Bolster Armrests & Angled Back Cushions
    addPlushSofa(R, cx, cz, width, fabricMat, trimMat, brassMat, linenMat) {
        // Sleek Wood Plinth & Tapered Brass Legs
        R.addMesh(new THREE.BoxGeometry(width - 0.08, 0.08, 0.86), trimMat, cx, 0.16, cz);
        [-width / 2 + 0.14, width / 2 - 0.14].forEach((lx) => {
            R.addMesh(new THREE.CylinderGeometry(0.025, 0.014, 0.13, 14), brassMat, cx + lx, 0.065, cz - 0.34);
            R.addMesh(new THREE.CylinderGeometry(0.025, 0.014, 0.13, 14), brassMat, cx + lx, 0.065, cz + 0.34);
        });

        // Plump Seat Cushions
        const count = width > 2.8 ? 3 : 2;
        const cw = (width - 0.38) / count;
        for (let i = 0; i < count; i++) {
            const ox = cx - (width - 0.38) / 2 + cw * (i + 0.5);
            this.addPlushBlock(R, fabricMat, ox, 0.3, cz + 0.04, cw - 0.03, 0.2, 0.82);

            // Angled Back Cushion
            const backGeo = new THREE.BoxGeometry(cw - 0.04, 0.42, 0.18);
            const backMesh = R.addMesh(backGeo, fabricMat, ox, 0.56, cz - 0.28);
            backMesh.rotation.x = -0.14;

            // Soft Throw Pillow
            const pGeo = new THREE.SphereGeometry(0.16, 16, 12);
            pGeo.scale(1.15, 0.95, 0.45);
            const pillow = R.addMesh(pGeo, linenMat, ox + (i % 2 === 0 ? -0.12 : 0.12), 0.5, cz - 0.15);
            pillow.rotation.set(-0.22, i % 2 === 0 ? 0.2 : -0.2, 0);
        }

        // Back Frame + Cylindrical Bolster Armrests
        R.addMesh(new THREE.BoxGeometry(width, 0.48, 0.14), fabricMat, cx, 0.44, cz - 0.38);
        const armL = R.addMesh(new THREE.CylinderGeometry(0.13, 0.13, 0.86, 24), fabricMat, cx - width / 2 + 0.11, 0.38, cz + 0.02);
        armL.rotation.x = Math.PI / 2;
        const armR = R.addMesh(new THREE.CylinderGeometry(0.13, 0.13, 0.86, 24), fabricMat, cx + width / 2 - 0.11, 0.38, cz + 0.02);
        armR.rotation.x = Math.PI / 2;
    },

    build(span, s) {
        const R = LS3D.Renderer;
        const T = LS3D.Textures;
        const half = span / 2;

        const fabricMat = new THREE.MeshStandardMaterial({ color: s.accent, roughness: 0.86 });
        const trimMat = new THREE.MeshStandardMaterial({ color: s.trim, roughness: 0.42 });
        const brassMat = new THREE.MeshStandardMaterial({ color: "#C8A97E", metalness: 0.78, roughness: 0.24 });
        const marbleMat = new THREE.MeshStandardMaterial({
            map: T.makeFloorTexture("#F6F3EC", "marble"),
            roughness: 0.16,
            metalness: 0.08
        });
        const rugMat = new THREE.MeshStandardMaterial({ color: "#E6DFD1", roughness: 0.98 });
        const linenMat = new THREE.MeshStandardMaterial({ color: "#FAF8F3", roughness: 0.92 });

        if (s.room === "apartment") {
            const wallMat = new THREE.MeshStandardMaterial({ color: s.wall, roughness: 0.85 });
            const wh = 1.45;

            // Kitchen Tile Quadrant
            const tileMat = new THREE.MeshStandardMaterial({ map: T.makeFloorTexture("#EAE5DC", "tiles"), roughness: 0.25 });
            R.addMesh(new THREE.BoxGeometry(half - 0.1, 0.02, half - 0.1), tileMat, -half / 2, 0.01, half / 2, false, true);

            // Cutaway Partition Walls
            R.addMesh(new THREE.BoxGeometry(0.14, wh, half * 0.82), wallMat, 0, wh / 2, -half * 0.56);
            R.addMesh(new THREE.BoxGeometry(0.14, wh, half * 0.72), wallMat, 0, wh / 2, half * 0.62);
            R.addMesh(new THREE.BoxGeometry(half * 0.82, wh, 0.14), wallMat, -half * 0.56, wh / 2, 0);
            R.addMesh(new THREE.BoxGeometry(half * 0.72, wh, 0.14), wallMat, half * 0.62, wh / 2, 0);

            // Master Bedroom (Top-Left)
            const bx = -half * 0.52, bz = -half * 0.52;
            R.addMesh(new THREE.BoxGeometry(1.85, 0.95, 0.12), trimMat, bx, 0.5, -half + 0.15);
            this.addPlushBlock(R, linenMat, bx, 0.2, bz, 1.65, 0.34, 1.85);
            this.addPlushBlock(R, fabricMat, bx, 0.31, bz + 0.28, 1.68, 0.2, 1.15);
            const p1 = new THREE.SphereGeometry(0.22, 16, 12); p1.scale(1.3, 0.42, 0.85);
            R.addMesh(p1, linenMat, bx - 0.38, 0.42, -half + 0.46);
            R.addMesh(p1, linenMat, bx + 0.38, 0.42, -half + 0.46);

            // Living Lounge (Top-Right)
            const lx = half * 0.52, lz = -half * 0.62;
            if (s.modules.rug) R.addMesh(new THREE.BoxGeometry(2.0, 0.02, 1.5), rugMat, lx, 0.01, -half * 0.4, false, true);
            this.addPlushSofa(R, lx, lz, 2.05, fabricMat, trimMat, brassMat, linenMat);
            R.addMesh(new THREE.CylinderGeometry(0.45, 0.45, 0.05, 28), marbleMat, lx, 0.34, -half * 0.16);
            R.addMesh(new THREE.CylinderGeometry(0.06, 0.12, 0.32, 16), brassMat, lx, 0.16, -half * 0.16);

            // Kitchen & Dining (Bottom-Left)
            const kx = -half * 0.52;
            R.addMesh(new THREE.BoxGeometry(1.9, 0.82, 0.52), fabricMat, kx, 0.41, 0.32);
            R.addMesh(new THREE.BoxGeometry(1.94, 0.05, 0.56), marbleMat, kx, 0.84, 0.32);
            const dz = half * 0.62;
            R.addMesh(new THREE.CylinderGeometry(0.55, 0.55, 0.05, 32), trimMat, kx, 0.46, dz);
            R.addMesh(new THREE.CylinderGeometry(0.06, 0.14, 0.44, 16), brassMat, kx, 0.22, dz);
            [[-0.45, -0.45], [0.45, -0.45], [-0.45, 0.45], [0.45, 0.45]].forEach(([dx, dzOff]) => {
                R.addMesh(new THREE.CylinderGeometry(0.18, 0.15, 0.42, 20), fabricMat, kx + dx, 0.21, dz + dzOff);
            });

            // Green Balcony Lounge (Bottom-Right)
            const bx2 = half * 0.52, bz2 = half * 0.52;
            const lawnMat = new THREE.MeshStandardMaterial({ color: "#7B916C", roughness: 0.95 });
            R.addMesh(new THREE.BoxGeometry(half - 0.2, 0.025, half - 0.2), lawnMat, bx2, 0.012, bz2, false, true);
            this.addPlushBlock(R, fabricMat, bx2 - 0.35, 0.2, bz2, 0.75, 0.34, 0.75);
            this.addPlushBlock(R, fabricMat, bx2 + 0.45, 0.2, bz2, 0.75, 0.34, 0.75);
        } else if (s.room === "living") {
            if (s.modules.rug) R.addMesh(new THREE.BoxGeometry(span * 0.62, 0.02, span * 0.48), rugMat, 0, 0.01, 0.25, false, true);

            const sofaW = s.size === "compact" ? 2.1 : s.size === "standard" ? 2.75 : 3.45;
            this.addPlushSofa(R, 0, -half + 0.96, sofaW, fabricMat, trimMat, brassMat, linenMat);

            // Sculpted Coffee Table + Ceramic Vase
            if (s.modules.center) {
                R.addMesh(new THREE.CylinderGeometry(0.62, 0.62, 0.045, 36), marbleMat, 0, 0.4, 0.35);
                R.addMesh(new THREE.CylinderGeometry(0.12, 0.22, 0.38, 24), trimMat, 0, 0.19, 0.35);
                R.addMesh(new THREE.SphereGeometry(0.09, 20, 16), brassMat, 0.12, 0.49, 0.32);
            }

            // Floating TV Console + Curved Soundbar + OLED Screen
            if (s.modules.media) {
                const tvZ = half - 0.45;
                this.addPlushBlock(R, trimMat, 0, 0.24, tvZ, 1.95, 0.3, 0.42);
                const screenMat = new THREE.MeshStandardMaterial({ color: "#141414", roughness: 0.12, metalness: 0.55 });
                R.addMesh(new THREE.BoxGeometry(1.58, 0.88, 0.04), screenMat, 0, 0.92, tvZ + 0.05);
            }
        } else if (s.room === "bedroom") {
            if (s.modules.rug) R.addMesh(new THREE.BoxGeometry(span * 0.65, 0.02, span * 0.55), rugMat, 0, 0.01, 0.2, false, true);

            const bedW = s.size === "compact" ? 1.85 : 2.25;
            const bedZ = -half + 1.38;

            // Vertical Fluted Upholstered Headboard Panels
            const panelCount = 6;
            const pw = (bedW + 0.55) / panelCount;
            for (let i = 0; i < panelCount; i++) {
                const px = -(bedW + 0.55) / 2 + pw * (i + 0.5);
                this.addPlushBlock(R, trimMat, px, 0.68, -half + 0.16, pw - 0.015, 1.28, 0.14);
            }
            // Soft Rounded Mattress + Folded Blanket Throw + Puffy Pillows
            this.addPlushBlock(R, linenMat, 0, 0.23, bedZ, bedW, 0.36, 2.16);
            this.addPlushBlock(R, fabricMat, 0, 0.33, bedZ + 0.38, bedW + 0.05, 0.24, 1.32);
            const pillowGeo = new THREE.SphereGeometry(0.28, 20, 14);
            pillowGeo.scale(1.45, 0.42, 0.85);
            const pL = R.addMesh(pillowGeo, linenMat, -bedW * 0.24, 0.45, -half + 0.55);
            pL.rotation.x = 0.25;
            const pR = R.addMesh(pillowGeo, linenMat, bedW * 0.24, 0.45, -half + 0.55);
            pR.rotation.x = 0.25;
            // Floating Nightstands + Mini Table Lamps
            if (s.modules.center) {
                [-bedW / 2 - 0.38, bedW / 2 + 0.38].forEach((nx) => {
                    this.addPlushBlock(R, trimMat, nx, 0.32, -half + 0.45, 0.44, 0.2, 0.4);
                    R.addMesh(new THREE.CylinderGeometry(0.06, 0.08, 0.14, 16), brassMat, nx, 0.49, -half + 0.45);
                    R.addMesh(new THREE.CylinderGeometry(0.08, 0.12, 0.16, 20), linenMat, nx, 0.62, -half + 0.45);
                });
            }
            // Sleek Wardrobe with Brass Handles
            if (s.modules.media && s.size !== "compact") {
                R.addMesh(new THREE.BoxGeometry(0.56, 2.28, 1.85), fabricMat, -half + 0.4, 1.14, 0.75);
                R.addMesh(new THREE.CylinderGeometry(0.012, 0.012, 0.75, 10), brassMat, -half + 0.69, 1.15, 0.68);
                R.addMesh(new THREE.CylinderGeometry(0.012, 0.012, 0.75, 10), brassMat, -half + 0.69, 1.15, 0.82);
            }
        } else if (s.room === "kitchen") {
            const counterW = span - 0.75;
            R.addMesh(new THREE.BoxGeometry(counterW, 0.88, 0.68), fabricMat, 0, 0.44, -half + 0.46);
            R.addMesh(new THREE.BoxGeometry(counterW + 0.04, 0.05, 0.72), marbleMat, 0, 0.9, -half + 0.46);
            // Induction Hob + Brass Arched Faucet
            const hobMat = new THREE.MeshStandardMaterial({ color: "#181818", roughness: 0.15 });
            R.addMesh(new THREE.BoxGeometry(0.65, 0.02, 0.45), hobMat, 0, 0.93, -half + 0.46);
            const faucet = R.addMesh(new THREE.TorusGeometry(0.11, 0.014, 10, 20, Math.PI), brassMat, -0.85, 1.04, -half + 0.34);
            faucet.rotation.y = Math.PI / 2;
            if (s.modules.media) {
                R.addMesh(new THREE.BoxGeometry(counterW, 0.64, 0.4), fabricMat, 0, 2.05, -half + 0.34);
                // Sculpted Trapezoid Chimney Hood
                R.addMesh(new THREE.CylinderGeometry(0.18, 0.42, 0.45, 4), trimMat, 0, 1.65, -half + 0.44).rotation.y = Math.PI / 4;
                R.addMesh(new THREE.BoxGeometry(0.26, 0.65, 0.26), trimMat, 0, 2.15, -half + 0.44);
            }
            if (s.modules.center) {
                const islandW = s.size === "compact" ? 1.55 : s.size === "standard" ? 2.15 : 2.75;
                R.addMesh(new THREE.BoxGeometry(islandW, 0.88, 0.82), fabricMat, 0, 0.44, 0.58);
                R.addMesh(new THREE.BoxGeometry(islandW + 0.08, 0.06, 0.92), marbleMat, 0, 0.9, 0.58);
                // Upholstered Bar Stools with Brass Footrests
                [-islandW * 0.26, islandW * 0.26].forEach((sx) => {
                    R.addMesh(new THREE.CylinderGeometry(0.19, 0.19, 0.08, 24), trimMat, sx, 0.62, 1.18);
                    R.addMesh(new THREE.CylinderGeometry(0.025, 0.04, 0.58, 14), brassMat, sx, 0.29, 1.18);
                    R.addMesh(new THREE.CylinderGeometry(0.16, 0.16, 0.02, 20), brassMat, sx, 0.01, 1.18);
                });
            }
        }
        if (s.modules.plants) {
            this.addPlant(R, half - 0.52, -half + 0.52, brassMat);
            this.addFloorLamp(R, -half + 0.52, -half + 0.52, brassMat, s.mood);
        }
    }
};