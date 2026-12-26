import * as THREE from 'three';
import { ISLAND_SLIDES } from '../data/portfolioData.js';

function createGlowTexture(colorHex) {
  const size = 128;
  const canvas = document.createElement('canvas');
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext('2d');
  const grad = ctx.createRadialGradient(size / 2, size / 2, 0, size / 2, size / 2, size / 2);
  grad.addColorStop(0, colorHex);
  grad.addColorStop(0.35, colorHex + '88');
  grad.addColorStop(1, 'rgba(0,0,0,0)');
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, size, size);
  return new THREE.CanvasTexture(canvas);
}

function createFloatingIslandBase(topColor, rockColor, radius = 3.8, depth = 3.2) {
  const group = new THREE.Group();

  const topMesh = new THREE.Mesh(
    new THREE.CylinderGeometry(radius, radius * 0.92, 0.72, 9),
    new THREE.MeshStandardMaterial({ color: topColor, roughness: 0.65, metalness: 0.15, flatShading: true })
  );
  topMesh.position.y = -0.25;
  group.add(topMesh);

  const rockMat = new THREE.MeshStandardMaterial({ color: rockColor, roughness: 0.85, metalness: 0.1, flatShading: true });
  const rockMesh = new THREE.Mesh(new THREE.ConeGeometry(radius * 0.9, depth, 8), rockMat);
  rockMesh.rotation.x = Math.PI;
  rockMesh.position.y = -0.6 - depth / 2;
  group.add(rockMesh);

  for (let i = 0; i < 4; i++) {
    const pebble = new THREE.Mesh(new THREE.DodecahedronGeometry(0.24 + (i % 2) * 0.12, 0), rockMat);
    const ang = (i / 4) * Math.PI * 2 + 0.4;
    pebble.position.set(
      Math.cos(ang) * (radius + 0.75),
      -1.15 - (i % 2) * 0.6,
      Math.sin(ang) * (radius + 0.75)
    );
    group.add(pebble);
  }

  return group;
}

/**
 * Dreamy low-poly cloud puffs drifting gently around islands (inspired by Low-Poly Fantasy refs).
 */
function createCloudCluster(color = 0xcbd5e1, count = 3, spread = 4.8) {
  const cluster = new THREE.Group();
  const mat = new THREE.MeshStandardMaterial({
    color,
    roughness: 0.9,
    metalness: 0.05,
    flatShading: true,
    transparent: true,
    opacity: 0.78
  });

  for (let i = 0; i < count; i++) {
    const cloud = new THREE.Group();
    const ang = (i / count) * Math.PI * 2 + 0.3;
    const puffs = [
      [0, 0, 0, 0.55],
      [0.45, -0.08, 0.1, 0.4],
      [-0.45, -0.1, -0.08, 0.42]
    ];
    puffs.forEach(([px, py, pz, r]) => {
      const m = new THREE.Mesh(new THREE.IcosahedronGeometry(r, 1), mat);
      m.position.set(px, py, pz);
      cloud.add(m);
    });
    cloud.position.set(Math.cos(ang) * spread, -0.7 + (i % 2) * 1.1, Math.sin(ang) * spread);
    cluster.add(cloud);
  }
  return cluster;
}

function addTagRecursive(obj, slideIndex) {
  obj.traverse((child) => {
    child.userData.slideIndex = slideIndex;
  });
}

function buildPortalIsland(animators) {
  const group = new THREE.Group();
  group.add(createFloatingIslandBase(0x1b2038, 0x101324, 3.9, 3.5));

  const clouds = createCloudCluster(0xa5b4fc, 3, 4.9);
  group.add(clouds);

  const spire = new THREE.Mesh(
    new THREE.OctahedronGeometry(1.15, 0),
    new THREE.MeshStandardMaterial({
      color: 0x8b5cf6,
      emissive: 0x5b21b6,
      emissiveIntensity: 0.85,
      roughness: 0.2,
      metalness: 0.4,
      flatShading: true
    })
  );
  spire.scale.set(0.85, 2.2, 0.85);
  spire.position.set(0, 1.9, 0);
  group.add(spire);

  const ringColors = [0x8b5cf6, 0xf44d7a, 0x00bcd4, 0xfcd34d];
  const rings = [];
  ringColors.forEach((col, i) => {
    const ring = new THREE.Mesh(
      new THREE.TorusGeometry(2.65 + i * 0.52, 0.055, 12, 64),
      new THREE.MeshStandardMaterial({ color: col, emissive: col, emissiveIntensity: 0.6 })
    );
    ring.position.y = 1.45;
    ring.rotation.x = Math.PI / 2.3 + (i % 2 === 0 ? 0.25 : -0.22);
    ring.rotation.y = i * 0.6;
    group.add(ring);
    rings.push(ring);
  });

  const glow = new THREE.Sprite(
    new THREE.SpriteMaterial({ map: createGlowTexture('#8b5cf6'), transparent: true, blending: THREE.AdditiveBlending, opacity: 0.65 })
  );
  glow.scale.set(9.5, 9.5, 1);
  glow.position.y = 1.5;
  group.add(glow);

  animators.push((t) => {
    spire.rotation.y = t * 0.45;
    spire.position.y = 1.9 + Math.sin(t * 1.8) * 0.16;
    clouds.rotation.y = t * 0.08;
    rings.forEach((r, idx) => {
      r.rotation.z = t * (0.18 + idx * 0.05) * (idx % 2 === 0 ? 1 : -1);
    });
  });

  return group;
}

