import * as THREE from "https://cdn.jsdelivr.net/npm/three@0.160.0/build/three.module.js";

const host = document.querySelector("#robot-scene");
const canvas = document.querySelector("#robot-canvas");

if (host && canvas) {
  try {
    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(33, 1, 0.1, 100);
    camera.position.set(6.2, 5.0, 9.1);
    camera.lookAt(0, 2.0, 0);

    const renderer = new THREE.WebGLRenderer({
      canvas,
      alpha: true,
      antialias: true,
      powerPreference: "high-performance"
    });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.7));
    renderer.shadowMap.enabled = true;
    renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.12;

    scene.add(new THREE.HemisphereLight(0xffffff, 0xb9b2a8, 2.0));

    const key = new THREE.DirectionalLight(0xfff4e7, 4.1);
    key.position.set(-4.5, 8, 6);
    key.castShadow = true;
    key.shadow.mapSize.set(1536, 1536);
    key.shadow.camera.left = -7;
    key.shadow.camera.right = 7;
    key.shadow.camera.top = 8;
    key.shadow.camera.bottom = -7;
    key.shadow.bias = -0.00025;
    scene.add(key);

    const fill = new THREE.DirectionalLight(0xd6e5f2, 2.25);
    fill.position.set(5, 4, -5);
    scene.add(fill);

    const warmRim = new THREE.PointLight(0xffa16f, 32, 10);
    warmRim.position.set(-3, 3.5, 2.5);
    scene.add(warmRim);

    const mat = {
      graphite: new THREE.MeshStandardMaterial({ color: 0x28343c, metalness: 0.72, roughness: 0.32 }),
      dark: new THREE.MeshStandardMaterial({ color: 0x11191e, metalness: 0.42, roughness: 0.46 }),
      carbon: new THREE.MeshStandardMaterial({ color: 0x3d464b, metalness: 0.55, roughness: 0.48 }),
      alloy: new THREE.MeshStandardMaterial({ color: 0xb5bdc0, metalness: 0.86, roughness: 0.24 }),
      pale: new THREE.MeshStandardMaterial({ color: 0xe6e5df, metalness: 0.28, roughness: 0.3 }),
      white: new THREE.MeshStandardMaterial({ color: 0xf4f2ec, metalness: 0.15, roughness: 0.32 }),
      orange: new THREE.MeshStandardMaterial({ color: 0xe87540, metalness: 0.56, roughness: 0.28 }),
      orangeGlow: new THREE.MeshStandardMaterial({ color: 0xffa06b, emissive: 0xa93a12, emissiveIntensity: 0.5, metalness: 0.34, roughness: 0.22 }),
      rubber: new THREE.MeshStandardMaterial({ color: 0x171a1b, roughness: 0.88, metalness: 0.04 }),
      pcb: new THREE.MeshStandardMaterial({ color: 0x1f604d, metalness: 0.3, roughness: 0.48 }),
      lens: new THREE.MeshPhysicalMaterial({ color: 0x101a22, metalness: 0.78, roughness: 0.08, clearcoat: 1, clearcoatRoughness: 0.06 }),
      glass: new THREE.MeshPhysicalMaterial({ color: 0x8aa8b8, metalness: 0.28, roughness: 0.12, transparent: true, opacity: 0.72, clearcoat: 1 })
    };

    function box(parent, size, material, position, rotation = [0, 0, 0]) {
      const mesh = new THREE.Mesh(new THREE.BoxGeometry(...size), material);
      mesh.position.set(...position);
      mesh.rotation.set(...rotation);
      mesh.castShadow = true;
      mesh.receiveShadow = true;
      parent.add(mesh);
      return mesh;
    }

    function cylinder(parent, radiusTop, radiusBottom, height, material, position, rotation = [0, 0, 0], segments = 40) {
      const mesh = new THREE.Mesh(
        new THREE.CylinderGeometry(radiusTop, radiusBottom, height, segments),
        material
      );
      mesh.position.set(...position);
      mesh.rotation.set(...rotation);
      mesh.castShadow = true;
      mesh.receiveShadow = true;
      parent.add(mesh);
      return mesh;
    }

    function sphere(parent, radius, material, position, scale = [1, 1, 1]) {
      const mesh = new THREE.Mesh(new THREE.SphereGeometry(radius, 24, 16), material);
      mesh.position.set(...position);
      mesh.scale.set(...scale);
      mesh.castShadow = true;
      parent.add(mesh);
      return mesh;
    }

    function rod(parent, start, end, radius, material) {
      const a = new THREE.Vector3(...start);
      const b = new THREE.Vector3(...end);
      const direction = new THREE.Vector3().subVectors(b, a);
      const mesh = new THREE.Mesh(
        new THREE.CylinderGeometry(radius, radius, direction.length(), 12),
        material
      );
      mesh.position.copy(a).add(b).multiplyScalar(0.5);
      mesh.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), direction.normalize());
      mesh.castShadow = true;
      parent.add(mesh);
      return mesh;
    }

    function torus(parent, radius, tube, material, position, rotation = [0, 0, 0]) {
      const mesh = new THREE.Mesh(new THREE.TorusGeometry(radius, tube, 12, 64), material);
      mesh.position.set(...position);
      mesh.rotation.set(...rotation);
      mesh.castShadow = true;
      parent.add(mesh);
      return mesh;
    }

    const world = new THREE.Group();
    scene.add(world);

    // Studio floor and a restrained circular engineering display plinth.
    const floor = new THREE.Mesh(
      new THREE.PlaneGeometry(40, 40),
      new THREE.MeshStandardMaterial({ color: 0xe8e5de, roughness: 0.82, metalness: 0.02 })
    );
    floor.rotation.x = -Math.PI / 2;
    floor.position.y = -0.12;
    floor.receiveShadow = true;
    scene.add(floor);

    cylinder(world, 2.35, 2.35, 0.13, mat.white, [0, 0.0, 0]);
    cylinder(world, 2.28, 2.28, 0.035, mat.alloy, [0, 0.075, 0]);
    torus(world, 2.18, 0.012, mat.orange, [0, 0.096, 0]);

    const assembly = new THREE.Group();
    world.add(assembly);

    // Suspension and wheel modules sit outside the main frame in exploded view.
    const wheelPositions = [
      [-1.58, 0.76, -0.82],
      [1.58, 0.76, -0.82],
      [-1.58, 0.76, 0.82],
      [1.58, 0.76, 0.82]
    ];

    const wheelGroups = [];
    for (const [x, y, z] of wheelPositions) {
      const w = new THREE.Group();
      w.position.set(x, y, z);
      assembly.add(w);
      const tire = cylinder(w, 0.43, 0.43, 0.28, mat.rubber, [0, 0, 0], [0, 0, Math.PI / 2], 48);
      const outerRim = cylinder(w, 0.285, 0.285, 0.30, mat.alloy, [0, 0, 0], [0, 0, Math.PI / 2], 40);
      cylinder(w, 0.19, 0.19, 0.315, mat.graphite, [0, 0, 0], [0, 0, Math.PI / 2], 32);
      cylinder(w, 0.105, 0.105, 0.325, mat.orange, [0, 0, 0], [0, 0, Math.PI / 2], 32);
      torus(w, 0.35, 0.012, mat.carbon, [x > 0 ? 0.148 : -0.148, 0, 0], [0, Math.PI / 2, 0]);
      for (let i = 0; i < 8; i++) {
        const a = i * Math.PI / 4;
        sphere(w, 0.022, mat.dark, [x > 0 ? 0.166 : -0.166, Math.cos(a) * 0.225, Math.sin(a) * 0.225]);
      }
      wheelGroups.push(w);
      void tire; void outerRim;
    }

    // Four compact drive motors and suspension links.
    for (const [x, y, z] of wheelPositions) {
      const inward = x > 0 ? -1 : 1;
      cylinder(assembly, 0.18, 0.18, 0.30, mat.graphite, [x + inward * 0.22, 1.02, z], [0, 0, Math.PI / 2]);
      cylinder(assembly, 0.12, 0.12, 0.32, mat.orange, [x + inward * 0.22, 1.02, z], [0, 0, Math.PI / 2]);
      rod(assembly, [x + inward * 0.28, 0.98, z], [x + inward * 0.55, 1.18, z * 0.92], 0.055, mat.alloy);
    }

    // Main aluminium monocoque chassis.
    box(assembly, [2.55, 0.18, 1.62], mat.graphite, [0, 1.30, 0]);
    box(assembly, [2.28, 0.07, 1.39], mat.alloy, [0, 1.43, 0]);
    box(assembly, [1.95, 0.035, 1.12], mat.dark, [0, 1.49, 0]);

    // Extruded side rails, brackets and fasteners.
    for (const x of [-1.12, 1.12]) {
      box(assembly, [0.10, 0.12, 1.35], mat.alloy, [x, 1.53, 0]);
      for (const z of [-0.57, 0.57]) {
        cylinder(assembly, 0.035, 0.035, 0.025, mat.orange, [x, 1.60, z], [Math.PI / 2, 0, 0], 16);
      }
    }
    for (const x of [-0.92, -0.46, 0, 0.46, 0.92]) {
      for (const z of [-0.58, 0.58]) {
        cylinder(assembly, 0.025, 0.025, 0.025, mat.dark, [x, 1.60, z], [Math.PI / 2, 0, 0], 12);
      }
    }

    // The compute board floats above the chassis to expose its architecture.
    box(assembly, [1.72, 0.055, 1.12], mat.pcb, [0, 1.92, -0.02]);
    box(assembly, [1.43, 0.025, 0.90], mat.dark, [0, 1.965, -0.02]);
    for (let i = 0; i < 5; i++) {
      box(assembly, [0.18, 0.055, 0.15], mat.graphite, [-0.48 + i * 0.24, 2.03, -0.22]);
      box(assembly, [0.14, 0.025, 0.035], mat.alloy, [-0.48 + i * 0.24, 2.07, -0.22]);
    }
    box(assembly, [0.48, 0.13, 0.40], mat.dark, [0.18, 2.08, 0.12]);
    box(assembly, [0.36, 0.035, 0.29], mat.alloy, [0.18, 2.16, 0.12]);
    box(assembly, [0.22, 0.018, 0.18], mat.orange, [0.18, 2.184, 0.12]);
    for (let i = 0; i < 18; i++) {
      const x = -0.77 + (i % 9) * 0.19;
      const z = i < 9 ? -0.47 : 0.43;
      box(assembly, [0.065, 0.032, 0.045], mat.alloy, [x, 2.01, z]);
    }

    // Battery module and its protective sleeve.
    box(assembly, [0.86, 0.34, 0.66], mat.pale, [-0.53, 2.55, -0.06]);
    box(assembly, [0.76, 0.035, 0.57], mat.graphite, [-0.53, 2.74, -0.06]);
    box(assembly, [0.52, 0.018, 0.035], mat.orange, [-0.53, 2.765, 0.20]);
    for (let i = 0; i < 6; i++) {
      box(assembly, [0.035, 0.13, 0.40], mat.alloy, [-0.83 + i * 0.12, 2.55, -0.06]);
    }
    // Battery connector lead.
    rod(assembly, [-0.10, 2.54, -0.06], [0.18, 2.32, -0.06], 0.035, mat.orange);

    // Front stereo camera bar with two glass optics.
    box(assembly, [0.92, 0.22, 0.30], mat.graphite, [0.28, 2.56, 0.96]);
    box(assembly, [0.76, 0.07, 0.12], mat.orange, [0.28, 2.55, 1.12]);
    for (const x of [-0.02, 0.58]) {
      cylinder(assembly, 0.105, 0.105, 0.075, mat.dark, [x, 2.58, 1.145], [Math.PI / 2, 0, 0]);
      cylinder(assembly, 0.074, 0.074, 0.082, mat.lens, [x, 2.58, 1.19], [Math.PI / 2, 0, 0]);
      sphere(assembly, 0.027, mat.glass, [x, 2.58, 1.235]);
    }

    // Short-range ultrasonic sensor pair on the forward edge.
    for (const x of [-0.84, 1.02]) {
      box(assembly, [0.24, 0.16, 0.12], mat.pale, [x, 2.42, 1.05]);
      for (const offset of [-0.065, 0.065]) {
        cylinder(assembly, 0.042, 0.042, 0.025, mat.alloy, [x + offset, 2.43, 1.12], [Math.PI / 2, 0, 0], 24);
        cylinder(assembly, 0.026, 0.026, 0.03, mat.dark, [x + offset, 2.43, 1.14], [Math.PI / 2, 0, 0], 24);
      }
    }

    // Raised sensor mast: depth camera, LiDAR housing and 360-degree scan ring.
    box(assembly, [0.46, 0.16, 0.40], mat.pale, [0.54, 3.08, -0.30]);
    box(assembly, [0.30, 0.12, 0.19], mat.dark, [0.54, 3.08, -0.08]);
    cylinder(assembly, 0.11, 0.11, 0.10, mat.lens, [0.54, 3.08, 0.04], [Math.PI / 2, 0, 0]);
    cylinder(assembly, 0.11, 0.11, 0.16, mat.alloy, [-0.58, 3.12, -0.26]);
    cylinder(assembly, 0.32, 0.32, 0.11, mat.graphite, [-0.58, 3.25, -0.26]);
    cylinder(assembly, 0.27, 0.27, 0.08, mat.pale, [-0.58, 3.34, -0.26]);
    torus(assembly, 0.29, 0.025, mat.orange, [-0.58, 3.39, -0.26]);
    cylinder(assembly, 0.19, 0.19, 0.045, mat.dark, [-0.58, 3.40, -0.26]);
    for (let i = 0; i < 12; i++) {
      const a = (i / 12) * Math.PI * 2;
      sphere(assembly, 0.025, mat.orangeGlow, [-0.58 + Math.cos(a) * 0.275, 3.39, -0.26 + Math.sin(a) * 0.275]);
    }

    // Upper protective shell shown lifted above the electronics.
    box(assembly, [2.35, 0.10, 1.47], mat.white, [0, 3.90, 0]);
    box(assembly, [2.10, 0.12, 1.24], mat.pale, [0, 3.99, 0]);
    box(assembly, [1.18, 0.04, 0.52], mat.graphite, [0.12, 4.08, -0.03]);
    box(assembly, [0.48, 0.055, 0.36], mat.orange, [-0.72, 4.08, 0.02]);
    for (const x of [-0.95, 0.95]) {
      for (const z of [-0.53, 0.53]) {
        cylinder(assembly, 0.035, 0.035, 0.06, mat.alloy, [x, 4.13, z], [0, 0, 0], 18);
      }
    }

    // Exploded-view guide pins between key layers.
    const pinMat = new THREE.MeshStandardMaterial({ color: 0xb8b7ae, metalness: 0.85, roughness: 0.25 });
    for (const x of [-0.88, 0.88]) {
      for (const z of [-0.55, 0.55]) {
        rod(assembly, [x, 1.62, z], [x, 1.82, z], 0.018, pinMat);
        rod(assembly, [x, 2.12, z], [x, 2.36, z], 0.014, pinMat);
        rod(assembly, [x, 2.82, z], [x, 3.00, z], 0.014, pinMat);
      }
    }

    // Quiet studio backdrop details: vertical measuring rails and small alignment marks.
    const guideMat = new THREE.LineBasicMaterial({ color: 0xc9c4ba, transparent: true, opacity: 0.56 });
    const guidePoints = [
      new THREE.Vector3(-2.75, 0.3, -1.45),
      new THREE.Vector3(-2.75, 4.55, -1.45),
      new THREE.Vector3(2.75, 0.3, -1.45),
      new THREE.Vector3(2.75, 4.55, -1.45)
    ];
    for (let i = 0; i < guidePoints.length; i += 2) {
      const g = new THREE.BufferGeometry().setFromPoints([guidePoints[i], guidePoints[i + 1]]);
      scene.add(new THREE.Line(g, guideMat));
    }

    // Warm, restrained ground shadow and slow inspection motion.
    const shadowDisc = new THREE.Mesh(
      new THREE.CircleGeometry(2.1, 64),
      new THREE.MeshBasicMaterial({ color: 0xbab4a9, transparent: true, opacity: 0.12 })
    );
    shadowDisc.rotation.x = -Math.PI / 2;
    shadowDisc.position.y = 0.115;
    world.add(shadowDisc);

    const pointer = { x: 0, y: 0 };
    const target = { x: 0, y: 0 };
    host.addEventListener("pointermove", (event) => {
      const rect = host.getBoundingClientRect();
      target.x = ((event.clientX - rect.left) / rect.width - 0.5) * 0.24;
      target.y = ((event.clientY - rect.top) / rect.height - 0.5) * 0.14;
    }, { passive: true });
    host.addEventListener("pointerleave", () => { target.x = 0; target.y = 0; });

    const resize = () => {
      const width = Math.max(1, host.clientWidth);
      const height = Math.max(1, host.clientHeight);
      renderer.setSize(width, height, false);
      camera.aspect = width / height;
      camera.position.z = width < 600 ? 11.8 : 9.1;
      camera.position.x = width < 600 ? 4.7 : 6.2;
      camera.position.y = width < 600 ? 5.2 : 5.0;
      camera.lookAt(0, 2.1, 0);
      camera.updateProjectionMatrix();
    };
    const observer = new ResizeObserver(resize);
    observer.observe(host);
    resize();

    const clock = new THREE.Clock();
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let frame = 0;
    function render() {
      if (!reducedMotion) frame = requestAnimationFrame(render);
      const t = clock.getElapsedTime();
      pointer.x += (target.x - pointer.x) * 0.035;
      pointer.y += (target.y - pointer.y) * 0.035;
      assembly.rotation.y = Math.sin(t * 0.16) * 0.045 + pointer.x;
      assembly.rotation.x = pointer.y;
      warmRim.intensity = 30 + Math.sin(t * 1.1) * 2;
      renderer.render(scene, camera);
    }
    host.classList.add("is-ready");
    render();

    window.addEventListener("beforeunload", () => {
      cancelAnimationFrame(frame);
      observer.disconnect();
      renderer.dispose();
      scene.traverse((object) => {
        if (object.geometry) object.geometry.dispose();
        if (object.material) {
          if (Array.isArray(object.material)) object.material.forEach((m) => m.dispose());
          else object.material.dispose();
        }
      });
    }, { once: true });
  } catch (error) {
    console.warn("3D robotics assembly could not initialize; CSS fallback remains visible.", error);
  }
}
