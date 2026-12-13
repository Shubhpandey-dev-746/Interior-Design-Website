window.LS3D = window.LS3D || {};

LS3D.Textures = {
  makeFloorTexture(baseHex, pattern) {
    const c = document.createElement("canvas");
    c.width = 512;
    c.height = 512;
    const ctx = c.getContext("2d");

    ctx.fillStyle = baseHex;
    ctx.fillRect(0, 0, 512, 512);

    if (pattern === "planks") {
      for (let i = 0; i < 8; i++) {
        const y = i * 64;
        ctx.fillStyle = i % 2 === 0 ? "rgba(0,0,0,0.04)" : "rgba(255,255,255,0.03)";
        ctx.fillRect(0, y, 512, 64);
        ctx.strokeStyle = "rgba(0,0,0,0.18)";
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.moveTo(0, y);
        ctx.lineTo(512, y);
        ctx.stroke();
      }
    } else if (pattern === "tiles") {
      ctx.strokeStyle = "rgba(0,0,0,0.16)";
      ctx.lineWidth = 3;
      for (let i = 0; i <= 4; i++) {
        const p = i * 128;
        ctx.beginPath();
        ctx.moveTo(p, 0); ctx.lineTo(p, 512);
        ctx.moveTo(0, p); ctx.lineTo(512, p);
        ctx.stroke();
      }
    } else if (pattern === "herringbone") {
      ctx.strokeStyle = "rgba(0,0,0,0.15)";
      ctx.lineWidth = 2;
      for (let x = -512; x < 1024; x += 48) {
        ctx.beginPath();
        ctx.moveTo(x, 0); ctx.lineTo(x + 256, 256); ctx.lineTo(x, 512);
        ctx.stroke();
      }
    } else if (pattern === "marble") {
      ctx.strokeStyle = "rgba(255,255,255,0.28)";
      ctx.lineWidth = 3;
      for (let i = 0; i < 6; i++) {
        ctx.beginPath();
        ctx.moveTo(0, i * 85);
        ctx.bezierCurveTo(170, i * 85 + 40, 340, i * 85 - 40, 512, i * 85 + 15);
        ctx.stroke();
      }
    }

    const tex = new THREE.CanvasTexture(c);
    tex.wrapS = tex.wrapT = THREE.RepeatWrapping;
    tex.repeat.set(3, 3);
    return tex;
  },

  makeWallTexture(baseHex, pattern) {
    const c = document.createElement("canvas");
    c.width = 512;
    c.height = 512;
    const ctx = c.getContext("2d");

    ctx.fillStyle = baseHex;
    ctx.fillRect(0, 0, 512, 512);

    if (pattern === "fluted") {
      for (let x = 0; x < 512; x += 16) {
        ctx.fillStyle = "rgba(0,0,0,0.08)";
        ctx.fillRect(x, 0, 6, 512);
        ctx.fillStyle = "rgba(255,255,255,0.08)";
        ctx.fillRect(x + 6, 0, 4, 512);
      }
    } else if (pattern === "grid") {
      ctx.strokeStyle = "rgba(0,0,0,0.14)";
      ctx.lineWidth = 4;
      ctx.strokeRect(24, 24, 208, 464);
      ctx.strokeRect(280, 24, 208, 464);
    }

    const tex = new THREE.CanvasTexture(c);
    tex.wrapS = tex.wrapT = THREE.RepeatWrapping;
    tex.repeat.set(2, 1);
    return tex;
  }
};
