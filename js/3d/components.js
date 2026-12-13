window.LS3D = window.LS3D || {};

LS3D.Engine = {
    shade(hex, percent) {
        const num = parseInt(hex.replace("#", ""), 16);
        const amt = Math.round(2.55 * percent);
        const R = Math.min(255, Math.max(0, (num >> 16) + amt));
        const G = Math.min(255, Math.max(0, ((num >> 8) & 0x00ff) + amt));
        const B = Math.min(255, Math.max(0, (num & 0x0000ff) + amt));
        return `rgb(${R}, ${G}, ${B})`;
    },

    project(x, y, z, state, w, h) {
        const cosY = Math.cos(state.rotY);
        const sinY = Math.sin(state.rotY);
        const x1 = x * cosY - z * sinY;
        const z1 = z * cosY + x * sinY;

        const cosX = Math.cos(state.rotX);
        const sinX = Math.sin(state.rotX);
        const y2 = y * cosX + z1 * sinX;
        const z2 = z1 * cosX - y * sinX;

        const scale = (560 * state.zoom) / (z2 + 10.4);
        return {
            x: w / 2 + x1 * scale,
            y: h / 2 + 48 * Math.cos(state.rotX) - y2 * scale,
            z: z2
        };
    },

    // Builds a shaded 3D component with optional surface grain/bevel lines
    createBox(cx, cy, cz, sx, sy, sz, baseColor, lightShift, state, w, h, opts = {}) {
        const hx = sx / 2;
        const hy = sy / 2;
        const hz = sz / 2;

        const v = new Array(
            this.project(cx - hx, cy - hy, cz - hz, state, w, h),
            this.project(cx + hx, cy - hy, cz - hz, state, w, h),
            this.project(cx + hx, cy + hy, cz - hz, state, w, h),
            this.project(cx - hx, cy + hy, cz - hz, state, w, h),
            this.project(cx - hx, cy - hy, cz + hz, state, w, h),
            this.project(cx + hx, cy - hy, cz + hz, state, w, h),
            this.project(cx + hx, cy + hy, cz + hz, state, w, h),
            this.project(cx - hx, cy + hy, cz + hz, state, w, h)
        );

        const topBoost = opts.glossy ? 18 : 11;
        const faces = new Array(
            { idx: new Array(3, 2, 6, 7), col: this.shade(baseColor, topBoost + lightShift), isTop: true },
            { idx: new Array(4, 5, 6, 7), col: this.shade(baseColor, 1 + lightShift) },
            { idx: new Array(1, 5, 6, 2), col: this.shade(baseColor, -13 + lightShift) },
            { idx: new Array(0, 4, 7, 3), col: this.shade(baseColor, -7 + lightShift) },
            { idx: new Array(0, 1, 2, 3), col: this.shade(baseColor, -17 + lightShift) }
        );

        return faces.map((f) => {
            const pts = f.idx.map((i) => v[i]);
            const avgZ = pts.reduce((s, p) => s + p.z, 0) / pts.length;
            return {
                pts,
                col: f.col,
                z: avgZ + (opts.zBias || 0),
                stroke: opts.noStroke ? null : "rgba(0,0,0,0.06)",
                grain: f.isTop && opts.grain ? opts.grain : null
            };
        });
    },

    // Soft Ambient Occlusion Contact Shadow on Floor
    createShadow(cx, cz, sx, sz, state, w, h, opacity = 0.22) {
        const hx = sx / 2;
        const hz = sz / 2;
        const pts = new Array(
            this.project(cx - hx, 0.004, cz - hz, state, w, h),
            this.project(cx + hx, 0.004, cz - hz, state, w, h),
            this.project(cx + hx, 0.004, cz + hz, state, w, h),
            this.project(cx - hx, 0.004, cz + hz, state, w, h)
        );
        const avgZ = pts.reduce((s, p) => s + p.z, 0) / pts.length;
        return new Array({
            pts,
            col: `rgba(12, 11, 10, ${opacity})`,
            z: avgZ + 0.02,
            stroke: null
        });
    },

    drawPolygon(ctx, face) {
        const pts = face.pts;
        ctx.beginPath();
        ctx.moveTo(pts[0].x, pts[0].y);
        for (let i = 1; i < pts.length; i++) ctx.lineTo(pts[i].x, pts[i].y);
        ctx.closePath();
        ctx.fillStyle = face.col;
        ctx.fill();

        // Subtle Architectural Wood/Tile Grid Lines on Top Surface
        if (face.grain) {
            ctx.save();
            ctx.clip();
            ctx.strokeStyle = "rgba(0, 0, 0, 0.07)";
            ctx.lineWidth = 1;
            const steps = 6;
            for (let i = 1; i < steps; i++) {
                const t = i / steps;
                const ax = pts[0].x + (pts[1].x - pts[0].x) * t;
                const ay = pts[0].y + (pts[1].y - pts[0].y) * t;
                const bx = pts[3].x + (pts[2].x - pts[3].x) * t;
                const by = pts[3].y + (pts[2].y - pts[3].y) * t;
                ctx.beginPath();
                ctx.moveTo(ax, ay);
                ctx.lineTo(bx, by);
                ctx.stroke();
            }
            ctx.restore();
        }

        if (face.stroke) {
            ctx.strokeStyle = face.stroke;
            ctx.lineWidth = 0.85;
            ctx.stroke();
        }
    }
};
