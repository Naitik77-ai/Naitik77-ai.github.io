/**
 * Smooth 3D orbital core + particle constellation using Three.js ESM.
 * Falls back gracefully when WebGL is unavailable or reduced motion is enabled.
 */

const THREE_CDN = "https://cdn.jsdelivr.net/npm/three@0.170.0/build/three.module.js";

export async function initHeroScene(canvas, statusEl) {
  if (!canvas) return () => {};

  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  let THREE;
  try {
    THREE = await import(THREE_CDN);
  } catch {
    if (statusEl) statusEl.textContent = "CSS Fallback Active";
    return () => {};
  }

  let renderer;
  try {
    renderer = new THREE.WebGLRenderer({ canvas, alpha: true, antialias: true, powerPreference: "high-performance" });
  } catch {
    if (statusEl) statusEl.textContent = "WebGL Unavailable";
    return () => {};
  }

  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(45, 1, 0.1, 100);
  camera.position.set(0, 0, 6.2);

  const group = new THREE.Group();
  group.position.set(1.35, 0.1, 0);
  scene.add(group);

  // Sculpted orbital wireframe + clay inner core
  const outerGeo = new THREE.IcosahedronGeometry(1.55, 2);
  const outerMat = new THREE.MeshBasicMaterial({
    color: 0xd97757,
    wireframe: true,
    transparent: true,
    opacity: 0.28
  });
  const outerMesh = new THREE.Mesh(outerGeo, outerMat);
  group.add(outerMesh);

  const innerGeo = new THREE.OctahedronGeometry(0.82, 1);
  const innerMat = new THREE.MeshStandardMaterial({
    color: 0xfaf9f5,
    emissive: 0xd97757,
    emissiveIntensity: 0.35,
    roughness: 0.25,
    metalness: 0.65,
    wireframe: false
  });
  const innerMesh = new THREE.Mesh(innerGeo, innerMat);
  group.add(innerMesh);

  // Orbital rings
  const ringGeo = new THREE.TorusGeometry(2.15, 0.012, 12, 96);
  const ringMat = new THREE.MeshBasicMaterial({
    color: 0xeb9d82,
    transparent: true,
    opacity: 0.35
  });
  const ringA = new THREE.Mesh(ringGeo, ringMat);
  ringA.rotation.set(1.1, 0.35, 0);
  group.add(ringA);

  // Particle field
  const count = 240;
  const positions = new Float32Array(count * 3);
  for (let i = 0; i < count; i += 1) {
    const r = 2.4 + Math.random() * 2.8;
    const theta = Math.random() * Math.PI * 2;
    const phi = Math.acos(2 * Math.random() - 1);
    positions[i * 3] = r * Math.sin(phi) * Math.cos(theta);
    positions[i * 3 + 1] = r * Math.sin(phi) * Math.sin(theta);
    positions[i * 3 + 2] = r * Math.cos(phi);
  }
  const starGeo = new THREE.BufferGeometry();
  starGeo.setAttribute("position", new THREE.BufferAttribute(positions, 3));
  const starMat = new THREE.PointsMaterial({
    color: 0xfaf9f5,
    size: 0.028,
    transparent: true,
    opacity: 0.55
  });
  const stars = new THREE.Points(starGeo, starMat);
  group.add(stars);

  const keyLight = new THREE.DirectionalLight(0xfaf9f5, 2.2);
  keyLight.position.set(4, 5, 5);
  scene.add(keyLight);

  const warmLight = new THREE.PointLight(0xd97757, 4, 15);
  warmLight.position.set(-2, -1, 3);
  scene.add(warmLight);

  const resize = () => {
    const width = canvas.clientWidth || window.innerWidth;
    const height = canvas.clientHeight || window.innerHeight;
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    renderer.setSize(width, height, false);
    camera.aspect = width / height;
    camera.updateProjectionMatrix();
    group.position.x = width < 980 ? 0 : 1.35;
  };
  resize();

  let targetX = 0;
  let targetY = 0;
  const onPointerMove = (event) => {
    const nx = (event.clientX / window.innerWidth) * 2 - 1;
    const ny = (event.clientY / window.innerHeight) * 2 - 1;
    targetX = nx * 0.35;
    targetY = ny * 0.25;
  };

  window.addEventListener("resize", resize);
  if (!reducedMotion) {
    window.addEventListener("pointermove", onPointerMove, { passive: true });
  }

  if (statusEl) {
    statusEl.textContent = reducedMotion ? "Reduced Motion Mode" : "60fps Three.js Active";
  }

  let rafId = 0;
  const renderFrame = () => {
    if (!reducedMotion) {
      outerMesh.rotation.y += 0.0022;
      outerMesh.rotation.x += 0.0011;
      innerMesh.rotation.y -= 0.004;
      ringA.rotation.z += 0.0018;
      stars.rotation.y += 0.0007;

      group.rotation.y += (targetX - group.rotation.y) * 0.04;
      group.rotation.x += (targetY - group.rotation.x) * 0.04;
      const scrollRatio = Math.min(window.scrollY / 600, 1);
      group.position.y = 0.1 - scrollRatio * 0.55;
    }

    renderer.render(scene, camera);
    if (!reducedMotion) {
      rafId = window.requestAnimationFrame(renderFrame);
    }
  };

  renderFrame();

  return () => {
    window.cancelAnimationFrame(rafId);
    window.removeEventListener("resize", resize);
    window.removeEventListener("pointermove", onPointerMove);
    renderer.dispose();
  };
}
