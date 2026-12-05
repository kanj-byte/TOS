import React, { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import { OrbitControls } from 'three/examples/jsm/controls/OrbitControls.js';
import { RectAreaLightUniformsLib } from 'three/examples/jsm/lights/RectAreaLightUniformsLib.js';
import { RotateCcw, Layers, ArrowUpRight, Sun } from 'lucide-react';
import {
  MAKING_FLOOR_STATIONS,
  MATERIAL_SPECIMENS,
  type MakingStation,
  type MaterialSpecimen,
} from '../data/studioData';
import {
  isSoftwareWebGL,
  createStudioRenderer,
  applyStudioEnvironment,
  scheduleAfterDraw,
  createTravertineTexture,
  createConcreteTexture,
  createStoneBumpTexture,
  createWalnutWoodTexture,
  createWovenTextileTexture,
  createClayTexture,
  createPaperTexture,
  createContactShadowTexture,
} from '../utils/webgl';

/**
 * Generates an engraved architectural brass degree dial texture for the studio turntable plinth.
 */
function createTurntableDialTexture(maxAnisotropy = 4): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 512;
  canvas.height = 512;
  const ctx = canvas.getContext('2d')!;
  ctx.clearRect(0, 0, 512, 512);

  ctx.strokeStyle = 'rgba(204, 167, 94, 0.55)';
  ctx.lineWidth = 1.5;
  ctx.beginPath();
  ctx.arc(256, 256, 232, 0, Math.PI * 2);
  ctx.stroke();

  ctx.strokeStyle = 'rgba(204, 167, 94, 0.25)';
  ctx.lineWidth = 1;
  ctx.beginPath();
  ctx.arc(256, 256, 212, 0, Math.PI * 2);
  ctx.stroke();

  for (let i = 0; i < 72; i++) {
    const a = (i / 72) * Math.PI * 2;
    const major = i % 6 === 0;
    const r1 = major ? 214 : 222;
    const r2 = 232;
    ctx.strokeStyle = major ? 'rgba(204, 167, 94, 0.78)' : 'rgba(204, 167, 94, 0.32)';
    ctx.lineWidth = major ? 2 : 1;
    ctx.beginPath();
    ctx.moveTo(256 + Math.cos(a) * r1, 256 + Math.sin(a) * r1);
    ctx.lineTo(256 + Math.cos(a) * r2, 256 + Math.sin(a) * r2);
    ctx.stroke();
  }

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = Math.min(maxAnisotropy, 8);
  tex.needsUpdate = true;
  return tex;
}

// ============================================================================
// 1. THE MAKING FLOOR & EXPLORE THE SPACE (Photorealistic Architectural 3D Floor)
// ============================================================================
interface MakingFloorProps {
  onBookStation: (stationName: string) => void;
}