function buildGameDevIsland(animators) {
  // Game Design Island: a level being designed (grid, blockout, player path, tools)
  const group = new THREE.Group();
  group.add(createFloatingIslandBase(0x1d3557, 0x0b1221, 4.2, 3.2));
  const clouds = createCloudCluster(0x67e8f9, 3, 5.6);
  group.add(clouds);

  const mat = (color, glow = 0.18) =>
    new THREE.MeshStandardMaterial({ color, emissive: color, emissiveIntensity: glow, roughness: 0.6, flatShading: true });
  const add = (geo, material, x, y, z, parent = group) => {
    const mesh = new THREE.Mesh(geo, material);
    mesh.position.set(x, y, z);
    parent.add(mesh);
    return mesh;
  };

  // Level-editor grid
  const grid = new THREE.GridHelper(5.4, 12, 0x67e8f9, 0x3b82a6);
  grid.position.y = 0.125;
  group.add(grid);

  // Greybox blockout: stairs, platforms and cover walls
  const grey = mat(0xcbd5e1, 0.12);
  [0.3, 0.6, 0.9].forEach((h, i) => add(new THREE.BoxGeometry(0.5, h, 0.9), grey, -0.7 + i * 0.5, 0.12 + h / 2, -1.2));
  add(new THREE.BoxGeometry(1.3, 1.2, 1.0), grey, 1.5, 0.72, -1.2);
  add(new THREE.BoxGeometry(0.25, 0.55, 1.2), mat(0x94a3b8), -0.3, 0.4, 0.4);
  add(new THREE.BoxGeometry(0.9, 0.45, 0.25), mat(0xfb923c, 0.35), 1.0, 0.35, 0.3);

  // Player path from start to goal
  const path = new THREE.CatmullRomCurve3(
    [[-2.3, 0.32, 1.7], [-0.9, 0.32, 1.5], [0.4, 0.32, 1.0], [2.1, 0.32, 1.1], [2.3, 0.32, -0.1]].map((p) => new THREE.Vector3(...p))
  );
  path.getSpacedPoints(22).forEach((p) => add(new THREE.SphereGeometry(0.065, 8, 6), mat(0xfcd34d, 1), p.x, p.y, p.z));

  const player = add(new THREE.CapsuleGeometry(0.17, 0.28, 4, 8), mat(0xf44d7a, 0.6), -2.3, 0.45, 1.7);

  const flag = (x, z, color) => {
    add(new THREE.CylinderGeometry(0.035, 0.035, 1.1, 8), mat(0xe2e8f0), x, 0.67, z);
    add(new THREE.BoxGeometry(0.5, 0.3, 0.04), mat(color, 0.8), x + 0.27, 1.06, z);
  };
  flag(-2.5, 1.9, 0x34d399);
  flag(2.4, -0.3, 0xf44d7a);

  // Strawberry collectible
  const berry = new THREE.Group();
  add(new THREE.ConeGeometry(0.26, 0.46, 10), mat(0xef4444, 0.55), 0, 0, 0, berry).rotation.x = Math.PI;
  add(new THREE.SphereGeometry(0.26, 10, 6, 0, Math.PI * 2, 0, Math.PI / 2), mat(0xef4444, 0.55), 0, 0.23, 0, berry);
  add(new THREE.ConeGeometry(0.2, 0.14, 6), mat(0x22c55e, 0.5), 0, 0.52, 0, berry);
  berry.position.set(1.5, 1.75, -1.2);
  group.add(berry);

  // Editor move gizmo
  const gizmo = new THREE.Group();
  [[0xef4444, 'x'], [0x22c55e, 'y'], [0x3b82f6, 'z']].forEach(([color, axis]) => {
    const arrow = new THREE.Group();
    add(new THREE.CylinderGeometry(0.035, 0.035, 0.7, 8), mat(color, 0.9), 0, 0.35, 0, arrow);
    add(new THREE.ConeGeometry(0.1, 0.22, 10), mat(color, 0.9), 0, 0.8, 0, arrow);
    if (axis === 'x') arrow.rotation.z = -Math.PI / 2;
    if (axis === 'z') arrow.rotation.x = Math.PI / 2;
    gizmo.add(arrow);
  });
  gizmo.position.set(-0.3, 1.0, 0.4);
  group.add(gizmo);

  // Floating game controller
  const pad = new THREE.Group();
  add(new THREE.BoxGeometry(1.25, 0.55, 0.3), mat(0x8b5cf6, 0.4), 0, 0, 0, pad);
  [-0.6, 0.6].forEach((x) => {
    add(new THREE.CapsuleGeometry(0.2, 0.3, 4, 10), mat(0x8b5cf6, 0.4), x, -0.22, 0, pad).rotation.z = x > 0 ? 0.45 : -0.45;
  });
  const white = mat(0xf8fafc, 0.5);
  add(new THREE.BoxGeometry(0.3, 0.09, 0.06), white, -0.35, 0.03, 0.18, pad);
  add(new THREE.BoxGeometry(0.09, 0.3, 0.06), white, -0.35, 0.03, 0.18, pad);
  add(new THREE.SphereGeometry(0.07, 10, 8), mat(0xf44d7a, 0.8), 0.27, -0.02, 0.18, pad);
  add(new THREE.SphereGeometry(0.07, 10, 8), mat(0x34d399, 0.8), 0.45, 0.12, 0.18, pad);
  pad.position.set(0.3, 2.75, 0);
  group.add(pad);

  // Game-logic node graph
  const nodes = [[-2.5, 1.7], [-1.6, 2.35], [-1.6, 1.25]];
  nodes.forEach(([x, y], i) => add(new THREE.BoxGeometry(0.55, 0.32, 0.08), mat([0x00bcd4, 0xfcd34d, 0x34d399][i], 0.7), x, y, -0.6));
  const wires = [0, 1, 0, 2].map((i) => new THREE.Vector3(nodes[i][0], nodes[i][1], -0.6));
  group.add(new THREE.LineSegments(new THREE.BufferGeometry().setFromPoints(wires), new THREE.LineBasicMaterial({ color: 0xe2e8f0 })));

  animators.push((t) => {
    const k = (t * 0.14) % 1;
    const p = path.getPointAt(k);
    player.position.set(p.x, 0.45 + Math.abs(Math.sin(t * 7)) * 0.12, p.z);
    berry.rotation.y = t * 1.2;
    berry.position.y = 1.75 + Math.sin(t * 2.0) * 0.12;
    pad.position.y = 2.75 + Math.sin(t * 1.5) * 0.15;
    pad.rotation.y = Math.sin(t * 0.8) * 0.4;
    clouds.rotation.y = -t * 0.06;
  });

  return group;
}

