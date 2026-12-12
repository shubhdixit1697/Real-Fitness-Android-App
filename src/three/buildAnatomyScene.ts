import * as THREE from 'three';
import { OrbitControls } from 'three/examples/jsm/controls/OrbitControls.js';
import { MUSCLE_GROUPS, type MuscleGroupId } from '../data/exercises';

export type CameraPreset = 'front' | 'threeQuarter' | 'back';

export interface AnatomySceneCallbacks {
  onSelectMuscle: (id: MuscleGroupId) => void;
  onHoverMuscle?: (id: MuscleGroupId | null) => void;
}

export interface AnatomySceneController {
  setSelectedMuscle: (id: MuscleGroupId | null) => void;
  setCameraPreset: (preset: CameraPreset) => void;
  setColorCoded: (enabled: boolean) => void;
  dispose: () => void;
}

interface DeformOptions {
  scale: [number, number, number];
  taperY?: number;       // >0 narrows top, <0 narrows bottom
  flattenZ?: number;     // flattens front/back
  curveX?: number;       // bends along X as function of Y
  curveZ?: number;       // bends along Z as function of Y
  pinchEnds?: number;    // pinches top/bottom tips
}

function createSculptedMesh(
  opts: DeformOptions,
  material: THREE.Material,
  segW = 28,
  segH = 22
): THREE.Mesh {
  const geo = new THREE.SphereGeometry(1, segW, segH);
  const pos = geo.attributes.position;
  const [sx, sy, sz] = opts.scale;

  for (let i = 0; i < pos.count; i++) {
    let x = pos.getX(i);
    const y = pos.getY(i);
    let z = pos.getZ(i);

    if (opts.taperY) {
      const factor = 1 - opts.taperY * y;
      x *= Math.max(0.25, factor);
      z *= Math.max(0.25, factor);
    }
    if (opts.pinchEnds) {
      const endFactor = 1 - opts.pinchEnds * (y * y);
      x *= Math.max(0.2, endFactor);
      z *= Math.max(0.2, endFactor);
    }
    if (opts.flattenZ) {
      z *= opts.flattenZ;
    }
    if (opts.curveX) {
      x += opts.curveX * (y * y);
    }
    if (opts.curveZ) {
      z += opts.curveZ * (1 - y * y);
    }

    pos.setXYZ(i, x * sx, y * sy, z * sz);
  }

  geo.computeVertexNormals();
  return new THREE.Mesh(geo, material);
}

function createFiberBumpTexture(): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 256;
  canvas.height = 256;
  const ctx = canvas.getContext('2d');
  if (ctx) {
    ctx.fillStyle = '#808080';
    ctx.fillRect(0, 0, 256, 256);
    for (let y = 0; y < 256; y += 3) {
      const shade = 114 + Math.round(Math.sin(y * 0.42) * 18);
      ctx.fillStyle = `rgb(${shade},${shade},${shade})`;
      ctx.fillRect(0, y, 256, 2);
    }
    for (let i = 0; i < 650; i++) {
      const rx = (i * 73) % 256;
      const ry = (i * 137) % 256;
      ctx.fillStyle = i % 2 === 0 ? 'rgba(255,255,255,0.08)' : 'rgba(0,0,0,0.08)';
      ctx.fillRect(rx, ry, 10, 1);
    }
  }
  const tex = new THREE.CanvasTexture(canvas);
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  tex.repeat.set(3, 3);
  return tex;
}

/**
 * Builds an interactive, studio-lit 3D human ecorche anatomy figure inside `container`.
 */