export const MakingFloor3D: React.FC<MakingFloorProps> = ({ onBookStation }) => {
  const mountRef = useRef<HTMLDivElement>(null);
  const [selectedStation, setSelectedStation] = useState<MakingStation>(MAKING_FLOOR_STATIONS[0]);
  const selectedIdRef = useRef<string>(MAKING_FLOOR_STATIONS[0].id);
  const focusStationRef = useRef<(station: MakingStation | null) => void>(() => {});

  const handleSelectStation = (station: MakingStation) => {
    setSelectedStation(station);
    selectedIdRef.current = station.id;
    focusStationRef.current(station);
  };

  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;

    const softwareGl = isSoftwareWebGL();
    let renderer: THREE.WebGLRenderer;
    try {
      renderer = createStudioRenderer(container, softwareGl);
    } catch {
      return;
    }

    container.innerHTML = '';
    container.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    scene.background = new THREE.Color('#161412');
    scene.fog = new THREE.FogExp2('#161412', 0.022);
    const envTex = applyStudioEnvironment(renderer, scene);
    const maxAniso = renderer.capabilities.getMaxAnisotropy();

    const camera = new THREE.PerspectiveCamera(
      40,
      (container.clientWidth || 800) / (container.clientHeight || 520),
      0.1,
      120
    );
    camera.position.set(10.8, 8.6, 11.8);

    const controls = new OrbitControls(camera, renderer.domElement);
    controls.target.set(0, 0.85, 0);
    controls.enableDamping = !softwareGl;
    controls.dampingFactor = 0.06;
    controls.maxPolarAngle = Math.PI / 2.15;
    controls.minDistance = 4.2;
    controls.maxDistance = 23;
    controls.update();

    // Studio Lighting + Overhead Softbox on GPU
    const hemi = new THREE.HemisphereLight('#DCE5F2', '#3B3026', 0.78);
    scene.add(hemi);
    const key = new THREE.DirectionalLight('#FFE4BD', 2.25);
    key.position.set(10, 17, 10);
    if (!softwareGl) {
      key.castShadow = true;
      key.shadow.mapSize.set(1024, 1024);
      key.shadow.camera.left = -12;
      key.shadow.camera.right = 12;
      key.shadow.camera.top = 12;
      key.shadow.camera.bottom = -12;
      key.shadow.bias = -0.0005;
      key.shadow.normalBias = 0.02;

      RectAreaLightUniformsLib.init();
      const skySoftbox = new THREE.RectAreaLight('#FFF1DA', 2.6, 12, 6);
      skySoftbox.position.set(0, 6.2, -1);
      skySoftbox.lookAt(0, 0, -1);
      scene.add(skySoftbox);
    }
    scene.add(key);

    // Bump-Mapped Architectural Textures & Calibrated PBR Materials
    const texConcrete = createConcreteTexture(maxAniso, 4);
    const texStoneBump = createStoneBumpTexture(maxAniso, 5);
    const texWalnut = createWalnutWoodTexture(maxAniso, 1);
    const texIndigo = createWovenTextileTexture(maxAniso, '#1E3A5F', '#D9CBB5', 3);
    const texShadow = createContactShadowTexture();

    const matFloor = new THREE.MeshStandardMaterial({
      map: texConcrete,
      bumpMap: texStoneBump,
      bumpScale: 0.025,
      color: '#ABA49A',
      roughness: 0.62,
      metalness: 0.06,
    });
    const matWalnut = new THREE.MeshStandardMaterial({
      map: texWalnut,
      color: '#88603E',
      roughness: 0.4,
      metalness: 0.05,
    });
    const matBrass = new THREE.MeshPhysicalMaterial({
      color: '#CCA75E',
      metalness: 0.94,
      roughness: 0.18,
      anisotropy: 0.8,
      clearcoat: 0.25,
    });
    const matSteel = new THREE.MeshStandardMaterial({
      color: '#252422',
      metalness: 0.84,
      roughness: 0.3,
    });
    const matStone = new THREE.MeshStandardMaterial({
      color: '#DDD5C8',
      bumpMap: texStoneBump,
      bumpScale: 0.015,
      roughness: 0.58,
    });
    const matClay = new THREE.MeshStandardMaterial({ color: '#AD5E40', roughness: 0.78 });
    const matIndigo = new THREE.MeshPhysicalMaterial({
      map: texIndigo,
      roughness: 0.85,
      sheen: 0.75,
      side: THREE.DoubleSide,
    });
    const matLeaf = new THREE.MeshStandardMaterial({ color: '#376E4E', roughness: 0.62 });
    const matGlow = new THREE.MeshBasicMaterial({ color: '#FFE4B2' });
    const matShadow = new THREE.MeshBasicMaterial({
      map: texShadow,
      transparent: true,
      depthWrite: false,
      opacity: 0.48,
    });

    // Honed Concrete Architectural Studio Slab + Bevelled Brass Perimeter Trim
    const floor = new THREE.Mesh(new THREE.BoxGeometry(15.6, 0.34, 11.6), matFloor);
    floor.position.y = -0.17;
    floor.receiveShadow = true;
    scene.add(floor);

    const floorTrim = new THREE.Mesh(new THREE.BoxGeometry(15.72, 0.06, 11.72), matBrass);
    floorTrim.position.y = -0.32;
    scene.add(floorTrim);

    // Subtle North Clerestory Wall Backdrop + Timber Columns + Overhead Studio Pendants
    const backWall = new THREE.Mesh(new THREE.BoxGeometry(15.6, 4.8, 0.28), matFloor);
    backWall.position.set(0, 2.4, -5.65);
    backWall.receiveShadow = true;
    scene.add(backWall);

    const clerestoryGlass = new THREE.Mesh(
      new THREE.PlaneGeometry(13.6, 1.45),
      new THREE.MeshBasicMaterial({ color: '#F5E7CF', transparent: true, opacity: 0.22 })
    );
    clerestoryGlass.position.set(0, 3.65, -5.49);
    scene.add(clerestoryGlass);

    [
      [-7.2, -5.2], [0, -5.2], [7.2, -5.2],
      [-7.2, 5.2], [7.2, 5.2],
    ].forEach(([cx, cz]) => {
      const col = new THREE.Mesh(new THREE.BoxGeometry(0.32, 4.8, 0.32), matWalnut);
      col.position.set(cx, 2.4, cz);
      col.castShadow = true;
      scene.add(col);
    });

    const hitTargets: THREE.Mesh[] = [];
    const ringMarkers = new Map<string, THREE.Mesh>();

    MAKING_FLOOR_STATIONS.forEach((st) => {
      const g = new THREE.Group();
      g.position.set(...st.position);
      scene.add(g);

      // Soft radial contact shadow grounded under each bay
      const sh = new THREE.Mesh(new THREE.PlaneGeometry(3.2, 2.5), matShadow);
      sh.rotation.x = -Math.PI / 2;
      sh.position.y = 0.012;
      g.add(sh);

      // Suspended studio pendant lamp directly above each bay
      const rod = new THREE.Mesh(new THREE.CylinderGeometry(0.014, 0.014, 1.35, 6), matSteel);
      rod.position.set(0, 4.1, 0);
      const shade = new THREE.Mesh(new THREE.ConeGeometry(0.24, 0.2, 16, 1, true), matSteel);
      shade.position.set(0, 3.4, 0);
      const bulb = new THREE.Mesh(new THREE.SphereGeometry(0.05, 8, 8), matGlow);
      bulb.position.set(0, 3.32, 0);
      g.add(rod, shade, bulb);

      const ring = new THREE.Mesh(
        new THREE.RingGeometry(1.42, 1.52, 48),
        new THREE.MeshBasicMaterial({
          color: st.color,
          side: THREE.DoubleSide,
          transparent: true,
          opacity: st.id === selectedIdRef.current ? 0.95 : 0.25,
        })
      );
      ring.rotation.x = -Math.PI / 2;
      ring.position.y = 0.024;
      g.add(ring);
      ringMarkers.set(st.id, ring);

      if (st.id === 'cnc') {
        const bed = new THREE.Mesh(new THREE.BoxGeometry(2.45, 0.74, 1.8), matSteel);
        bed.position.y = 0.37;
        bed.castShadow = true;
        const deck = new THREE.Mesh(new THREE.BoxGeometry(2.2, 0.06, 1.55), matStone);
        deck.position.y = 0.77;
        const gantryL = new THREE.Mesh(new THREE.BoxGeometry(0.2, 1.55, 0.24), matBrass);
        gantryL.position.set(-0.92, 1.2, 0);
        const gantryR = new THREE.Mesh(new THREE.BoxGeometry(0.2, 1.55, 0.24), matBrass);
        gantryR.position.set(0.92, 1.2, 0);
        const bridge = new THREE.Mesh(new THREE.BoxGeometry(2.15, 0.22, 0.26), matSteel);
        bridge.position.set(0, 1.86, 0);
        const spindle = new THREE.Mesh(new THREE.CylinderGeometry(0.11, 0.055, 0.68, 16), matBrass);
        spindle.position.set(0.1, 1.44, 0);
        const vessel = new THREE.Mesh(new THREE.CylinderGeometry(0.24, 0.28, 0.42, 24), matBrass);
        vessel.position.set(0.1, 1.0, 0);
        g.add(bed, deck, gantryL, gantryR, bridge, spindle, vessel);
      } else if (st.id === 'print') {
        const plinth = new THREE.Mesh(new THREE.BoxGeometry(2.25, 0.78, 1.5), matStone);
        plinth.position.y = 0.39;
        plinth.castShadow = true;
        [-0.62, 0.62].forEach((ox, k) => {
          const frame = new THREE.Mesh(new THREE.CylinderGeometry(0.36, 0.36, 1.24, 6, 1, true), matSteel);
          frame.position.set(ox, 1.4, 0);
          const vessel = new THREE.Mesh(
            new THREE.CylinderGeometry(0.14, 0.22, 0.58, 20),
            k === 0 ? matClay : matBrass
          );
          vessel.position.set(ox, 1.08, 0);
          g.add(frame, vessel);
        });
        g.add(plinth);
      } else if (st.id === 'laser') {
        const body = new THREE.Mesh(new THREE.BoxGeometry(2.5, 0.84, 1.7), matSteel);
        body.position.y = 0.42;
        body.castShadow = true;
        const deck = new THREE.Mesh(new THREE.BoxGeometry(2.2, 0.06, 1.4), matWalnut);
        deck.position.y = 0.87;
        const gantry = new THREE.Mesh(new THREE.BoxGeometry(2.24, 0.08, 0.08), matBrass);
        gantry.position.set(0, 1.08, 0.12);
        const laserDot = new THREE.Mesh(
          new THREE.CylinderGeometry(0.012, 0.012, 0.22, 8),
          new THREE.MeshBasicMaterial({ color: '#FF9F43' })
        );
        laserDot.position.set(0.3, 0.98, 0.12);
        const hood = new THREE.Mesh(new THREE.BoxGeometry(2.3, 0.38, 1.4), matBrass);
        hood.position.set(0, 1.38, -0.22);
        hood.rotation.x = -0.32;
        g.add(body, deck, gantry, laserDot, hood);
      } else if (st.id === 'sculpt') {
        const bench = new THREE.Mesh(new THREE.BoxGeometry(2.35, 0.85, 1.5), matWalnut);
        bench.position.y = 0.425;
        bench.castShadow = true;
        const bustBase = new THREE.Mesh(new THREE.BoxGeometry(0.66, 0.14, 0.66), matStone);
        bustBase.position.set(-0.42, 0.92, 0);
        const sculptA = new THREE.Mesh(new THREE.TorusKnotGeometry(0.27, 0.085, 56, 10), matStone);
        sculptA.position.set(-0.42, 1.35, 0);
        const sculptB = new THREE.Mesh(new THREE.CylinderGeometry(0.19, 0.27, 0.56, 20), matClay);
        sculptB.position.set(0.55, 1.13, 0.15);
        g.add(bench, bustBase, sculptA, sculptB);
      } else if (st.id === 'loom') {
        const postL = new THREE.Mesh(new THREE.BoxGeometry(0.14, 2.25, 0.14), matWalnut);
        postL.position.set(-1.05, 1.12, -0.35);
        const postR = new THREE.Mesh(new THREE.BoxGeometry(0.14, 2.25, 0.14), matWalnut);
        postR.position.set(1.05, 1.12, -0.35);
        const bar = new THREE.Mesh(new THREE.BoxGeometry(2.32, 0.12, 0.16), matWalnut);
        bar.position.set(0, 2.2, -0.35);
        const cloth = new THREE.Mesh(new THREE.PlaneGeometry(1.78, 1.72), matIndigo);
        cloth.position.set(0, 1.3, -0.32);
        const table = new THREE.Mesh(new THREE.BoxGeometry(1.92, 0.74, 0.95), matWalnut);
        table.position.set(0, 0.37, 0.55);
        g.add(postL, postR, bar, cloth, table);
      } else {
        const planter = new THREE.Mesh(new THREE.BoxGeometry(2.25, 0.68, 1.62), matStone);
        planter.position.y = 0.34;
        planter.castShadow = true;
        const arch = new THREE.Mesh(new THREE.TorusGeometry(1.26, 0.055, 8, 28, Math.PI), matSteel);
        arch.position.set(0, 0.68, 0);
        g.add(planter, arch);
        [
          [-0.55, 1.15, 0.1],
          [0.05, 1.5, -0.15],
          [0.58, 1.12, 0.2],
          [-0.1, 1.05, 0.35],
          [0.28, 1.24, -0.25],
        ].forEach(([fx, fy, fz]) => {
          const foliage = new THREE.Mesh(new THREE.DodecahedronGeometry(0.35, 1), matLeaf);
          foliage.position.set(fx, fy, fz);
          foliage.scale.set(1.15, 0.82, 1.0);
          g.add(foliage);
        });
      }

      const hitBox = new THREE.Mesh(
        new THREE.BoxGeometry(2.6, 2.3, 2.1),
        new THREE.MeshBasicMaterial({ visible: false })
      );
      hitBox.position.y = 1.15;
      hitBox.userData.stationId = st.id;
      hitBox.layers.enable(1);
      g.add(hitBox);
      hitTargets.push(hitBox);
    });

    let animCamTargetPos: THREE.Vector3 | null = null;
    let animControlsTarget: THREE.Vector3 | null = null;
    let frameId = 0;
    let renderBusy = false;
    let renderDirty = false;
    let disposed = false;
    let lastTime = performance.now();

    const requestRender = () => {
      if (disposed) return;
      if (renderBusy) {
        renderDirty = true;
        return;
      }
      renderBusy = true;
      frameId = requestAnimationFrame(() => {
        if (disposed) return;
        renderDirty = false;
        const now = performance.now();
        const dt = Math.min(0.08, (now - lastTime) / 1000);
        lastTime = now;

        let stillMoving = false;
        if (animCamTargetPos && animControlsTarget) {
          camera.position.x = THREE.MathUtils.damp(camera.position.x, animCamTargetPos.x, 5.5, dt);
          camera.position.y = THREE.MathUtils.damp(camera.position.y, animCamTargetPos.y, 5.5, dt);
          camera.position.z = THREE.MathUtils.damp(camera.position.z, animCamTargetPos.z, 5.5, dt);

          controls.target.x = THREE.MathUtils.damp(controls.target.x, animControlsTarget.x, 5.5, dt);
          controls.target.y = THREE.MathUtils.damp(controls.target.y, animControlsTarget.y, 5.5, dt);
          controls.target.z = THREE.MathUtils.damp(controls.target.z, animControlsTarget.z, 5.5, dt);

          if (
            camera.position.distanceTo(animCamTargetPos) < 0.05 &&
            controls.target.distanceTo(animControlsTarget) < 0.05
          ) {
            animCamTargetPos = null;
            animControlsTarget = null;
          } else {
            stillMoving = true;
          }
        }

        ringMarkers.forEach((ring, id) => {
          (ring.material as THREE.MeshBasicMaterial).opacity =
            id === selectedIdRef.current ? 0.95 : 0.25;
        });

        controls.update();
        renderer.render(scene, camera);

        const done = () => {
          renderBusy = false;
          if (stillMoving || renderDirty) requestRender();
        };
        if (softwareGl) {
          scheduleAfterDraw(renderer, done, (id) => {
            frameId = id;
          });
        } else {
          done();
        }
      });
    };

    focusStationRef.current = (station) => {
      if (!station) {
        animCamTargetPos = new THREE.Vector3(10.8, 8.6, 11.8);
        animControlsTarget = new THREE.Vector3(0, 0.85, 0);
      } else {
        animCamTargetPos = new THREE.Vector3(
          station.position[0] + station.cameraOffset[0] * 0.82,
          station.cameraOffset[1] + 0.35,
          station.position[2] + station.cameraOffset[2] * 0.82
        );
        animControlsTarget = new THREE.Vector3(station.position[0], 0.95, station.position[2]);
      }
      requestRender();
    };

    controls.addEventListener('start', () => {
      animCamTargetPos = null;
      animControlsTarget = null;
    });
    controls.addEventListener('change', requestRender);

    const raycaster = new THREE.Raycaster();
    raycaster.layers.set(1);
    const pointer = new THREE.Vector2();
    let downX = 0;
    let downY = 0;

    const onPointerDown = (e: PointerEvent) => {
      downX = e.clientX;
      downY = e.clientY;
    };
    const onPointerUp = (e: PointerEvent) => {
      if (Math.hypot(e.clientX - downX, e.clientY - downY) > 6) return;
      const rect = renderer.domElement.getBoundingClientRect();
      pointer.x = ((e.clientX - rect.left) / rect.width) * 2 - 1;
      pointer.y = -((e.clientY - rect.top) / rect.height) * 2 + 1;
      raycaster.setFromCamera(pointer, camera);
      const hits = raycaster.intersectObjects(hitTargets, false);
      if (hits.length > 0) {
        const stationId = hits[0].object.userData.stationId as string;
        const found = MAKING_FLOOR_STATIONS.find((s) => s.id === stationId);
        if (found) {
          setSelectedStation(found);
          selectedIdRef.current = found.id;
          focusStationRef.current(found);
        }
      }
    };

    renderer.domElement.addEventListener('pointerdown', onPointerDown);
    renderer.domElement.addEventListener('pointerup', onPointerUp);

    const onResize = () => {
      if (!container || disposed) return;
      camera.aspect = (container.clientWidth || 1) / Math.max(1, container.clientHeight);
      camera.updateProjectionMatrix();
      renderer.setSize(container.clientWidth || 1, container.clientHeight || 1);
      requestRender();
    };
    window.addEventListener('resize', onResize);

    requestRender();

    return () => {
      disposed = true;
      cancelAnimationFrame(frameId);
      clearTimeout(frameId);
      window.removeEventListener('resize', onResize);
      renderer.domElement.removeEventListener('pointerdown', onPointerDown);
      renderer.domElement.removeEventListener('pointerup', onPointerUp);
      controls.dispose();
      scene.traverse((obj) => {
        if (obj instanceof THREE.Mesh) {
          obj.geometry?.dispose();
          if (Array.isArray(obj.material)) obj.material.forEach((m) => m.dispose());
          else obj.material?.dispose();
        }
      });
      [texConcrete, texStoneBump, texWalnut, texIndigo, texShadow, envTex].forEach((t) =>
        t.dispose()
      );
      renderer.dispose();
    };
  }, []);

  return (
    <div className="w-full bg-[#161412] text-[#F7F4EE] border border-[#F7F4EE]/12">
      <div className="relative w-full h-[460px] sm:h-[560px]">
        <div ref={mountRef} className="w-full h-full cursor-grab active:cursor-grabbing" />

        <div className="absolute top-4 left-4 pointer-events-none">
          <p className="font-mono text-[11px] tracking-[0.14em] uppercase text-[#D4B47A]">
            Interactive 3D Studio Floor · Drag to Orbit · Click Any Bay
          </p>
        </div>

        <button
          type="button"
          onClick={() => focusStationRef.current(null)}
          className="absolute top-4 right-4 px-3 py-1.5 bg-[#12100E]/90 border border-[#F7F4EE]/18 text-xs text-[#F7F4EE]/85 hover:border-[#D4B47A] flex items-center gap-1.5 cursor-pointer"
        >
          <RotateCcw className="w-3.5 h-3.5" />
          <span>Overview</span>
        </button>

        <div className="absolute bottom-4 left-1/2 -translate-x-1/2 w-[min(880px,94%)] bg-[#12100E]/92 border border-[#F7F4EE]/14 p-1.5 flex items-center gap-1 overflow-x-auto">
          {MAKING_FLOOR_STATIONS.map((st, i) => {
            const active = st.id === selectedStation.id;
            return (
              <button
                key={st.id}
                type="button"
                onClick={() => handleSelectStation(st)}
                className={`px-3 py-2 text-xs whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
                  active
                    ? 'bg-[#F7F4EE] text-[#0F0E0D] font-medium'
                    : 'text-[#F7F4EE]/70 hover:text-[#F7F4EE] hover:bg-[#F7F4EE]/8'
                }`}
              >
                <span className="font-mono opacity-60 mr-1.5">0{i + 1}</span>
                {st.name}
              </button>
            );
          })}
        </div>
      </div>

      <div className="p-6 sm:p-8 border-t border-[#F7F4EE]/12 grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
        <div className="lg:col-span-5 space-y-2">
          <p className="font-mono text-xs tracking-[0.12em] uppercase text-[#D4B47A]">
            {selectedStation.zone}
          </p>
          <h3 className="font-serif text-3xl text-[#F7F4EE]">{selectedStation.name}</h3>
          <p className="text-sm text-[#F7F4EE]/72 leading-relaxed">{selectedStation.description}</p>
        </div>

        <div className="lg:col-span-5 grid grid-cols-1 sm:grid-cols-2 gap-4 border-t lg:border-t-0 lg:border-l border-[#F7F4EE]/12 pt-4 lg:pt-0 lg:pl-6">
          <div>
            <p className="font-mono text-[11px] uppercase tracking-[0.1em] text-[#F7F4EE]/45 mb-1">
              Equipment
            </p>
            <p className="text-xs sm:text-sm text-[#F7F4EE]/90 leading-snug">
              {selectedStation.equipment}
            </p>
          </div>
          <div>
            <p className="font-mono text-[11px] uppercase tracking-[0.1em] text-[#F7F4EE]/45 mb-1">
              Primary Materials
            </p>
            <p className="text-xs sm:text-sm text-[#F7F4EE]/90 leading-snug">
              {selectedStation.materials}
            </p>
          </div>
        </div>

        <div className="lg:col-span-2 flex lg:justify-end">
          <button
            type="button"
            onClick={() => onBookStation(selectedStation.name)}
            className="w-full lg:w-auto px-4 py-2.5 bg-[#F7F4EE] text-[#0F0E0D] hover:bg-[#D4B47A] text-xs font-medium tracking-[0.05em] inline-flex items-center justify-center gap-1.5 whitespace-nowrap cursor-pointer transition-colors"
          >
            <span>Book Bay Access</span>
            <ArrowUpRight className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>
    </div>
  );
};