function buildArtPlanet(animators) {
  // Art Planet: a painted world with a rotating gallery of artworks
  const group = new THREE.Group();
  const mat = (color, glow = 0.3) =>
    new THREE.MeshStandardMaterial({ color, emissive: color, emissiveIntensity: glow, roughness: 0.6, flatShading: true });

  const planet = new THREE.Group();
  planet.add(new THREE.Mesh(new THREE.IcosahedronGeometry(1.55, 3), mat(0x3b2a5a, 0.35)));
  const paint = [0xfcd34d, 0xf44d7a, 0x00bcd4, 0x8b5cf6, 0x34d399, 0xfb923c];
  for (let i = 0; i < 26; i++) {
    const y = 1 - (i / 25) * 2;
    const r = Math.sqrt(1 - y * y);
    const a = i * 2.39996;
    const blob = new THREE.Mesh(new THREE.IcosahedronGeometry(0.2 + (i % 3) * 0.08, 1), mat(paint[i % paint.length], 0.5));
    blob.position.set(Math.cos(a) * r, y, Math.sin(a) * r).multiplyScalar(1.5);
    blob.lookAt(0, 0, 0);
    blob.scale.z = 0.3;
    planet.add(blob);
  }
  planet.position.y = -0.6;
  group.add(planet);

  const ring = new THREE.Mesh(new THREE.TorusGeometry(2.6, 0.05, 8, 72), mat(0xfcd34d, 0.8));
  ring.rotation.x = Math.PI / 2.15;
  ring.position.y = -0.6;
  group.add(ring);

  const clouds = createCloudCluster(0xfde68a, 3, 4.8);
  clouds.position.y = -1.0;
  group.add(clouds);

  // Gallery panels: one panel flips to the next artwork every few seconds
  const loader = new THREE.TextureLoader();
  const textures = ['tribute', 'stupa-gold', 'sniper', 'coffee', 'comic', 'eyes', 'campus'].map((name) => {
    const tex = loader.load(`./assets/art/wall/${name}.jpg`);
    tex.colorSpace = THREE.SRGBColorSpace;
    tex.anisotropy = 8;
    return tex;
  });

  const panels = [-1, 0, 1].map((side, i) => {
    const panel = new THREE.Group();
    panel.add(new THREE.Mesh(new THREE.BoxGeometry(2.1, 2.74, 0.1), mat(paint[i], 0.55)));
    const art = new THREE.Mesh(
      new THREE.PlaneGeometry(1.92, 2.56),
      new THREE.MeshBasicMaterial({ map: textures[i], toneMapped: false, fog: false })
    );
    art.position.z = 0.056;
    panel.add(art);
    panel.position.set(side * 2.55, side === 0 ? 2.8 : 2.35, side === 0 ? 0.2 : 0.9);
    group.add(panel);
    return { panel, art, baseY: panel.position.y, facing: 0.34 - side * 0.14, flipStart: -1, swapped: true };
  });

  const HOLD = 2.6;
  const FLIP = 0.8;
  let nextFlip = 0;
  let turn = 0;
  let nextTexture = 3;

  animators.push((t) => {
    if (!nextFlip) nextFlip = t + HOLD;
    if (t >= nextFlip) {
      const p = panels[turn % panels.length];
      p.flipStart = t;
      p.swapped = false;
      turn += 1;
      nextFlip = t + HOLD;
    }
    panels.forEach((p, i) => {
      let spin = 0;
      if (p.flipStart >= 0) {
        const k = Math.min(1, (t - p.flipStart) / FLIP);
        spin = k < 0.5 ? k * Math.PI : (k - 1) * Math.PI;
        if (k >= 0.5 && !p.swapped) {
          p.art.material.map = textures[nextTexture % textures.length];
          nextTexture += 1;
          p.swapped = true;
        }
        if (k === 1) p.flipStart = -1;
      }
      p.panel.rotation.y = p.facing + spin;
      p.panel.position.y = p.baseY + Math.sin(t * 1.3 + i * 2) * 0.1;
    });
    planet.rotation.y = t * 0.2;
    ring.rotation.z = t * 0.25;
    clouds.rotation.y = t * 0.07;
  });

  return group;
}

