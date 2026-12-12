import { MUSCLE_GROUPS, type MuscleGroupId } from '../data/exercises';

const MUSCLE_COLOR_MAP: Record<MuscleGroupId, string> = Object.fromEntries(
  (Object.keys(MUSCLE_GROUPS) as MuscleGroupId[]).map((id) => [
    id,
    MUSCLE_GROUPS[id].accentColor,
  ])
) as Record<MuscleGroupId, string>;

/**
 * Self-contained Three.js WebGL anatomy scene HTML for Android/iOS WebView.
 * Posts `{ type: 'select', id }` and `{ type: 'ready' }` / `{ type: 'error' }`
 * back to React Native.
 */
export const ANATOMY_WEBVIEW_HTML = `<!DOCTYPE html>
<html>
<head>
  <meta charset="utf-8" />
  <meta name="viewport" content="width=device-width,initial-scale=1,maximum-scale=1,user-scalable=no" />
  <style>
    html, body, #stage {
      margin: 0;
      padding: 0;
      width: 100%;
      height: 100%;
      overflow: hidden;
      background: radial-gradient(circle at 50% 35%, #162238 0%, #090d16 80%);
      touch-action: none;
    }
    canvas { display: block; width: 100%; height: 100%; }
  </style>
  <script type="importmap">
  {
    "imports": {
      "three": "https://cdn.jsdelivr.net/npm/three@0.187.0/build/three.module.js",
      "three/addons/": "https://cdn.jsdelivr.net/npm/three@0.187.0/examples/jsm/"
    }
  }
  </script>
</head>
<body>
  <div id="stage"></div>
  <script type="module">
    const post = (payload) => {
      if (window.ReactNativeWebView) {
        window.ReactNativeWebView.postMessage(JSON.stringify(payload));
      }
    };

    try {
      const THREE = await import('three');
      const { OrbitControls } = await import('three/addons/controls/OrbitControls.js');
      const MUSCLE_COLORS = ${JSON.stringify(MUSCLE_COLOR_MAP)};

      const container = document.getElementById('stage');
      const scene = new THREE.Scene();
      const camera = new THREE.PerspectiveCamera(36, container.clientWidth / container.clientHeight, 0.1, 30);
      camera.position.set(0.55, 0.24, 2.35);

      const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
      renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
      renderer.setSize(container.clientWidth, container.clientHeight);
      renderer.toneMapping = THREE.ACESFilmicToneMapping;
      renderer.toneMappingExposure = 1.12;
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

      scene.add(new THREE.HemisphereLight(0xfff5ec, 0x0f172a, 0.95));
      const key = new THREE.DirectionalLight(0xfff0e4, 2.1);
      key.position.set(2.4, 2.8, 2.6);
      scene.add(key);
      const rim = new THREE.DirectionalLight(0x38bdf8, 1.35);
      rim.position.set(-2.5, 1.9, -2.5);
      scene.add(rim);
      const fill = new THREE.DirectionalLight(0xf97316, 0.55);
      fill.position.set(-2.0, 0.4, 2.2);
      scene.add(fill);

      const baseDisc = new THREE.Mesh(
        new THREE.CylinderGeometry(0.46, 0.52, 0.05, 48),
        new THREE.MeshStandardMaterial({ color: 0x0f172a, metalness: 0.65, roughness: 0.35 })
      );
      baseDisc.position.y = -0.91;
      scene.add(baseDisc);

      const glowRing = new THREE.Mesh(
        new THREE.TorusGeometry(0.465, 0.005, 12, 64),
        new THREE.MeshBasicMaterial({ color: 0x38bdf8, transparent: true, opacity: 0.55 })
      );
      glowRing.rotation.x = Math.PI / 2;
      glowRing.position.y = -0.884;
      scene.add(glowRing);

      const c = document.createElement('canvas');
      c.width = 256; c.height = 256;
      const ctx = c.getContext('2d');
      ctx.fillStyle = '#808080';
      ctx.fillRect(0, 0, 256, 256);
      for (let y = 0; y < 256; y += 3) {
        const shade = 114 + Math.round(Math.sin(y * 0.42) * 18);
        ctx.fillStyle = 'rgb(' + shade + ',' + shade + ',' + shade + ')';
        ctx.fillRect(0, y, 256, 2);
      }
      const bump = new THREE.CanvasTexture(c);
      bump.wrapS = bump.wrapT = THREE.RepeatWrapping;
      bump.repeat.set(3, 3);

      const skinMat = new THREE.MeshPhysicalMaterial({
        color: 0xc69378, roughness: 0.56, metalness: 0.03,
        clearcoat: 0.08, bumpMap: bump, bumpScale: 0.0025
      });

      function sculpt(opts, mat, sw = 24, sh = 18) {
        const geo = new THREE.SphereGeometry(1, sw, sh);
        const pos = geo.attributes.position;
        const [sx, sy, sz] = opts.scale;
        for (let i = 0; i < pos.count; i++) {
          let x = pos.getX(i), y = pos.getY(i), z = pos.getZ(i);
          if (opts.taperY) {
            const f = Math.max(0.25, 1 - opts.taperY * y);
            x *= f; z *= f;
          }
          if (opts.pinchEnds) {
            const ef = Math.max(0.2, 1 - opts.pinchEnds * y * y);
            x *= ef; z *= ef;
          }
          if (opts.flattenZ) z *= opts.flattenZ;
          if (opts.curveX) x += opts.curveX * y * y;
          if (opts.curveZ) z += opts.curveZ * (1 - y * y);
          pos.setXYZ(i, x * sx, y * sy, z * sz);
        }
        geo.computeVertexNormals();
        return new THREE.Mesh(geo, mat);
      }

      const bodyRoot = new THREE.Group();
      scene.add(bodyRoot);
      const addBase = (m, p, r) => {
        m.position.set(p[0], p[1], p[2]);
        if (r) m.rotation.set(r[0], r[1], r[2]);
        bodyRoot.add(m);
      };

      addBase(sculpt({ scale: [0.095, 0.118, 0.106], taperY: -0.14 }, skinMat, 28, 20), [0, 0.785, 0.008]);
      addBase(sculpt({ scale: [0.068, 0.062, 0.072], taperY: -0.25 }, skinMat, 18, 14), [0, 0.725, 0.032], [0.15, 0, 0]);
      addBase(sculpt({ scale: [0.015, 0.028, 0.022], taperY: 0.2 }, skinMat, 10, 10), [0, 0.775, 0.105], [-0.2, 0, 0]);
      addBase(sculpt({ scale: [0.056, 0.09, 0.056], taperY: 0.14 }, skinMat, 20, 14), [0, 0.635, -0.004]);
      addBase(sculpt({ scale: [0.165, 0.21, 0.112], taperY: -0.24, flattenZ: 0.94 }, skinMat, 28, 20), [0, 0.37, 0]);
      addBase(sculpt({ scale: [0.136, 0.12, 0.098], taperY: 0.12 }, skinMat, 24, 16), [0, 0.14, 0]);
      addBase(sculpt({ scale: [0.148, 0.1, 0.105], taperY: -0.08 }, skinMat, 24, 16), [0, 0.01, -0.004]);

      for (const s of [-1, 1]) {
        addBase(sculpt({ scale: [0.014, 0.03, 0.018] }, skinMat, 10, 10), [s * 0.096, 0.775, -0.005]);
        addBase(sculpt({ scale: [0.052, 0.145, 0.052], taperY: -0.15 }, skinMat, 18, 14), [s * 0.238, 0.37, -0.004], [0.04, 0, s * -0.16]);
        addBase(sculpt({ scale: [0.042, 0.138, 0.04], taperY: -0.3 }, skinMat, 18, 14), [s * 0.285, 0.13, 0.025], [-0.22, 0, s * -0.12]);
        addBase(sculpt({ scale: [0.026, 0.055, 0.036], taperY: -0.2 }, skinMat, 14, 12), [s * 0.308, -0.025, 0.056], [-0.18, 0, s * -0.08]);
        addBase(sculpt({ scale: [0.086, 0.22, 0.088], taperY: -0.28 }, skinMat, 20, 16), [s * 0.102, -0.24, 0.004], [0, 0, s * 0.04]);
        addBase(sculpt({ scale: [0.056, 0.058, 0.058] }, skinMat, 14, 12), [s * 0.095, -0.46, 0.012]);
        addBase(sculpt({ scale: [0.054, 0.205, 0.058], taperY: -0.35 }, skinMat, 18, 14), [s * 0.096, -0.66, -0.004], [0, 0, s * -0.015]);
        addBase(sculpt({ scale: [0.045, 0.034, 0.105], taperY: 0.15 }, skinMat, 16, 12), [s * 0.098, -0.862, 0.045]);
      }

      const muscleMeshes = [];
      const muscleMats = {};
      const getMat = (id) => {
        if (!muscleMats[id]) {
          muscleMats[id] = new THREE.MeshPhysicalMaterial({
            color: 0xb7745e, roughness: 0.44, metalness: 0.04,
            clearcoat: 0.16, bumpMap: bump, bumpScale: 0.009
          });
        }
        return muscleMats[id];
      };
      const addMuscle = (id, m, p, r) => {
        m.position.set(p[0], p[1], p[2]);
        if (r) m.rotation.set(r[0], r[1], r[2]);
        m.userData.muscleId = id;
        bodyRoot.add(m);
        muscleMeshes.push(m);
      };

      for (const s of [-1, 1]) {
        addMuscle('chest', sculpt({ scale: [0.088, 0.072, 0.048], taperY: 0.12, curveZ: 0.2 }, getMat('chest')), [s * 0.078, 0.455, 0.09], [0.08, s * 0.22, s * -0.1]);
        addMuscle('shoulders', sculpt({ scale: [0.068, 0.074, 0.066], taperY: -0.22, pinchEnds: 0.12 }, getMat('shoulders')), [s * 0.205, 0.5, 0.002], [0.04, 0, s * -0.25]);
        addMuscle('biceps', sculpt({ scale: [0.042, 0.095, 0.044], pinchEnds: 0.28 }, getMat('biceps')), [s * 0.236, 0.365, 0.028], [0.05, 0, s * -0.16]);
        addMuscle('triceps', sculpt({ scale: [0.044, 0.102, 0.042], pinchEnds: 0.24 }, getMat('triceps')), [s * 0.242, 0.375, -0.03], [0.04, 0, s * -0.16]);
        addMuscle('forearms', sculpt({ scale: [0.044, 0.106, 0.042], taperY: -0.32, pinchEnds: 0.18 }, getMat('forearms')), [s * 0.282, 0.155, 0.022], [-0.22, 0, s * -0.12]);
        addMuscle('obliques', sculpt({ scale: [0.044, 0.115, 0.056], taperY: 0.12, curveX: s * -0.12 }, getMat('obliques')), [s * 0.114, 0.23, 0.032], [0.05, s * 0.45, s * 0.08]);
        addMuscle('traps', sculpt({ scale: [0.072, 0.108, 0.044], taperY: 0.35 }, getMat('traps')), [s * 0.054, 0.535, -0.068], [-0.22, s * -0.25, s * 0.22]);
        addMuscle('lats', sculpt({ scale: [0.088, 0.135, 0.048], taperY: -0.32, curveZ: -0.12 }, getMat('lats')), [s * 0.092, 0.365, -0.078], [0.06, s * -0.32, s * -0.18]);
        addMuscle('lower_back', sculpt({ scale: [0.042, 0.098, 0.036], pinchEnds: 0.2 }, getMat('lower_back')), [s * 0.044, 0.175, -0.084], [-0.08, s * -0.12, 0]);
        addMuscle('glutes', sculpt({ scale: [0.076, 0.094, 0.068], taperY: 0.1 }, getMat('glutes')), [s * 0.068, 0.005, -0.068], [0.1, s * -0.18, 0]);
        addMuscle('quads', sculpt({ scale: [0.068, 0.185, 0.058], taperY: -0.26, pinchEnds: 0.16 }, getMat('quads')), [s * 0.108, -0.235, 0.044], [0.03, s * 0.14, s * 0.04]);
        addMuscle('quads', sculpt({ scale: [0.038, 0.085, 0.038], taperY: 0.18 }, getMat('quads')), [s * 0.072, -0.33, 0.056], [0.05, 0, s * -0.08]);
        addMuscle('hamstrings', sculpt({ scale: [0.062, 0.175, 0.054], taperY: -0.22, pinchEnds: 0.2 }, getMat('hamstrings')), [s * 0.098, -0.24, -0.044], [-0.03, 0, s * 0.04]);
        addMuscle('calves', sculpt({ scale: [0.05, 0.118, 0.048], taperY: -0.28, pinchEnds: 0.25 }, getMat('calves')), [s * 0.096, -0.605, -0.032], [-0.05, 0, s * -0.015]);
      }
      [0.335, 0.268, 0.202, 0.138].forEach((yPos, idx) => {
        for (const s of [-1, 1]) {
          addMuscle('abs', sculpt({ scale: [idx === 3 ? 0.036 : 0.042, 0.032, 0.028], flattenZ: 0.8 }, getMat('abs'), 16, 12), [s * 0.038, yPos, 0.096 - idx * 0.004], [0.08, s * 0.12, 0]);
        }
      });

      let selectedId = null, colorCoded = false, targetCam = null;
      const sync = () => {
        Object.keys(MUSCLE_COLORS).forEach((id) => {
          const mat = muscleMats[id];
          if (!mat) return;
          const acc = MUSCLE_COLORS[id];
          if (id === selectedId) {
            mat.color.set(acc); mat.emissive.set(acc); mat.emissiveIntensity = 0.42;
          } else if (colorCoded) {
            mat.color.set(acc); mat.emissive.set(0x000000); mat.emissiveIntensity = 0;
          } else {
            mat.color.set(0xb7745e); mat.emissive.set(0x000000); mat.emissiveIntensity = 0;
          }
        });
      };

      window.__setSelectedMuscle = (id) => { selectedId = id; sync(); };
      window.__setColorCoded = (enabled) => { colorCoded = !!enabled; sync(); };
      window.__setCameraPreset = (preset) => {
        if (preset === 'front') targetCam = new THREE.Vector3(0, 0.18, 2.38);
        else if (preset === 'threeQuarter') targetCam = new THREE.Vector3(1.15, 0.24, 2.08);
        else targetCam = new THREE.Vector3(0, 0.18, -2.38);
      };

      const raycaster = new THREE.Raycaster(), ptr = new THREE.Vector2();
      let down = null;
      renderer.domElement.addEventListener('pointerdown', (e) => { down = { x: e.clientX, y: e.clientY }; });
      renderer.domElement.addEventListener('pointerup', (e) => {
        if (!down) return;
        const d = Math.hypot(e.clientX - down.x, e.clientY - down.y);
        down = null;
        if (d < 9) {
          const rect = renderer.domElement.getBoundingClientRect();
          ptr.x = ((e.clientX - rect.left) / rect.width) * 2 - 1;
          ptr.y = -((e.clientY - rect.top) / rect.height) * 2 + 1;
          raycaster.setFromCamera(ptr, camera);
          const hits = raycaster.intersectObjects(muscleMeshes, false);
          if (hits.length > 0) {
            const id = hits[0].object.userData.muscleId;
            selectedId = id;
            sync();
            post({ type: 'select', id });
          }
        }
      });

      window.addEventListener('resize', () => {
        camera.aspect = container.clientWidth / container.clientHeight;
        camera.updateProjectionMatrix();
        renderer.setSize(container.clientWidth, container.clientHeight);
      });

      const tick = (t) => {
        requestAnimationFrame(tick);
        bodyRoot.position.y = Math.sin(t * 0.0018) * 0.004;
        if (targetCam) {
          camera.position.lerp(targetCam, 0.12);
          if (camera.position.distanceTo(targetCam) < 0.02) {
            camera.position.copy(targetCam);
            targetCam = null;
          }
        }
        controls.update();
        renderer.render(scene, camera);
      };
      requestAnimationFrame(tick);
      post({ type: 'ready' });
    } catch (err) {
      post({ type: 'error', message: String(err) });
    }
  </script>
</body>
</html>`;
