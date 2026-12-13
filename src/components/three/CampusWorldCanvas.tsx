"use client";

import { useEffect, useRef, useState } from "react";
import * as THREE from "three";
import { CHAPTERS, useExperience } from "@/components/motion/ExperienceContext";
import { usePrefersReducedMotion } from "@/hooks/usePrefersReducedMotion";

interface CameraPose {
  pos: [number, number, number];
  look: [number, number, number];
}

// Camera viewpoints carefully offset so each landmark sits clearly in view alongside editorial panels
const CAMERA_POSES: CameraPose[] = [
  { pos: [-4.5, 6.2, 17.5], look: [-8.5, 1.2, 7.5] },   // 01 Welcome Pavilion
  { pos: [-4.5, 5.4, 7.0], look: [-10.8, 1.3, -1.5] },  // 02 Personal Studio
  { pos: [-11.5, 6.6, -2.5], look: [-5.5, 1.8, -10.5] },// 03 University Campus
  { pos: [-1.5, 6.5, -2.0], look: [4.5, 1.5, -11.0] },  // 04 Innovation Centre
  { pos: [4.8, 6.2, 5.2], look: [11.5, 1.5, -3.0] },    // 05 Engineering Workshop
  { pos: [3.8, 5.8, 15.2], look: [10.5, 1.5, 7.5] },    // 06 Research Library
  { pos: [-4.8, 5.6, 18.8], look: [2.0, 1.3, 11.5] },   // 07 Achievement Gallery
  { pos: [0.0, 11.5, 15.8], look: [0.0, 0.8, 1.5] },    // 08 Open Courtyard (panoramic closing)
];

const OVERVIEW_POSE: CameraPose = {
  pos: [0.0, 24.5, 25.5],
  look: [0.0, 0.4, 0.0],
};

function lerpTuple(
  a: [number, number, number],
  b: [number, number, number],
  t: number
): [number, number, number] {
  return [
    THREE.MathUtils.lerp(a[0], b[0], t),
    THREE.MathUtils.lerp(a[1], b[1], t),
    THREE.MathUtils.lerp(a[2], b[2], t),
  ];
}

/**
 * Interactive 3D Creative Campus ("THE INTERCONNECTED WORLD").
 * Features 8 clickable architectural landmarks, landscaped gardens, walkways,
 * sunlit soft shadows, smooth camera transitions, and WebGL fallback.
 */