function buildUIUXStation(animators) {
  // UI/UX Station: app screens on a phone, a website on a laptop and a floating prototype flow
  const group = new THREE.Group();
  const mat = (color, glow = 0.3) =>
    new THREE.MeshStandardMaterial({ color, emissive: color, emissiveIntensity: glow, roughness: 0.4, metalness: 0.2 });
  const add = (geo, material, x, y, z, parent = group) => {
    const mesh = new THREE.Mesh(geo, material);
    mesh.position.set(x, y, z);
    parent.add(mesh);
    return mesh;
  };
  const rounded = (w, h, r, depth, material, parent, x = 0, y = 0, z = 0) => {
    const s = new THREE.Shape();
    s.moveTo(-w / 2 + r, -h / 2);
    s.lineTo(w / 2 - r, -h / 2);
    s.quadraticCurveTo(w / 2, -h / 2, w / 2, -h / 2 + r);
    s.lineTo(w / 2, h / 2 - r);
    s.quadraticCurveTo(w / 2, h / 2, w / 2 - r, h / 2);
    s.lineTo(-w / 2 + r, h / 2);
    s.quadraticCurveTo(-w / 2, h / 2, -w / 2, h / 2 - r);
    s.lineTo(-w / 2, -h / 2 + r);
    s.quadraticCurveTo(-w / 2, -h / 2, -w / 2 + r, -h / 2);
    const geo = new THREE.ExtrudeGeometry(s, { depth, bevelEnabled: false });
    geo.translate(0, 0, -depth / 2);
    return add(geo, material, x, y, z, parent);
  };

  const loader = new THREE.TextureLoader();
  const load = (name) => {
    const tex = loader.load(`./assets/uiux-wall/${name}.jpg`);
    tex.colorSpace = THREE.SRGBColorSpace;
    tex.anisotropy = 8;
    return tex;
  };
  const screen = (w, h, map, parent, x, y, z) =>
    add(new THREE.PlaneGeometry(w, h), new THREE.MeshBasicMaterial({ map, toneMapped: false, fog: false, transparent: true }), x, y, z, parent);

  // Station platform
  add(new THREE.CylinderGeometry(2.9, 2.5, 0.3, 48), mat(0x0f2740, 0.5), 0, -1.35, 0);
  [2.95, 2.0, 1.1].forEach((r, i) => {
    add(new THREE.TorusGeometry(r, 0.03, 8, 72), mat([0x38bdf8, 0x8b5cf6, 0xf44d7a][i], 1), 0, -1.18, 0).rotation.x = Math.PI / 2;
  });

  // Phone with app screens sliding in one after another
  const screens = ['food', 'cart', 'payment', 'confirm', 'login', 'home', 'chat'].map(load);
  const phone = new THREE.Group();
  rounded(1.78, 3.64, 0.24, 0.16, mat(0x1e293b, 0.6), phone);
  rounded(1.86, 3.72, 0.28, 0.08, mat(0x38bdf8, 0.9), phone, 0, 0, -0.07);
  const front = screen(1.6, 3.46, screens[0], phone, 0, 0, 0.09);
  const incoming = screen(1.6, 3.46, screens[1], phone, 0, 0, 0.1);
  incoming.material.opacity = 0;
  incoming.material.depthWrite = false;
  incoming.visible = false;
  rounded(0.5, 0.1, 0.05, 0.02, mat(0x020617, 0), phone, 0, 1.62, 0.12);
  phone.position.set(0, 1.15, 0.6);
  group.add(phone);

  // Laptop showing the games website concept
  const laptop = new THREE.Group();
  rounded(2.7, 1.8, 0.1, 0.08, mat(0x334155, 0.4), laptop, 0, 0.9, 0);
  screen(2.52, 1.63, load('web'), laptop, 0, 0.9, 0.05);
  rounded(2.9, 0.14, 0.06, 0.9, mat(0x64748b, 0.3), laptop, 0, -0.08, 0.38);
  laptop.position.set(-2.55, -0.35, -0.3);
  laptop.rotation.y = 0.45;
  group.add(laptop);

  // Prototype flow: connected wireframe cards
  const flow = new THREE.Group();
  const spots = [[1.75, 2.6], [3.0, 1.75], [2.0, 0.65]];
  spots.forEach(([x, y], i) => {
    const color = [0x8b5cf6, 0x00bcd4, 0xf44d7a][i];
    rounded(0.95, 0.66, 0.1, 0.06, mat(0x0f172a, 0.8), flow, x, y, 0);
    add(new THREE.BoxGeometry(0.75, 0.12, 0.03), mat(color, 0.9), x, y + 0.18, 0.05, flow);
    add(new THREE.BoxGeometry(0.55, 0.07, 0.03), mat(0x94a3b8, 0.6), x - 0.1, y, 0.05, flow);
    add(new THREE.BoxGeometry(0.36, 0.13, 0.03), mat(color, 0.9), x + 0.18, y - 0.18, 0.05, flow);
  });
  const links = new THREE.CatmullRomCurve3(spots.map(([x, y]) => new THREE.Vector3(x, y, -0.05)));
  add(new THREE.TubeGeometry(links, 48, 0.025, 6), mat(0x38bdf8, 1), 0, 0, 0, flow);
  const pulse = add(new THREE.SphereGeometry(0.09, 12, 10), mat(0xfcd34d, 1.2), 0, 0, 0, flow);
  group.add(flow);

  // Cursor that taps the phone before each new screen
  const arrow = new THREE.Shape();
  [[0, 0], [0, -0.55], [0.14, -0.42], [0.24, -0.66], [0.36, -0.6], [0.26, -0.38], [0.44, -0.36]].forEach(([x, y], i) =>
    i ? arrow.lineTo(x, y) : arrow.moveTo(x, y)
  );
  const cursor = add(new THREE.ExtrudeGeometry(arrow, { depth: 0.06, bevelEnabled: false }), mat(0xf8fafc, 0.8), 0.9, -0.2, 1.1);
  const ripple = add(
    new THREE.TorusGeometry(0.2, 0.025, 8, 40),
    new THREE.MeshBasicMaterial({ color: 0xfcd34d, transparent: true, opacity: 0 }),
    0.25, 0.1, 0.8
  );

  const HOLD = 3.2;
  let start = 0;
  let current = 0;
  animators.push((t) => {
    if (!start) start = t;
    const k = (t - start) / HOLD;
    const tap = Math.min(1, Math.max(0, (k - 0.55) / 0.2));
    const slide = Math.min(1, Math.max(0, (k - 0.75) / 0.25));
    cursor.position.set(0.9 - tap * 0.65, -0.2 + tap * 0.3, 1.1 - Math.sin(tap * Math.PI) * 0.15);
    ripple.material.opacity = slide > 0 ? 1 - slide : 0;
    ripple.scale.setScalar(1 + slide * 2.2);
    incoming.material.opacity = slide;
    incoming.visible = slide > 0;
    incoming.position.x = (1 - slide) * 0.35;
    if (k >= 1) {
      current = (current + 1) % screens.length;
      front.material.map = screens[current];
      incoming.material.map = screens[(current + 1) % screens.length];
      incoming.material.opacity = 0;
      start = t;
    }
    phone.position.y = 1.15 + Math.sin(t * 1.2) * 0.08;
    phone.rotation.y = Math.sin(t * 0.5) * 0.14;
    flow.position.y = Math.sin(t * 1.4 + 1) * 0.08;
    pulse.position.copy(links.getPointAt((t * 0.3) % 1));
  });

  return group;
}

