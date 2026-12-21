import { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import { OrbitControls } from 'three/examples/jsm/controls/OrbitControls.js';
import { RoomEnvironment } from 'three/examples/jsm/environments/RoomEnvironment.js';
import {
  Box,
  CheckCircle2,
  Eye,
  EyeOff,
  Layers,
  RotateCcw,
  Sliders,
} from 'lucide-react';
import { LAB_3D_DEVICES, getLab3DDeviceById } from '../data/lab3dDevices.ts';
import { getDeviceById } from '../data/devices/index.ts';
import { UI_TEXT, pickText } from '../data/i18n.ts';
import type { Lab3DDeviceId, Language } from '../types/academy.ts';
import { useAuth } from '../context/AuthContext.tsx';
import { useTheme } from '../context/ThemeContext.tsx';
import { DeviceDiagram } from './DeviceDiagram.tsx';
import { buildMedicalDevice3D, type BuiltDeviceRig } from './lab3d/deviceBuilders.ts';

interface Lab3DViewProps {
  lang: Language;
  onOpenLesson: (deviceId: string) => void;
}

function detectSoftwareWebGL(gl: WebGLRenderingContext | WebGL2RenderingContext): boolean {
  try {
    const ext = gl.getExtension('WEBGL_debug_renderer_info');
    if (!ext) return false;
    const renderer = String(gl.getParameter(ext.UNMASKED_RENDERER_WEBGL) ?? '');
    return /SwiftShader|llvmpipe|softpipe|Software|Basic Render/i.test(renderer);
  } catch {
    return false;
  }
}

export function Lab3DView({ lang, onOpenLesson }: Lab3DViewProps) {
  const { progress, recordExplored3D } = useAuth();
  const { resolvedTheme } = useTheme();
  const isDark = resolvedTheme === 'dark';

  const [selectedDeviceId, setSelectedDeviceId] = useState<Lab3DDeviceId>('ecg');
  const [activePartId, setActivePartId] = useState<string | null>(null);
  const [explodeAmount, setExplodeAmount] = useState(0);
  const [mode2d, setMode2d] = useState(false);
  const [webglUnavailable, setWebglUnavailable] = useState(false);
  const [hudHidden, setHudHidden] = useState(false);
  const [dockExpanded, setDockExpanded] = useState(true);

  const canvasMountRef = useRef<HTMLDivElement | null>(null);
  const rigRef = useRef<BuiltDeviceRig | null>(null);
  const requestRenderRef = useRef<(() => void) | null>(null);
  const resetCamRef = useRef<(() => void) | null>(null);

  const deviceMeta = getLab3DDeviceById(selectedDeviceId);
  const activePart =
    deviceMeta.components.find((c) => c.id === activePartId) ?? deviceMeta.components[0];

  useEffect(() => {
    void recordExplored3D(selectedDeviceId);
    setActivePartId(deviceMeta.components[0]?.id ?? null);
    setExplodeAmount(0);
  }, [selectedDeviceId, deviceMeta.components, recordExplored3D]);

  // Apply explode offset immediately on demand
  useEffect(() => {
    if (rigRef.current) {
      rigRef.current.applyExplode(explodeAmount);
      requestRenderRef.current?.();
    }
  }, [explodeAmount]);

  // Keyboard shortcut H to toggle HUD visibility
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.target instanceof HTMLInputElement || e.target instanceof HTMLTextAreaElement) return;
      if (e.key === 'h' || e.key === 'H') {
        setHudHidden((prev) => !prev);
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, []);

  // Three.js scene lifecycle
  useEffect(() => {
    if (mode2d || webglUnavailable) return;
    const mount = canvasMountRef.current;
    if (!mount) return;

    let renderer: THREE.WebGLRenderer;
    try {
      const probeCanvas = document.createElement('canvas');
      const glProbe = probeCanvas.getContext('webgl2') || probeCanvas.getContext('webgl');
      if (!glProbe) {
        setWebglUnavailable(true);
        return;
      }
      const isSoftwareGl = detectSoftwareWebGL(glProbe);
      renderer = new THREE.WebGLRenderer({
        antialias: !isSoftwareGl,
        powerPreference: 'high-performance',
      });
      renderer.setPixelRatio(isSoftwareGl ? 1 : Math.min(window.devicePixelRatio || 1, 2));
      renderer.outputColorSpace = THREE.SRGBColorSpace;
      renderer.toneMapping = THREE.ACESFilmicToneMapping;
      renderer.toneMappingExposure = isDark ? 1.05 : 1.08;
      renderer.shadowMap.enabled = !isSoftwareGl;
      renderer.shadowMap.type = THREE.PCFSoftShadowMap;
      renderer.setSize(mount.clientWidth || 800, mount.clientHeight || 480);
      mount.innerHTML = '';
      mount.appendChild(renderer.domElement);

      const scene = new THREE.Scene();
      const bgColor = isDark ? 0x0b1628 : 0xeef4f9;
      scene.background = new THREE.Color(bgColor);
      scene.fog = new THREE.Fog(bgColor, 10, 26);

      const pmrem = new THREE.PMREMGenerator(renderer);
      const envTex = pmrem.fromScene(new RoomEnvironment(), 0.04).texture;
      scene.environment = envTex;

      const camera = new THREE.PerspectiveCamera(
        38,
        (mount.clientWidth || 800) / Math.max(mount.clientHeight || 480, 1),
        0.1,
        80,
      );
      camera.position.set(...deviceMeta.cameraPos);

      const controls = new OrbitControls(camera, renderer.domElement);
      controls.target.set(...deviceMeta.cameraTarget);
      controls.enableDamping = !isSoftwareGl;
      controls.dampingFactor = 0.07;
      controls.minDistance = 1.8;
      controls.maxDistance = 11.5;
      controls.maxPolarAngle = Math.PI * 0.49;
      controls.update();

      // Studio lighting: warm key + cool fill hemisphere + crisp rim
      const hemi = new THREE.HemisphereLight(
        isDark ? 0x9ec5fe : 0xdbeafe,
        isDark ? 0x1e293b : 0x64748b,
        isDark ? 0.95 : 1.15,
      );
      scene.add(hemi);

      const keyLight = new THREE.DirectionalLight(0xfff5e4, 2.0);
      keyLight.position.set(5, 7, 5);
      keyLight.castShadow = !isSoftwareGl;
      keyLight.shadow.mapSize.set(1024, 1024);
      keyLight.shadow.bias = -0.0005;
      scene.add(keyLight);

      const rimLight = new THREE.DirectionalLight(0x14b8a6, 0.85);
      rimLight.position.set(-5, 3.5, -4);
      scene.add(rimLight);

      // Subtle grounded laboratory floor disc + grid
      const floorGeo = new THREE.CircleGeometry(12, 48);
      const floorMat = new THREE.MeshStandardMaterial({
        color: isDark ? 0x0f1e31 : 0xe2ebf3,
        roughness: 0.92,
        metalness: 0.04,
      });
      const floor = new THREE.Mesh(floorGeo, floorMat);
      floor.rotation.x = -Math.PI / 2;
      floor.receiveShadow = true;
      scene.add(floor);

      const grid = new THREE.GridHelper(
        10,
        20,
        isDark ? 0x1e3a5f : 0x94a3b8,
        isDark ? 0x162942 : 0xcbd5e1,
      );
      grid.position.y = 0.004;
      scene.add(grid);

      // Build composite 3D medical device
      const rig = buildMedicalDevice3D(selectedDeviceId, renderer.capabilities.getMaxAnisotropy());
      rigRef.current = rig;
      scene.add(rig.root);

      // Raycaster for direct 3D component picking
      const raycaster = new THREE.Raycaster();
      raycaster.layers.set(1);
      const pointer = new THREE.Vector2();
      let pointerDownX = 0;
      let pointerDownY = 0;

      // Coalesced on-demand rendering loop
      let dirty = true;
      let disposed = false;
      let rafId = 0;

      const renderFrame = () => {
        rafId = 0;
        if (disposed) return;
        if (controls.enableDamping) {
          const moved = controls.update();
          if (moved) dirty = true;
        }
        if (dirty) {
          dirty = false;
          renderer.render(scene, camera);
        }
        if (controls.enableDamping && dirty) {
          rafId = requestAnimationFrame(renderFrame);
        }
      };

      const requestRender = () => {
        if (disposed) return;
        dirty = true;
        if (!rafId) rafId = requestAnimationFrame(renderFrame);
      };
      requestRenderRef.current = requestRender;

      resetCamRef.current = () => {
        camera.position.set(...deviceMeta.cameraPos);
        controls.target.set(...deviceMeta.cameraTarget);
        controls.update();
        requestRender();
      };

      controls.addEventListener('change', requestRender);

      const onPointerDown = (e: PointerEvent) => {
        pointerDownX = e.clientX;
        pointerDownY = e.clientY;
      };

      const onPointerUp = (e: PointerEvent) => {
        if (Math.hypot(e.clientX - pointerDownX, e.clientY - pointerDownY) > 6) return;
        const rect = renderer.domElement.getBoundingClientRect();
        pointer.x = ((e.clientX - rect.left) / rect.width) * 2 - 1;
        pointer.y = -((e.clientY - rect.top) / rect.height) * 2 + 1;
        raycaster.setFromCamera(pointer, camera);
        const hits = raycaster.intersectObjects(rig.root.children, true);
        if (hits.length > 0) {
          const partId = hits[0].object.userData.partId as string | undefined;
          if (partId) setActivePartId(partId);
        }
      };

      renderer.domElement.addEventListener('pointerdown', onPointerDown);
      renderer.domElement.addEventListener('pointerup', onPointerUp);

      const onResize = () => {
        if (disposed || !mount) return;
        const w = mount.clientWidth || 800;
        const h = mount.clientHeight || 480;
        camera.aspect = w / Math.max(h, 1);
        camera.updateProjectionMatrix();
        renderer.setSize(w, h);
        requestRender();
      };
      window.addEventListener('resize', onResize);

      requestRender();

      return () => {
        disposed = true;
        if (rafId) cancelAnimationFrame(rafId);
        window.removeEventListener('resize', onResize);
        renderer.domElement.removeEventListener('pointerdown', onPointerDown);
        renderer.domElement.removeEventListener('pointerup', onPointerUp);
        controls.dispose();
        rig.disposables.geometries.forEach((g) => g.dispose());
        rig.disposables.materials.forEach((m) => m.dispose());
        rig.disposables.textures.forEach((t) => t.dispose());
        floorGeo.dispose();
        floorMat.dispose();
        envTex.dispose();
        pmrem.dispose();
        renderer.dispose();
        rigRef.current = null;
        requestRenderRef.current = null;
        resetCamRef.current = null;
      };
    } catch {
      setWebglUnavailable(true);
    }
  }, [selectedDeviceId, isDark, mode2d, webglUnavailable, deviceMeta.cameraPos, deviceMeta.cameraTarget]);

  const exploredCount = progress.explored3DDevices?.length ?? 0;

  return (
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
      {/* Header */}
      <div className="mb-6 flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
        <div>
          <span className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-[#0D9488] dark:text-[#2DD4BF]">
            <Box className="h-3.5 w-3.5" />
            {pickText(UI_TEXT.nav.lab3d, lang)} · {exploredCount}/{LAB_3D_DEVICES.length}
          </span>
          <h1 className="mt-1 text-2xl font-bold tracking-tight text-[#0B2545] dark:text-[#F8FAFC] sm:text-3xl">
            {pickText(UI_TEXT.lab3d.title, lang)}
          </h1>
          <p className="mt-2 max-w-2xl text-sm text-[#475569] dark:text-[#94A3B8]">
            {pickText(UI_TEXT.lab3d.subtitle, lang)}
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={() => setMode2d((prev) => !prev)}
            className="inline-flex items-center gap-2 rounded-lg border border-[#CBD5E1] bg-white px-3.5 py-2 text-xs font-semibold text-[#0B2545] transition hover:bg-[#F1F5F9] dark:border-[#243B55] dark:bg-[#0F1E31] dark:text-[#E2E8F0] dark:hover:bg-[#162B45]"
          >
            <Layers className="h-3.5 w-3.5 text-[#0D9488]" />
            {pickText(mode2d || webglUnavailable ? UI_TEXT.lab3d.mode3d : UI_TEXT.lab3d.mode2d, lang)}
          </button>
          <button
            type="button"
            onClick={() => onOpenLesson(selectedDeviceId)}
            className="inline-flex items-center gap-2 rounded-lg bg-[#0A5C8A] px-3.5 py-2 text-xs font-semibold text-white transition hover:bg-[#0B2545]"
          >
            {pickText(UI_TEXT.catalog.openLesson, lang)}
          </button>
        </div>
      </div>

      {/* Device Switcher Strip */}
      <div className="mb-4 flex gap-2 overflow-x-auto pb-2">
        {LAB_3D_DEVICES.map((dev) => {
          const active = dev.id === selectedDeviceId;
          const explored = progress.explored3DDevices?.includes(dev.id);
          return (
            <button
              key={dev.id}
              type="button"
              onClick={() => setSelectedDeviceId(dev.id)}
              className={`shrink-0 inline-flex items-center gap-2 rounded-lg border px-3.5 py-2 text-xs font-semibold transition ${
                active
                  ? 'border-[#0D9488] bg-[#0B2545] text-white dark:bg-[#0D9488] dark:text-white'
                  : 'border-[#DDE7F0] bg-white text-[#334155] hover:border-[#0D9488]/60 dark:border-[#1E334D] dark:bg-[#0F1E31] dark:text-[#CBD5E1]'
              }`}
            >
              <span>{pickText(dev.name, lang).split('(')[0].trim()}</span>
              {explored && <CheckCircle2 className="h-3.5 w-3.5 text-[#14B8A6]" />}
            </button>
          );
        })}
      </div>

      {/* Unobstructed Full-Width Viewport + Collapsible Bottom Dock */}
      <div className="relative overflow-hidden rounded-2xl border border-[#DDE7F0] bg-[#EEF4F9] dark:border-[#1E334D] dark:bg-[#0B1628]">
        {mode2d || webglUnavailable ? (
          <div className="p-6">
            {webglUnavailable && (
              <p className="mb-4 rounded-lg border border-amber-200 bg-amber-50 px-3 py-2 text-xs text-amber-800 dark:border-amber-800/60 dark:bg-amber-950/50 dark:text-amber-200">
                {pickText(UI_TEXT.lab3d.fallbackNote, lang)}
              </p>
            )}
            {getDeviceById(selectedDeviceId) && (
              <DeviceDiagram
                device={getDeviceById(selectedDeviceId)!}
                lang={lang}
                interactive
                selectedComponentId={activePartId}
                onSelectComponent={setActivePartId}
              />
            )}
          </div>
        ) : (
          <>
            <div ref={canvasMountRef} className="h-[440px] w-full sm:h-[520px]" />

            {/* Corner HUD toggle button (solid background, zero backdrop-blur over WebGL) */}
            <button
              type="button"
              onClick={() => setHudHidden((prev) => !prev)}
              className="absolute right-3 top-3 inline-flex items-center gap-1.5 rounded-lg border border-[#CBD5E1] bg-white/95 px-2.5 py-1.5 text-xs font-medium text-[#0B2545] shadow-sm transition hover:bg-white dark:border-[#243B55] dark:bg-[#0F1E31]/95 dark:text-[#E2E8F0]"
            >
              {hudHidden ? <Eye className="h-3.5 w-3.5" /> : <EyeOff className="h-3.5 w-3.5" />}
              {pickText(hudHidden ? UI_TEXT.lab3d.showHud : UI_TEXT.lab3d.hideHud, lang)}
            </button>

            {/* Collapsible Bottom Control Dock (solid tint, no backdrop-filter over canvas) */}
            {!hudHidden && (
              <div className="border-t border-[#DDE7F0] bg-white px-4 py-3 dark:border-[#1E334D] dark:bg-[#0F1E31]">
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <button
                    type="button"
                    onClick={() => setDockExpanded((prev) => !prev)}
                    className="inline-flex items-center gap-2 text-xs font-semibold text-[#0B2545] dark:text-[#E2E8F0]"
                  >
                    <Sliders className="h-3.5 w-3.5 text-[#0D9488]" />
                    <span>{pickText(UI_TEXT.lab3d.explode, lang)}</span>
                    <span className="tabular-nums text-[#0D9488]">{Math.round(explodeAmount * 100)}%</span>
                  </button>

                  {dockExpanded && (
                    <div className="flex flex-1 flex-wrap items-center gap-4 min-w-[220px] max-w-md">
                      <input
                        type="range"
                        min={0}
                        max={1}
                        step={0.02}
                        value={explodeAmount}
                        onChange={(e) => setExplodeAmount(Number(e.target.value))}
                        aria-label={pickText(UI_TEXT.lab3d.explode, lang)}
                        className="h-2 w-full accent-[#0D9488]"
                      />
                    </div>
                  )}

                  <button
                    type="button"
                    onClick={() => {
                      setExplodeAmount(0);
                      resetCamRef.current?.();
                    }}
                    className="inline-flex items-center gap-1.5 rounded-lg border border-[#CBD5E1] px-3 py-1.5 text-xs font-medium text-[#334155] transition hover:bg-[#F1F5F9] dark:border-[#243B55] dark:text-[#CBD5E1] dark:hover:bg-[#162B45]"
                  >
                    <RotateCcw className="h-3.5 w-3.5" />
                    {pickText(UI_TEXT.lab3d.resetCamera, lang)}
                  </button>
                </div>
              </div>
            )}
          </>
        )}
      </div>

      {/* Below-viewport Technical Inspector & Component Guide */}
      <div className="mt-6 grid gap-6 lg:grid-cols-12">
        <div className="rounded-2xl border border-[#DDE7F0] bg-white p-6 dark:border-[#1E334D] dark:bg-[#0F1E31] lg:col-span-7">
          <p className="text-xs font-semibold uppercase tracking-wider text-[#0D9488] dark:text-[#2DD4BF]">
            {deviceMeta.code}
          </p>
          <h2 className="mt-1 text-xl font-bold text-[#0B2545] dark:text-[#F8FAFC]">
            {pickText(deviceMeta.name, lang)}
          </h2>
          <p className="mt-1 text-sm text-[#64748B] dark:text-[#94A3B8]">
            {pickText(deviceMeta.subtitle, lang)}
          </p>
          <p className="mt-4 text-sm leading-relaxed text-[#334155] dark:text-[#CBD5E1]">
            {pickText(deviceMeta.operatingPrinciple, lang)}
          </p>

          <div className="mt-5 grid gap-3 sm:grid-cols-3">
            {deviceMeta.specs.map((spec, idx) => (
              <div
                key={idx}
                className="rounded-xl border border-[#E2E8F0] bg-[#F8FAFC] p-3 dark:border-[#1E334D] dark:bg-[#0B1628]"
              >
                <p className="text-[11px] font-medium uppercase tracking-wide text-[#64748B] dark:text-[#94A3B8]">
                  {pickText(spec.label, lang)}
                </p>
                <p className="mt-1 text-sm font-bold text-[#0B2545] dark:text-[#F1F5F9]">
                  {spec.value}
                </p>
              </div>
            ))}
          </div>
        </div>

        <div className="rounded-2xl border border-[#DDE7F0] bg-white p-6 dark:border-[#1E334D] dark:bg-[#0F1E31] lg:col-span-5">
          <h3 className="text-sm font-bold text-[#0B2545] dark:text-[#F8FAFC]">
            {pickText(UI_TEXT.lab3d.clickHint, lang)}
          </h3>
          <div className="mt-3 flex flex-wrap gap-2">
            {deviceMeta.components.map((comp) => {
              const selected = activePart?.id === comp.id;
              return (
                <button
                  key={comp.id}
                  type="button"
                  onClick={() => setActivePartId(comp.id)}
                  className={`rounded-lg border px-3 py-1.5 text-xs font-semibold transition ${
                    selected
                      ? 'border-[#0D9488] bg-[#0D9488]/10 text-[#0F766E] dark:text-[#2DD4BF]'
                      : 'border-[#E2E8F0] text-[#475569] hover:border-[#0D9488]/50 dark:border-[#1E334D] dark:text-[#94A3B8]'
                  }`}
                >
                  {pickText(comp.name, lang)}
                </button>
              );
            })}
          </div>

          {activePart && (
            <div className="mt-4 rounded-xl border border-[#0D9488]/30 bg-[#F0FDFA] p-4 dark:border-[#0D9488]/40 dark:bg-[#092429]">
              <h4 className="text-sm font-bold text-[#0B2545] dark:text-[#F8FAFC]">
                {pickText(activePart.name, lang)}
              </h4>
              <p className="mt-1 text-xs leading-relaxed text-[#334155] dark:text-[#CBD5E1]">
                {pickText(activePart.role, lang)}
              </p>
              <div className="mt-3 space-y-1.5 border-t border-[#0D9488]/20 pt-2.5 text-xs text-[#475569] dark:text-[#94A3B8]">
                <p>
                  <strong className="text-[#0B2545] dark:text-[#E2E8F0]">Spec:</strong>{' '}
                  {pickText(activePart.spec, lang)}
                </p>
                <p>
                  <strong className="text-[#0B2545] dark:text-[#E2E8F0]">Principe:</strong>{' '}
                  {pickText(activePart.principle, lang)}
                </p>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
