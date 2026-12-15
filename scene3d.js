import * as THREE from "https://unpkg.com/three@0.170.0/build/three.module.js";

(() => {
  const canvas = document.getElementById("webgl-scene");
  if (!canvas || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

  let renderer;
  try {
    renderer = new THREE.WebGLRenderer({ canvas, alpha: true, antialias: true, powerPreference: "high-performance" });
  } catch {
    return;
  }

  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.5));
  renderer.setSize(window.innerWidth, window.innerHeight);

  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(48, window.innerWidth / window.innerHeight, 0.1, 100);
  camera.position.z = 7.5;

  // Lighting: Rose-gold + lavender studio rim lights
  scene.add(new THREE.AmbientLight(0xffd6e8, 0.7));
  const keyLight = new THREE.PointLight(0xff6b9d, 18, 25);
  keyLight.position.set(4, 3, 4);
  scene.add(keyLight);

  const rimLight = new THREE.PointLight(0xf7d49c, 14, 25);
  rimLight.position.set(-4, -2, 3);
  scene.add(rimLight);

  // 3D Faceted Rose-Gold Gem & Orbiting Halo Ring
  const gemGroup = new THREE.Group();
  const gemGeo = new THREE.OctahedronGeometry(1.15, 1);
  const gemMat = new THREE.MeshPhysicalMaterial({
    color: 0xff8ab8,
    emissive: 0x3b0d26,
    roughness: 0.14,
    metalness: 0.25,
    transmission: 0.35,
    clearcoat: 1.0,
    wireframe: false
  });
  const gem = new THREE.Mesh(gemGeo, gemMat);
  gemGroup.add(gem);

  const wireGeo = new THREE.IcosahedronGeometry(1.48, 1);
  const wireMat = new THREE.MeshBasicMaterial({
    color: 0xf7d49c,
    wireframe: true,
    transparent: true,
    opacity: 0.18
  });
  const wireShell = new THREE.Mesh(wireGeo, wireMat);
  gemGroup.add(wireShell);

  const ringGeo = new THREE.TorusGeometry(2.15, 0.025, 12, 72);
  const ringMat = new THREE.MeshBasicMaterial({
    color: 0xf3a6c0,
    transparent: true,
    opacity: 0.35
  });
  const ring = new THREE.Mesh(ringGeo, ringMat);
  ring.rotation.x = Math.PI / 2.6;
  gemGroup.add(ring);

  gemGroup.position.set(2.8, 1.3, -1.5);
  if (window.innerWidth <= 768) {
    gemGroup.position.set(0, 2.2, -2.5);
    gemGroup.scale.setScalar(0.72);
  }
  scene.add(gemGroup);

  // 200 Luminous 3D Dust Particles
  const count = window.innerWidth <= 768 ? 110 : 220;
  const positions = new Float32Array(count * 3);
  for (let i = 0; i < count; i++) {
    positions[i * 3] = (Math.random() - 0.5) * 16;
    positions[i * 3 + 1] = (Math.random() - 0.5) * 12;
    positions[i * 3 + 2] = (Math.random() - 0.5) * 8 - 1;
  }
  const pGeo = new THREE.BufferGeometry();
  pGeo.setAttribute("position", new THREE.BufferAttribute(positions, 3));
  const pMat = new THREE.PointsMaterial({
    color: 0xffd7e8,
    size: 0.055,
    transparent: true,
    opacity: 0.72
  });
  const particles = new THREE.Points(pGeo, pMat);
  scene.add(particles);

  let targetX = 0;
  let targetY = 0;
  window.addEventListener(
    "pointermove",
    (e) => {
      targetX = (e.clientX / window.innerWidth - 0.5) * 1.4;
      targetY = (e.clientY / window.innerHeight - 0.5) * 1.0;
    },
    { passive: true }
  );

  window.addEventListener("resize", () => {
    camera.aspect = window.innerWidth / window.innerHeight;
    camera.updateProjectionMatrix();
    renderer.setSize(window.innerWidth, window.innerHeight);
  });

  const clock = new THREE.Clock();
  function animate() {
    requestAnimationFrame(animate);
    if (document.hidden) return;
    const t = clock.getElapsedTime();
    gem.rotation.y = t * 0.45 + targetX * 0.6;
    gem.rotation.x = Math.sin(t * 0.5) * 0.25 + targetY * 0.5;
    wireShell.rotation.y = -t * 0.28;
    ring.rotation.z = t * 0.35;
    particles.rotation.y = t * 0.04 + targetX * 0.15;
    particles.rotation.x = targetY * 0.1;
    renderer.render(scene, camera);
  }
  animate();
})();
