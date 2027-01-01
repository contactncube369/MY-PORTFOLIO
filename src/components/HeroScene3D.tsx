import { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js';

function detectSoftwareGl(): boolean {
  try {
    const probeCanvas = document.createElement('canvas');
    const gl = probeCanvas.getContext('webgl2') || probeCanvas.getContext('webgl');
    if (!gl) return true;
    const ext = gl.getExtension('WEBGL_debug_renderer_info');
    const param = ext ? ext.UNMASKED_RENDERER_WEBGL : gl.RENDERER;
    const gpu = String(gl.getParameter(param) ?? '');
    gl.getExtension('WEBGL_lose_context')?.loseContext();
    return /SwiftShader|llvmpipe|softpipe|Software|Basic Render/i.test(gpu);
  } catch {
    return true;
  }
}

function createGlowPointTexture(): THREE.CanvasTexture {
  const size = 64;
  const canvas = document.createElement('canvas');
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext('2d');
  if (ctx) {
    const half = size / 2;
    const grad = ctx.createRadialGradient(half, half, 0, half, half, half);
    grad.addColorStop(0, 'rgba(255, 255, 255, 1)');
    grad.addColorStop(0.28, 'rgba(255, 232, 245, 0.85)');
    grad.addColorStop(0.62, 'rgba(255, 179, 71, 0.25)');
    grad.addColorStop(1, 'rgba(0, 0, 0, 0)');
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, size, size);
  }
  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  return texture;
}

function seededRandom(seed: number): () => number {
  let s = seed % 2147483647;
  if (s <= 0) s += 2147483646;
  return () => {
    s = (s * 16807) % 2147483647;
    return (s - 1) / 2147483646;
  };
}

// Reusable scratch vectors allocated outside the render loop (zero GC in loop)
const _dummy = new THREE.Object3D();
const _tempColor = new THREE.Color();