function buildForgeIsland(animators) {
  // 3D Model Forge: anvil, level block, prop crate and weapon
  const group = new THREE.Group();
  group.add(createFloatingIslandBase(0x3b2418, 0x1c100b, 3.9, 3.2));
  const clouds = createCloudCluster(0xfdba74, 3, 5.1);
  group.add(clouds);

  const mat = (color, glow = 0.2) =>
    new THREE.MeshStandardMaterial({ color, emissive: color, emissiveIntensity: glow, roughness: 0.55, flatShading: true });
  const add = (geo, material, x, y, z, parent = group) => {
    const mesh = new THREE.Mesh(geo, material);
    mesh.position.set(x, y, z);
    parent.add(mesh);
    return mesh;
  };

  // Anvil
  const iron = mat(0x64748b, 0.1);
  add(new THREE.BoxGeometry(1.0, 0.25, 0.7), iron, 0, 0.25, 0);
  add(new THREE.BoxGeometry(0.45, 0.5, 0.4), iron, 0, 0.6, 0);
  add(new THREE.BoxGeometry(1.5, 0.35, 0.65), iron, 0, 1.0, 0);
  add(new THREE.ConeGeometry(0.2, 0.6, 8), iron, 1.0, 1.0, 0).rotation.z = -Math.PI / 2;

  // Level blockout
  add(new THREE.BoxGeometry(1.1, 0.7, 0.9), mat(0xcbd5e1, 0.12), -2.0, 0.45, -1.0);
  add(new THREE.BoxGeometry(0.6, 1.3, 0.6), mat(0x94a3b8, 0.12), -2.2, 0.75, -1.1);

  // Prop crate
  add(new THREE.BoxGeometry(0.85, 0.85, 0.85), mat(0xb45309), 2.0, 0.55, 0.9).rotation.y = 0.5;

  // Floating sword
  const sword = new THREE.Group();
  add(new THREE.BoxGeometry(0.22, 1.5, 0.06), mat(0xe2e8f0, 0.5), 0, 0.35, 0, sword);
  add(new THREE.ConeGeometry(0.155, 0.3, 4), mat(0xe2e8f0, 0.5), 0, 1.25, 0, sword);
  add(new THREE.BoxGeometry(0.75, 0.14, 0.16), mat(0xfcd34d, 0.7), 0, -0.45, 0, sword);
  add(new THREE.CylinderGeometry(0.07, 0.07, 0.45, 8), mat(0x7c2d12), 0, -0.74, 0, sword);
  sword.position.y = 2.6;
  group.add(sword);

  // Modelling wireframe around the sword
  const cage = new THREE.Mesh(
    new THREE.IcosahedronGeometry(1.45, 1),
    new THREE.MeshBasicMaterial({ color: 0xfb923c, wireframe: true, transparent: true, opacity: 0.3 })
  );
  cage.position.y = 2.6;
  group.add(cage);

  animators.push((t) => {
    sword.rotation.y = t * 0.7;
    sword.position.y = 2.6 + Math.sin(t * 1.6) * 0.14;
    cage.rotation.y = -t * 0.2;
    clouds.rotation.y = t * 0.06;
  });

  return group;
}