// ============================================================================
// 2. DIGITAL DESIGN DESK & FROM IDEA TO OBJECT (Photorealistic Studio 3D Viewer)
// ============================================================================
type DeskObjectId = 'vessel' | 'pavilion' | 'shell';
type LightingPreset = 'daylight' | 'golden' | 'gallery';

const DESK_OBJECTS: { id: DeskObjectId; label: string; dimensions: string }[] = [
  { id: 'vessel', label: 'Fluted C360 Brass Vessel', dimensions: 'Ø 185 × 240 mm · 24 Flutes' },
  { id: 'pavilion', label: 'Solstice Pavilion 1:50', dimensions: '420 m² · Travertine & Oak' },
  { id: 'shell', label: 'Acoustic Ribbed Shell', dimensions: '1,200 × 680 mm · Cedar & Indigo' },
];

const PROCESS_STAGES = [
  { label: '01. Architectural Sketch', at: 0.0, desc: 'Orthographic construction lines and dimensional proportion studies.' },
  { label: '02. Digital 3D Model', at: 0.34, desc: 'Parametric NURBS surface mesh calibrated for structural tolerances.' },
  { label: '03. Physical Prototype', at: 0.68, desc: 'Raw timber and clay proof tested by hand for weight and light.' },
  { label: '04. Finished Object', at: 1.0, desc: 'CNC-milled brass, kiln-dried walnut, and hand-burnished architectural finish.' },
];

