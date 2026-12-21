import * as THREE from 'three';
import type { Lab3DDeviceId } from '../../types/academy.ts';

function makeScreenTexture(
  kind: 'ecg' | 'ultrasound' | 'monitor' | 'defibrillator' | 'ventilator' | 'infusion' | 'ct' | 'mri',
  maxAnisotropy: number,
): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 512;
  canvas.height = 320;
  const ctx = canvas.getContext('2d');
  if (ctx) {
    ctx.fillStyle = '#071726';
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    // Subtle medical grid
    ctx.strokeStyle = 'rgba(20, 184, 166, 0.16)';
    ctx.lineWidth = 1;
    for (let x = 0; x <= 512; x += 32) {
      ctx.beginPath();
      ctx.moveTo(x, 0);
      ctx.lineTo(x, 320);
      ctx.stroke();
    }
    for (let y = 0; y <= 320; y += 32) {
      ctx.beginPath();
      ctx.moveTo(0, y);
      ctx.lineTo(512, y);
      ctx.stroke();
    }

    if (kind === 'ecg' || kind === 'monitor' || kind === 'defibrillator') {
      ctx.fillStyle = '#14B8A6';
      ctx.font = 'bold 20px sans-serif';
      ctx.fillText(kind === 'defibrillator' ? 'DEFIB 200J READY' : 'ECG II  72 BPM', 22, 34);
      if (kind === 'monitor') {
        ctx.fillStyle = '#38BDF8';
        ctx.fillText('SpO₂ 98%', 260, 34);
        ctx.fillStyle = '#F59E0B';
        ctx.fillText('NIBP 120/80', 380, 34);
      }

      // ECG waveform
      ctx.strokeStyle = '#34D399';
      ctx.lineWidth = 4;
      ctx.beginPath();
      for (let x = 0; x < 512; x += 2) {
        const phase = ((x % 128) / 128) * Math.PI * 2;
        let y = 135;
        if (phase > 0.7 && phase < 1.1) y -= Math.sin(((phase - 0.7) / 0.4) * Math.PI) * 14;
        else if (phase > 1.35 && phase < 1.48) y += 12;
        else if (phase >= 1.48 && phase < 1.65) y -= 76;
        else if (phase >= 1.65 && phase < 1.82) y += 22;
        else if (phase > 2.25 && phase < 3.0) y -= Math.sin(((phase - 2.25) / 0.75) * Math.PI) * 24;
        if (x === 0) ctx.moveTo(x, y);
        else ctx.lineTo(x, y);
      }
      ctx.stroke();

      if (kind === 'monitor') {
        // Pleth waveform
        ctx.strokeStyle = '#38BDF8';
        ctx.lineWidth = 3.5;
        ctx.beginPath();
        for (let x = 0; x < 512; x += 2) {
          const p = (x % 128) / 128;
          const y = 235 - Math.max(0, Math.sin(p * Math.PI * 2) * 26 + Math.sin(p * Math.PI * 4) * 8);
          if (x === 0) ctx.moveTo(x, y);
          else ctx.lineTo(x, y);
        }
        ctx.stroke();
      }
    } else if (kind === 'ultrasound') {
      // Sector fan scan
      ctx.save();
      ctx.translate(256, 36);
      ctx.beginPath();
      ctx.moveTo(0, 0);
      ctx.arc(0, 0, 260, Math.PI * 0.28, Math.PI * 0.72);
      ctx.closePath();
      const grad = ctx.createRadialGradient(0, 40, 10, 0, 130, 220);
      grad.addColorStop(0, '#94A3B8');
      grad.addColorStop(0.45, '#334155');
      grad.addColorStop(1, '#0F172A');
      ctx.fillStyle = grad;
      ctx.fill();
      ctx.strokeStyle = '#14B8A6';
      ctx.lineWidth = 2;
      ctx.stroke();
      // Simulated organ cyst
      ctx.fillStyle = '#0B1320';
      ctx.beginPath();
      ctx.ellipse(-28, 135, 36, 26, 0.2, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = '#CBD5E1';
      ctx.beginPath();
      ctx.ellipse(42, 165, 22, 14, -0.3, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
      ctx.fillStyle = '#E2E8F0';
      ctx.font = 'bold 18px sans-serif';
      ctx.fillText('B-MODE 5.0 MHz · 14 cm', 18, 28);
    } else if (kind === 'ventilator') {
      ctx.fillStyle = '#2DD4BF';
      ctx.font = 'bold 20px sans-serif';
      ctx.fillText('VCV · Vt 480 mL · FiO₂ 40%', 20, 34);
      ctx.strokeStyle = '#F59E0B';
      ctx.lineWidth = 4;
      ctx.beginPath();
      for (let x = 0; x < 512; x += 2) {
        const p = (x % 170) / 170;
        const y = p < 0.35 ? 130 - p * 170 : p < 0.45 ? 70 : 128;
        if (x === 0) ctx.moveTo(x, y);
        else ctx.lineTo(x, y);
      }
      ctx.stroke();
      ctx.strokeStyle = '#38BDF8';
      ctx.lineWidth = 3.5;
      ctx.beginPath();
      for (let x = 0; x < 512; x += 2) {
        const p = (x % 170) / 170;
        const y = p < 0.35 ? 190 : p < 0.68 ? 260 - (p - 0.35) * 140 : 228;
        if (x === 0) ctx.moveTo(x, y);
        else ctx.lineTo(x, y);
      }
      ctx.stroke();
    } else if (kind === 'infusion') {
      ctx.fillStyle = '#2DD4BF';
      ctx.font = 'bold 22px sans-serif';
      ctx.fillText('INFUSING', 24, 42);
      ctx.fillStyle = '#F8FAFC';
      ctx.font = 'bold 64px sans-serif';
      ctx.fillText('125.0', 24, 145);
      ctx.font = 'bold 26px sans-serif';
      ctx.fillStyle = '#94A3B8';
      ctx.fillText('mL/h', 225, 145);
      ctx.fillStyle = '#38BDF8';
      ctx.font = 'bold 24px sans-serif';
      ctx.fillText('VTBI: 375 mL · OK', 24, 215);
      ctx.fillStyle = '#14B8A6';
      ctx.fillRect(24, 250, 320, 22);
      ctx.strokeStyle = '#334155';
      ctx.strokeRect(24, 250, 460, 22);
    } else {
      // CT / MRI status display
      ctx.fillStyle = '#38BDF8';
      ctx.font = 'bold 24px sans-serif';
      ctx.fillText(kind === 'mri' ? 'MRI 1.5T · T1 AX' : 'CT 120 kVp · HELICAL', 24, 44);
      ctx.strokeStyle = '#64748B';
      ctx.lineWidth = 4;
      ctx.beginPath();
      ctx.arc(256, 175, 92, 0, Math.PI * 2);
      ctx.stroke();
      ctx.fillStyle = '#E2E8F0';
      ctx.beginPath();
      ctx.arc(256, 175, 62, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = '#0F172A';
      ctx.beginPath();
      ctx.arc(256, 175, 42, 0, Math.PI * 2);
      ctx.fill();
    }
  }

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = Math.max(1, Math.min(maxAnisotropy, 8));
  tex.needsUpdate = true;
  return tex;
}

export interface BuiltDeviceRig {
  root: THREE.Group;
  partMeshes: THREE.Object3D[];
  disposables: {
    geometries: THREE.BufferGeometry[];
    materials: THREE.Material[];
    textures: THREE.Texture[];
  };
  applyExplode: (amount: number) => void;
}

export function buildMedicalDevice3D(deviceId: Lab3DDeviceId, maxAnisotropy: number): BuiltDeviceRig {
  const root = new THREE.Group();
  root.name = `device_${deviceId}`;
  const partMeshes: THREE.Object3D[] = [];
  const geometries: THREE.BufferGeometry[] = [];
  const materials: THREE.Material[] = [];
  const textures: THREE.Texture[] = [];

  const trackGeo = <T extends THREE.BufferGeometry>(g: T): T => {
    geometries.push(g);
    return g;
  };
  const trackMat = <T extends THREE.Material>(m: T): T => {
    materials.push(m);
    return m;
  };
  const trackTex = <T extends THREE.Texture>(t: T): T => {
    textures.push(t);
    return t;
  };

  // Shared calibrated PBR materials (strong roughness delta: matte plastic vs brushed metal vs glass)
  const whiteMat = trackMat(
    new THREE.MeshStandardMaterial({ color: 0xecf2f7, roughness: 0.45, metalness: 0.04 }),
  );
  const slateMat = trackMat(
    new THREE.MeshStandardMaterial({ color: 0x334155, roughness: 0.58, metalness: 0.15 }),
  );
  const navyMat = trackMat(
    new THREE.MeshStandardMaterial({ color: 0x0b2545, roughness: 0.42, metalness: 0.25 }),
  );
  const tealMat = trackMat(
    new THREE.MeshStandardMaterial({ color: 0x0d9488, roughness: 0.35, metalness: 0.18 }),
  );
  const blueMat = trackMat(
    new THREE.MeshStandardMaterial({ color: 0x0a5c8a, roughness: 0.38, metalness: 0.22 }),
  );
  const chromeMat = trackMat(
    new THREE.MeshStandardMaterial({ color: 0xcbd5e1, roughness: 0.18, metalness: 0.92 }),
  );
  const amberMat = trackMat(
    new THREE.MeshStandardMaterial({ color: 0xf59e0b, roughness: 0.35, metalness: 0.12 }),
  );
  const redMat = trackMat(
    new THREE.MeshStandardMaterial({ color: 0xdc2626, roughness: 0.35, metalness: 0.1 }),
  );
  const rubberMat = trackMat(
    new THREE.MeshStandardMaterial({ color: 0x1e293b, roughness: 0.92, metalness: 0.0 }),
  );

  const explodeEntries: { obj: THREE.Object3D; basePos: THREE.Vector3; offset: THREE.Vector3 }[] = [];

  const tagPart = (
    obj: THREE.Object3D,
    partId: string,
    explodeOffset: [number, number, number] = [0, 0, 0],
  ) => {
    obj.userData.partId = partId;
    obj.traverse((child) => {
      child.userData.partId = partId;
      if ((child as THREE.Mesh).isMesh) {
        child.castShadow = true;
        child.receiveShadow = true;
        child.layers.enable(1);
      }
    });
    partMeshes.push(obj);
    explodeEntries.push({
      obj,
      basePos: obj.position.clone(),
      offset: new THREE.Vector3(...explodeOffset),
    });
    root.add(obj);
    return obj;
  };

  const addCasterBase = (w: number, d: number, wheelY = 0.08) => {
    const baseGroup = new THREE.Group();
    const plate = new THREE.Mesh(trackGeo(new THREE.BoxGeometry(w, 0.08, d)), navyMat);
    plate.position.y = wheelY * 2 + 0.04;
    baseGroup.add(plate);
    const wheelGeo = trackGeo(new THREE.CylinderGeometry(wheelY, wheelY, 0.06, 16));
    wheelGeo.rotateZ(Math.PI / 2);
    const xs = [-w * 0.42, w * 0.42];
    const zs = [-d * 0.4, d * 0.4];
    for (const x of xs) {
      for (const z of zs) {
        const wheel = new THREE.Mesh(wheelGeo, rubberMat);
        wheel.position.set(x, wheelY, z);
        baseGroup.add(wheel);
      }
    }
    return baseGroup;
  };

  if (deviceId === 'ecg') {
    const cartBase = addCasterBase(1.4, 1.1);
    tagPart(cartBase, 'chassis', [0, -0.15, 0]);

    const column = new THREE.Mesh(trackGeo(new THREE.BoxGeometry(0.24, 1.05, 0.2)), chromeMat);
    column.position.set(0, 0.72, -0.15);
    tagPart(column, 'chassis', [0, -0.05, -0.25]);

    const body = new THREE.Group();
    const deck = new THREE.Mesh(trackGeo(new THREE.BoxGeometry(1.45, 0.26, 0.95)), whiteMat);
    deck.position.set(0, 1.32, 0.05);
    body.add(deck);
    const accent = new THREE.Mesh(trackGeo(new THREE.BoxGeometry(1.47, 0.05, 0.97)), tealMat);
    accent.position.set(0, 1.46, 0.05);
    body.add(accent);
    tagPart(body, 'chassis', [0, 0.1, 0]);

    // Tilted display lid
    const dispGroup = new THREE.Group();
    dispGroup.position.set(0, 1.48, -0.25);
    dispGroup.rotation.x = -0.35;
    const bezel = new THREE.Mesh(trackGeo(new THREE.BoxGeometry(1.18, 0.72, 0.06)), navyMat);
    bezel.position.set(0, 0.36, 0);
    dispGroup.add(bezel);
    const tex = trackTex(makeScreenTexture('ecg', maxAnisotropy));
    const screen = new THREE.Mesh(
      trackGeo(new THREE.PlaneGeometry(1.06, 0.6)),
      trackMat(new THREE.MeshBasicMaterial({ map: tex })),
    );
    screen.position.set(0, 0.36, 0.032);
    dispGroup.add(screen);
    tagPart(dispGroup, 'display', [0, 0.55, -0.4]);

    // Keypad
    const keypad = new THREE.Mesh(trackGeo(new THREE.BoxGeometry(0.88, 0.04, 0.36)), slateMat);
    keypad.position.set(-0.22, 1.49, 0.24);
    tagPart(keypad, 'keypad', [-0.45, 0.28, 0.4]);

    // Printer bay
    const printer = new THREE.Group();
    const housing = new THREE.Mesh(trackGeo(new THREE.BoxGeometry(0.42, 0.18, 0.42)), slateMat);
    housing.position.set(0.46, 1.54, 0.18);
    printer.add(housing);
    const paper = new THREE.Mesh(trackGeo(new THREE.BoxGeometry(0.32, 0.015, 0.26)), whiteMat);
    paper.position.set(0.46, 1.64, 0.3);
    printer.add(paper);
    tagPart(printer, 'printer', [0.55, 0.35, 0.35]);

    // Patient cable trunk
    const cableGroup = new THREE.Group();
    const conn = new THREE.Mesh(trackGeo(new THREE.BoxGeometry(0.18, 0.14, 0.16)), blueMat);
    conn.position.set(-0.78, 1.32, 0.15);
    cableGroup.add(conn);
    const curve = new THREE.CatmullRomCurve3([
      new THREE.Vector3(-0.85, 1.32, 0.15),
      new THREE.Vector3(-1.18, 1.05, 0.28),
      new THREE.Vector3(-1.05, 0.65, 0.38),
      new THREE.Vector3(-0.75, 0.72, 0.25),
    ]);
    const tube = new THREE.Mesh(trackGeo(new THREE.TubeGeometry(curve, 24, 0.025, 8, false)), tealMat);
    cableGroup.add(tube);
    tagPart(cableGroup, 'cables', [-0.75, 0.05, 0.35]);
  } else if (deviceId === 'ultrasound') {
    tagPart(addCasterBase(1.25, 1.15), 'tower', [0, -0.15, 0]);

    const tower = new THREE.Group();
    const body = new THREE.Mesh(trackGeo(new THREE.BoxGeometry(0.95, 1.05, 0.85)), whiteMat);
    body.position.set(0, 0.76, -0.05);
    tower.add(body);
    const front = new THREE.Mesh(trackGeo(new THREE.BoxGeometry(0.86, 0.92, 0.05)), blueMat);
    front.position.set(0, 0.76, 0.39);
    tower.add(front);
    tagPart(tower, 'tower', [0, 0, -0.35]);

    const consoleGrp = new THREE.Group();
    const deck = new THREE.Mesh(trackGeo(new THREE.BoxGeometry(1.18, 0.16, 0.72)), navyMat);
    deck.position.set(0, 1.38, 0.16);
    consoleGrp.add(deck);
    const ball = new THREE.Mesh(trackGeo(new THREE.SphereGeometry(0.065, 20, 16)), whiteMat);
    ball.position.set(0, 1.48, 0.26);
    consoleGrp.add(ball);
    for (let i = 0; i < 6; i += 1) {
      const slider = new THREE.Mesh(trackGeo(new THREE.BoxGeometry(0.03, 0.04, 0.14)), tealMat);
      slider.position.set(-0.42 + i * 0.06, 1.48, 0.12);
      consoleGrp.add(slider);
    }
    tagPart(consoleGrp, 'console', [0, 0.25, 0.55]);

    const monGrp = new THREE.Group();
    const arm = new THREE.Mesh(trackGeo(new THREE.CylinderGeometry(0.05, 0.06, 0.52, 16)), chromeMat);
    arm.position.set(0, 1.72, -0.18);
    monGrp.add(arm);
    const frame = new THREE.Mesh(trackGeo(new THREE.BoxGeometry(1.32, 0.84, 0.07)), navyMat);
    frame.position.set(0, 2.22, -0.12);
    monGrp.add(frame);
    const tex = trackTex(makeScreenTexture('ultrasound', maxAnisotropy));
    const scr = new THREE.Mesh(
      trackGeo(new THREE.PlaneGeometry(1.2, 0.72)),
      trackMat(new THREE.MeshBasicMaterial({ map: tex })),
    );
    scr.position.set(0, 2.22, -0.082);
    monGrp.add(scr);
    tagPart(monGrp, 'monitor', [0, 0.6, -0.4]);

    const probeGrp = new THREE.Group();
    const holder = new THREE.Mesh(trackGeo(new THREE.CylinderGeometry(0.07, 0.05, 0.14, 16)), slateMat);
    holder.position.set(0.65, 1.42, 0.22);
    probeGrp.add(holder);
    const probeHandle = new THREE.Mesh(trackGeo(new THREE.CylinderGeometry(0.04, 0.055, 0.28, 16)), whiteMat);
    probeHandle.position.set(0.65, 1.56, 0.22);
    probeGrp.add(probeHandle);
    const probeTip = new THREE.Mesh(trackGeo(new THREE.BoxGeometry(0.14, 0.07, 0.06)), tealMat);
    probeTip.position.set(0.65, 1.72, 0.22);
    probeGrp.add(probeTip);
    tagPart(probeGrp, 'probe', [0.65, 0.25, 0.35]);
  } else if (deviceId === 'mri') {
    const housing = new THREE.Group();
    const base = new THREE.Mesh(trackGeo(new THREE.BoxGeometry(2.6, 0.35, 1.9)), slateMat);
    base.position.set(0, 0.175, -0.2);
    housing.add(base);
    const leftSide = new THREE.Mesh(trackGeo(new THREE.BoxGeometry(0.55, 1.95, 1.6)), whiteMat);
    leftSide.position.set(-1.12, 1.32, -0.2);
    housing.add(leftSide);
    const rightSide = new THREE.Mesh(trackGeo(new THREE.BoxGeometry(0.55, 1.95, 1.6)), whiteMat);
    rightSide.position.set(1.12, 1.32, -0.2);
    housing.add(rightSide);
    const topCap = new THREE.Mesh(trackGeo(new THREE.BoxGeometry(2.8, 0.45, 1.6)), whiteMat);
    topCap.position.set(0, 2.38, -0.2);
    housing.add(topCap);
    tagPart(housing, 'housing', [0, 0.45, -0.5]);

    const boreGrp = new THREE.Group();
    const torus = new THREE.Mesh(trackGeo(new THREE.TorusGeometry(0.82, 0.22, 20, 48)), navyMat);
    torus.position.set(0, 1.32, 0.48);
    boreGrp.add(torus);
    const innerRing = new THREE.Mesh(trackGeo(new THREE.TorusGeometry(0.66, 0.04, 16, 48)), tealMat);
    innerRing.position.set(0, 1.32, 0.68);
    boreGrp.add(innerRing);
    tagPart(boreGrp, 'magnet', [0, 0, -0.1]);

    const tableGrp = new THREE.Group();
    const ped = new THREE.Mesh(trackGeo(new THREE.BoxGeometry(0.62, 0.85, 1.2)), blueMat);
    ped.position.set(0, 0.425, 1.55);
    tableGrp.add(ped);
    const mattress = new THREE.Mesh(trackGeo(new THREE.BoxGeometry(0.76, 0.12, 2.35)), whiteMat);
    mattress.position.set(0, 0.91, 1.25);
    tableGrp.add(mattress);
    tagPart(tableGrp, 'table', [0, -0.1, 0.85]);

    const coilGrp = new THREE.Group();
    const arch = new THREE.Mesh(
      trackGeo(new THREE.CylinderGeometry(0.24, 0.24, 0.38, 24, 1, true, 0, Math.PI)),
      tealMat,
    );
    arch.rotation.z = Math.PI / 2;
    arch.rotation.y = Math.PI / 2;
    arch.position.set(0, 0.98, 0.85);
    coilGrp.add(arch);
    tagPart(coilGrp, 'coil', [0, 0.55, 0.55]);
  } else if (deviceId === 'ct') {
    const gantryGrp = new THREE.Group();
    const foot = new THREE.Mesh(trackGeo(new THREE.BoxGeometry(2.5, 0.28, 1.15)), slateMat);
    foot.position.set(0, 0.14, -0.2);
    gantryGrp.add(foot);
    const ring = new THREE.Mesh(trackGeo(new THREE.TorusGeometry(0.95, 0.3, 24, 48)), whiteMat);
    ring.position.set(0, 1.28, -0.2);
    gantryGrp.add(ring);
    const ringAccent = new THREE.Mesh(trackGeo(new THREE.TorusGeometry(0.7, 0.045, 16, 48)), tealMat);
    ringAccent.position.set(0, 1.28, 0.08);
    gantryGrp.add(ringAccent);
    tagPart(gantryGrp, 'gantry', [0, 0.2, -0.45]);

    const tubeGrp = new THREE.Group();
    const indicator = new THREE.Mesh(trackGeo(new THREE.BoxGeometry(0.32, 0.24, 0.28)), amberMat);
    indicator.position.set(0, 2.24, -0.2);
    tubeGrp.add(indicator);
    tagPart(tubeGrp, 'tube', [0, 0.72, 0]);

    const panelGrp = new THREE.Group();
    const panel = new THREE.Mesh(trackGeo(new THREE.BoxGeometry(0.34, 0.26, 0.08)), navyMat);
    panel.position.set(-0.98, 1.55, 0.14);
    panelGrp.add(panel);
    tagPart(panelGrp, 'panel', [-0.6, 0.25, 0.35]);

    const couchGrp = new THREE.Group();
    const ped = new THREE.Mesh(trackGeo(new THREE.BoxGeometry(0.55, 0.85, 0.9)), blueMat);
    ped.position.set(0, 0.425, 1.48);
    couchGrp.add(ped);
    const slab = new THREE.Mesh(trackGeo(new THREE.BoxGeometry(0.68, 0.09, 2.4)), navyMat);
    slab.position.set(0, 0.9, 1.25);
    couchGrp.add(slab);
    tagPart(couchGrp, 'couch', [0, -0.1, 0.9]);
  } else if (deviceId === 'monitor') {
    const stand = new THREE.Group();
    const base = new THREE.Mesh(trackGeo(new THREE.CylinderGeometry(0.45, 0.5, 0.08, 24)), navyMat);
    base.position.set(0, 0.04, 0);
    stand.add(base);
    const pole = new THREE.Mesh(trackGeo(new THREE.CylinderGeometry(0.055, 0.055, 0.85, 16)), chromeMat);
    pole.position.set(0, 0.46, -0.05);
    stand.add(pole);
    tagPart(stand, 'modules', [0, -0.25, -0.2]);

    const body = new THREE.Group();
    const shell = new THREE.Mesh(trackGeo(new THREE.BoxGeometry(1.48, 0.98, 0.34)), whiteMat);
    shell.position.set(0, 1.22, 0);
    body.add(shell);
    const tex = trackTex(makeScreenTexture('monitor', maxAnisotropy));
    const scr = new THREE.Mesh(
      trackGeo(new THREE.PlaneGeometry(1.24, 0.72)),
      trackMat(new THREE.MeshBasicMaterial({ map: tex })),
    );
    scr.position.set(0, 1.28, 0.175);
    body.add(scr);
    tagPart(body, 'screen', [0, 0.35, 0]);

    const alarm = new THREE.Mesh(trackGeo(new THREE.BoxGeometry(0.56, 0.07, 0.12)), redMat);
    alarm.position.set(0, 1.74, 0.02);
    tagPart(alarm, 'alarmBar', [0, 0.7, 0.25]);

    const rack = new THREE.Mesh(trackGeo(new THREE.BoxGeometry(0.28, 0.55, 0.28)), blueMat);
    rack.position.set(0.88, 1.15, 0);
    tagPart(rack, 'modules', [0.55, 0, 0.25]);

    const dial = new THREE.Mesh(trackGeo(new THREE.CylinderGeometry(0.07, 0.07, 0.08, 20)), tealMat);
    dial.rotation.x = Math.PI / 2;
    dial.position.set(0.54, 0.83, 0.19);
    tagPart(dial, 'dial', [0.3, -0.2, 0.45]);
  } else if (deviceId === 'defibrillator') {
    const bodyGrp = new THREE.Group();
    const base = new THREE.Mesh(trackGeo(new THREE.BoxGeometry(1.55, 0.72, 0.92)), whiteMat);
    base.position.set(0, 0.36, 0);
    bodyGrp.add(base);
    const bumper = new THREE.Mesh(trackGeo(new THREE.BoxGeometry(1.6, 0.12, 0.96)), navyMat);
    bumper.position.set(0, 0.06, 0);
    bodyGrp.add(bumper);
    tagPart(bodyGrp, 'capacitor', [0, -0.2, 0]);

    const screenGrp = new THREE.Group();
    const bezel = new THREE.Mesh(trackGeo(new THREE.BoxGeometry(0.92, 0.58, 0.1)), navyMat);
    bezel.position.set(-0.22, 0.82, -0.18);
    bezel.rotation.x = -0.35;
    screenGrp.add(bezel);
    const tex = trackTex(makeScreenTexture('defibrillator', maxAnisotropy));
    const scr = new THREE.Mesh(
      trackGeo(new THREE.PlaneGeometry(0.8, 0.48)),
      trackMat(new THREE.MeshBasicMaterial({ map: tex })),
    );
    scr.position.set(-0.22, 0.835, -0.122);
    scr.rotation.x = -0.35;
    screenGrp.add(scr);
    tagPart(screenGrp, 'screen', [-0.25, 0.55, -0.3]);

    const ctrlGrp = new THREE.Group();
    const knob = new THREE.Mesh(trackGeo(new THREE.CylinderGeometry(0.11, 0.12, 0.07, 20)), tealMat);
    knob.position.set(0.46, 0.75, 0.12);
    ctrlGrp.add(knob);
    const shockBtn = new THREE.Mesh(trackGeo(new THREE.BoxGeometry(0.24, 0.08, 0.14)), redMat);
    shockBtn.position.set(0.46, 0.75, -0.18);
    ctrlGrp.add(shockBtn);
    tagPart(ctrlGrp, 'controls', [0.5, 0.35, 0.3]);

    const padGrp = new THREE.Group();
    for (const side of [-1, 1]) {
      const paddle = new THREE.Mesh(trackGeo(new THREE.BoxGeometry(0.26, 0.14, 0.42)), amberMat);
      paddle.position.set(side * 0.92, 0.52, 0.02);
      padGrp.add(paddle);
      const plate = new THREE.Mesh(trackGeo(new THREE.BoxGeometry(0.2, 0.03, 0.34)), chromeMat);
      plate.position.set(side * 0.92, 0.44, 0.02);
      padGrp.add(plate);
    }
    tagPart(padGrp, 'paddles', [0, 0.45, 0.5]);
  } else if (deviceId === 'ventilator') {
    tagPart(addCasterBase(1.15, 1.05), 'mixer', [0, -0.15, 0]);

    const stand = new THREE.Mesh(trackGeo(new THREE.CylinderGeometry(0.08, 0.1, 0.95, 16)), chromeMat);
    stand.position.set(0, 0.65, -0.08);
    tagPart(stand, 'mixer', [0, -0.05, -0.2]);

    const mixer = new THREE.Group();
    const box = new THREE.Mesh(trackGeo(new THREE.BoxGeometry(0.95, 0.62, 0.78)), whiteMat);
    box.position.set(0, 1.28, 0);
    mixer.add(box);
    const ports = new THREE.Mesh(trackGeo(new THREE.BoxGeometry(0.65, 0.16, 0.12)), blueMat);
    ports.position.set(0, 1.12, 0.42);
    mixer.add(ports);
    tagPart(mixer, 'mixer', [0, 0, 0]);

    const scrGrp = new THREE.Group();
    const bezel = new THREE.Mesh(trackGeo(new THREE.BoxGeometry(1.18, 0.78, 0.09)), navyMat);
    bezel.position.set(0, 2.02, -0.02);
    scrGrp.add(bezel);
    const tex = trackTex(makeScreenTexture('ventilator', maxAnisotropy));
    const scr = new THREE.Mesh(
      trackGeo(new THREE.PlaneGeometry(1.06, 0.66)),
      trackMat(new THREE.MeshBasicMaterial({ map: tex })),
    );
    scr.position.set(0, 2.02, 0.028);
    scrGrp.add(scr);
    tagPart(scrGrp, 'screen', [0, 0.55, -0.25]);

    const hum = new THREE.Mesh(trackGeo(new THREE.CylinderGeometry(0.16, 0.16, 0.28, 20)), tealMat);
    hum.position.set(0.66, 0.96, 0.24);
    tagPart(hum, 'humidifier', [0.55, -0.1, 0.35]);

    const circGrp = new THREE.Group();
    const curve = new THREE.CatmullRomCurve3([
      new THREE.Vector3(0.2, 1.15, 0.48),
      new THREE.Vector3(0.55, 1.35, 0.78),
      new THREE.Vector3(0.66, 1.1, 0.28),
    ]);
    circGrp.add(new THREE.Mesh(trackGeo(new THREE.TubeGeometry(curve, 24, 0.036, 10, false)), tealMat));
    tagPart(circGrp, 'circuit', [0.45, 0.28, 0.6]);
  } else {
    // Infusion pump on IV pole
    const poleGrp = new THREE.Group();
    const base = new THREE.Mesh(trackGeo(new THREE.CylinderGeometry(0.5, 0.55, 0.07, 24)), navyMat);
    base.position.set(0, 0.035, 0);
    poleGrp.add(base);
    const mast = new THREE.Mesh(trackGeo(new THREE.CylinderGeometry(0.035, 0.035, 2.35, 16)), chromeMat);
    mast.position.set(-0.22, 1.2, 0);
    poleGrp.add(mast);
    const bag = new THREE.Mesh(trackGeo(new THREE.BoxGeometry(0.32, 0.46, 0.12)), tealMat);
    bag.position.set(-0.22, 2.08, 0.14);
    poleGrp.add(bag);
    tagPart(poleGrp, 'ivpole', [-0.45, 0.2, -0.2]);

    const pumpBody = new THREE.Mesh(trackGeo(new THREE.BoxGeometry(0.95, 0.68, 0.58)), whiteMat);
    pumpBody.position.set(0.16, 1.05, 0);
    tagPart(pumpBody, 'door', [0, 0, 0]);

    const doorGrp = new THREE.Group();
    const door = new THREE.Mesh(trackGeo(new THREE.BoxGeometry(0.38, 0.54, 0.08)), blueMat);
    door.position.set(0.42, 1.05, 0.32);
    doorGrp.add(door);
    tagPart(doorGrp, 'door', [0.45, 0.05, 0.48]);

    const scrGrp = new THREE.Group();
    const bezel = new THREE.Mesh(trackGeo(new THREE.BoxGeometry(0.52, 0.38, 0.04)), navyMat);
    bezel.position.set(-0.04, 1.12, 0.3);
    scrGrp.add(bezel);
    const tex = trackTex(makeScreenTexture('infusion', maxAnisotropy));
    const scr = new THREE.Mesh(
      trackGeo(new THREE.PlaneGeometry(0.46, 0.32)),
      trackMat(new THREE.MeshBasicMaterial({ map: tex })),
    );
    scr.position.set(-0.04, 1.12, 0.324);
    scrGrp.add(scr);
    tagPart(scrGrp, 'screen', [-0.2, 0.35, 0.45]);

    const sensGrp = new THREE.Group();
    const sensor = new THREE.Mesh(trackGeo(new THREE.BoxGeometry(0.16, 0.14, 0.12)), amberMat);
    sensor.position.set(0.42, 0.78, 0.32);
    sensGrp.add(sensor);
    tagPart(sensGrp, 'sensors', [0.55, -0.35, 0.5]);
  }

  return {
    root,
    partMeshes,
    disposables: { geometries, materials, textures },
    applyExplode: (amount: number) => {
      const clamped = Math.max(0, Math.min(1, amount));
      for (const entry of explodeEntries) {
        entry.obj.position.copy(entry.basePos).addScaledVector(entry.offset, clamped);
      }
    },
  };
}
