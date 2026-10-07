import * as THREE from 'three';
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js';
import { motionEnabled, onMotionChange } from './preferences';

export function createSculpture(host: HTMLElement) {
  const renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true });
  renderer.setPixelRatio(Math.min(devicePixelRatio, 1.65));
  renderer.setClearColor(0x000000, 0);
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.2;
  renderer.domElement.setAttribute('aria-hidden', 'true');
  host.append(renderer.domElement);
  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(34, 1, 0.1, 50);
  camera.position.set(0, 0, 8.7);
  const pmrem = new THREE.PMREMGenerator(renderer);
  const room = new RoomEnvironment();
  const environment = pmrem.fromScene(room, 0.04);
  scene.environment = environment.texture;
  room.dispose();
  pmrem.dispose();
  const material = new THREE.MeshPhysicalMaterial({
    color: 0xd4d7d4, metalness: 1, roughness: 0.19,
    clearcoat: 1, clearcoatRoughness: 0.12, envMapIntensity: 1.7,
  });
  const group = new THREE.Group();
  scene.add(group);
  const geometries = [
    new THREE.TorusKnotGeometry(1.34, 0.4, 240, 36, 2, 3),
    new THREE.TorusKnotGeometry(1.23, 0.27, 256, 32, 3, 4),
    new THREE.TorusKnotGeometry(1.2, 0.25, 240, 32, 2, 5),
  ];
  const mesh = new THREE.Mesh(geometries[0], material);
  group.add(mesh);
  group.rotation.set(0.48, -0.3, -0.36);
  const orange = new THREE.PointLight(0xff500c, 45, 20);
  orange.position.set(-3, -1, 3);
  scene.add(orange);
  const light = new THREE.DirectionalLight(0xffffff, 4);
  light.position.set(3, 5, 4);
  scene.add(light);
  let paused = !motionEnabled();
  let visible = true;
  let dragging = false;
  let targetX = 0.48, targetY = -0.3;
  let hoverX = 0, hoverY = 0;
  let lastX = 0, lastY = 0;
  let frame = 0;
  const resize = () => {
    const { width, height } = host.getBoundingClientRect();
    renderer.setSize(width, height);
    camera.aspect = width / height;
    camera.updateProjectionMatrix();
    dirty = true;
  };
  const resizeObserver = new ResizeObserver(resize);
  resizeObserver.observe(host);
  let dirty = true;
  let lastRendered = 0;
  const intersection = new IntersectionObserver(([entry]) => { visible = entry.isIntersecting; dirty = true; });
  intersection.observe(host);
  const down = (event: PointerEvent) => {
    dragging = true; lastX = event.clientX; lastY = event.clientY;
    host.setPointerCapture(event.pointerId);
    host.classList.add('dragging');
  };
  const move = (event: PointerEvent) => {
    if (!dragging) {
      if (event.pointerType !== 'mouse' || !motionEnabled()) return;
      const bounds = host.getBoundingClientRect();
      hoverX = Math.max(-0.1, Math.min(0.1, (event.clientY - bounds.top - bounds.height / 2) / bounds.height * 0.2));
      hoverY = Math.max(-0.15, Math.min(0.15, (event.clientX - bounds.left - bounds.width / 2) / bounds.width * 0.3));
      dirty = true;
      return;
    }
    targetY += (event.clientX - lastX) * 0.008;
    targetX += (event.clientY - lastY) * 0.008;
    lastX = event.clientX; lastY = event.clientY;
  };
  const up = () => { dragging = false; host.classList.remove('dragging'); };
  const leave = () => { hoverX = 0; hoverY = 0; dirty = true; };
  const key = (event: KeyboardEvent) => {
    if (['ArrowLeft', 'ArrowRight', 'ArrowUp', 'ArrowDown'].includes(event.key)) {
      event.preventDefault();
      if (event.key === 'ArrowLeft') targetY -= 0.2;
      if (event.key === 'ArrowRight') targetY += 0.2;
      if (event.key === 'ArrowUp') targetX -= 0.2;
      if (event.key === 'ArrowDown') targetX += 0.2;
    }
  };
  host.addEventListener('pointerdown', down);
  host.addEventListener('pointermove', move);
  host.addEventListener('pointerup', up);
  host.addEventListener('pointercancel', up);
  host.addEventListener('pointerleave', leave);
  host.addEventListener('keydown', key);
  const animate = (now: number) => {
    frame = requestAnimationFrame(animate);
    const delta = Math.min((now - lastRendered) / 1000, 0.04);
    if (!visible || document.hidden || now - lastRendered < 32) return;
    const desiredX = targetX + hoverX;
    const desiredY = targetY + hoverY;
    const moving = Math.abs(desiredX - group.rotation.x) > 0.0001 || Math.abs(desiredY - group.rotation.y) > 0.0001;
    if (paused && !moving && !dirty) return;
    if (!paused && !dragging) targetY += delta * 0.28;
    const ease = !motionEnabled() ? 1 : 0.1;
    group.rotation.x += (desiredX - group.rotation.x) * ease;
    group.rotation.y += (desiredY - group.rotation.y) * ease;
    group.position.y = paused || !motionEnabled() ? 0 : Math.sin(now * 0.001) * 0.12;
    renderer.render(scene, camera);
    lastRendered = now;
    dirty = false;
  };
  frame = requestAnimationFrame(animate);
  const preference = () => { paused = !motionEnabled(); leave(); };
  const removeMotionListener = onMotionChange(preference);
  return {
    setMode(index: number) { mesh.geometry = geometries[index]; targetX = 0.48; targetY = -0.3; dirty = true; },
    setPaused(value: boolean) { paused = value; dirty = true; },
    isPaused: () => paused,
    dispose() {
      cancelAnimationFrame(frame); resizeObserver.disconnect(); intersection.disconnect();
      removeMotionListener();
      host.removeEventListener('pointerdown', down); host.removeEventListener('pointermove', move);
      host.removeEventListener('pointerup', up); host.removeEventListener('pointercancel', up);
      host.removeEventListener('pointerleave', leave);
      host.removeEventListener('keydown', key);
      geometries.forEach(g => g.dispose()); material.dispose(); environment.dispose(); renderer.dispose();
    },
  };
}