function createDreamCottageIsland(animators) {
  const cottageIsland = new THREE.Group();

  // Lush mossy floating island with tapered craggy spire (matching reference)
  cottageIsland.add(createFloatingIslandBase(0x2d6a4f, 0x2a1f2d, 2.65, 3.5));

  // Extra jagged underside rock shards for dramatic floating silhouette
  const shardMat = new THREE.MeshStandardMaterial({ color: 0x231a26, roughness: 0.9, flatShading: true });
  [
    [-0.9, -1.9, 0.5, 0.55, 1.5],
    [0.85, -1.7, -0.4, 0.48, 1.3],
    [0.1, -3.5, 0.1, 0.35, 1.1]
  ].forEach(([x, y, z, r, h]) => {
    const shard = new THREE.Mesh(new THREE.ConeGeometry(r, h, 6), shardMat);
    shard.rotation.x = Math.PI;
    shard.position.set(x, y, z);
    cottageIsland.add(shard);
  });

  // Sunset-lit puffy cloud ring around the cottage base
  const sunsetClouds = createCloudCluster(0xfdba74, 4, 3.45);
  sunsetClouds.position.y = -0.35;
  cottageIsland.add(sunsetClouds);
  const roseClouds = createCloudCluster(0xf9a8d4, 3, 2.95);
  roseClouds.position.y = -1.1;
  roseClouds.rotation.y = 0.8;
  cottageIsland.add(roseClouds);

  // Warm golden-hour sunset aura behind the cottage
  const sunsetGlow = new THREE.Sprite(
    new THREE.SpriteMaterial({
      map: createGlowTexture('#fb923c'),
      transparent: true,
      blending: THREE.AdditiveBlending,
      opacity: 0.58
    })
  );
  sunsetGlow.scale.set(9.2, 7.2, 1);
  sunsetGlow.position.set(0, 2.1, -1.4);
  cottageIsland.add(sunsetGlow);

  // Cozy Cottage Architecture
  const cottage = new THREE.Group();
  cottage.position.set(0, 0.12, 0.1);

  // Stone foundation
  const foundation = new THREE.Mesh(
    new THREE.BoxGeometry(1.75, 0.25, 1.55),
    new THREE.MeshStandardMaterial({ color: 0x475569, roughness: 0.9, flatShading: true })
  );
  foundation.position.y = 0.12;
  cottage.add(foundation);

  // Timber cabin walls
  const walls = new THREE.Mesh(
    new THREE.BoxGeometry(1.55, 0.95, 1.35),
    new THREE.MeshStandardMaterial({ color: 0x5c3d2e, roughness: 0.85, flatShading: true })
  );
  walls.position.y = 0.72;
  cottage.add(walls);

  // Steep pitched gable roof
  const roofMat = new THREE.MeshStandardMaterial({ color: 0x3f2318, roughness: 0.8, flatShading: true });
  const leftSlope = new THREE.Mesh(new THREE.BoxGeometry(1.18, 0.12, 1.65), roofMat);
  leftSlope.position.set(-0.46, 1.48, 0);
  leftSlope.rotation.z = 0.72;
  const rightSlope = new THREE.Mesh(new THREE.BoxGeometry(1.18, 0.12, 1.65), roofMat);
  rightSlope.position.set(0.46, 1.48, 0);
  rightSlope.rotation.z = -0.72;

  // Front & back triangular gable fill
  const gable = new THREE.Mesh(
    new THREE.ConeGeometry(0.95, 0.75, 4),
    new THREE.MeshStandardMaterial({ color: 0x4a2f22, roughness: 0.85, flatShading: true })
  );
  gable.rotation.y = Math.PI / 4;
  gable.scale.set(1.15, 0.95, 1.0);
  gable.position.y = 1.55;
  cottage.add(leftSlope, rightSlope, gable);

  // Chimney + animated smoke puffs
  const chimney = new THREE.Mesh(
    new THREE.BoxGeometry(0.24, 0.75, 0.24),
    new THREE.MeshStandardMaterial({ color: 0x78350f, roughness: 0.9, flatShading: true })
  );
  chimney.position.set(0.48, 1.78, -0.35);
  cottage.add(chimney);

  const smokePuffs = [];
  const smokeMat = new THREE.MeshStandardMaterial({
    color: 0xfde68a,
    transparent: true,
    opacity: 0.5,
    flatShading: true
  });
  for (let i = 0; i < 3; i++) {
    const puff = new THREE.Mesh(new THREE.IcosahedronGeometry(0.14 + i * 0.04, 0), smokeMat);
    puff.position.set(0.48, 2.25 + i * 0.35, -0.35);
    cottage.add(puff);
    smokePuffs.push({ mesh: puff, offset: i * 0.8 });
  }

  // Warm glowing doorway & windows
  const glowWindowMat = new THREE.MeshStandardMaterial({
    color: 0xfef08a,
    emissive: 0xf59e0b,
    emissiveIntensity: 1.4
  });
  const door = new THREE.Mesh(
    new THREE.BoxGeometry(0.32, 0.55, 0.06),
    new THREE.MeshStandardMaterial({ color: 0x9a3412, emissive: 0xea580c, emissiveIntensity: 0.8 })
  );
  door.position.set(0, 0.52, 0.69);
  cottage.add(door);

  [
    [-0.45, 0.75, 0.69, 0.24, 0.24, 0.05],
    [0.45, 0.75, 0.69, 0.24, 0.24, 0.05],
    [0, 1.42, 0.68, 0.2, 0.22, 0.05],
    [-0.79, 0.75, 0, 0.05, 0.26, 0.28],
    [0.79, 0.75, 0, 0.05, 0.26, 0.28]
  ].forEach(([x, y, z, w, h, d]) => {
    const win = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), glowWindowMat);
    win.position.set(x, y, z);
    cottage.add(win);
  });

  // Cozy cottage hearth light
  const hearthLight = new THREE.PointLight(0xffb703, 3.2, 8);
  hearthLight.position.set(0, 0.9, 1.3);
  cottage.add(hearthLight);

  cottageIsland.add(cottage);

  // Lush multi-canopy trees flanking the cottage (matching reference foliage)
  const treeSpecs = [
    [-1.45, -0.35, 1.25, 0x2d6a4f],
    [-1.15, 0.85, 0.95, 0x40916c],
    [1.45, -0.25, 1.3, 0x2d6a4f],
    [1.15, 0.95, 0.9, 0x52b788],
    [0.2, -1.25, 1.1, 0x40916c]
  ];
  treeSpecs.forEach(([tx, tz, scale, leafColor]) => {
    const trunk = new THREE.Mesh(
      new THREE.CylinderGeometry(0.08 * scale, 0.13 * scale, 1.0 * scale, 6),
      new THREE.MeshStandardMaterial({ color: 0x5c3d2e, flatShading: true })
    );
    trunk.position.set(tx, 0.55 * scale, tz);
    cottageIsland.add(trunk);

    const leafMat = new THREE.MeshStandardMaterial({ color: leafColor, roughness: 0.8, flatShading: true });
    [
      [0, 1.2 * scale, 0, 0.62 * scale],
      [-0.28 * scale, 1.02 * scale, 0.18 * scale, 0.44 * scale],
      [0.26 * scale, 1.05 * scale, -0.15 * scale, 0.46 * scale]
    ].forEach(([ox, oy, oz, r]) => {
      const crown = new THREE.Mesh(new THREE.IcosahedronGeometry(r, 1), leafMat);
      crown.position.set(tx + ox, oy, tz + oz);
      cottageIsland.add(crown);
    });
  });

  animators.push((t) => {
    sunsetClouds.rotation.y = t * 0.05;
    roseClouds.rotation.y = -t * 0.04;
    hearthLight.intensity = 2.9 + Math.sin(t * 3.1) * 0.35;
    smokePuffs.forEach((p) => {
      const cycle = (t * 0.45 + p.offset) % 1;
      p.mesh.position.y = 2.15 + cycle * 1.15;
      p.mesh.position.x = 0.48 + Math.sin(t * 1.5 + p.offset) * 0.08;
      const s = 0.7 + cycle * 0.9;
      p.mesh.scale.set(s, s, s);
    });
  });

  return cottageIsland;
}

