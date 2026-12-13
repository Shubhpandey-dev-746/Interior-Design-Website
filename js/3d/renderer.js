window.LS3D = window.LS3D || {};

LS3D.Renderer = {
  init(container) {
    this.container = container;
    this.scene = new THREE.Scene();
    this.scene.background = new THREE.Color("#1E1D1B");

    this.camera = new THREE.PerspectiveCamera(
      42,
      container.clientWidth / container.clientHeight,
      0.1,
      100
    );

    this.renderer = new THREE.WebGLRenderer({ antialias: true });
    this.renderer.setSize(container.clientWidth, container.clientHeight);
    this.renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    this.renderer.shadowMap.enabled = true;
    this.renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    this.renderer.toneMapping = THREE.ACESFilmicToneMapping;
    this.renderer.toneMappingExposure = 1.12;

    container.innerHTML = "";
    container.appendChild(this.renderer.domElement);

    // 3-Point Studio Lighting + Real Soft Shadows
    this.hemiLight = new THREE.HemisphereLight("#FFFDF9", "#4A433B", 0.65);
    this.scene.add(this.hemiLight);

    this.sunLight = new THREE.DirectionalLight("#FFF5E4", 1.15);
    this.sunLight.position.set(6, 10, 7);
    this.sunLight.castShadow = true;
    this.sunLight.shadow.mapSize.width = 2048;
    this.sunLight.shadow.mapSize.height = 2048;
    this.sunLight.shadow.camera.near = 1;
    this.sunLight.shadow.camera.far = 30;
    const d = 6;
    this.sunLight.shadow.camera.left = -d;
    this.sunLight.shadow.camera.right = d;
    this.sunLight.shadow.camera.top = d;
    this.sunLight.shadow.camera.bottom = -d;
    this.sunLight.shadow.bias = -0.0005;
    this.scene.add(this.sunLight);

    this.lampLight = new THREE.PointLight("#FFCA7A", 0.5, 9);
    this.lampLight.position.set(-1.8, 1.9, -1.8);
    this.scene.add(this.lampLight);

    this.rootGroup = new THREE.Group();
    this.scene.add(this.rootGroup);
  },

  setMood(mood) {
    if (mood === "daylight") {
      this.scene.background.set("#232220");
      this.hemiLight.intensity = 0.68;
      this.sunLight.intensity = 1.15;
      this.sunLight.color.set("#FFF7EB");
      this.lampLight.intensity = 0.35;
    } else if (mood === "warm") {
      this.scene.background.set("#1C1A17");
      this.hemiLight.intensity = 0.45;
      this.sunLight.intensity = 0.75;
      this.sunLight.color.set("#FFC078");
      this.lampLight.intensity = 1.3;
    } else {
      this.scene.background.set("#111110");
      this.hemiLight.intensity = 0.22;
      this.sunLight.intensity = 0.18;
      this.lampLight.intensity = 2.0;
    }
  },

  clearScene() {
    while (this.rootGroup.children.length > 0) {
      this.rootGroup.remove(this.rootGroup.children[0]);
    }
  },

  addMesh(geo, mat, x, y, z, cast = true, receive = true) {
    const mesh = new THREE.Mesh(geo, mat);
    mesh.position.set(x, y, z);
    mesh.castShadow = cast;
    mesh.receiveShadow = receive;
    this.rootGroup.add(mesh);
    return mesh;
  },

  render() {
    this.renderer.render(this.scene, this.camera);
  }
};