export default function CampusWorldCanvas() {
  const containerRef = useRef<HTMLDivElement>(null);
  const {
    scrollStateRef,
    isCampusOverview,
    hoveredLandmark,
    setHoveredLandmark,
    navigateToChapter,
  } = useExperience();
  const reducedMotion = usePrefersReducedMotion();
  const [webglAvailable, setWebglAvailable] = useState(true);
  const [tooltipPos, setTooltipPos] = useState<{ x: number; y: number } | null>(
    null
  );

  const overviewRef = useRef(isCampusOverview);
  overviewRef.current = isCampusOverview;

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const testCanvas = document.createElement("canvas");
    const gl =
      testCanvas.getContext("webgl2") ||
      testCanvas.getContext("webgl") ||
      testCanvas.getContext("experimental-webgl");

    if (!gl) {
      setWebglAvailable(false);
      return;
    }

    const isMobile = window.innerWidth < 768;
    const pixelRatio = Math.min(window.devicePixelRatio || 1, isMobile ? 1.25 : 1.75);

    const scene = new THREE.Scene();
    scene.background = new THREE.Color(0xf4ede1);
    scene.fog = new THREE.Fog(0xf4ede1, 28, 68);

    const camera = new THREE.PerspectiveCamera(
      42,
      container.clientWidth / Math.max(container.clientHeight, 1),
      0.1,
      120
    );
    camera.position.set(-4.5, 6.2, 17.5);

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({
        antialias: !isMobile,
        powerPreference: "high-performance",
      });
    } catch {
      setWebglAvailable(false);
      return;
    }

    renderer.setPixelRatio(pixelRatio);
    renderer.setSize(container.clientWidth, container.clientHeight);
    renderer.shadowMap.enabled = true;
    renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.05;
    container.appendChild(renderer.domElement);

    // =========================================================================
    // Natural Sunlit Architectural Lighting
    // =========================================================================
    const hemiLight = new THREE.HemisphereLight(0xfffaf0, 0xd8cbb6, 1.05);
    scene.add(hemiLight);

    const sunLight = new THREE.DirectionalLight(0xfff0d8, 1.85);
    sunLight.position.set(22, 32, 18);
    sunLight.castShadow = true;
    sunLight.shadow.mapSize.width = isMobile ? 1024 : 2048;
    sunLight.shadow.mapSize.height = isMobile ? 1024 : 2048;
    sunLight.shadow.camera.near = 4;
    sunLight.shadow.camera.far = 80;
    sunLight.shadow.camera.left = -22;
    sunLight.shadow.camera.right = 22;
    sunLight.shadow.camera.top = 22;
    sunLight.shadow.camera.bottom = -22;
    sunLight.shadow.bias = -0.0005;
    scene.add(sunLight);

    const fillLight = new THREE.DirectionalLight(0xf3d8b6, 0.45);
    fillLight.position.set(-18, 12, -16);
    scene.add(fillLight);

    // =========================================================================
    // Shared Architectural Materials (Cream, Stone, Wood, Terracotta, Earthy Green)
    // =========================================================================
    const matCream = new THREE.MeshStandardMaterial({
      color: 0xf6efe2,
      roughness: 0.78,
      metalness: 0.02,
    });
    const matStone = new THREE.MeshStandardMaterial({
      color: 0xe3d8c5,
      roughness: 0.86,
      metalness: 0.02,
    });
    const matDarkStone = new THREE.MeshStandardMaterial({
      color: 0xc8bba4,
      roughness: 0.88,
    });
    const matTerracotta = new THREE.MeshStandardMaterial({
      color: 0xc65d3b,
      roughness: 0.62,
      metalness: 0.04,
    });
    const matWarmOrange = new THREE.MeshStandardMaterial({
      color: 0xd97736,
      roughness: 0.58,
      metalness: 0.06,
    });
    const matWood = new THREE.MeshStandardMaterial({
      color: 0x936743,
      roughness: 0.7,
      metalness: 0.02,
    });
    const matBrass = new THREE.MeshStandardMaterial({
      color: 0xd4a84f,
      roughness: 0.34,
      metalness: 0.58,
    });
    const matGreenLawn = new THREE.MeshStandardMaterial({
      color: 0x628067,
      roughness: 0.9,
    });
    const matDeepGreen = new THREE.MeshStandardMaterial({
      color: 0x355342,
      roughness: 0.85,
    });
    const matCharcoal = new THREE.MeshStandardMaterial({
      color: 0x2c332e,
      roughness: 0.55,
      metalness: 0.15,
    });
    const matGlass = new THREE.MeshPhysicalMaterial({
      color: 0xfbf5e8,
      transparent: true,
      opacity: 0.45,
      roughness: 0.15,
      metalness: 0.05,
    });

    // =========================================================================
    // Grounds, Landscaped Gardens & Interconnected Stone Walkways
    // =========================================================================
    const groundGeo = new THREE.CircleGeometry(46, 64);
    const groundMesh = new THREE.Mesh(groundGeo, matStone);
    groundMesh.rotation.x = -Math.PI / 2;
    groundMesh.receiveShadow = true;
    scene.add(groundMesh);

    // Subtle botanical lawn terraces
    const lawnDiscGeo = new THREE.CylinderGeometry(16.5, 16.8, 0.12, 48);
    const lawnDisc = new THREE.Mesh(lawnDiscGeo, matGreenLawn);
    lawnDisc.position.y = 0.06;
    lawnDisc.receiveShadow = true;
    scene.add(lawnDisc);

    // Inner stone plaza ring
    const plazaGeo = new THREE.CylinderGeometry(7.2, 7.4, 0.18, 40);
    const plaza = new THREE.Mesh(plazaGeo, matCream);
    plaza.position.set(0, 0.09, 1.5);
    plaza.receiveShadow = true;
    scene.add(plaza);

    // Outer perimeter stone walkway ring
    const ringPathGeo = new THREE.RingGeometry(11.4, 12.8, 64);
    const ringPath = new THREE.Mesh(ringPathGeo, matCream);
    ringPath.rotation.x = -Math.PI / 2;
    ringPath.position.y = 0.14;
    ringPath.receiveShadow = true;
    scene.add(ringPath);

    // Helper: create a stone walkway connecting two points
    const addWalkway = (x1: number, z1: number, x2: number, z2: number, width = 1.1) => {
      const dx = x2 - x1;
      const dz = z2 - z1;
      const len = Math.hypot(dx, dz);
      const pathGeo = new THREE.BoxGeometry(width, 0.14, len);
      const pathMesh = new THREE.Mesh(pathGeo, matCream);
      pathMesh.position.set((x1 + x2) / 2, 0.09, (z1 + z2) / 2);
      pathMesh.rotation.y = Math.atan2(dx, dz);
      pathMesh.receiveShadow = true;
      scene.add(pathMesh);
    };

    // Helper: stylized architectural tree
    const addTree = (x: number, z: number, scale = 1) => {
      const treeGroup = new THREE.Group();
      const trunk = new THREE.Mesh(
        new THREE.CylinderGeometry(0.11 * scale, 0.16 * scale, 1.1 * scale, 8),
        matWood
      );
      trunk.position.y = 0.55 * scale;
      trunk.castShadow = true;

      const canopyA = new THREE.Mesh(
        new THREE.DodecahedronGeometry(0.82 * scale, 0),
        matDeepGreen
      );
      canopyA.position.y = 1.55 * scale;
      canopyA.castShadow = true;

      const canopyB = new THREE.Mesh(
        new THREE.DodecahedronGeometry(0.56 * scale, 0),
        matGreenLawn
      );
      canopyB.position.set(0.35 * scale, 1.25 * scale, 0.25 * scale);
      canopyB.castShadow = true;

      treeGroup.add(trunk, canopyA, canopyB);
      treeGroup.position.set(x, 0.1, z);
      scene.add(treeGroup);
    };

    const treeCoords: [number, number, number][] = [
      [-14.5, 6.0, 1.05], [-14.2, -5.5, 0.95], [-9.2, -13.2, 1.1],
      [-1.0, -14.2, 0.9], [9.5, -12.8, 1.05], [15.0, -6.2, 1.0],
      [14.8, 3.2, 1.15], [13.5, 11.2, 0.95], [6.5, 14.5, 1.0],
      [-4.2, 14.2, 1.08], [-12.8, 11.5, 0.9], [-6.2, 4.2, 0.8],
      [5.5, -4.5, 0.85], [6.2, 4.2, 0.82], [-5.2, -5.2, 0.78],
    ];
    treeCoords.forEach(([tx, tz, sc]) => addTree(tx, tz, sc));

    // =========================================================================
    // 8 Interactive Architectural Landmarks
    // =========================================================================
    const interactiveTargets: THREE.Object3D[] = [];
    const highlightRings: THREE.Mesh[] = [];
    const signatureSculptureParts: THREE.Object3D[] = [];

    const registerBuilding = (
      group: THREE.Group,
      chapterIndex: number,
      x: number,
      z: number,
      ringRadius = 2.9
    ) => {
      group.position.set(x, 0.12, z);

      // Stepped stone foundation plinth
      const plinth = new THREE.Mesh(
        new THREE.CylinderGeometry(ringRadius * 0.92, ringRadius, 0.22, 32),
        matDarkStone
      );
      plinth.position.y = 0.11;
      plinth.receiveShadow = true;
      plinth.castShadow = true;
      group.add(plinth);

      // Subtle hover/active brass ring on ground
      const ringGeo = new THREE.RingGeometry(ringRadius * 1.02, ringRadius * 1.12, 48);
      const ringMat = new THREE.MeshBasicMaterial({
        color: 0xc65d3b,
        side: THREE.DoubleSide,
        transparent: true,
        opacity: 0.0,
      });
      const ring = new THREE.Mesh(ringGeo, ringMat);
      ring.rotation.x = -Math.PI / 2;
      ring.position.y = 0.06;
      group.add(ring);
      highlightRings[chapterIndex] = ring;

      // Tag all meshes inside for raycasting
      group.traverse((child) => {
        if ((child as THREE.Mesh).isMesh) {
          child.userData.chapterIndex = chapterIndex;
          child.castShadow = true;
          child.receiveShadow = true;
        }
      });

      scene.add(group);
      interactiveTargets.push(group);
      addWalkway(0, 1.5, x, z, 0.95);
    };

    // 01. Welcome Pavilion (-9.5, 8.5) + Recurring Architectural Signature Sculpture
    {
      const g = new THREE.Group();
      const colGeo = new THREE.CylinderGeometry(0.14, 0.16, 2.3, 12);
      const colOffsets: [number, number][] = [
        [-1.6, -1.6], [1.6, -1.6], [-1.6, 1.6], [1.6, 1.6],
        [0, -1.7], [0, 1.7],
      ];
      colOffsets.forEach(([cx, cz]) => {
        const col = new THREE.Mesh(colGeo, matCream);
        col.position.set(cx, 1.35, cz);
        g.add(col);
      });

      const canopy = new THREE.Mesh(new THREE.BoxGeometry(4.2, 0.24, 4.2), matWood);
      canopy.position.y = 2.62;
      const trim = new THREE.Mesh(new THREE.BoxGeometry(4.35, 0.1, 4.35), matTerracotta);
      trim.position.y = 2.78;
      g.add(canopy, trim);

      // Architectural "Digital Signature" centerpiece sculpture
      const sigRingA = new THREE.Mesh(
        new THREE.TorusGeometry(0.75, 0.055, 16, 48),
        matTerracotta
      );
      sigRingA.position.y = 1.45;
      const sigRingB = new THREE.Mesh(
        new THREE.TorusGeometry(0.54, 0.04, 16, 48),
        matBrass
      );
      sigRingB.position.y = 1.45;
      sigRingB.rotation.x = Math.PI / 3;
      const sigCore = new THREE.Mesh(
        new THREE.OctahedronGeometry(0.24, 0),
        matDeepGreen
      );
      sigCore.position.y = 1.45;
      g.add(sigRingA, sigRingB, sigCore);
      signatureSculptureParts.push(sigRingA, sigRingB, sigCore);

      registerBuilding(g, 0, -9.5, 8.5, 3.1);
    }

    // 02. Personal Studio (-11.0, -1.5)
    {
      const g = new THREE.Group();
      const base = new THREE.Mesh(new THREE.BoxGeometry(3.4, 2.1, 2.8), matCream);
      base.position.y = 1.25;
      const fin = new THREE.Mesh(new THREE.BoxGeometry(0.35, 2.8, 3.1), matTerracotta);
      fin.position.set(-1.55, 1.6, 0);
      const skylight = new THREE.Mesh(new THREE.BoxGeometry(2.2, 0.65, 1.8), matGlass);
      skylight.position.set(0.25, 2.6, 0);
      const roof = new THREE.Mesh(new THREE.BoxGeometry(3.7, 0.2, 3.1), matWood);
      roof.position.set(0, 2.35, 0);
      g.add(base, fin, skylight, roof);
      registerBuilding(g, 1, -11.0, -1.5, 2.8);
    }

    // 03. University Campus (-5.5, -10.5)
    {
      const g = new THREE.Group();
      const wingL = new THREE.Mesh(new THREE.BoxGeometry(2.0, 2.0, 3.2), matCream);
      wingL.position.set(-1.3, 1.2, 0.2);
      const wingR = new THREE.Mesh(new THREE.BoxGeometry(2.0, 2.0, 3.2), matCream);
      wingR.position.set(1.3, 1.2, 0.2);
      const bridge = new THREE.Mesh(new THREE.BoxGeometry(3.4, 1.3, 1.6), matWood);
      bridge.position.set(0, 1.5, -0.6);
      const tower = new THREE.Mesh(new THREE.BoxGeometry(0.95, 4.3, 0.95), matCream);
      tower.position.set(0, 2.35, -0.9);
      const spire = new THREE.Mesh(new THREE.ConeGeometry(0.75, 1.0, 4), matTerracotta);
      spire.position.set(0, 5.0, -0.9);
      spire.rotation.y = Math.PI / 4;
      const clockFace = new THREE.Mesh(new THREE.CylinderGeometry(0.28, 0.28, 0.08, 16), matCharcoal);
      clockFace.rotation.x = Math.PI / 2;
      clockFace.position.set(0, 3.85, -0.4);
      g.add(wingL, wingR, bridge, tower, spire, clockFace);
      registerBuilding(g, 2, -5.5, -10.5, 3.3);
    }

    // 04. Innovation Centre (4.5, -11.0) — 4-bay sawtooth pavilion
    {
      const g = new THREE.Group();
      const mainHall = new THREE.Mesh(new THREE.BoxGeometry(4.6, 1.8, 2.8), matCream);
      mainHall.position.y = 1.1;
      g.add(mainHall);

      for (let b = 0; b < 4; b++) {
        const bayX = -1.65 + b * 1.1;
        const sawRoof = new THREE.Mesh(
          new THREE.BoxGeometry(1.0, 0.75, 2.9),
          b % 2 === 0 ? matTerracotta : matWarmOrange
        );
        sawRoof.position.set(bayX, 2.25, 0);
        sawRoof.rotation.z = 0.24;
        const louver = new THREE.Mesh(new THREE.BoxGeometry(0.12, 1.5, 2.9), matWood);
        louver.position.set(bayX + 0.45, 1.15, 0);
        g.add(sawRoof, louver);
      }
      registerBuilding(g, 3, 4.5, -11.0, 3.4);
    }

    // 05. Engineering Workshop (11.5, -3.0) — Rotunda with brass orbital skylight
    {
      const g = new THREE.Group();
      const rotunda = new THREE.Mesh(
        new THREE.CylinderGeometry(2.1, 2.2, 2.2, 24),
        matCream
      );
      rotunda.position.y = 1.3;
      const dome = new THREE.Mesh(
        new THREE.SphereGeometry(2.05, 24, 16, 0, Math.PI * 2, 0, Math.PI / 2),
        matGlass
      );
      dome.position.y = 2.38;
      const collar = new THREE.Mesh(
        new THREE.TorusGeometry(2.08, 0.1, 12, 36),
        matWood
      );
      collar.rotation.x = Math.PI / 2;
      collar.position.y = 2.4;
      const orbRing = new THREE.Mesh(
        new THREE.TorusGeometry(1.4, 0.045, 12, 36),
        matBrass
      );
      orbRing.position.y = 3.55;
      orbRing.rotation.x = Math.PI / 4;
      g.add(rotunda, dome, collar, orbRing);
      signatureSculptureParts.push(orbRing);
      registerBuilding(g, 4, 11.5, -3.0, 3.0);
    }

    // 06. Research Library (10.5, 7.5) — Stepped stone sanctuary with timber fins
    {
      const g = new THREE.Group();
      const tier1 = new THREE.Mesh(new THREE.BoxGeometry(3.8, 1.4, 3.2), matCream);
      tier1.position.y = 0.9;
      const tier2 = new THREE.Mesh(new THREE.BoxGeometry(2.6, 1.5, 2.3), matStone);
      tier2.position.y = 2.25;
      const roof = new THREE.Mesh(new THREE.BoxGeometry(2.9, 0.22, 2.6), matTerracotta);
      roof.position.y = 3.1;
      g.add(tier1, tier2, roof);

      for (let f = -3; f <= 3; f++) {
        const fin = new THREE.Mesh(new THREE.BoxGeometry(0.08, 1.6, 0.22), matWood);
        fin.position.set(f * 0.45, 1.0, 1.65);
        g.add(fin);
      }
      registerBuilding(g, 5, 10.5, 7.5, 3.1);
    }

    // 07. Achievement Gallery (2.0, 11.5) — Terracotta arch & colonnade
    {
      const g = new THREE.Group();
      const gallery = new THREE.Mesh(new THREE.BoxGeometry(4.2, 1.9, 2.4), matCream);
      gallery.position.y = 1.15;
      const archL = new THREE.Mesh(new THREE.BoxGeometry(0.45, 2.5, 0.6), matTerracotta);
      archL.position.set(-1.1, 1.45, 1.45);
      const archR = new THREE.Mesh(new THREE.BoxGeometry(0.45, 2.5, 0.6), matTerracotta);
      archR.position.set(1.1, 1.45, 1.45);
      const lintel = new THREE.Mesh(new THREE.BoxGeometry(2.9, 0.42, 0.72), matTerracotta);
      lintel.position.set(0, 2.75, 1.45);
      const crest = new THREE.Mesh(new THREE.BoxGeometry(1.4, 0.25, 0.25), matBrass);
      crest.position.set(0, 3.08, 1.45);
      g.add(gallery, archL, archR, lintel, crest);
      registerBuilding(g, 6, 2.0, 11.5, 3.1);
    }

    // 08. Open Courtyard (0.0, 1.5) — Central gathering amphitheater & reflecting basin
    {
      const g = new THREE.Group();
      const basinRim = new THREE.Mesh(
        new THREE.TorusGeometry(2.15, 0.18, 12, 40),
        matCream
      );
      basinRim.rotation.x = Math.PI / 2;
      basinRim.position.y = 0.25;

      const waterDisc = new THREE.Mesh(
        new THREE.CircleGeometry(2.05, 36),
        new THREE.MeshStandardMaterial({
          color: 0x8ea393,
          roughness: 0.18,
          metalness: 0.25,
        })
      );
      waterDisc.rotation.x = -Math.PI / 2;
      waterDisc.position.y = 0.22;

      // Central signature totem echoing Welcome Pavilion
      const totemBase = new THREE.Mesh(
        new THREE.CylinderGeometry(0.32, 0.45, 0.9, 16),
        matTerracotta
      );
      totemBase.position.y = 0.65;
      const totemOrb = new THREE.Mesh(
        new THREE.TorusGeometry(0.65, 0.045, 14, 42),
        matBrass
      );
      totemOrb.position.y = 1.6;
      g.add(basinRim, waterDisc, totemBase, totemOrb);
      signatureSculptureParts.push(totemOrb);

      // Pergola arc benches
      for (let s = 0; s < 4; s++) {
        const ang = (s / 4) * Math.PI * 2 + Math.PI / 4;
        const bench = new THREE.Mesh(new THREE.BoxGeometry(1.4, 0.35, 0.48), matWood);
        bench.position.set(Math.cos(ang) * 3.1, 0.36, Math.sin(ang) * 3.1);
        bench.rotation.y = -ang + Math.PI / 2;
        g.add(bench);
      }

      registerBuilding(g, 7, 0.0, 1.5, 3.9);
    }

    // Subtle warm sunlit dust motes (very restrained)
    const moteCount = isMobile ? 45 : 90;
    const motePos = new Float32Array(moteCount * 3);
    for (let i = 0; i < moteCount; i++) {
      motePos[i * 3] = (Math.random() - 0.5) * 32;
      motePos[i * 3 + 1] = 1.0 + Math.random() * 8;
      motePos[i * 3 + 2] = (Math.random() - 0.5) * 32;
    }
    const moteGeo = new THREE.BufferGeometry();
    moteGeo.setAttribute("position", new THREE.BufferAttribute(motePos, 3));
    const moteMat = new THREE.PointsMaterial({
      color: 0xd4a84f,
      size: 0.09,
      transparent: true,
      opacity: 0.42,
    });
    const motes = new THREE.Points(moteGeo, moteMat);
    scene.add(motes);

    // =========================================================================
    // Raycasting (Hover & Click Landmarks) + Pointer Parallax
    // =========================================================================
    const raycaster = new THREE.Raycaster();
    const pointerNDC = new THREE.Vector2(0, 0);
    const pointerSmooth = new THREE.Vector2(0, 0);
    let currentHovered: number | null = null;

    const onPointerMove = (e: PointerEvent) => {
      const rect = renderer.domElement.getBoundingClientRect();
      const nx = ((e.clientX - rect.left) / rect.width) * 2 - 1;
      const ny = -((e.clientY - rect.top) / rect.height) * 2 + 1;
      pointerNDC.set(nx, ny);

      raycaster.setFromCamera(pointerNDC, camera);
      const hits = raycaster.intersectObjects(interactiveTargets, true);
      const hitChapter =
        hits.length > 0 && typeof hits[0].object.userData.chapterIndex === "number"
          ? (hits[0].object.userData.chapterIndex as number)
          : null;

      if (hitChapter !== currentHovered) {
        currentHovered = hitChapter;
        setHoveredLandmark(hitChapter);
        document.body.style.cursor = hitChapter !== null ? "pointer" : "auto";
      }

      if (hitChapter !== null) {
        setTooltipPos({ x: e.clientX, y: e.clientY });
      } else {
        setTooltipPos(null);
      }
    };

    const onClick = (e: MouseEvent) => {
      // Only trigger 3D building click if click landed on canvas / non-interactive overlay
      const targetEl = e.target as HTMLElement | null;
      if (targetEl && targetEl.closest("a, button, input, textarea, select, [role='tab']")) {
        return;
      }
      const rect = renderer.domElement.getBoundingClientRect();
      const nx = ((e.clientX - rect.left) / rect.width) * 2 - 1;
      const ny = -((e.clientY - rect.top) / rect.height) * 2 + 1;
      raycaster.setFromCamera(new THREE.Vector2(nx, ny), camera);
      const hits = raycaster.intersectObjects(interactiveTargets, true);
      if (hits.length > 0 && typeof hits[0].object.userData.chapterIndex === "number") {
        navigateToChapter(hits[0].object.userData.chapterIndex as number);
      }
    };

    const onResize = () => {
      if (!container) return;
      const w = container.clientWidth;
      const h = Math.max(container.clientHeight, 1);
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    };

    window.addEventListener("pointermove", onPointerMove, { passive: true });
    window.addEventListener("click", onClick);
    window.addEventListener("resize", onResize);

    const clock = new THREE.Clock();
    const currLook = new THREE.Vector3(-8.5, 1.2, 7.5);
    let frameId = 0;

    const renderFrame = () => {
      const elapsed = clock.getElapsedTime();
      pointerSmooth.lerp(pointerNDC, 0.05);

      let targetPos: [number, number, number];
      let targetLook: [number, number, number];

      if (overviewRef.current) {
        targetPos = [
          OVERVIEW_POSE.pos[0] + pointerSmooth.x * 3.2,
          OVERVIEW_POSE.pos[1],
          OVERVIEW_POSE.pos[2] - pointerSmooth.y * 2.2,
        ];
        targetLook = OVERVIEW_POSE.look;
      } else {
        const cf = THREE.MathUtils.clamp(
          scrollStateRef.current.chapterFloat,
          0,
          CAMERA_POSES.length - 1
        );
        const iA = Math.floor(cf);
        const iB = Math.min(iA + 1, CAMERA_POSES.length - 1);
        const frac = cf - iA;
        targetPos = lerpTuple(CAMERA_POSES[iA].pos, CAMERA_POSES[iB].pos, frac);
        targetLook = lerpTuple(CAMERA_POSES[iA].look, CAMERA_POSES[iB].look, frac);

        targetPos[0] += pointerSmooth.x * 0.55;
        targetPos[1] += pointerSmooth.y * 0.32;
      }

      const damp = reducedMotion ? 1 : 0.055;
      camera.position.x = THREE.MathUtils.lerp(camera.position.x, targetPos[0], damp);
      camera.position.y = THREE.MathUtils.lerp(camera.position.y, targetPos[1], damp);
      camera.position.z = THREE.MathUtils.lerp(camera.position.z, targetPos[2], damp);

      currLook.x = THREE.MathUtils.lerp(currLook.x, targetLook[0], damp);
      currLook.y = THREE.MathUtils.lerp(currLook.y, targetLook[1], damp);
      currLook.z = THREE.MathUtils.lerp(currLook.z, targetLook[2], damp);
      camera.lookAt(currLook);

      // Gentle signature monument rotation
      if (!reducedMotion) {
        signatureSculptureParts.forEach((part, idx) => {
          part.rotation.y = elapsed * (0.4 + idx * 0.08);
          if (idx % 2 === 1) {
            part.rotation.x = Math.PI / 3 + Math.sin(elapsed * 0.6) * 0.14;
          }
        });
        motes.rotation.y = elapsed * 0.025;
      }

      // Highlight hovered/active landmark ring
      const activeIdx = Math.round(scrollStateRef.current.chapterFloat);
      highlightRings.forEach((ring, idx) => {
        if (!ring) return;
        const mat = ring.material as THREE.MeshBasicMaterial;
        const targetOp =
          currentHovered === idx ? 0.85 : activeIdx === idx ? 0.42 : 0.0;
        mat.opacity = THREE.MathUtils.lerp(mat.opacity, targetOp, 0.12);
      });

      renderer.render(scene, camera);

      if (!reducedMotion) {
        frameId = window.requestAnimationFrame(renderFrame);
      }
    };

    renderFrame();

    const onVisibilityChange = () => {
      if (document.hidden && frameId) {
        window.cancelAnimationFrame(frameId);
        frameId = 0;
      } else if (!document.hidden && !reducedMotion && !frameId) {
        frameId = window.requestAnimationFrame(renderFrame);
      }
    };
    document.addEventListener("visibilitychange", onVisibilityChange);

    return () => {
      document.body.style.cursor = "auto";
      if (frameId) window.cancelAnimationFrame(frameId);
      document.removeEventListener("visibilitychange", onVisibilityChange);
      window.removeEventListener("pointermove", onPointerMove);
      window.removeEventListener("click", onClick);
      window.removeEventListener("resize", onResize);
      renderer.dispose();
      if (renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement);
      }
    };
  }, [navigateToChapter, reducedMotion, scrollStateRef, setHoveredLandmark]);

  const hoveredMeta =
    hoveredLandmark !== null ? CHAPTERS[hoveredLandmark] : null;

  return (
    <>
      <div
        ref={containerRef}
        aria-hidden="true"
        className={`fixed inset-0 z-0 overflow-hidden transition-opacity ${
          isCampusOverview ? "pointer-events-auto" : "pointer-events-none"
        }`}
      >
        {!webglAvailable && (
          <div className="campus-drafting-grid absolute inset-0 bg-[#F5EFE4]" />
        )}
      </div>

      {/* Floating Landmark Description Tooltip when hovering a 3D building */}
      {hoveredMeta && tooltipPos && (
        <div
          aria-hidden="true"
          style={{
            left: `${Math.min(tooltipPos.x + 16, (typeof window !== "undefined" ? window.innerWidth : 1200) - 240)}px`,
            top: `${Math.max(tooltipPos.y - 68, 72)}px`,
          }}
          className="pointer-events-none fixed z-50 w-56 border border-[#8B6240]/35 bg-[#FAF6EE]/95 p-3 shadow-lg backdrop-blur-md"
        >
          <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-[#C65D3B]">
            {hoveredMeta.subtitle} · {hoveredMeta.label}
          </p>
          <p className="mt-0.5 font-display text-sm font-bold text-[#1F2421]">
            {hoveredMeta.landmark}
          </p>
          <p className="mt-1 text-[11px] leading-snug text-[#4A524C]">
            Click building to visit
          </p>
        </div>
      )}
    </>
  );
}