export const DigitalDesignDesk3D: React.FC = () => {
  const mountRef = useRef<HTMLDivElement>(null);
  const [objectId, setObjectId] = useState<DeskObjectId>('vessel');
  const [stageProgress, setStageProgress] = useState<number>(1.0);
  const [exploded, setExploded] = useState<boolean>(false);
  const [lightPreset, setLightPreset] = useState<LightingPreset>('golden');

  const stateRef = useRef({
    objectId: 'vessel' as DeskObjectId,
    stageProgress: 1.0,
    exploded: false,
    lightPreset: 'golden' as LightingPreset,
  });
  const triggerRenderRef = useRef<() => void>(() => {});

  useEffect(() => {
    stateRef.current = { objectId, stageProgress, exploded, lightPreset };
    triggerRenderRef.current();
  }, [objectId, stageProgress, exploded, lightPreset]);

  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;

    const softwareGl = isSoftwareWebGL();
    let renderer: THREE.WebGLRenderer;
    try {
      renderer = createStudioRenderer(container, softwareGl);
    } catch {
      return;
    }

    container.innerHTML = '';
    container.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    scene.background = new THREE.Color('#1B1917');
    scene.fog = new THREE.Fog('#1B1917', 9.5, 22);
    const envTex = applyStudioEnvironment(renderer, scene);
    const maxAniso = renderer.capabilities.getMaxAnisotropy();

    const camera = new THREE.PerspectiveCamera(
      36,
      (container.clientWidth || 700) / (container.clientHeight || 460),
      0.1,
      80
    );
    camera.position.set(3.2, 2.2, 4.0);

    const controls = new OrbitControls(camera, renderer.domElement);
    controls.target.set(0, 0.92, 0);
    controls.enableDamping = !softwareGl;
    controls.dampingFactor = 0.06;
    controls.maxPolarAngle = Math.PI / 2.02;
    controls.minDistance = 2.2;
    controls.maxDistance = 8.5;
    controls.update();

    // Studio Photography Lighting Rig (Key + Rim + Fill + RectAreaLight Softboxes)
    const hemi = new THREE.HemisphereLight('#E6EDF7', '#382E25', 0.72);
    scene.add(hemi);

    const keyLight = new THREE.DirectionalLight('#FFE4BC', 2.4);
    keyLight.position.set(5.5, 7.5, 5.0);
    if (!softwareGl) {
      keyLight.castShadow = true;
      keyLight.shadow.mapSize.set(1024, 1024);
      keyLight.shadow.camera.left = -4;
      keyLight.shadow.camera.right = 4;
      keyLight.shadow.camera.top = 4;
      keyLight.shadow.camera.bottom = -4;
      keyLight.shadow.bias = -0.0005;
      keyLight.shadow.normalBias = 0.02;

      RectAreaLightUniformsLib.init();
      const topSoftbox = new THREE.RectAreaLight('#FFF5E6', 3.4, 4.5, 3.2);
      topSoftbox.position.set(0, 4.6, 0.5);
      topSoftbox.lookAt(0, 0.9, 0);
      scene.add(topSoftbox);

      const sideSoftbox = new THREE.RectAreaLight('#DCE8F7', 2.2, 2.6, 3.6);
      sideSoftbox.position.set(-4.2, 2.2, 1.4);
      sideSoftbox.lookAt(0, 1.0, 0);
      scene.add(sideSoftbox);
    }
    scene.add(keyLight);

    const rimLight = new THREE.DirectionalLight('#A6C2E2', 1.15);
    rimLight.position.set(-5.5, 4.2, -5.0);
    scene.add(rimLight);

    // Photography Studio Honed Basalt Pedestal & Engraved Brass Turntable Dial
    const texStoneBump = createStoneBumpTexture(maxAniso, 3);
    const texWalnut = createWalnutWoodTexture(maxAniso, 1);
    const texTravertine = createTravertineTexture(maxAniso, 2);
    const texIndigo = createWovenTextileTexture(maxAniso, '#1E3A5F', '#D9CBB5', 4);
    const texDial = createTurntableDialTexture(maxAniso);
    const shadowTex = createContactShadowTexture();

    const plinthMat = new THREE.MeshStandardMaterial({
      color: '#211F1C',
      bumpMap: texStoneBump,
      bumpScale: 0.012,
      roughness: 0.52,
      metalness: 0.14,
    });
    const studioFloor = new THREE.Mesh(
      new THREE.CylinderGeometry(8.5, 8.5, 0.2, 64),
      new THREE.MeshStandardMaterial({ color: '#171513', roughness: 0.88 })
    );
    studioFloor.position.y = -0.34;
    studioFloor.receiveShadow = true;
    scene.add(studioFloor);

    const turntableBase = new THREE.Mesh(new THREE.CylinderGeometry(1.78, 1.88, 0.24, 64), plinthMat);
    turntableBase.position.y = -0.12;
    turntableBase.receiveShadow = true;
    scene.add(turntableBase);

    const brassRim = new THREE.Mesh(
      new THREE.TorusGeometry(1.78, 0.018, 12, 72),
      new THREE.MeshPhysicalMaterial({ color: '#CCA75E', metalness: 0.94, roughness: 0.2 })
    );
    brassRim.rotation.x = Math.PI / 2;
    brassRim.position.y = 0.0;
    scene.add(brassRim);

    const dialOverlay = new THREE.Mesh(
      new THREE.PlaneGeometry(3.38, 3.38),
      new THREE.MeshBasicMaterial({ map: texDial, transparent: true, depthWrite: false, opacity: 0.72 })
    );
    dialOverlay.rotation.x = -Math.PI / 2;
    dialOverlay.position.y = 0.008;
    scene.add(dialOverlay);

    const shadowPlane = new THREE.Mesh(
      new THREE.PlaneGeometry(2.65, 2.65),
      new THREE.MeshBasicMaterial({ map: shadowTex, transparent: true, opacity: 0.55, depthWrite: false })
    );
    shadowPlane.rotation.x = -Math.PI / 2;
    shadowPlane.position.y = 0.014;
    scene.add(shadowPlane);

    // Calibrated PBR Materials
    const matSketchLine = new THREE.LineBasicMaterial({ color: '#E8D5B0', transparent: true, opacity: 0.85 });
    const matWire = new THREE.MeshBasicMaterial({ color: '#C5A059', wireframe: true, transparent: true, opacity: 0.5 });
    const matClayProto = new THREE.MeshStandardMaterial({
      color: '#CFC3B2',
      bumpMap: texStoneBump,
      bumpScale: 0.015,
      roughness: 0.84,
      metalness: 0.02,
    });
    const matBrass = new THREE.MeshPhysicalMaterial({
      color: '#D1AC64',
      metalness: 0.96,
      roughness: 0.17,
      anisotropy: 0.88,
      clearcoat: 0.25,
    });
    const matWalnut = new THREE.MeshStandardMaterial({
      map: texWalnut,
      bumpMap: texStoneBump,
      bumpScale: 0.008,
      color: '#7E5839',
      roughness: 0.36,
      metalness: 0.04,
    });
    const matTravertine = new THREE.MeshStandardMaterial({
      map: texTravertine,
      bumpMap: texStoneBump,
      bumpScale: 0.018,
      color: '#E8E0D4',
      roughness: 0.54,
    });
    const matBlackSteel = new THREE.MeshStandardMaterial({
      color: '#201F1E',
      metalness: 0.88,
      roughness: 0.26,
    });
    const matWater = new THREE.MeshPhysicalMaterial({
      color: '#19262B',
      roughness: 0.04,
      metalness: 0.12,
      clearcoat: 1.0,
      clearcoatRoughness: 0.04,
    });
    const matIndigo = new THREE.MeshPhysicalMaterial({
      map: texIndigo,
      color: '#2E507A',
      roughness: 0.82,
      sheen: 0.88,
      sheenColor: new THREE.Color('#9BB7D9'),
      side: THREE.DoubleSide,
    });

    // ------------------------------------------------------------------------
    // HIGH-DETAIL COMPOSITE HERO 1: FLUTED C360 BRASS & WALNUT VESSEL (24 FLUTES)
    // ------------------------------------------------------------------------
    const buildVesselAssembly = () => {
      const root = new THREE.Group();

      // Base: Turned solid walnut stepped foot + inlaid brass shadow ring
      const baseGroup = new THREE.Group();
      const footWood = new THREE.Mesh(new THREE.CylinderGeometry(0.54, 0.62, 0.24, 48), matWalnut.clone());
      footWood.position.y = 0.12;
      footWood.castShadow = true;
      const footCollar = new THREE.Mesh(new THREE.TorusGeometry(0.54, 0.024, 14, 48), matBrass.clone());
      footCollar.rotation.x = Math.PI / 2;
      footCollar.position.y = 0.24;
      baseGroup.add(footWood, footCollar);

      // Mid: Thick-walled sculpted C360 solid brass shell + 24 precision CNC flutes
      const midGroup = new THREE.Group();
      midGroup.position.y = 0.24;
      const lathePts = [
        new THREE.Vector2(0.01, 0.0),
        new THREE.Vector2(0.52, 0.02),
        new THREE.Vector2(0.72, 0.26),
        new THREE.Vector2(0.86, 0.66),
        new THREE.Vector2(0.82, 1.08),
        new THREE.Vector2(0.62, 1.44),
        new THREE.Vector2(0.53, 1.62),
        new THREE.Vector2(0.58, 1.68),
        new THREE.Vector2(0.49, 1.68),
        new THREE.Vector2(0.47, 1.46),
        new THREE.Vector2(0.38, 0.35),
      ];
      const bodyGeo = new THREE.LatheGeometry(lathePts, 64);
      const bodyMesh = new THREE.Mesh(bodyGeo, matBrass.clone());
      bodyMesh.castShadow = true;
      midGroup.add(bodyMesh);

      const fluteGeo = new THREE.CapsuleGeometry(0.032, 0.72, 8, 12);
      for (let f = 0; f < 24; f++) {
        const a = (f / 24) * Math.PI * 2;
        const flute = new THREE.Mesh(fluteGeo, matBrass.clone());
        flute.position.set(Math.cos(a) * 0.82, 0.72, Math.sin(a) * 0.82);
        flute.rotation.z = Math.cos(a) * 0.08;
        flute.rotation.x = -Math.sin(a) * 0.08;
        flute.castShadow = true;
        midGroup.add(flute);
      }

      // Top: Precision blackened-steel tolerance collar + internal acoustic brass core
      const topGroup = new THREE.Group();
      topGroup.position.y = 1.9;
      const collar = new THREE.Mesh(new THREE.TorusGeometry(0.55, 0.042, 16, 48), matBlackSteel.clone());
      collar.rotation.x = Math.PI / 2;
      const innerCore = new THREE.Mesh(new THREE.CylinderGeometry(0.24, 0.32, 0.42, 32), matWalnut.clone());
      innerCore.position.y = -0.24;
      topGroup.add(collar, innerCore);

      const wireMesh = new THREE.Mesh(bodyGeo, matWire.clone());
      wireMesh.position.y = 0.24;
      const sketchLines = new THREE.LineSegments(new THREE.EdgesGeometry(bodyGeo, 14), matSketchLine.clone());
      sketchLines.position.y = 0.24;

      root.add(baseGroup, midGroup, topGroup, wireMesh, sketchLines);
      root.userData = { parts: [baseGroup, midGroup, topGroup], baseY: [0, 0.24, 1.9], wireMesh, sketchLines };
      return root;
    };

    // ------------------------------------------------------------------------
    // HIGH-DETAIL COMPOSITE HERO 2: SOLSTICE TRAVERTINE PAVILION (SCALE 1:50)
    // ------------------------------------------------------------------------
    const buildPavilionAssembly = () => {
      const root = new THREE.Group();

      // Base: Stepped Travertine Terrace + Reflecting Dark Water Basin
      const baseGroup = new THREE.Group();
      const podium = new THREE.Mesh(new THREE.BoxGeometry(2.55, 0.18, 1.82), matTravertine.clone());
      podium.position.y = 0.09;
      podium.castShadow = true;
      const step = new THREE.Mesh(new THREE.BoxGeometry(2.72, 0.06, 1.98), matWalnut.clone());
      step.position.y = 0.03;
      const pool = new THREE.Mesh(new THREE.BoxGeometry(0.95, 0.03, 1.32), matWater.clone());
      pool.position.set(-0.65, 0.185, 0.08);
      baseGroup.add(step, podium, pool);

      // Mid: Structural Brass Colonnade + Warm Interior Gallery + 12 Oak Louvers
      const midGroup = new THREE.Group();
      midGroup.position.y = 0.18;
      for (let i = 0; i < 5; i++) {
        const col = new THREE.Mesh(new THREE.BoxGeometry(0.075, 0.98, 0.075), matBrass.clone());
        col.position.set(-1.05 + i * 0.52, 0.49, 0.68);
        col.castShadow = true;
        midGroup.add(col);
      }
      const galleryCore = new THREE.Mesh(new THREE.BoxGeometry(1.18, 0.88, 0.98), matWalnut.clone());
      galleryCore.position.set(0.45, 0.44, -0.14);
      galleryCore.castShadow = true;
      const warmGlowPane = new THREE.Mesh(
        new THREE.BoxGeometry(0.86, 0.64, 0.04),
        new THREE.MeshBasicMaterial({ color: '#FFE3B0' })
      );
      warmGlowPane.position.set(0.45, 0.44, 0.36);
      midGroup.add(galleryCore, warmGlowPane);

      for (let l = 0; l < 10; l++) {
        const fin = new THREE.Mesh(new THREE.BoxGeometry(0.025, 0.92, 0.12), matWalnut.clone());
        fin.position.set(-0.2 + l * 0.13, 0.46, 0.48);
        midGroup.add(fin);
      }

      // Top: Cantilevered Travertine Roof Slab + Skylight Monitor
      const topGroup = new THREE.Group();
      topGroup.position.y = 1.16;
      const roof = new THREE.Mesh(new THREE.BoxGeometry(2.75, 0.13, 1.92), matTravertine.clone());
      roof.position.y = 0.065;
      roof.castShadow = true;
      const monitor = new THREE.Mesh(new THREE.BoxGeometry(1.28, 0.24, 0.88), matBlackSteel.clone());
      monitor.position.set(0.28, 0.24, -0.1);
      topGroup.add(roof, monitor);

      const envGeo = new THREE.BoxGeometry(2.75, 1.38, 1.92);
      const wireMesh = new THREE.Mesh(envGeo, matWire.clone());
      wireMesh.position.y = 0.72;
      const sketchLines = new THREE.LineSegments(new THREE.EdgesGeometry(envGeo), matSketchLine.clone());
      sketchLines.position.y = 0.72;

      root.add(baseGroup, midGroup, topGroup, wireMesh, sketchLines);
      root.userData = { parts: [baseGroup, midGroup, topGroup], baseY: [0, 0.18, 1.16], wireMesh, sketchLines };
      return root;
    };

    // ------------------------------------------------------------------------
    // HIGH-DETAIL COMPOSITE HERO 3: BENT-CEDAR & INDIGO ACOUSTIC SHELL
    // ------------------------------------------------------------------------
    const buildShellAssembly = () => {
      const root = new THREE.Group();

      // Base: Cast Brass & Blackened Steel Tripod Pedestal
      const baseGroup = new THREE.Group();
      const disc = new THREE.Mesh(new THREE.CylinderGeometry(0.72, 0.84, 0.12, 48), matBlackSteel.clone());
      disc.position.y = 0.06;
      const stem = new THREE.Mesh(new THREE.CylinderGeometry(0.06, 0.09, 0.56, 20), matBrass.clone());
      stem.position.y = 0.36;
      baseGroup.add(disc, stem);

      // Mid: 12 Sculptural Bent-Walnut Ribs + Woven Indigo Acoustic Core
      const midGroup = new THREE.Group();
      midGroup.position.y = 0.58;
      const coreGeo = new THREE.SphereGeometry(0.68, 36, 28);
      coreGeo.scale(1.18, 0.88, 0.92);
      const acousticCore = new THREE.Mesh(coreGeo, matIndigo.clone());
      acousticCore.position.y = 0.62;
      acousticCore.castShadow = true;
      midGroup.add(acousticCore);

      for (let r = 0; r < 12; r++) {
        const a = (r / 12) * Math.PI * 2;
        const rib = new THREE.Mesh(new THREE.TorusGeometry(0.76, 0.024, 10, 40, Math.PI), matWalnut.clone());
        rib.position.y = 0.62;
        rib.rotation.y = a;
        rib.rotation.z = -Math.PI / 2;
        midGroup.add(rib);
      }

      // Top: Brass Tension Crown Ring
      const topGroup = new THREE.Group();
      topGroup.position.y = 1.98;
      const crown = new THREE.Mesh(new THREE.TorusGeometry(0.48, 0.032, 12, 48), matBrass.clone());
      crown.rotation.x = Math.PI / 2;
      topGroup.add(crown);

      const wireMesh = new THREE.Mesh(coreGeo, matWire.clone());
      wireMesh.position.y = 1.2;
      const sketchLines = new THREE.LineSegments(new THREE.EdgesGeometry(coreGeo, 14), matSketchLine.clone());
      sketchLines.position.y = 1.2;

      root.add(baseGroup, midGroup, topGroup, wireMesh, sketchLines);
      root.userData = { parts: [baseGroup, midGroup, topGroup], baseY: [0, 0.58, 1.98], wireMesh, sketchLines };
      return root;
    };

    const assemblies: Record<DeskObjectId, THREE.Group> = {
      vessel: buildVesselAssembly(),
      pavilion: buildPavilionAssembly(),
      shell: buildShellAssembly(),
    };
    Object.values(assemblies).forEach((a) => scene.add(a));

    let curExplode = 0;
    let curStage = stateRef.current.stageProgress;
    let frameId = 0;
    let renderBusy = false;
    let renderDirty = false;
    let disposed = false;
    let lastTime = performance.now();

    const applyMaterialsForStage = (group: THREE.Group, p: number) => {
      const { parts, wireMesh, sketchLines } = group.userData as {
        parts: THREE.Object3D[];
        wireMesh: THREE.Mesh;
        sketchLines: THREE.LineSegments;
      };

      const sketchAlpha = 1 - THREE.MathUtils.smoothstep(p, 0.18, 0.52);
      (sketchLines.material as THREE.LineBasicMaterial).opacity = Math.max(0.0, sketchAlpha);
      sketchLines.visible = sketchAlpha > 0.02;

      const wireAlpha =
        THREE.MathUtils.smoothstep(p, 0.12, 0.36) * (1 - THREE.MathUtils.smoothstep(p, 0.58, 0.86));
      (wireMesh.material as THREE.MeshBasicMaterial).opacity = wireAlpha * 0.72;
      wireMesh.visible = wireAlpha > 0.02;

      const solidVisible = p > 0.34;
      const finishBlend = THREE.MathUtils.smoothstep(p, 0.62, 0.94);

      parts.forEach((part) => {
        part.visible = solidVisible;
        part.traverse((child) => {
          if (child instanceof THREE.Mesh && child.material instanceof THREE.MeshStandardMaterial) {
            if (!child.userData.origColor) {
              child.userData.origColor = child.material.color.clone();
              child.userData.origMetalness = child.material.metalness;
              child.userData.origRoughness = child.material.roughness;
            }
            child.material.color
              .copy(matClayProto.color)
              .lerp(child.userData.origColor as THREE.Color, finishBlend);
            child.material.metalness = THREE.MathUtils.lerp(
              0.02,
              child.userData.origMetalness as number,
              finishBlend
            );
            child.material.roughness = THREE.MathUtils.lerp(
              0.84,
              child.userData.origRoughness as number,
              finishBlend
            );
          }
        });
      });
    };

    const requestRender = () => {
      if (disposed) return;
      if (renderBusy) {
        renderDirty = true;
        return;
      }
      renderBusy = true;
      frameId = requestAnimationFrame(() => {
        if (disposed) return;
        renderDirty = false;
        const now = performance.now();
        const dt = Math.min(0.08, (now - lastTime) / 1000);
        lastTime = now;

        const { objectId: activeId, exploded: exp, stageProgress: stg, lightPreset: lp } = stateRef.current;

        // Apply Studio Lighting Preset
        if (lp === 'daylight') {
          keyLight.color.set('#F5F8FF');
          keyLight.intensity = 2.25;
          keyLight.position.set(4.5, 8.5, 5.5);
          rimLight.color.set('#C6D9F2');
        } else if (lp === 'golden') {
          keyLight.color.set('#FFE0B2');
          keyLight.intensity = 2.55;
          keyLight.position.set(6.2, 5.5, 4.2);
          rimLight.color.set('#9DBBE0');
        } else {
          keyLight.color.set('#FFF2DD');
          keyLight.intensity = 2.8;
          keyLight.position.set(1.5, 9.2, 2.5);
          rimLight.color.set('#D4B47A');
        }

        const targetExplode = exp ? 1 : 0;
        curExplode = THREE.MathUtils.damp(curExplode, targetExplode, 7, dt);
        curStage = THREE.MathUtils.damp(curStage, stg, 8, dt);

        const stillSettling =
          Math.abs(curExplode - targetExplode) > 0.004 ||
          Math.abs(curStage - stg) > 0.004;

        (Object.keys(assemblies) as DeskObjectId[]).forEach((keyId) => {
          const g = assemblies[keyId];
          const isActive = keyId === activeId;
          g.visible = isActive;
          if (!isActive) return;

          const { parts, baseY } = g.userData as { parts: THREE.Object3D[]; baseY: number[] };
          parts[0].position.y = baseY[0];
          parts[1].position.y = baseY[1] + curExplode * 0.42;
          parts[2].position.y = baseY[2] + curExplode * 0.88;

          applyMaterialsForStage(g, curStage);
        });

        controls.update();
        renderer.render(scene, camera);

        const done = () => {
          renderBusy = false;
          if (stillSettling || renderDirty) requestRender();
        };
        if (softwareGl) {
          scheduleAfterDraw(renderer, done, (id) => {
            frameId = id;
          });
        } else {
          done();
        }
      });
    };

    triggerRenderRef.current = requestRender;
    controls.addEventListener('change', requestRender);

    const onResize = () => {
      if (!container || disposed) return;
      camera.aspect = (container.clientWidth || 1) / Math.max(1, container.clientHeight);
      camera.updateProjectionMatrix();
      renderer.setSize(container.clientWidth || 1, container.clientHeight || 1);
      requestRender();
    };
    window.addEventListener('resize', onResize);

    requestRender();

    return () => {
      disposed = true;
      cancelAnimationFrame(frameId);
      clearTimeout(frameId);
      window.removeEventListener('resize', onResize);
      controls.dispose();
      scene.traverse((obj) => {
        if (obj instanceof THREE.Mesh || obj instanceof THREE.LineSegments) {
          obj.geometry?.dispose();
          if (Array.isArray(obj.material)) obj.material.forEach((m) => m.dispose());
          else obj.material?.dispose();
        }
      });
      [shadowTex, texDial, texStoneBump, texWalnut, texTravertine, texIndigo, envTex].forEach((t) =>
        t.dispose()
      );
      renderer.dispose();
    };
  }, []);

  const activeStageIndex =
    stageProgress < 0.25 ? 0 : stageProgress < 0.55 ? 1 : stageProgress < 0.85 ? 2 : 3;
  const currentStageMeta = PROCESS_STAGES[activeStageIndex];
  const currentObjMeta = DESK_OBJECTS.find((d) => d.id === objectId) ?? DESK_OBJECTS[0];

  return (
    <div className="w-full bg-[#1B1917] border border-[#1A1816]/14">
      <div className="relative w-full h-[460px] sm:h-[540px]">
        <div ref={mountRef} className="w-full h-full cursor-grab active:cursor-grabbing" />

        {/* Quiet Top-Left Model & Spec Readout */}
        <div className="absolute top-4 left-4 pointer-events-none">
          <p className="font-mono text-[11px] uppercase tracking-[0.12em] text-[#D4B47A]">
            {currentObjMeta.label} · {currentObjMeta.dimensions}
          </p>
        </div>

        {/* Studio Lighting & Exploded Controls Top-Right */}
        <div className="absolute top-4 right-4 flex items-center gap-1.5">
          <div className="hidden sm:flex items-center bg-[#12100E]/90 border border-[#F7F4EE]/16 p-0.5">
            {(
              [
                { id: 'golden', label: 'Golden' },
                { id: 'daylight', label: 'Daylight' },
                { id: 'gallery', label: 'Gallery' },
              ] as const
            ).map((p) => (
              <button
                key={p.id}
                type="button"
                onClick={() => setLightPreset(p.id)}
                className={`px-2.5 py-1 text-[11px] transition-colors cursor-pointer ${
                  lightPreset === p.id
                    ? 'bg-[#F7F4EE] text-[#0F0E0D] font-medium'
                    : 'text-[#F7F4EE]/70 hover:text-[#F7F4EE]'
                }`}
              >
                {p.label}
              </button>
            ))}
          </div>

          <button
            type="button"
            onClick={() => setExploded((prev) => !prev)}
            className={`px-3 py-1.5 text-xs font-medium border flex items-center gap-1.5 transition-colors cursor-pointer ${
              exploded
                ? 'bg-[#D4B47A] text-[#0F0E0D] border-[#D4B47A]'
                : 'bg-[#12100E]/90 text-[#F7F4EE] border-[#F7F4EE]/18 hover:border-[#D4B47A]'
            }`}
          >
            <Layers className="w-3.5 h-3.5" />
            <span>{exploded ? 'Assemble' : 'Exploded View'}</span>
          </button>
        </div>

        {/* Unified Bottom Object Selector Dock */}
        <div className="absolute bottom-4 left-1/2 -translate-x-1/2 bg-[#12100E]/92 border border-[#F7F4EE]/16 p-1 flex items-center gap-1 max-w-[94%] overflow-x-auto">
          {DESK_OBJECTS.map((obj) => (
            <button
              key={obj.id}
              type="button"
              onClick={() => setObjectId(obj.id)}
              className={`px-3 py-1.5 text-xs whitespace-nowrap transition-colors cursor-pointer ${
                objectId === obj.id
                  ? 'bg-[#F7F4EE] text-[#0F0E0D] font-medium'
                  : 'text-[#F7F4EE]/72 hover:text-[#F7F4EE]'
              }`}
            >
              {obj.label}
            </button>
          ))}
        </div>
      </div>

      {/* Continuous "From Idea to Object" Transformation Scrubber */}
      <div className="p-6 sm:p-8 bg-[#F7F4EE] border-t border-[#1A1816]/12 space-y-5">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3">
          <div>
            <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-[#8C6A4A] mb-1">
              From Idea to Object · Real-Time Studio Scrubber
            </p>
            <h4 className="font-serif text-2xl sm:text-3xl text-[#1A1816]">
              {currentStageMeta.label}
            </h4>
          </div>
          <p className="text-sm text-[#57514A] max-w-md">{currentStageMeta.desc}</p>
        </div>

        <div className="space-y-3">
          <input
            type="range"
            min={0}
            max={100}
            value={Math.round(stageProgress * 100)}
            aria-label="Scrub transformation from sketch to finished object"
            onChange={(e) => setStageProgress(Number(e.target.value) / 100)}
            className="w-full accent-[#1A1816] cursor-pointer h-1.5 bg-[#D8D0C3]"
          />

          <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
            {PROCESS_STAGES.map((st, idx) => (
              <button
                key={st.label}
                type="button"
                onClick={() => setStageProgress(st.at)}
                className={`text-left px-3 py-2 border text-xs transition-colors cursor-pointer ${
                  activeStageIndex === idx
                    ? 'border-[#1A1816] bg-[#1A1816] text-[#F7F4EE]'
                    : 'border-[#1A1816]/14 text-[#57514A] hover:border-[#1A1816]/45'
                }`}
              >
                {st.label}
              </button>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

// ============================================================================
// 3. MATERIAL PLAYGROUND (7 Photorealistic Studio PBR Materials & Architectural Forms)
// ============================================================================
type MaterialForm = 'vessel' | 'monolith' | 'wave';

export const MaterialPlayground3D: React.FC = () => {
  const mountRef = useRef<HTMLDivElement>(null);
  const [selectedMat, setSelectedMat] = useState<MaterialSpecimen>(MATERIAL_SPECIMENS[1]);
  const [form, setForm] = useState<MaterialForm>('monolith');
  const [lightAngle, setLightAngle] = useState<number>(38);

  const stateRef = useRef({ matId: selectedMat.id, form, lightAngle });
  const renderTriggerRef = useRef<() => void>(() => {});

  useEffect(() => {
    stateRef.current = { matId: selectedMat.id, form, lightAngle };
    renderTriggerRef.current();
  }, [selectedMat, form, lightAngle]);

  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;

    const softwareGl = isSoftwareWebGL();
    let renderer: THREE.WebGLRenderer;
    try {
      renderer = createStudioRenderer(container, softwareGl);
    } catch {
      return;
    }

    container.innerHTML = '';
    container.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    scene.background = new THREE.Color('#141210');
    const envTex = applyStudioEnvironment(renderer, scene);
    const maxAniso = renderer.capabilities.getMaxAnisotropy();

    const camera = new THREE.PerspectiveCamera(
      36,
      (container.clientWidth || 640) / (container.clientHeight || 440),
      0.1,
      60
    );
    camera.position.set(2.85, 1.92, 3.55);

    const controls = new OrbitControls(camera, renderer.domElement);
    controls.target.set(0, 0.96, 0);
    controls.enableDamping = !softwareGl;
    controls.dampingFactor = 0.06;
    controls.maxPolarAngle = Math.PI / 2.02;
    controls.minDistance = 2.0;
    controls.maxDistance = 7.2;
    controls.update();

    const hemi = new THREE.HemisphereLight('#E4ECF7', '#2E2620', 0.72);
    scene.add(hemi);
    const keyLight = new THREE.DirectionalLight('#FFE5BE', 2.55);
    keyLight.position.set(4.5, 5.5, 4.2);
    if (!softwareGl) {
      keyLight.castShadow = true;
      keyLight.shadow.mapSize.set(1024, 1024);
      keyLight.shadow.bias = -0.0005;
      keyLight.shadow.normalBias = 0.02;

      RectAreaLightUniformsLib.init();
      const studioBox = new THREE.RectAreaLight('#FFF4E2', 3.0, 3.6, 2.8);
      studioBox.position.set(0, 4.2, 1.2);
      studioBox.lookAt(0, 1.0, 0);
      scene.add(studioBox);
    }
    scene.add(keyLight);

    const rimLight = new THREE.DirectionalLight('#9EBAD9', 1.1);
    rimLight.position.set(-5.2, 3.4, -4.4);
    scene.add(rimLight);

    // Honed Basalt Gallery Turntable + Engraved Brass Ring + Contact Shadow
    const texStoneBump = createStoneBumpTexture(maxAniso, 3);
    const texDial = createTurntableDialTexture(maxAniso);
    const texShadow = createContactShadowTexture();

    const plinth = new THREE.Mesh(
      new THREE.CylinderGeometry(1.42, 1.52, 0.24, 64),
      new THREE.MeshStandardMaterial({
        color: '#221F1D',
        bumpMap: texStoneBump,
        bumpScale: 0.014,
        roughness: 0.54,
        metalness: 0.14,
      })
    );
    plinth.position.y = -0.12;
    plinth.receiveShadow = true;
    scene.add(plinth);

    const brassBand = new THREE.Mesh(
      new THREE.TorusGeometry(1.42, 0.014, 12, 64),
      new THREE.MeshPhysicalMaterial({ color: '#CCA75E', metalness: 0.94, roughness: 0.2 })
    );
    brassBand.rotation.x = Math.PI / 2;
    brassBand.position.y = 0.0;
    scene.add(brassBand);

    const dial = new THREE.Mesh(
      new THREE.PlaneGeometry(2.7, 2.7),
      new THREE.MeshBasicMaterial({ map: texDial, transparent: true, depthWrite: false, opacity: 0.65 })
    );
    dial.rotation.x = -Math.PI / 2;
    dial.position.y = 0.008;
    scene.add(dial);

    const sh = new THREE.Mesh(
      new THREE.PlaneGeometry(2.2, 2.2),
      new THREE.MeshBasicMaterial({ map: texShadow, transparent: true, depthWrite: false, opacity: 0.56 })
    );
    sh.rotation.x = -Math.PI / 2;
    sh.position.y = 0.014;
    scene.add(sh);

    // 7 Bump-Mapped & Anisotropy-Calibrated Studio PBR Materials
    const texWood = createWalnutWoodTexture(maxAniso, 2);
    const texConcrete = createConcreteTexture(maxAniso, 2);
    const texFabric = createWovenTextileTexture(maxAniso, '#1E3A5F', '#D9CBB5', 4);
    const texClay = createClayTexture(maxAniso);
    const texPaper = createPaperTexture(maxAniso);

    const materials: Record<MaterialSpecimen['id'], THREE.Material> = {
      wood: new THREE.MeshStandardMaterial({
        map: texWood,
        bumpMap: texStoneBump,
        bumpScale: 0.01,
        color: '#876242',
        roughness: 0.36,
        metalness: 0.04,
      }),
      metal: new THREE.MeshPhysicalMaterial({
        color: '#D2AD64',
        metalness: 0.96,
        roughness: 0.16,
        anisotropy: 0.9,
        clearcoat: 0.28,
      }),
      concrete: new THREE.MeshStandardMaterial({
        map: texConcrete,
        bumpMap: texStoneBump,
        bumpScale: 0.032,
        color: '#B8B1A7',
        roughness: 0.84,
        metalness: 0.03,
      }),
      glass: new THREE.MeshPhysicalMaterial({
        color: '#E5F0F0',
        metalness: 0.04,
        roughness: 0.05,
        transmission: softwareGl ? 0 : 0.92,
        transparent: true,
        opacity: softwareGl ? 0.44 : 1.0,
        ior: 1.54,
        thickness: 1.8,
        attenuationColor: new THREE.Color('#CBE0DF'),
        attenuationDistance: 2.2,
        clearcoat: 1.0,
      }),
      fabric: new THREE.MeshPhysicalMaterial({
        map: texFabric,
        bumpMap: texStoneBump,
        bumpScale: 0.012,
        color: '#345882',
        roughness: 0.86,
        sheen: 0.9,
        sheenRoughness: 0.42,
        sheenColor: new THREE.Color('#AFC8E6'),
        side: THREE.DoubleSide,
      }),
      clay: new THREE.MeshStandardMaterial({
        map: texClay,
        bumpMap: texStoneBump,
        bumpScale: 0.025,
        color: '#C07353',
        roughness: 0.8,
        metalness: 0.03,
      }),
      paper: new THREE.MeshStandardMaterial({
        map: texPaper,
        bumpMap: texStoneBump,
        bumpScale: 0.012,
        color: '#F3EDE2',
        roughness: 0.88,
        metalness: 0.0,
        side: THREE.DoubleSide,
      }),
    };

    // Form 1: Sculpted Studio Carafe / Vessel (64-segment thick-walled lathe)
    const vesselPts = [
      new THREE.Vector2(0.01, 0),
      new THREE.Vector2(0.54, 0.02),
      new THREE.Vector2(0.86, 0.62),
      new THREE.Vector2(0.76, 1.32),
      new THREE.Vector2(0.48, 1.76),
      new THREE.Vector2(0.54, 1.88),
      new THREE.Vector2(0.46, 1.88),
      new THREE.Vector2(0.42, 1.55),
    ];
    const geoVessel = new THREE.LatheGeometry(vesselPts, 64);

    // Form 2: Chamfered Architectural Light-Well Monolith with Circular Through-Aperture!
    const monolithShape = new THREE.Shape();
    const mw = 0.64;
    const mh = 0.92;
    monolithShape.moveTo(-mw, -mh);
    monolithShape.lineTo(mw, -mh);
    monolithShape.lineTo(mw, mh);
    monolithShape.lineTo(-mw, mh);
    monolithShape.closePath();

    const holePath = new THREE.Path();
    holePath.absarc(0, 0.14, 0.34, 0, Math.PI * 2, true);
    monolithShape.holes.push(holePath);

    const geoMonolith = new THREE.ExtrudeGeometry(monolithShape, {
      depth: 0.44,
      bevelEnabled: true,
      bevelThickness: 0.055,
      bevelSize: 0.045,
      bevelSegments: 5,
      curveSegments: 40,
    });
    geoMonolith.center();

    // Form 3: Parametric Sculpted Architectural Fold Surface
    const geoWave = new THREE.PlaneGeometry(1.82, 1.82, 48, 48);
    const wPos = geoWave.attributes.position as THREE.BufferAttribute;
    for (let i = 0; i < wPos.count; i++) {
      const x = wPos.getX(i);
      const y = wPos.getY(i);
      wPos.setZ(i, Math.sin(x * 4.5) * 0.17 + Math.cos(y * 2.5) * 0.11);
    }
    geoWave.computeVertexNormals();

    const meshVessel = new THREE.Mesh(geoVessel, materials.metal);
    meshVessel.castShadow = true;
    const meshMonolith = new THREE.Mesh(geoMonolith, materials.metal);
    meshMonolith.position.y = 0.98;
    meshMonolith.castShadow = true;
    const meshWave = new THREE.Mesh(geoWave, materials.metal);
    meshWave.position.y = 1.04;
    meshWave.castShadow = true;

    scene.add(meshVessel, meshMonolith, meshWave);

    let frameId = 0;
    let renderBusy = false;
    let renderDirty = false;
    let disposed = false;

    const requestRender = () => {
      if (disposed) return;
      if (renderBusy) {
        renderDirty = true;
        return;
      }
      renderBusy = true;
      frameId = requestAnimationFrame(() => {
        if (disposed) return;
        renderDirty = false;

        const { matId, form: f, lightAngle: deg } = stateRef.current;
        const activeMaterial = materials[matId];

        meshVessel.visible = f === 'vessel';
        meshMonolith.visible = f === 'monolith';
        meshWave.visible = f === 'wave';

        meshVessel.material = activeMaterial;
        meshMonolith.material = activeMaterial;
        meshWave.material = activeMaterial;

        const rad = THREE.MathUtils.degToRad(deg);
        keyLight.position.set(Math.cos(rad) * 6.4, 5.2, Math.sin(rad) * 6.4);

        controls.update();
        renderer.render(scene, camera);

        const done = () => {
          renderBusy = false;
          if (renderDirty) requestRender();
        };
        if (softwareGl) {
          scheduleAfterDraw(renderer, done, (id) => {
            frameId = id;
          });
        } else {
          done();
        }
      });
    };

    renderTriggerRef.current = requestRender;
    controls.addEventListener('change', requestRender);

    const onResize = () => {
      if (!container || disposed) return;
      camera.aspect = (container.clientWidth || 1) / Math.max(1, container.clientHeight);
      camera.updateProjectionMatrix();
      renderer.setSize(container.clientWidth || 1, container.clientHeight || 1);
      requestRender();
    };
    window.addEventListener('resize', onResize);

    requestRender();

    return () => {
      disposed = true;
      cancelAnimationFrame(frameId);
      clearTimeout(frameId);
      window.removeEventListener('resize', onResize);
      controls.dispose();
      [geoVessel, geoMonolith, geoWave, plinth.geometry, brassBand.geometry].forEach((g) =>
        g.dispose()
      );
      Object.values(materials).forEach((m) => m.dispose());
      [
        texWood,
        texConcrete,
        texStoneBump,
        texFabric,
        texClay,
        texPaper,
        texDial,
        texShadow,
        envTex,
      ].forEach((t) => t.dispose());
      renderer.dispose();
    };
  }, []);

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 border border-[#1A1816]/12 bg-[#141210] text-[#F7F4EE]">
      <div className="lg:col-span-7 relative h-[420px] sm:h-[490px] lg:h-auto lg:min-h-[540px]">
        <div ref={mountRef} className="w-full h-full cursor-grab active:cursor-grabbing" />

        <div className="absolute bottom-4 left-1/2 -translate-x-1/2 bg-[#12100E]/92 border border-[#F7F4EE]/16 p-1 flex items-center gap-1">
          {(
            [
              { id: 'monolith', label: 'Aperture Monolith' },
              { id: 'vessel', label: 'Sculpted Vessel' },
              { id: 'wave', label: 'Fluted Surface' },
            ] as const
          ).map((f) => (
            <button
              key={f.id}
              type="button"
              onClick={() => setForm(f.id)}
              className={`px-3 py-1.5 text-xs whitespace-nowrap transition-colors cursor-pointer ${
                form === f.id
                  ? 'bg-[#F7F4EE] text-[#0F0E0D] font-medium'
                  : 'text-[#F7F4EE]/70 hover:text-[#F7F4EE]'
              }`}
            >
              {f.label}
            </button>
          ))}
        </div>
      </div>

      <div className="lg:col-span-5 p-6 sm:p-8 lg:p-10 bg-[#1D1A17] border-t lg:border-t-0 lg:border-l border-[#F7F4EE]/12 flex flex-col justify-between gap-6">
        <div className="space-y-5">
          <div>
            <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-[#D4B47A] mb-1">
              Material Playground · 07 Library Specimens
            </p>
            <h3 className="font-serif text-3xl sm:text-4xl text-[#F7F4EE]">
              {selectedMat.name}
            </h3>
            <p className="mt-2 text-sm text-[#F7F4EE]/72 leading-relaxed">{selectedMat.notes}</p>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-2 gap-2">
            {MATERIAL_SPECIMENS.map((spec) => {
              const active = spec.id === selectedMat.id;
              return (
                <button
                  key={spec.id}
                  type="button"
                  onClick={() => setSelectedMat(spec)}
                  className={`flex items-center gap-2.5 px-3 py-2.5 border text-left transition-colors cursor-pointer ${
                    active
                      ? 'border-[#D4B47A] bg-[#F7F4EE]/10 text-[#F7F4EE]'
                      : 'border-[#F7F4EE]/14 text-[#F7F4EE]/72 hover:border-[#F7F4EE]/40'
                  }`}
                >
                  <span
                    aria-hidden="true"
                    className="w-4 h-4 shrink-0 border border-[#F7F4EE]/25"
                    style={{ backgroundColor: spec.swatchHex }}
                  />
                  <span className="text-xs font-medium truncate">{spec.name}</span>
                </button>
              );
            })}
          </div>
        </div>

        <div className="space-y-5 pt-4 border-t border-[#F7F4EE]/12">
          <div className="space-y-2">
            <div className="flex items-center justify-between text-xs">
              <span className="flex items-center gap-1.5 text-[#F7F4EE]/75">
                <Sun className="w-3.5 h-3.5 text-[#D4B47A]" />
                Raking Daylight Azimuth
              </span>
              <span className="font-mono text-[#D4B47A] tabular-nums">{lightAngle}°</span>
            </div>
            <input
              type="range"
              min={-160}
              max={160}
              value={lightAngle}
              aria-label="Adjust studio lighting azimuth angle"
              onChange={(e) => setLightAngle(Number(e.target.value))}
              className="w-full accent-[#D4B47A] cursor-pointer h-1 bg-[#38332D]"
            />
          </div>

          <dl className="grid grid-cols-2 gap-x-4 gap-y-3 text-xs pt-2 border-t border-[#F7F4EE]/10">
            <div>
              <dt className="font-mono text-[10px] uppercase tracking-[0.1em] text-[#F7F4EE]/45">
                Origin
              </dt>
              <dd className="text-[#F7F4EE]/90 mt-0.5">{selectedMat.origin}</dd>
            </div>
            <div>
              <dt className="font-mono text-[10px] uppercase tracking-[0.1em] text-[#F7F4EE]/45">
                Density / Weight
              </dt>
              <dd className="font-mono text-[#F7F4EE]/90 mt-0.5 tabular-nums">
                {selectedMat.density}
              </dd>
            </div>
            <div>
              <dt className="font-mono text-[10px] uppercase tracking-[0.1em] text-[#F7F4EE]/45">
                Surface Finish
              </dt>
              <dd className="text-[#F7F4EE]/90 mt-0.5">{selectedMat.finish}</dd>
            </div>
            <div>
              <dt className="font-mono text-[10px] uppercase tracking-[0.1em] text-[#F7F4EE]/45">
                Studio Practice
              </dt>
              <dd className="text-[#F7F4EE]/90 mt-0.5">{selectedMat.studioUse}</dd>
            </div>
          </dl>
        </div>
      </div>
    </div>
  );
};
