/**
 * Subtle Three.js 3D architectural wireframe backdrop for the hero section.
 * Adapts wireframe accent to Studio Light / Claude Dark theme and respects reduced motion.
 */

const THREE_CDN = "https://cdn.jsdelivr.net/npm/three@0.170.0/build/three.module.js";

export async function initHeroScene(canvas) {
  if (!canvas) return () => {};
  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  let THREE;
  try {
    THREE = await import(THREE_CDN);
  } catch {
    return () => {};
  }

  let renderer;
  try {
    renderer = new THREE.WebGLRenderer({ canvas, alpha: true, antialias: true });
  } catch {
    return () => {};
  }

  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(45, 1, 0.1, 100);
  camera.position.set(0, 0, 6.2);

  const group = new THREE.Group();
  group.position.set(2.1, 0.1, 0);
  scene.add(group);

  const wireMat = new THREE.MeshBasicMaterial({
    color: 0xd97757,
    wireframe: true,
    transparent: true,
    opacity: 0.24
  });
  const icosa = new THREE.Mesh(new THREE.IcosahedronGeometry(1.75, 2), wireMat);
  group.add(icosa);

  const ringMat = new THREE.MeshBasicMaterial({
    color: 0xc85d3b,
    transparent: true,
    opacity: 0.22
  });
  const ring = new THREE.Mesh(new THREE.TorusGeometry(2.35, 0.014, 12, 96), ringMat);
  ring.rotation.set(1.05, 0.3, 0);
  group.add(ring);

  const resize = () => {
    const w = canvas.clientWidth || window.innerWidth;
    const h = canvas.clientHeight || 520;
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    renderer.setSize(w, h, false);
    camera.aspect = w / h;
    camera.updateProjectionMatrix();
    group.position.x = w < 900 ? 0.9 : 2.1;
  };
  resize();

  let targetX = 0;
  let targetY = 0;
  const onPointerMove = (e) => {
    targetX = ((e.clientX / window.innerWidth) * 2 - 1) * 0.28;
    targetY = ((e.clientY / window.innerHeight) * 2 - 1) * 0.2;
  };

  window.addEventListener("resize", resize);
  if (!reducedMotion) {
    window.addEventListener("pointermove", onPointerMove, { passive: true });
  }

  let rafId = 0;
  const tick = () => {
    if (!reducedMotion) {
      icosa.rotation.y += 0.0018;
      icosa.rotation.x += 0.0009;
      ring.rotation.z += 0.0014;
      group.rotation.y += (targetX - group.rotation.y) * 0.04;
      group.rotation.x += (targetY - group.rotation.x) * 0.04;
    }
    renderer.render(scene, camera);
    if (!reducedMotion) {
      rafId = window.requestAnimationFrame(tick);
    }
  };
  tick();

  return () => {
    window.cancelAnimationFrame(rafId);
    window.removeEventListener("resize", resize);
    window.removeEventListener("pointermove", onPointerMove);
    renderer.dispose();
  };
}