function buildHomePlanet(animators) {
  const group = new THREE.Group();
  group.add(createFloatingIslandBase(0x0f3b34, 0x0b1f1c, 3.9, 3.1));
  const clouds = createCloudCluster(0x6ee7b7, 3, 5.0);
  group.add(clouds);

  // Floating Dream Cottage Island perched in the back of Home Planet
  const dreamCottage = createDreamCottageIsland(animators);
  dreamCottage.position.set(-0.3, 2.25, -4.4);
  dreamCottage.scale.set(1.08, 1.08, 1.08);
  group.add(dreamCottage);

  // Signature Cyan Arch Portal (Page 2 homage)
  const archMat = new THREE.MeshStandardMaterial({
    color: 0x00bcd4,
    emissive: 0x0891b2,
    emissiveIntensity: 0.75,
    roughness: 0.25
  });
  const archTorus = new THREE.Mesh(new THREE.TorusGeometry(1.3, 0.18, 12, 32, Math.PI), archMat);
  archTorus.position.y = 1.7;
  group.add(archTorus);

  const leftPillar = new THREE.Mesh(new THREE.CylinderGeometry(0.18, 0.22, 1.7, 10), archMat);
  leftPillar.position.set(-1.3, 0.85, 0);
  const rightPillar = leftPillar.clone();
  rightPillar.position.x = 1.3;
  group.add(leftPillar, rightPillar);

  // Stylized low-poly trees
  [[-2.1, -0.8], [2.0, -0.7], [-1.8, 1.3]].forEach(([x, z], idx) => {
    const trunk = new THREE.Mesh(
      new THREE.CylinderGeometry(0.08, 0.12, 0.7, 6),
      new THREE.MeshStandardMaterial({ color: 0x78350f, flatShading: true })
    );
    trunk.position.set(x, 0.45, z);
    const foliage = new THREE.Mesh(
      new THREE.ConeGeometry(0.55, 1.1, 6),
      new THREE.MeshStandardMaterial({ color: idx === 1 ? 0x10b981 : 0x14b8a6, flatShading: true })
    );
    foliage.position.set(x, 1.15, z);
    group.add(trunk, foliage);
  });

  // Pulsing communication signal rings around Home Planet
  const signalRing = new THREE.Mesh(
    new THREE.TorusGeometry(3.5, 0.05, 10, 64),
    new THREE.MeshStandardMaterial({ color: 0x10b981, emissive: 0x10b981, emissiveIntensity: 0.8 })
  );
  signalRing.rotation.x = Math.PI / 2.2;
  signalRing.position.y = 1.2;
  group.add(signalRing);

  animators.push((t) => {
    signalRing.rotation.z = t * 0.3;
    clouds.rotation.y = t * 0.07;
    dreamCottage.position.y = 2.25 + Math.sin(t * 1.25 + 0.6) * 0.18;
  });

  return group;
}

export class WorldScene {
  constructor(container, { onSelectSlide, onHoverClickable, onIslandInteract }) {
    this.container = container;
    this.onSelectSlide = onSelectSlide;
    this.onHoverClickable = onHoverClickable;
    this.onIslandInteract = onIslandInteract;

    this.activeIndex = 0;
    this.animators = [];
    this.islandGroups = [];

    this.isDragging = false;
    this.dragMoved = false;
    this.lastPointer = { x: 0, y: 0 };
    this.orbitYaw = 0;
    this.orbitPitch = 0;
    this.targetOrbitYaw = 0;
    this.targetOrbitPitch = 0;
    this.pointerNDC = new THREE.Vector2(-99, -99);
    this.raycaster = new THREE.Raycaster();

    this.initRenderer();
    this.initCosmos();
    this.initIslands();
    this.initCameraPosition();
    this.bindEvents();
    this.animate();
  }

