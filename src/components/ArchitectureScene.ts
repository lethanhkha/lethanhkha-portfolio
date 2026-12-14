import * as THREE from 'three';
import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js';
import type { ArchitectureLayer } from '../data/architecture';

export interface ArchitectureController {
  dispose: () => void;
  setLayer: (layer: ArchitectureLayer | null) => void;
}

export function mountArchitecture(host: HTMLElement, onReady: () => void, onFailure: () => void, onSelect?: (layer: ArchitectureLayer) => void): ArchitectureController {
  let renderer: THREE.WebGLRenderer;
  try { renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true, powerPreference: 'low-power', preserveDrawingBuffer: true }); }
  catch { onFailure(); return { dispose: () => {}, setLayer: () => {} }; }
  renderer.setPixelRatio(Math.min(devicePixelRatio, 1.5));
  renderer.setClearColor(0x05070b, 0);
  renderer.outputColorSpace = THREE.SRGBColorSpace;
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.35;
  host.appendChild(renderer.domElement);
  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(34, 1, 0.1, 40);
  camera.position.set(5.5, 4.1, 7);
  camera.lookAt(0, 0, 0);
  scene.add(new THREE.AmbientLight(0xcceeff, 1.8));
  const key = new THREE.DirectionalLight(0xdafaff, 4);
  key.position.set(0, 5, 4);
  scene.add(key);
  const rim = new THREE.PointLight(0x22d3ee, 35, 15);
  rim.position.set(-3, 1, -2);
  scene.add(rim);
  const root = new THREE.Group();
  root.rotation.y = -0.15;
  scene.add(root);
  const slabMaterial = new THREE.MeshStandardMaterial({ color: 0x101e29, roughness: 0.32, metalness: 0.68 });
  const insetMaterial = new THREE.MeshStandardMaterial({ color: 0x172d39, roughness: 0.5, metalness: 0.35 });
  const cyanMaterial = new THREE.MeshStandardMaterial({ color: 0x67e8f9, emissive: 0x22d3ee, emissiveIntensity: 0.55, roughness: 0.4 });
  const lineMaterial = new THREE.LineBasicMaterial({ color: 0x39c9df, transparent: true, opacity: 0.75 });
  const layers: THREE.Group[] = [];
  const layerIds: ArchitectureLayer[] = ['ui', 'api', 'data'];
  const layerSurfaces: THREE.MeshStandardMaterial[] = [];
  const layerEdges: THREE.LineBasicMaterial[] = [];
  const offsets = layerIds.map(() => new THREE.Vector3());
  const targetOffsets = layerIds.map(() => new THREE.Vector3());
  const box = (w: number, h: number, d: number, material: THREE.Material, x = 0, y = 0, z = 0) => {
    const mesh = new THREE.Mesh(new RoundedBoxGeometry(w, h, d, 2, Math.min(0.05, h / 3)), material);
    mesh.position.set(x, y, z);
    return mesh;
  };
  for (let i = 0; i < 3; i++) {
    const layer = new THREE.Group();
    layer.userData.layerId = layerIds[i];
    const surface = slabMaterial.clone();
    const edge = lineMaterial.clone();
    layerSurfaces.push(surface);
    layerEdges.push(edge);
    layer.position.y = 1.05 - i * 1.05;
    const slab = box(3, 0.18, 2.05, surface);
    layer.add(slab);
    const edges = new THREE.LineSegments(new THREE.EdgesGeometry(new THREE.BoxGeometry(2.97, 0.1, 2.02)), edge);
    edges.position.y = 0.04;
    layer.add(edges);
    layer.add(box(0.55, 0.025, 0.035, cyanMaterial, -0.84, -0.02, 1.03));
    if (i === 0) {
      layer.add(box(2.6, 0.025, 0.13, insetMaterial, 0, 0.12, -0.73));
      for (let j = 0; j < 3; j++) layer.add(box(0.065, 0.04, 0.065, cyanMaterial, -1.12 + j * 0.14, 0.15, -0.73));
      layer.add(box(0.62, 0.035, 1.12, insetMaterial, -0.96, 0.13, 0.08));
      layer.add(box(1.6, 0.035, 0.55, insetMaterial, 0.34, 0.13, -0.18));
      for (let j = 0; j < 5; j++) layer.add(box(0.16, 0.04, 0.12 + j * 0.08, cyanMaterial, -0.22 + j * 0.26, 0.17, -0.16));
      layer.add(box(0.73, 0.035, 0.42, insetMaterial, -0.1, 0.13, 0.49));
      layer.add(box(0.73, 0.035, 0.42, insetMaterial, 0.78, 0.13, 0.49));
    } else if (i === 1) {
      layer.add(box(0.8, 0.1, 0.8, insetMaterial, 0, 0.17, 0));
      layer.add(box(0.48, 0.025, 0.48, cyanMaterial, 0, 0.23, 0));
      for (const x of [-0.98, 0.98]) for (const z of [-0.58, 0.58]) {
        layer.add(box(0.38, 0.05, 0.35, insetMaterial, x, 0.16, z));
        const points = [new THREE.Vector3(x, 0.14, z), new THREE.Vector3(x * 0.5, 0.14, z), new THREE.Vector3(x * 0.5, 0.14, 0), new THREE.Vector3(0, 0.14, 0)];
        layer.add(new THREE.Line(new THREE.BufferGeometry().setFromPoints(points), edge));
      }
    } else {
      for (let j = 0; j < 3; j++) for (let k = 0; k < 3; k++) {
        const cylinder = new THREE.Mesh(new THREE.CylinderGeometry(0.3, 0.3, 0.12, 28), k === 2 ? insetMaterial : slabMaterial);
        cylinder.position.set((j - 1) * 0.85, 0.17 + k * 0.14, 0);
        layer.add(cylinder);
        const ring = new THREE.Mesh(new THREE.TorusGeometry(0.3, 0.012, 4, 28), cyanMaterial);
        ring.rotation.x = Math.PI / 2;
        ring.position.copy(cylinder.position).y += 0.06;
        layer.add(ring);
      }
    }
    root.add(layer);
    layers.push(layer);
  }

  let frame = 0;
  let visible = true;
  let dead = false;
  let lost = false;
  let start: number | null = null;
  let assembled = false;
  let pointer = { x: 0, y: 0 };
  let pressed: { layer: ArchitectureLayer | null; x: number; y: number } | null = null;
  const render = (now: number) => {
    frame = 0;
    if (dead || lost || !visible || document.hidden) return;
    start ??= now;
    const progress = Math.min(1, (now - start) / 1200);
    const ease = 1 - Math.pow(1 - progress, 3);
    let moving = false;
    layers.forEach((layer, i) => {
      offsets[i].lerp(targetOffsets[i], 0.13);
      if (offsets[i].distanceToSquared(targetOffsets[i]) > 0.000001) moving = true;
      else offsets[i].copy(targetOffsets[i]);
      layer.position.set(offsets[i].x, (1.05 - i * 1.05) * (1 + (1 - ease) * 0.65) + offsets[i].y, offsets[i].z);
    });
    root.rotation.y += (pointer.x - 0.15 - root.rotation.y) * 0.11;
    root.rotation.x += (pointer.y - root.rotation.x) * 0.11;
    renderer.render(scene, camera);
    if (!assembled) { onReady(); assembled = true; }
    if (progress < 1 || moving || Math.abs(pointer.x - 0.15 - root.rotation.y) > 0.0002 || Math.abs(pointer.y - root.rotation.x) > 0.0002) schedule();
  };
  function schedule() { if (!dead && !lost && !frame && visible && !document.hidden) frame = requestAnimationFrame(render); }
  const resize = () => {
    const { width, height } = host.getBoundingClientRect();
    renderer.setSize(Math.max(1, width), Math.max(1, height), false);
    camera.aspect = width / Math.max(1, height);
    camera.updateProjectionMatrix();
    schedule();
  };
  const onMove = (event: PointerEvent) => {
    const rect = host.getBoundingClientRect();
    pointer = { x: Math.max(-1, Math.min(1, (event.clientX - rect.left) / rect.width * 2 - 1)) * 0.045,
      y: Math.max(-1, Math.min(1, (event.clientY - rect.top) / rect.height * 2 - 1)) * 0.03 };
    const cursor = findLayerAt(event.clientX, event.clientY, rect) ? 'pointer' : '';
    if (host.style.cursor !== cursor) host.style.cursor = cursor;
    schedule();
  };
  const onLeave = () => { pointer = { x: 0, y: 0 }; pressed = null; host.style.cursor = ''; schedule(); };
  const raycaster = new THREE.Raycaster();
  const pickTargets: THREE.Mesh[] = [];
  root.traverse((object) => { if (object instanceof THREE.Mesh) pickTargets.push(object); });
  const ndc = new THREE.Vector2();
  const worldPoint = new THREE.Vector3();
  const corners = [new THREE.Vector3(-1.5, 0.09, -1.025), new THREE.Vector3(1.5, 0.09, -1.025), new THREE.Vector3(1.5, 0.09, 1.025), new THREE.Vector3(-1.5, 0.09, 1.025)];
  const polygons = layers.map(() => corners.map(() => new THREE.Vector2()));

  function findLayerAt(clientX: number, clientY: number, rect: DOMRect): ArchitectureLayer | null {
    if (dead || lost || !assembled || rect.width <= 0 || rect.height <= 0) return null;
    ndc.set((clientX - rect.left) / rect.width * 2 - 1, -(clientY - rect.top) / rect.height * 2 + 1);
    raycaster.setFromCamera(ndc, camera);
    // Thin decorative lines have a large default raycast tolerance and can steal
    // clicks from another slab. Only actual solid meshes participate in picking.
    let object: THREE.Object3D | null = raycaster.intersectObjects(pickTargets, false)[0]?.object ?? null;
    while (object && !object.userData.layerId) object = object.parent;
    if (object) return object.userData.layerId as ArchitectureLayer;

    // Give the visible slab outline an extra 18 CSS pixels of forgiving hit area.
    const x = clientX - rect.left;
    const y = clientY - rect.top;
    let nearest: ArchitectureLayer | null = null;
    let nearestDistance = 18 * 18;
    layers.forEach((layer, layerIndex) => {
      const polygon = polygons[layerIndex];
      corners.forEach((corner, i) => {
        worldPoint.copy(corner).applyMatrix4(layer.matrixWorld).project(camera);
        polygon[i].set((worldPoint.x + 1) * rect.width / 2, (1 - worldPoint.y) * rect.height / 2);
      });
      let inside = false;
      let distance = Infinity;
      for (let i = 0, j = polygon.length - 1; i < polygon.length; j = i++) {
        const a = polygon[j];
        const b = polygon[i];
        if ((a.y > y) !== (b.y > y) && x < (b.x - a.x) * (y - a.y) / (b.y - a.y) + a.x) inside = !inside;
        const dx = b.x - a.x;
        const dy = b.y - a.y;
        const length = dx * dx + dy * dy;
        const fraction = length ? Math.max(0, Math.min(1, ((x - a.x) * dx + (y - a.y) * dy) / length)) : 0;
        distance = Math.min(distance, (x - a.x - fraction * dx) ** 2 + (y - a.y - fraction * dy) ** 2);
      }
      if (inside) distance = 0;
      if (distance < nearestDistance) { nearestDistance = distance; nearest = layerIds[layerIndex]; }
    });
    return nearest;
  }
  const onPress = (event: PointerEvent) => {
    if (event.button !== 0) return;
    pressed = { layer: findLayerAt(event.clientX, event.clientY, host.getBoundingClientRect()), x: event.clientX, y: event.clientY };
  };
  const onCancel = () => { pressed = null; };
  const pickLayer = (event: MouseEvent) => {
    const cached = pressed && Math.hypot(event.clientX - pressed.x, event.clientY - pressed.y) <= 12 ? pressed.layer : null;
    const layer = cached ?? findLayerAt(event.clientX, event.clientY, host.getBoundingClientRect());
    pressed = null;
    if (layer) onSelect?.(layer);
  };
  const onVisibility = () => { if (document.hidden) { cancelAnimationFrame(frame); frame = 0; } else schedule(); };
  const onLost = (event: Event) => { event.preventDefault(); lost = true; cancelAnimationFrame(frame); frame = 0; onFailure(); };
  const observer = new IntersectionObserver(([entry]) => {
    visible = entry.isIntersecting;
    if (visible) schedule(); else { cancelAnimationFrame(frame); frame = 0; }
  });
  const resizeObserver = new ResizeObserver(resize);
  observer.observe(host);
  resizeObserver.observe(host);
  host.addEventListener('pointermove', onMove, { passive: true });
  host.addEventListener('pointerleave', onLeave);
  host.addEventListener('pointerdown', onPress);
  host.addEventListener('pointercancel', onCancel);
  host.addEventListener('click', pickLayer);
  renderer.domElement.addEventListener('webglcontextlost', onLost);
  document.addEventListener('visibilitychange', onVisibility);
  resize();
  const dispose = () => {
    if (dead) return;
    dead = true;
    cancelAnimationFrame(frame);
    observer.disconnect(); resizeObserver.disconnect();
    host.removeEventListener('pointermove', onMove); host.removeEventListener('pointerleave', onLeave);
    host.removeEventListener('click', pickLayer);
    host.removeEventListener('pointerdown', onPress);
    host.removeEventListener('pointercancel', onCancel);
    host.style.cursor = '';
    document.removeEventListener('visibilitychange', onVisibility);
    renderer.domElement.removeEventListener('webglcontextlost', onLost);
    const geometries = new Set<THREE.BufferGeometry>();
    scene.traverse((object) => { if (object instanceof THREE.Mesh || object instanceof THREE.Line) geometries.add(object.geometry); });
    geometries.forEach((geometry) => geometry.dispose());
    [slabMaterial, insetMaterial, cyanMaterial, lineMaterial].forEach((material) => material.dispose());
    layerSurfaces.forEach((material) => material.dispose());
    layerEdges.forEach((material) => material.dispose());
    renderer.dispose(); renderer.forceContextLoss(); renderer.domElement.remove();
  };
  return {
    dispose,
    setLayer(layer) {
      if (dead) return;
      layers.forEach((_, i) => {
        const active = layerIds[i] === layer;
        targetOffsets[i].set(active ? 0.24 : 0, active ? 0.17 : 0, active ? 0.38 : 0);
        layerSurfaces[i].emissive.setHex(0x0891b2);
        layerSurfaces[i].emissiveIntensity = active ? 0.24 : 0;
        layerEdges[i].color.setHex(active ? 0xa5f3fc : 0x39c9df);
        layerEdges[i].opacity = layer === null ? 0.75 : active ? 1 : 0.32;
      });
      schedule();
    },
  };
}
