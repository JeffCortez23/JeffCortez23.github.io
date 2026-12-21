/**
 * Proposal 2: Three.js Acid Dark / Cyber-Zine Neobrutalism Engine
 * Obsidian Solid Cores + Neon Volt/Cyan/Magenta Architectural Wireframe Cages
 * + Hard Neon 3D Offset Shadows + Kinetic Scroll Choreography + SHAKE 3D Burst
 */

(function () {
  'use strict';

  const canvas = document.getElementById('webgl-canvas');
  if (!canvas || typeof THREE === 'undefined') return;

  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(46, window.innerWidth / window.innerHeight, 0.1, 500);
  camera.position.set(0, 0, 52);

  const renderer = new THREE.WebGLRenderer({
    canvas,
    alpha: true,
    antialias: true,
    powerPreference: 'high-performance'
  });
  renderer.setSize(window.innerWidth, window.innerHeight);
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));

  const CORE_DARK = 0x111116;
  const VOLT = 0xd9ff00;
  const MAGENTA = 0xff479c;
  const CYAN = 0x00e5ff;
  const CHALK = 0xf5f5f0;
  const VIOLET = 0xc4b5fd;

  function createCyberBrutalistBlock(geometry, edgeColor, shadowColor, options = {}) {
    const group = new THREE.Group();

    const coreMat = new THREE.MeshBasicMaterial({
      color: options.solidFill || CORE_DARK
    });
    const coreMesh = new THREE.Mesh(geometry, coreMat);
    group.add(coreMesh);

    const edgesGeo = new THREE.EdgesGeometry(geometry, options.threshold || 15);
    const edgesMat = new THREE.LineBasicMaterial({ color: edgeColor });
    const cage = new THREE.LineSegments(edgesGeo, edgesMat);
    cage.scale.setScalar(1.015);
    group.add(cage);

    let shMat = null;
    if (shadowColor !== null) {
      shMat = new THREE.MeshBasicMaterial({
        color: shadowColor,
        transparent: true,
        opacity: 0.9
      });
      const shMesh = new THREE.Mesh(geometry, shMat);
      shMesh.position.set(0.9, -0.9, -1.4);
      shMesh.scale.setScalar(0.98);
      group.add(shMesh);
    }

    group.userData = {
      coreMat,
      edgesMat,
      shMat,
      darkCore: options.solidFill || CORE_DARK,
      darkEdge: edgeColor,
      darkShadow: shadowColor,
      lightCore: options.lightFill || edgeColor
    };

    return group;
  }

  const sculptures = [];

  const specs = [
    // Giant Acid-Volt Kinetic Cube (top-right behind avatar)
    {
      geo: new THREE.BoxGeometry(7.2, 7.2, 7.2),
      edge: VOLT,
      shadow: MAGENTA,
      pos: [26, 11, -12],
      rot: [0.008, 0.012, 0.005],
      amp: 1.5, speed: 1.0
    },
    // Hot Magenta Octahedron (top-left)
    {
      geo: new THREE.OctahedronGeometry(4.0, 0),
      edge: CHALK,
      shadow: VOLT,
      solidFill: MAGENTA,
      pos: [-28, 13, -12],
      rot: [0.012, 0.009, 0.006],
      amp: 1.7, speed: 0.9
    },
    // Electric Cyan Brutalist Torus (mid-left)
    {
      geo: new THREE.TorusGeometry(3.8, 1.15, 8, 18),
      edge: CYAN,
      shadow: VOLT,
      pos: [-29, -5, -14],
      rot: [0.009, 0.014, 0.005],
      amp: 1.4, speed: 1.2,
      threshold: 25
    },
    // Acid Volt Dodecahedron (mid-right)
    {
      geo: new THREE.DodecahedronGeometry(3.9, 0),
      edge: CORE_DARK,
      shadow: CYAN,
      solidFill: VOLT,
      pos: [28, -9, -12],
      rot: [0.007, 0.013, 0.008],
      amp: 1.6, speed: 1.1
    },
    // Violet Pyramid (lower-left)
    {
      geo: new THREE.ConeGeometry(3.5, 5.8, 4),
      edge: VIOLET,
      shadow: MAGENTA,
      pos: [-24, -18, -15],
      rot: [0.006, 0.015, 0.007],
      amp: 1.3, speed: 1.3
    },
    // Chalk Wireframe Icosahedron (lower-right)
    {
      geo: new THREE.IcosahedronGeometry(3.6, 0),
      edge: CHALK,
      shadow: CYAN,
      pos: [24, -20, -14],
      rot: [0.011, 0.008, 0.01],
      amp: 1.4, speed: 1.25
    }
  ];

  // Add 14 floating neon cyber-brutalist micro blocks
  const neonEdges = [VOLT, CYAN, MAGENTA, CHALK, VIOLET];
  for (let i = 0; i < 14; i++) {
    const isLeft = i % 2 === 0;
    specs.push({
      geo: i % 2 === 0 ? new THREE.BoxGeometry(1.4, 1.4, 1.4) : new THREE.OctahedronGeometry(1.1, 0),
      edge: neonEdges[i % neonEdges.length],
      shadow: null,
      pos: [(isLeft ? -1 : 1) * (18 + Math.random() * 20), (Math.random() - 0.5) * 44, -18 - Math.random() * 14],
      rot: [0.014, 0.016, 0.009],
      amp: 1.2 + Math.random() * 1.1,
      speed: 1.0 + Math.random() * 0.9
    });
  }

  specs.forEach((s, idx) => {
    const group = createCyberBrutalistBlock(s.geo, s.edge, s.shadow, {
      solidFill: s.solidFill,
      threshold: s.threshold
    });
    group.position.set(s.pos[0], s.pos[1], s.pos[2]);
    group.rotation.set(idx * 0.5, idx * 0.8, idx * 0.3);
    scene.add(group);
    sculptures.push({
      group,
      baseX: s.pos[0], baseY: s.pos[1], baseZ: s.pos[2],
      rot: s.rot, amp: s.amp, speed: s.speed,
      phase: idx * 1.1,
      burstVelY: 0, burstSpin: 0
    });
  });

  // Neon Acid-Volt Perspective Cyber Grid Floor
  const grid = new THREE.GridHelper(180, 30, VOLT, 0x2a2a35);
  grid.position.set(0, -24, -20);
  grid.material.opacity = 0.28;
  grid.material.transparent = true;
  scene.add(grid);

  // Expanding Hexagonal Neon Shockwave Rings
  const rings = [];
  function spawnRing(x, y, colorHex = VOLT) {
    const rGeo = new THREE.RingGeometry(0.9, 1.45, 6);
    const rMat = new THREE.MeshBasicMaterial({
      color: colorHex,
      side: THREE.DoubleSide,
      transparent: true,
      opacity: 0.9
    });
    const mesh = new THREE.Mesh(rGeo, rMat);
    mesh.position.set(x, y, 4);
    mesh.rotation.z = Math.random() * Math.PI;
    scene.add(mesh);
    rings.push({ mesh, scale: 1, opacity: 0.9 });
  }

  let mouseX = 0, mouseY = 0, scrollProgress = 0;
  window.addEventListener('mousemove', (e) => {
    mouseX = (e.clientX / window.innerWidth) * 2 - 1;
    mouseY = -(e.clientY / window.innerHeight) * 2 + 1;
  }, { passive: true });

  window.addEventListener('scroll', () => {
    const maxS = document.documentElement.scrollHeight - window.innerHeight;
    scrollProgress = maxS > 0 ? window.pageYOffset / maxS : 0;
  }, { passive: true });

  window.addEventListener('click', (e) => {
    const ndcX = (e.clientX / window.innerWidth) * 2 - 1;
    const ndcY = -(e.clientY / window.innerHeight) * 2 + 1;
    const vec = new THREE.Vector3(ndcX, ndcY, 0.5).unproject(camera);
    const dir = vec.sub(camera.position).normalize();
    const dist = (4 - camera.position.z) / dir.z;
    const pos = camera.position.clone().add(dir.multiplyScalar(dist));

    if (rings.length < 6) {
      spawnRing(pos.x, pos.y, Math.random() > 0.5 ? VOLT : MAGENTA);
    }
    sculptures.forEach(sc => {
      sc.burstVelY = 0.6 + Math.random() * 0.4;
      sc.burstSpin = 0.16 + Math.random() * 0.08;
    });
  });

  // Dynamic Theme Switcher (Acid Dark <-> Canonical Swiss Paper)
  window.setNeobrutalistTheme = function (theme) {
    const isLight = theme === 'light';
    const lightPalette = [0xffd23f, 0xff6b6b, 0x74b9ff, 0x88d498, 0xb8a9fa, 0xffffff];
    sculptures.forEach((sc, idx) => {
      const u = sc.group.userData;
      if (!u) return;
      if (isLight) {
        u.coreMat.color.setHex(lightPalette[idx % lightPalette.length]);
        u.edgesMat.color.setHex(0x000000);
        if (u.shMat) u.shMat.color.setHex(0x000000);
      } else {
        u.coreMat.color.setHex(u.darkCore);
        u.edgesMat.color.setHex(u.darkEdge);
        if (u.shMat && u.darkShadow !== null) u.shMat.color.setHex(u.darkShadow);
      }
    });
    grid.material.opacity = isLight ? 0.14 : 0.28;
  };

  // Apply initial theme if saved
  if (document.documentElement.getAttribute('data-theme') === 'light') {
    window.setNeobrutalistTheme('light');
  }

  window.triggerNeobrutalistBurst = function () {
    spawnRing(0, 0, VOLT);
    spawnRing(-8, 5, MAGENTA);
    spawnRing(8, -4, CYAN);
    sculptures.forEach(sc => {
      sc.burstVelY = 1.2 + Math.random() * 0.7;
      sc.burstSpin = 0.3 + Math.random() * 0.15;
    });
  };

  const clock = new THREE.Clock();
  let elapsed = 0;

  function animate() {
    requestAnimationFrame(animate);
    elapsed += Math.min(clock.getDelta(), 0.05);

    const isMobile = window.innerWidth < 768;
    const aspectScale = isMobile ? 0.44 : Math.max(0.58, Math.min(1.15, window.innerWidth / 1360));
    const shapeScale = isMobile ? 0.65 : 1.0;

    camera.position.x += (mouseX * 3.4 - camera.position.x) * 0.06;
    camera.position.y += (mouseY * 2.4 - scrollProgress * 4.5 - camera.position.y) * 0.06;
    camera.lookAt(0, -scrollProgress * 2.5, -10);

    for (let i = 0; i < sculptures.length; i++) {
      const sc = sculptures[i];
      sc.burstVelY *= 0.9;
      sc.burstSpin *= 0.92;
      const orbY = Math.sin(scrollProgress * Math.PI * 2 + sc.phase) * 5.0;
      const orbZ = Math.cos(scrollProgress * Math.PI * 2 + sc.phase) * 3.0;

      sc.group.scale.setScalar(shapeScale + sc.burstVelY * 0.18);
      sc.group.position.x = sc.baseX * aspectScale;
      sc.group.position.y = sc.baseY + Math.sin(elapsed * sc.speed + sc.phase) * sc.amp + orbY + sc.burstVelY * 6;
      sc.group.position.z = sc.baseZ + orbZ;
      sc.group.rotation.x += sc.rot[0] + sc.burstSpin;
      sc.group.rotation.y += sc.rot[1] + sc.burstSpin;
      sc.group.rotation.z += sc.rot[2];
    }

    grid.position.z = -20 + ((scrollProgress * 45) % 10);

    for (let r = rings.length - 1; r >= 0; r--) {
      const ring = rings[r];
      ring.scale += 0.48;
      ring.opacity -= 0.032;
      ring.mesh.scale.setScalar(ring.scale);
      ring.mesh.material.opacity = Math.max(0, ring.opacity);
      if (ring.opacity <= 0) {
        scene.remove(ring.mesh);
        ring.mesh.geometry.dispose();
        ring.mesh.material.dispose();
        rings.splice(r, 1);
      }
    }

    renderer.render(scene, camera);
  }

  animate();

  window.addEventListener('resize', () => {
    camera.aspect = window.innerWidth / window.innerHeight;
    camera.updateProjectionMatrix();
    renderer.setSize(window.innerWidth, window.innerHeight);
  });
})();