  initRenderer() {
    this.scene = new THREE.Scene();
    this.scene.fog = new THREE.FogExp2(0x07080d, 0.009);

    const w = this.container.clientWidth || window.innerWidth;
    const h = this.container.clientHeight || window.innerHeight;
    this.camera = new THREE.PerspectiveCamera(48, w / h, 0.1, 360);

    this.renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true, powerPreference: 'high-performance' });
    this.renderer.setSize(w, h);
    this.renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    this.renderer.toneMapping = THREE.ACESFilmicToneMapping;
    this.renderer.toneMappingExposure = 1.15;
    this.container.appendChild(this.renderer.domElement);

    const ambient = new THREE.AmbientLight(0xb8c4ff, 0.74);
    const keyLight = new THREE.DirectionalLight(0xffffff, 1.85);
    keyLight.position.set(18, 28, 22);
    const rimCyan = new THREE.DirectionalLight(0x00bcd4, 0.9);
    rimCyan.position.set(-22, 10, -18);
    const rimPink = new THREE.DirectionalLight(0xf44d7a, 0.7);
    rimPink.position.set(14, -16, -14);
    this.scene.add(ambient, keyLight, rimCyan, rimPink);
  }

  initCosmos() {
    const starCount = 1900;
    const starGeo = new THREE.BufferGeometry();
    const positions = new Float32Array(starCount * 3);
    const colors = new Float32Array(starCount * 3);
    const palette = [
      new THREE.Color('#ffffff'),
      new THREE.Color('#00bcd4'),
      new THREE.Color('#8b5cf6'),
      new THREE.Color('#fcd34d'),
      new THREE.Color('#f44d7a')
    ];

    for (let i = 0; i < starCount; i++) {
      positions[i * 3] = (Math.random() - 0.5) * 260 + 50;
      positions[i * 3 + 1] = (Math.random() - 0.5) * 140;
      positions[i * 3 + 2] = (Math.random() - 0.5) * 220 + 18;
      const col = palette[i % palette.length];
      colors[i * 3] = col.r;
      colors[i * 3 + 1] = col.g;
      colors[i * 3 + 2] = col.b;
    }

    starGeo.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    starGeo.setAttribute('color', new THREE.BufferAttribute(colors, 3));

    this.starField = new THREE.Points(
      starGeo,
      new THREE.PointsMaterial({ size: 0.42, vertexColors: true, transparent: true, opacity: 0.85 })
    );
    this.scene.add(this.starField);

    const points = ISLAND_SLIDES.map((s) => new THREE.Vector3(...s.position));
    const curve = new THREE.CatmullRomCurve3(points, true);
    const tubeMesh = new THREE.Mesh(
      new THREE.TubeGeometry(curve, 140, 0.06, 6, true),
      new THREE.MeshBasicMaterial({ color: 0x8b5cf6, transparent: true, opacity: 0.26 })
    );
    this.scene.add(tubeMesh);
  }

  initIslands() {
    const builders = {
      portal: buildPortalIsland,
      gamedev: buildGameDevIsland,
      art: buildArtPlanet,
      uiux: buildUIUXStation,
      models: buildForgeIsland,
      home: buildHomePlanet
    };

    ISLAND_SLIDES.forEach((slide, idx) => {
      const builder = builders[slide.islandType] || buildPortalIsland;
      const island = builder(this.animators);
      island.position.set(...slide.position);
      addTagRecursive(island, idx);
      this.scene.add(island);
      this.islandGroups.push({ group: island, baseY: slide.position[1], phase: idx * 0.9 });
    });
  }

  initCameraPosition() {
    const slide = ISLAND_SLIDES[0];
    this.currentCamPos = new THREE.Vector3(
      slide.position[0] + slide.cameraOffset[0],
      slide.position[1] + slide.cameraOffset[1],
      slide.position[2] + slide.cameraOffset[2]
    );
    this.currentLookAt = new THREE.Vector3(
      slide.position[0] + slide.lookOffset[0],
      slide.position[1] + slide.lookOffset[1],
      slide.position[2] + slide.lookOffset[2]
    );
    this.camera.position.copy(this.currentCamPos);
    this.camera.lookAt(this.currentLookAt);
  }

  setSlide(index) {
    this.activeIndex = index;
    this.targetOrbitYaw = 0;
    this.targetOrbitPitch = 0;
  }

  bindEvents() {
    const dom = this.renderer.domElement;

    this._onResize = () => {
      const w = this.container.clientWidth || window.innerWidth;
      const h = this.container.clientHeight || window.innerHeight;
      this.camera.aspect = w / h;
      this.camera.updateProjectionMatrix();
      this.renderer.setSize(w, h);
    };

    this._onPointerDown = (e) => {
      this.isDragging = true;
      this.dragMoved = false;
      this.lastPointer = { x: e.clientX, y: e.clientY };
    };

    this._onPointerMove = (e) => {
      const rect = dom.getBoundingClientRect();
      this.pointerNDC.x = ((e.clientX - rect.left) / rect.width) * 2 - 1;
      this.pointerNDC.y = -((e.clientY - rect.top) / rect.height) * 2 + 1;

      if (this.isDragging) {
        const dx = e.clientX - this.lastPointer.x;
        const dy = e.clientY - this.lastPointer.y;
        if (Math.abs(dx) > 2 || Math.abs(dy) > 2) this.dragMoved = true;
        this.targetOrbitYaw -= dx * 0.0055;
        this.targetOrbitPitch = Math.max(-0.45, Math.min(0.55, this.targetOrbitPitch + dy * 0.004));
        this.lastPointer = { x: e.clientX, y: e.clientY };
      } else {
        this.raycaster.setFromCamera(this.pointerNDC, this.camera);
        const hits = this.raycaster.intersectObjects(this.islandGroups.map((g) => g.group), true);
        this.onHoverClickable?.(hits.length > 0);
      }
    };

    this._onPointerUp = (e) => {
      const wasClick = this.isDragging && !this.dragMoved;
      this.isDragging = false;
      if (!wasClick) return;

      const rect = dom.getBoundingClientRect();
      this.pointerNDC.x = ((e.clientX - rect.left) / rect.width) * 2 - 1;
      this.pointerNDC.y = -((e.clientY - rect.top) / rect.height) * 2 + 1;
      this.raycaster.setFromCamera(this.pointerNDC, this.camera);
      const hits = this.raycaster.intersectObjects(this.islandGroups.map((g) => g.group), true);
      if (hits.length > 0) {
        const hitIndex = hits[0].object.userData.slideIndex;
        if (typeof hitIndex === 'number') {
          if (hitIndex !== this.activeIndex) {
            this.onSelectSlide?.(hitIndex);
          } else {
            this.onIslandInteract?.(hitIndex);
          }
        }
      }
    };

    window.addEventListener('resize', this._onResize);
    dom.addEventListener('pointerdown', this._onPointerDown);
    window.addEventListener('pointermove', this._onPointerMove);
    window.addEventListener('pointerup', this._onPointerUp);
  }

  animate() {
    this._lastTime = performance.now();
    const loop = (now) => {
      this._rafId = requestAnimationFrame(loop);
      const dt = Math.min(0.05, (now - this._lastTime) / 1000);
      this._lastTime = now;
      const t = now / 1000;

      this.islandGroups.forEach((item) => {
        item.group.position.y = item.baseY + Math.sin(t * 1.15 + item.phase) * 0.25;
      });

      this.animators.forEach((fn) => fn(t, dt));
      if (this.starField) {
        this.starField.rotation.y = t * 0.008;
      }

      const orbitLerp = 1 - Math.exp(-6.5 * dt);
      this.orbitYaw += (this.targetOrbitYaw - this.orbitYaw) * orbitLerp;
      this.orbitPitch += (this.targetOrbitPitch - this.orbitPitch) * orbitLerp;

      const slide = ISLAND_SLIDES[this.activeIndex];
      const basePos = new THREE.Vector3(...slide.position);
      const offsetVec = new THREE.Vector3(...slide.cameraOffset);

      // Phones: centre the island (above the card, or mid-screen in 3D View) and pull back to fit it
      const narrow = this.camera.aspect < 0.9;
      const lookVec = new THREE.Vector3(...slide.lookOffset);
      if (narrow) {
        lookVec.set(0, this.uiHidden ? 0.6 : -3.4, 0);
        offsetVec.x = 0;
        offsetVec.multiplyScalar(1.55);
      }

      offsetVec.applyAxisAngle(new THREE.Vector3(0, 1, 0), this.orbitYaw);
      offsetVec.y += this.orbitPitch * 4.5;

      if (!this.isDragging && this.pointerNDC.x > -2) {
        offsetVec.x += this.pointerNDC.x * 0.55;
        offsetVec.y += this.pointerNDC.y * 0.35;
      }

      const desiredPos = basePos.clone().add(offsetVec);
      const desiredLook = basePos.clone().add(lookVec);

      const camLerp = 1 - Math.exp(-3.8 * dt);
      this.currentCamPos.lerp(desiredPos, camLerp);
      this.currentLookAt.lerp(desiredLook, camLerp);

      this.camera.position.copy(this.currentCamPos);
      this.camera.lookAt(this.currentLookAt);

      this.renderer.render(this.scene, this.camera);
    };
    this._rafId = requestAnimationFrame(loop);
  }

  dispose() {
    cancelAnimationFrame(this._rafId);
    window.removeEventListener('resize', this._onResize);
    window.removeEventListener('pointermove', this._onPointerMove);
    window.removeEventListener('pointerup', this._onPointerUp);
    this.renderer.domElement.removeEventListener('pointerdown', this._onPointerDown);
    this.renderer.dispose();
    if (this.renderer.domElement.parentNode === this.container) {
      this.container.removeChild(this.renderer.domElement);
    }
  }
}