export function HeroScene3D() {
  const mountRef = useRef<HTMLDivElement>(null);
  const [fallbackActive, setFallbackActive] = useState(false);

  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;

    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const isSoftwareGl = detectSoftwareGl();

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({
        antialias: !isSoftwareGl,
        alpha: true,
        powerPreference: 'high-performance',
      });
    } catch {
      setFallbackActive(true);
      return;
    }

    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.15;
    renderer.setPixelRatio(isSoftwareGl ? 1 : Math.min(window.devicePixelRatio, 2));
    renderer.setClearColor(0x09080c, 0);

    const width = container.clientWidth || window.innerWidth;
    const height = container.clientHeight || window.innerHeight;
    renderer.setSize(width, height);
    renderer.domElement.style.display = 'block';
    renderer.domElement.style.width = '100%';
    renderer.domElement.style.height = '100%';
    renderer.domElement.setAttribute('aria-hidden', 'true');
    container.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    scene.fog = new THREE.FogExp2(0x09080c, 0.06);

    const pmremGenerator = new THREE.PMREMGenerator(renderer);
    const roomEnv = new RoomEnvironment();
    const envTarget = pmremGenerator.fromScene(roomEnv, 0.04);
    scene.environment = envTarget.texture;
    roomEnv.dispose();
    pmremGenerator.dispose();

    const camera = new THREE.PerspectiveCamera(42, width / height, 0.1, 60);
    const baseCameraZ = width < 768 ? 10.6 : 8.4;
    camera.position.set(0, 0.2, baseCameraZ);

    // Warm/cool prismatic lighting rig
    const hemiLight = new THREE.HemisphereLight(0xffd6e0, 0x2a183b, 0.9);
    scene.add(hemiLight);

    const keyLight = new THREE.DirectionalLight(0xfff1dc, 2.2);
    keyLight.position.set(6, 5, 6);
    scene.add(keyLight);

    const coralRim = new THREE.PointLight(0xff5e7e, 22, 22, 1.8);
    coralRim.position.set(-4.6, 2.6, 3);
    scene.add(coralRim);

    const mintRim = new THREE.PointLight(0x34d399, 20, 22, 1.8);
    mintRim.position.set(4.6, 1.8, 2.4);
    scene.add(mintRim);

    const violetRim = new THREE.PointLight(0xa855f7, 24, 22, 1.8);
    violetRim.position.set(3.5, -2.5, 2.2);
    scene.add(violetRim);

    // Disposables tracker
    const geometries: THREE.BufferGeometry[] = [];
    const materials: THREE.Material[] = [];
    const textures: THREE.Texture[] = [];

    const coreGroup = new THREE.Group();
    coreGroup.position.set(width >= 1024 ? 2.38 : 0, width >= 1024 ? 0.08 : 1.72, 0);
    scene.add(coreGroup);

    // 1. Primary silhouette: Faceted dark plum-obsidian icosahedron core
    const innerGeo = new THREE.IcosahedronGeometry(1.42, 1);
    const innerMat = new THREE.MeshPhysicalMaterial({
      color: 0x191224,
      metalness: 0.9,
      roughness: 0.24,
      clearcoat: 1.0,
      clearcoatRoughness: 0.14,
      flatShading: true,
      envMapIntensity: 1.15,
    });
    geometries.push(innerGeo);
    materials.push(innerMat);
    const innerCore = new THREE.Mesh(innerGeo, innerMat);
    coreGroup.add(innerCore);

    // 2. Glowing inner plasma octahedron heart
    const heartGeo = new THREE.OctahedronGeometry(0.72, 0);
    const heartMat = new THREE.MeshStandardMaterial({
      color: 0xffb347,
      emissive: 0xff5e7e,
      emissiveIntensity: 1.35,
      roughness: 0.2,
      metalness: 0.5,
      wireframe: true,
      transparent: true,
      opacity: 0.72,
    });
    geometries.push(heartGeo);
    materials.push(heartMat);
    const heartMesh = new THREE.Mesh(heartGeo, heartMat);
    coreGroup.add(heartMesh);

    // 3. Outer geodesic wireframe lattice (neural manifold shell)
    const shellGeo = new THREE.IcosahedronGeometry(2.15, 1);
    const shellEdgesGeo = new THREE.EdgesGeometry(shellGeo);
    const shellLinesMat = new THREE.LineBasicMaterial({
      color: 0xf472b6,
      transparent: true,
      opacity: 0.24,
    });
    geometries.push(shellGeo, shellEdgesGeo);
    materials.push(shellLinesMat);
    const shellLines = new THREE.LineSegments(shellEdgesGeo, shellLinesMat);
    coreGroup.add(shellLines);

    // 4. Precision orbital gyro rings in prismatic rainbow hues
    const ringConfigs = [
      { radius: 2.32, tube: 0.016, color: 0xff5e7e, emissive: 0xf43f5e, rx: 1.18, ry: 0.42, opacity: 0.58 },
      { radius: 2.68, tube: 0.013, color: 0x34d399, emissive: 0x10b981, rx: -0.78, ry: 0.96, opacity: 0.5 },
      { radius: 2.98, tube: 0.01, color: 0xffb347, emissive: 0xa855f7, rx: 0.42, ry: -1.1, opacity: 0.34 },
    ];
    const rings: THREE.Mesh[] = [];
    ringConfigs.forEach((cfg) => {
      const rGeo = new THREE.TorusGeometry(cfg.radius, cfg.tube, 12, 96);
      const rMat = new THREE.MeshStandardMaterial({
        color: cfg.color,
        emissive: cfg.emissive,
        emissiveIntensity: 0.65,
        metalness: 0.85,
        roughness: 0.3,
        transparent: true,
        opacity: cfg.opacity,
      });
      geometries.push(rGeo);
      materials.push(rMat);
      const ring = new THREE.Mesh(rGeo, rMat);
      ring.rotation.set(cfg.rx, cfg.ry, 0);
      coreGroup.add(ring);
      rings.push(ring);
    });

    // 5. Neural nodes distributed around a spherical shell in rainbow spectrum
    const rand = seededRandom(36927);
    const nodeCount = 54;
    const nodePositions: THREE.Vector3[] = [];
    const nodeGeo = new THREE.IcosahedronGeometry(0.058, 1);
    const nodeMat = new THREE.MeshStandardMaterial({
      color: 0xffffff,
      roughness: 0.25,
      metalness: 0.4,
      emissive: 0x3b1d45,
      emissiveIntensity: 0.85,
    });
    geometries.push(nodeGeo);
    materials.push(nodeMat);

    const nodesMesh = new THREE.InstancedMesh(nodeGeo, nodeMat, nodeCount);
    const palette = [0xff5e7e, 0xffb347, 0x34d399, 0x38bdf8, 0xa855f7];
    for (let i = 0; i < nodeCount; i++) {
      const phi = Math.acos(1 - (2 * (i + 0.5)) / nodeCount);
      const theta = Math.PI * (1 + Math.sqrt(5)) * i;
      const radius = 2.15 + (rand() - 0.5) * 0.62;
      const pos = new THREE.Vector3(
        radius * Math.sin(phi) * Math.cos(theta),
        radius * Math.cos(phi),
        radius * Math.sin(phi) * Math.sin(theta),
      );
      nodePositions.push(pos);

      _dummy.position.copy(pos);
      const scale = 0.72 + rand() * 0.85;
      _dummy.scale.setScalar(scale);
      _dummy.updateMatrix();
      nodesMesh.setMatrixAt(i, _dummy.matrix);

      _tempColor.setHex(palette[i % palette.length]);
      nodesMesh.setColorAt(i, _tempColor);
    }
    nodesMesh.instanceMatrix.needsUpdate = true;
    if (nodesMesh.instanceColor) nodesMesh.instanceColor.needsUpdate = true;
    nodesMesh.computeBoundingSphere();
    coreGroup.add(nodesMesh);

    // 6. Synaptic edges linking nearby neural nodes in rainbow blends
    const synPositions: number[] = [];
    const synColors: number[] = [];
    const synPalette = palette.map((hex) => new THREE.Color(hex));
    for (let i = 0; i < nodeCount; i++) {
      for (let j = i + 1; j < nodeCount; j++) {
        const dist = nodePositions[i].distanceTo(nodePositions[j]);
        if (dist < 1.38) {
          synPositions.push(
            nodePositions[i].x,
            nodePositions[i].y,
            nodePositions[i].z,
            nodePositions[j].x,
            nodePositions[j].y,
            nodePositions[j].z,
          );
          const cA = synPalette[i % synPalette.length];
          const cB = synPalette[j % synPalette.length];
          synColors.push(cA.r, cA.g, cA.b, cB.r, cB.g, cB.b);
        }
      }
    }
    const synGeo = new THREE.BufferGeometry();
    synGeo.setAttribute('position', new THREE.Float32BufferAttribute(synPositions, 3));
    synGeo.setAttribute('color', new THREE.Float32BufferAttribute(synColors, 3));
    const synMat = new THREE.LineBasicMaterial({
      vertexColors: true,
      transparent: true,
      opacity: 0.3,
      blending: THREE.AdditiveBlending,
    });
    geometries.push(synGeo);
    materials.push(synMat);
    const synapses = new THREE.LineSegments(synGeo, synMat);
    coreGroup.add(synapses);

    // 7. Ambient orbiting rainbow particle field across hero depth
    const particleCount = 260;
    const pPositions = new Float32Array(particleCount * 3);
    const pColors = new Float32Array(particleCount * 3);
    for (let i = 0; i < particleCount; i++) {
      const spreadX = (rand() - 0.5) * 18;
      const spreadY = (rand() - 0.5) * 11;
      const spreadZ = (rand() - 0.5) * 11 - 1.5;
      pPositions[i * 3] = spreadX;
      pPositions[i * 3 + 1] = spreadY;
      pPositions[i * 3 + 2] = spreadZ;

      _tempColor.setHex(palette[Math.floor(rand() * palette.length)]);
      pColors[i * 3] = _tempColor.r;
      pColors[i * 3 + 1] = _tempColor.g;
      pColors[i * 3 + 2] = _tempColor.b;
    }
    const pGeo = new THREE.BufferGeometry();
    pGeo.setAttribute('position', new THREE.BufferAttribute(pPositions, 3));
    pGeo.setAttribute('color', new THREE.BufferAttribute(pColors, 3));
    const pTex = createGlowPointTexture();
    const pMat = new THREE.PointsMaterial({
      size: 0.16,
      map: pTex,
      vertexColors: true,
      transparent: true,
      opacity: 0.72,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
    });
    geometries.push(pGeo);
    materials.push(pMat);
    textures.push(pTex);
    const particles = new THREE.Points(pGeo, pMat);
    scene.add(particles);

    if (!isSoftwareGl) {
      renderer.compile(scene, camera);
    }

    // Pointer parallax & scroll depth state
    const state = {
      targetMouseX: 0,
      targetMouseY: 0,
      mouseX: 0,
      mouseY: 0,
      scrollProgress: 0,
      disposed: false,
      inView: true,
    };

    const onPointerMove = (e: PointerEvent) => {
      const nx = (e.clientX / window.innerWidth) * 2 - 1;
      const ny = (e.clientY / window.innerHeight) * 2 - 1;
      state.targetMouseX = Math.max(-1, Math.min(1, nx));
      state.targetMouseY = Math.max(-1, Math.min(1, ny));
    };

    const onScroll = () => {
      const vh = window.innerHeight || 900;
      state.scrollProgress = Math.max(0, Math.min(1.4, window.scrollY / vh));
    };

    const onResize = () => {
      const w = container.clientWidth || window.innerWidth;
      const h = container.clientHeight || window.innerHeight;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
      const nextZ = w < 768 ? 10.6 : 8.4;
      camera.position.z = nextZ + state.scrollProgress * 2.1;
      coreGroup.position.x = w >= 1024 ? 2.38 : 0;
      coreGroup.position.y = w >= 1024 ? 0.08 : 1.72;
    };

    const observer = new IntersectionObserver(
      (entries) => {
        state.inView = entries[0]?.isIntersecting ?? true;
      },
      { threshold: 0.01 },
    );
    observer.observe(container);

    window.addEventListener('pointermove', onPointerMove, { passive: true });
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onResize, { passive: true });

    let frameId = 0;
    let lastTime = performance.now();
    let elapsed = 0;

    function afterDraw(cb: () => void) {
      const gl = renderer.getContext() as WebGL2RenderingContext;
      if (typeof gl.fenceSync === 'function') {
        const sync = gl.fenceSync(gl.SYNC_GPU_COMMANDS_COMPLETE, 0);
        gl.flush();
        const poll = () => {
          if (state.disposed) {
            if (sync) gl.deleteSync(sync);
            return;
          }
          const status = sync && gl.getSyncParameter(sync, gl.SYNC_STATUS);
          if (status === gl.UNSIGNALED) {
            frameId = window.setTimeout(poll, 6);
          } else {
            if (sync) gl.deleteSync(sync);
            frameId = window.setTimeout(cb, 80);
          }
        };
        frameId = window.setTimeout(poll, 6);
      } else {
        frameId = window.setTimeout(cb, 90);
      }
    }

    const renderFrame = (now: number) => {
      if (state.disposed) return;

      const dt = Math.min(0.05, Math.max(0.001, (now - lastTime) / 1000));
      lastTime = now;

      if (!prefersReducedMotion) {
        elapsed += dt;
      }

      // Smooth exponential damping toward pointer parallax
      state.mouseX = THREE.MathUtils.damp(state.mouseX, state.targetMouseX, 3.2, dt);
      state.mouseY = THREE.MathUtils.damp(state.mouseY, state.targetMouseY, 3.2, dt);

      const baseX = (container.clientWidth || window.innerWidth) >= 1024 ? 2.38 : 0;
      const baseY = (container.clientWidth || window.innerWidth) >= 1024 ? 0.08 : 1.72;
      const baseZ = (container.clientWidth || window.innerWidth) < 768 ? 10.6 : 8.4;

      coreGroup.position.x = baseX + state.mouseX * 0.45;
      coreGroup.position.y =
        baseY - state.mouseY * 0.35 + Math.sin(elapsed * 0.9) * 0.14 - state.scrollProgress * 0.8;
      coreGroup.rotation.y = elapsed * 0.14 + state.mouseX * 0.28;
      coreGroup.rotation.x = Math.sin(elapsed * 0.32) * 0.12 + state.mouseY * 0.22;

      innerCore.rotation.y = -elapsed * 0.24;
      innerCore.rotation.z = elapsed * 0.11;
      heartMesh.rotation.x = elapsed * 0.65;
      heartMesh.rotation.y = -elapsed * 0.48;
      const pulse = 1 + Math.sin(elapsed * 2.1) * 0.06;
      heartMesh.scale.setScalar(pulse);

      rings[0].rotation.z = elapsed * 0.26;
      rings[1].rotation.z = -elapsed * 0.18;
      rings[2].rotation.y = elapsed * 0.12;

      particles.rotation.y = elapsed * 0.025 + state.mouseX * 0.06;
      particles.rotation.x = state.mouseY * 0.04;

      camera.position.z = THREE.MathUtils.damp(
        camera.position.z,
        baseZ + state.scrollProgress * 2.2,
        4.0,
        dt,
      );

      if (state.inView) {
        renderer.render(scene, camera);
      }

      if (prefersReducedMotion) return;

      if (isSoftwareGl) {
        afterDraw(() => {
          if (!state.disposed) renderFrame(performance.now());
        });
      } else {
        frameId = requestAnimationFrame(renderFrame);
      }
    };

    renderFrame(performance.now());

    return () => {
      state.disposed = true;
      cancelAnimationFrame(frameId);
      window.clearTimeout(frameId);
      observer.disconnect();
      window.removeEventListener('pointermove', onPointerMove);
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onResize);

      geometries.forEach((g) => g.dispose());
      materials.forEach((m) => m.dispose());
      textures.forEach((t) => t.dispose());
      envTarget.dispose();
      renderer.dispose();
      if (renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement);
      }
    };
  }, []);

  if (fallbackActive) {
    return (
      <div
        className="pointer-events-none absolute inset-0 overflow-hidden"
        aria-hidden="true"
        data-testid="hero-3d-fallback"
      >
        <div
          className="absolute right-[10%] top-[18%] h-[420px] w-[420px] rounded-full opacity-40 blur-3xl"
          style={{
            background:
              'radial-gradient(circle at 30% 30%, rgba(255,94,126,0.35), rgba(255,179,71,0.28) 38%, rgba(52,211,153,0.22) 66%, rgba(168,85,247,0.28) 85%, transparent 100%)',
          }}
        />
      </div>
    );
  }

  return (
    <div
      ref={mountRef}
      data-testid="hero-3d-canvas-container"
      className="pointer-events-none absolute inset-0 z-0 h-full w-full overflow-hidden"
      aria-hidden="true"
    />
  );
}