export function buildAnatomyScene(
  container: HTMLElement,
  callbacks: AnatomySceneCallbacks
): AnatomySceneController {
  const scene = new THREE.Scene();

  const width = Math.max(container.clientWidth, 300);
  const height = Math.max(container.clientHeight, 360);

  const camera = new THREE.PerspectiveCamera(36, width / height, 0.1, 30);
  camera.position.set(0.55, 0.24, 2.35);

  const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
  renderer.setSize(width, height);
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.12;
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = THREE.PCFSoftShadowMap;
  container.innerHTML = '';
  container.appendChild(renderer.domElement);

  const controls = new OrbitControls(camera, renderer.domElement);
  controls.enableDamping = true;
  controls.dampingFactor = 0.075;
  controls.enablePan = false;
  controls.minDistance = 1.45;
  controls.maxDistance = 3.4;
  controls.minPolarAngle = Math.PI * 0.16;
  controls.maxPolarAngle = Math.PI * 0.84;
  controls.target.set(0, 0.04, 0);
  controls.update();

  // Studio 3-point lighting
  const hemi = new THREE.HemisphereLight(0xfff5ec, 0x0f172a, 0.95);
  scene.add(hemi);

  const keyLight = new THREE.DirectionalLight(0xfff0e4, 2.1);
  keyLight.position.set(2.4, 2.8, 2.6);
  keyLight.castShadow = true;
  keyLight.shadow.mapSize.set(1024, 1024);
  scene.add(keyLight);

  const rimLight = new THREE.DirectionalLight(0x38bdf8, 1.35);
  rimLight.position.set(-2.5, 1.9, -2.5);
  scene.add(rimLight);

  const fillLight = new THREE.DirectionalLight(0xf97316, 0.55);
  fillLight.position.set(-2.0, 0.4, 2.2);
  scene.add(fillLight);

  // Subtle Turntable Pedestal
  const pedestalGroup = new THREE.Group();
  const baseDisc = new THREE.Mesh(
    new THREE.CylinderGeometry(0.46, 0.52, 0.05, 48),
    new THREE.MeshStandardMaterial({
      color: 0x0f172a,
      metalness: 0.65,
      roughness: 0.35,
    })
  );
  baseDisc.position.y = -0.91;
  baseDisc.receiveShadow = true;
  pedestalGroup.add(baseDisc);

  const glowRing = new THREE.Mesh(
    new THREE.TorusGeometry(0.465, 0.005, 12, 64),
    new THREE.MeshBasicMaterial({ color: 0x38bdf8, transparent: true, opacity: 0.55 })
  );
  glowRing.rotation.x = Math.PI / 2;
  glowRing.position.y = -0.884;
  pedestalGroup.add(glowRing);
  scene.add(pedestalGroup);

  const fiberBump = createFiberBumpTexture();

  // Realistic athletic human skin / fascia base material
  const skinMat = new THREE.MeshPhysicalMaterial({
    color: 0xc69378,
    roughness: 0.56,
    metalness: 0.03,
    clearcoat: 0.08,
    clearcoatRoughness: 0.6,
    bumpMap: fiberBump,
    bumpScale: 0.0025,
  });

  const bodyRoot = new THREE.Group();
  scene.add(bodyRoot);

  const addBase = (mesh: THREE.Mesh, pos: [number, number, number], rot?: [number, number, number]) => {
    mesh.position.set(pos[0], pos[1], pos[2]);
    if (rot) mesh.rotation.set(rot[0], rot[1], rot[2]);
    mesh.castShadow = true;
    mesh.receiveShadow = true;
    bodyRoot.add(mesh);
    return mesh;
  };

  // --- Sculpted Human Head, Face & Neck ---
  addBase(
    createSculptedMesh({ scale: [0.095, 0.118, 0.106], taperY: -0.14 }, skinMat, 32, 24),
    [0, 0.785, 0.008]
  );
  // Jawline & Chin
  addBase(
    createSculptedMesh({ scale: [0.068, 0.062, 0.072], taperY: -0.25 }, skinMat, 20, 16),
    [0, 0.725, 0.032],
    [0.15, 0, 0]
  );
  // Brow & Nose bridge
  addBase(
    createSculptedMesh({ scale: [0.015, 0.028, 0.022], taperY: 0.2 }, skinMat, 12, 12),
    [0, 0.775, 0.105],
    [-0.2, 0, 0]
  );
  // Ears
  for (const s of [-1, 1]) {
    addBase(
      createSculptedMesh({ scale: [0.014, 0.03, 0.018] }, skinMat, 12, 10),
      [s * 0.096, 0.775, -0.005]
    );
  }
  // Neck column + Sternocleidomastoid
  addBase(
    createSculptedMesh({ scale: [0.056, 0.09, 0.056], taperY: 0.14 }, skinMat, 24, 16),
    [0, 0.635, -0.004]
  );

  // --- Seamless Core Torso, Ribcage & Pelvis ---
  addBase(
    createSculptedMesh({ scale: [0.165, 0.21, 0.112], taperY: -0.24, flattenZ: 0.94 }, skinMat, 32, 24),
    [0, 0.37, 0]
  );
  addBase(
    createSculptedMesh({ scale: [0.136, 0.12, 0.098], taperY: 0.12 }, skinMat, 28, 20),
    [0, 0.14, 0]
  );
  addBase(
    createSculptedMesh({ scale: [0.148, 0.1, 0.105], taperY: -0.08 }, skinMat, 28, 20),
    [0, 0.01, -0.004]
  );

  // --- Arms, Elbows, Hands (Athletic Natural Stance) ---
  for (const s of [-1, 1]) {
    // Upper arm core
    addBase(
      createSculptedMesh({ scale: [0.052, 0.145, 0.052], taperY: -0.15 }, skinMat, 22, 18),
      [s * 0.238, 0.37, -0.004],
      [0.04, 0, s * -0.16]
    );
    // Forearm core
    addBase(
      createSculptedMesh({ scale: [0.042, 0.138, 0.04], taperY: -0.3 }, skinMat, 20, 18),
      [s * 0.285, 0.13, 0.025],
      [-0.22, 0, s * -0.12]
    );
    // Hand & Thumb
    addBase(
      createSculptedMesh({ scale: [0.026, 0.055, 0.036], taperY: -0.2 }, skinMat, 16, 14),
      [s * 0.308, -0.025, 0.056],
      [-0.18, 0, s * -0.08]
    );
  }

  // --- Legs, Knees & Feet ---
  for (const s of [-1, 1]) {
    // Thigh core
    addBase(
      createSculptedMesh({ scale: [0.086, 0.22, 0.088], taperY: -0.28 }, skinMat, 24, 20),
      [s * 0.102, -0.24, 0.004],
      [0, 0, s * 0.04]
    );
    // Knee / Patella
    addBase(
      createSculptedMesh({ scale: [0.056, 0.058, 0.058] }, skinMat, 18, 14),
      [s * 0.095, -0.46, 0.012]
    );
    // Shin / Lower leg core
    addBase(
      createSculptedMesh({ scale: [0.054, 0.205, 0.058], taperY: -0.35 }, skinMat, 22, 18),
      [s * 0.096, -0.66, -0.004],
      [0, 0, s * -0.015]
    );
    // Foot
    addBase(
      createSculptedMesh({ scale: [0.045, 0.034, 0.105], taperY: 0.15 }, skinMat, 18, 14),
      [s * 0.098, -0.862, 0.045]
    );
  }

  // --- 14 Sculpted Interactive Muscle Groups ---
  const muscleMeshes: THREE.Mesh[] = [];
  const muscleMaterials = new Map<MuscleGroupId, THREE.MeshPhysicalMaterial>();

  const getMuscleMaterial = (id: MuscleGroupId) => {
    let mat = muscleMaterials.get(id);
    if (!mat) {
      mat = new THREE.MeshPhysicalMaterial({
        color: 0xb7745e, // natural anatomical sculpted muscle tone
        roughness: 0.44,
        metalness: 0.04,
        clearcoat: 0.16,
        clearcoatRoughness: 0.45,
        bumpMap: fiberBump,
        bumpScale: 0.009,
        emissive: new THREE.Color(0x000000),
        emissiveIntensity: 0,
      });
      muscleMaterials.set(id, mat);
    }
    return mat;
  };

  const addMuscle = (
    id: MuscleGroupId,
    mesh: THREE.Mesh,
    pos: [number, number, number],
    rot?: [number, number, number]
  ) => {
    mesh.position.set(pos[0], pos[1], pos[2]);
    if (rot) mesh.rotation.set(rot[0], rot[1], rot[2]);
    mesh.castShadow = true;
    mesh.receiveShadow = true;
    mesh.userData = { muscleId: id };
    bodyRoot.add(mesh);
    muscleMeshes.push(mesh);
  };

  // 1. CHEST (Pectoralis Major)
  for (const s of [-1, 1]) {
    addMuscle(
      'chest',
      createSculptedMesh(
        { scale: [0.088, 0.072, 0.048], taperY: 0.12, curveZ: 0.2 },
        getMuscleMaterial('chest')
      ),
      [s * 0.078, 0.455, 0.09],
      [0.08, s * 0.22, s * -0.1]
    );
  }

  // 2. SHOULDERS (3-Head Deltoids)
  for (const s of [-1, 1]) {
    addMuscle(
      'shoulders',
      createSculptedMesh(
        { scale: [0.068, 0.074, 0.066], taperY: -0.22, pinchEnds: 0.12 },
        getMuscleMaterial('shoulders')
      ),
      [s * 0.205, 0.5, 0.002],
      [0.04, 0, s * -0.25]
    );
  }

  // 3. BICEPS
  for (const s of [-1, 1]) {
    addMuscle(
      'biceps',
      createSculptedMesh(
        { scale: [0.042, 0.095, 0.044], pinchEnds: 0.28 },
        getMuscleMaterial('biceps')
      ),
      [s * 0.236, 0.365, 0.028],
      [0.05, 0, s * -0.16]
    );
  }

  // 4. TRICEPS
  for (const s of [-1, 1]) {
    addMuscle(
      'triceps',
      createSculptedMesh(
        { scale: [0.044, 0.102, 0.042], pinchEnds: 0.24 },
        getMuscleMaterial('triceps')
      ),
      [s * 0.242, 0.375, -0.03],
      [0.04, 0, s * -0.16]
    );
  }

  // 5. FOREARMS
  for (const s of [-1, 1]) {
    addMuscle(
      'forearms',
      createSculptedMesh(
        { scale: [0.044, 0.106, 0.042], taperY: -0.32, pinchEnds: 0.18 },
        getMuscleMaterial('forearms')
      ),
      [s * 0.282, 0.155, 0.022],
      [-0.22, 0, s * -0.12]
    );
  }

  // 6. ABS (6-pack Rectus Abdominis)
  const abRows = [0.335, 0.268, 0.202, 0.138];
  abRows.forEach((yPos, idx) => {
    for (const s of [-1, 1]) {
      const w = idx === 3 ? 0.036 : 0.042;
      addMuscle(
        'abs',
        createSculptedMesh(
          { scale: [w, 0.032, 0.028], flattenZ: 0.8 },
          getMuscleMaterial('abs'),
          18,
          14
        ),
        [s * 0.038, yPos, 0.096 - idx * 0.004],
        [0.08, s * 0.12, 0]
      );
    }
  });

  // 7. OBLIQUES
  for (const s of [-1, 1]) {
    addMuscle(
      'obliques',
      createSculptedMesh(
        { scale: [0.044, 0.115, 0.056], taperY: 0.12, curveX: s * -0.12 },
        getMuscleMaterial('obliques')
      ),
      [s * 0.114, 0.23, 0.032],
      [0.05, s * 0.45, s * 0.08]
    );
  }

  // 8. TRAPS (Upper & Mid Trapezius)
  for (const s of [-1, 1]) {
    addMuscle(
      'traps',
      createSculptedMesh(
        { scale: [0.072, 0.108, 0.044], taperY: 0.35 },
        getMuscleMaterial('traps')
      ),
      [s * 0.054, 0.535, -0.068],
      [-0.22, s * -0.25, s * 0.22]
    );
  }

  // 9. LATS & UPPER BACK
  for (const s of [-1, 1]) {
    addMuscle(
      'lats',
      createSculptedMesh(
        { scale: [0.088, 0.135, 0.048], taperY: -0.32, curveZ: -0.12 },
        getMuscleMaterial('lats')
      ),
      [s * 0.092, 0.365, -0.078],
      [0.06, s * -0.32, s * -0.18]
    );
  }

  // 10. LOWER BACK (Erector Spinae)
  for (const s of [-1, 1]) {
    addMuscle(
      'lower_back',
      createSculptedMesh(
        { scale: [0.042, 0.098, 0.036], pinchEnds: 0.2 },
        getMuscleMaterial('lower_back')
      ),
      [s * 0.044, 0.175, -0.084],
      [-0.08, s * -0.12, 0]
    );
  }

  // 11. GLUTES
  for (const s of [-1, 1]) {
    addMuscle(
      'glutes',
      createSculptedMesh(
        { scale: [0.076, 0.094, 0.068], taperY: 0.1 },
        getMuscleMaterial('glutes')
      ),
      [s * 0.068, 0.005, -0.068],
      [0.1, s * -0.18, 0]
    );
  }

  // 12. QUADRICEPS
  for (const s of [-1, 1]) {
    // Rectus femoris + vastus lateralis sweep
    addMuscle(
      'quads',
      createSculptedMesh(
        { scale: [0.068, 0.185, 0.058], taperY: -0.26, pinchEnds: 0.16 },
        getMuscleMaterial('quads')
      ),
      [s * 0.108, -0.235, 0.044],
      [0.03, s * 0.14, s * 0.04]
    );
    // Vastus medialis teardrop
    addMuscle(
      'quads',
      createSculptedMesh(
        { scale: [0.038, 0.085, 0.038], taperY: 0.18 },
        getMuscleMaterial('quads')
      ),
      [s * 0.072, -0.33, 0.056],
      [0.05, 0, s * -0.08]
    );
  }

  // 13. HAMSTRINGS
  for (const s of [-1, 1]) {
    addMuscle(
      'hamstrings',
      createSculptedMesh(
        { scale: [0.062, 0.175, 0.054], taperY: -0.22, pinchEnds: 0.2 },
        getMuscleMaterial('hamstrings')
      ),
      [s * 0.098, -0.24, -0.044],
      [-0.03, 0, s * 0.04]
    );
  }

  // 14. CALVES
  for (const s of [-1, 1]) {
    addMuscle(
      'calves',
      createSculptedMesh(
        { scale: [0.05, 0.118, 0.048], taperY: -0.28, pinchEnds: 0.25 },
        getMuscleMaterial('calves')
      ),
      [s * 0.096, -0.605, -0.032],
      [-0.05, 0, s * -0.015]
    );
  }

  // --- Interaction State & Material Sync ---
  let selectedId: MuscleGroupId | null = null;
  let hoveredId: MuscleGroupId | null = null;
  let colorCoded = false;

  const syncMaterials = () => {
    (Object.keys(MUSCLE_GROUPS) as MuscleGroupId[]).forEach((id) => {
      const mat = muscleMaterials.get(id);
      if (!mat) return;
      const accent = MUSCLE_GROUPS[id].accentColor;
      const isSelected = id === selectedId;
      const isHovered = id === hoveredId;

      if (isSelected) {
        mat.color.set(accent);
        mat.emissive.set(accent);
        mat.emissiveIntensity = 0.42;
      } else if (isHovered) {
        mat.color.set(accent);
        mat.emissive.set(accent);
        mat.emissiveIntensity = 0.24;
      } else if (colorCoded) {
        mat.color.set(accent);
        mat.emissive.set(0x000000);
        mat.emissiveIntensity = 0;
      } else {
        mat.color.set(0xb7745e);
        mat.emissive.set(0x000000);
        mat.emissiveIntensity = 0;
      }
    });
  };

  // --- Raycasting (Tap/Click vs Drag Detection) ---
  const raycaster = new THREE.Raycaster();
  const pointer = new THREE.Vector2();
  let downPos: { x: number; y: number } | null = null;

  const hitTest = (clientX: number, clientY: number): MuscleGroupId | null => {
    const rect = renderer.domElement.getBoundingClientRect();
    if (!rect.width || !rect.height) return null;
    pointer.x = ((clientX - rect.left) / rect.width) * 2 - 1;
    pointer.y = -((clientY - rect.top) / rect.height) * 2 + 1;
    raycaster.setFromCamera(pointer, camera);
    const hits = raycaster.intersectObjects(muscleMeshes, false);
    if (hits.length > 0) {
      return (hits[0].object.userData.muscleId as MuscleGroupId) ?? null;
    }
    return null;
  };

  const onPointerDown = (e: PointerEvent) => {
    downPos = { x: e.clientX, y: e.clientY };
  };

  const onPointerMove = (e: PointerEvent) => {
    const hit = hitTest(e.clientX, e.clientY);
    if (hit !== hoveredId) {
      hoveredId = hit;
      renderer.domElement.style.cursor = hit ? 'pointer' : 'grab';
      syncMaterials();
      callbacks.onHoverMuscle?.(hit);
    }
  };

  const onPointerUp = (e: PointerEvent) => {
    if (!downPos) return;
    const dist = Math.hypot(e.clientX - downPos.x, e.clientY - downPos.y);
    downPos = null;
    if (dist < 7) {
      const hit = hitTest(e.clientX, e.clientY);
      if (hit) {
        selectedId = hit;
        syncMaterials();
        callbacks.onSelectMuscle(hit);
      }
    }
  };

  renderer.domElement.addEventListener('pointerdown', onPointerDown);
  renderer.domElement.addEventListener('pointermove', onPointerMove);
  renderer.domElement.addEventListener('pointerup', onPointerUp);

  // Smooth Camera Preset Transition
  let targetCamPos: THREE.Vector3 | null = null;

  const onResize = () => {
    const w = Math.max(container.clientWidth, 280);
    const h = Math.max(container.clientHeight, 320);
    camera.aspect = w / h;
    camera.updateProjectionMatrix();
    renderer.setSize(w, h);
  };
  window.addEventListener('resize', onResize);

  let rafId = 0;
  const animate = (t: number) => {
    rafId = requestAnimationFrame(animate);
    // Subtle breathing chest/posture idle life
    bodyRoot.position.y = Math.sin(t * 0.0018) * 0.004;

    if (targetCamPos) {
      camera.position.lerp(targetCamPos, 0.12);
      if (camera.position.distanceTo(targetCamPos) < 0.02) {
        camera.position.copy(targetCamPos);
        targetCamPos = null;
      }
    }

    controls.update();
    renderer.render(scene, camera);
  };
  rafId = requestAnimationFrame(animate);

  return {
    setSelectedMuscle: (id) => {
      selectedId = id;
      syncMaterials();
    },
    setCameraPreset: (preset) => {
      if (preset === 'front') {
        targetCamPos = new THREE.Vector3(0, 0.18, 2.38);
      } else if (preset === 'threeQuarter') {
        targetCamPos = new THREE.Vector3(1.15, 0.24, 2.08);
      } else {
        targetCamPos = new THREE.Vector3(0, 0.18, -2.38);
      }
    },
    setColorCoded: (enabled) => {
      colorCoded = enabled;
      syncMaterials();
    },
    dispose: () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener('resize', onResize);
      renderer.domElement.removeEventListener('pointerdown', onPointerDown);
      renderer.domElement.removeEventListener('pointermove', onPointerMove);
      renderer.domElement.removeEventListener('pointerup', onPointerUp);
      controls.dispose();
      renderer.dispose();
    },
  };
}
