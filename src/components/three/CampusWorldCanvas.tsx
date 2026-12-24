"use client";

import { useEffect, useRef } from "react";
import * as THREE from "three";
import { useExperience } from "@/components/motion/ExperienceContext";
import { usePrefersReducedMotion } from "@/hooks/usePrefersReducedMotion";
import {
  CAMPUS_BUILDING_LIST,
  CAMPUS_SPACES,
  CampusSpaceId,
  CampusSpaceSpec,
} from "@/data/campusSpaces";
import {
  BuildingFloorZone,
  BuildingHookContext,
  CampusPbrMaterials,
  ExhibitMarkerRef,
  SlidingDoorPair,
  WorldColliderRect,
  buildCampusEntrancePlaza,
  buildEducationPavilion,
  buildExperienceHall,
  buildJourneyGallery,
  buildResearchInnovationLab,
  buildTechProjectsHall,
} from "@/lib/campusArchitecture";
import {
  HumanRigAssets,
  createContactShadowTexture,
  createDaylightSkyTexture,
  createWaterNormalTexture,
  instantiateStaticModel,
  loadCampusHdri,
  loadCampusHumanAssets,
  loadPbrSet,
} from "@/lib/campusEnvironmentLoader";
import { buildNaturalEarthEnvironment } from "@/lib/campusNature";
import {
  CampusPopulationSystem,
  populateCampusLife,
} from "@/lib/campusPopulation";

function localToWorld(
  space: CampusSpaceSpec,
  local: [number, number, number]
): THREE.Vector3 {
  const cos = Math.cos(space.rotationY);
  const sin = Math.sin(space.rotationY);
  const [lx, ly, lz] = local;
  const [bx, by, bz] = space.position;
  return new THREE.Vector3(
    bx + lx * cos + lz * sin,
    by + ly,
    bz - lx * sin + lz * cos
  );
}

/**
 * Push an XZ circle of radius `r` cleanly outside axis-aligned wall boxes.
 */
function resolveXzCollisions(
  x: number,
  z: number,
  colliders: WorldColliderRect[],
  radius = 0.45
): { x: number; z: number } {
  let nx = THREE.MathUtils.clamp(x, -46, 46);
  let nz = THREE.MathUtils.clamp(z, -39, 36);

  for (let pass = 0; pass < 2; pass++) {
    for (let i = 0; i < colliders.length; i++) {
      const c = colliders[i];
      const closestX = Math.max(c.minX, Math.min(nx, c.maxX));
      const closestZ = Math.max(c.minZ, Math.min(nz, c.maxZ));
      const dx = nx - closestX;
      const dz = nz - closestZ;
      const distSq = dx * dx + dz * dz;

      if (distSq < radius * radius) {
        const dist = Math.sqrt(distSq);
        if (dist > 0.0001) {
          const push = radius - dist;
          nx += (dx / dist) * push;
          nz += (dz / dist) * push;
        } else {
          const penL = Math.abs(nx - c.minX);
          const penR = Math.abs(c.maxX - nx);
          const penT = Math.abs(nz - c.minZ);
          const penB = Math.abs(c.maxZ - nz);
          const minPen = Math.min(penL, penR, penT, penB);
          if (minPen === penL) nx = c.minX - radius;
          else if (minPen === penR) nx = c.maxX + radius;
          else if (minPen === penT) nz = c.minZ - radius;
          else nz = c.maxZ + radius;
        }
      }
    }
  }
  return { x: nx, z: nz };
}

/**
 * Interactive 3D Innovation Campus combining:
 * - Separate Pointer-Lock & Smooth Drag Mouse-Look camera rotation (clamped pitch, adjustable sensitivity)
 * - Camera-relative horizontal WASD exploration locked to floor elevations (never sinks vertically)
 * - Selective object highlighting & 3D screen-projected entrance indicators
 * - Natural rolling terrain, instanced wind grass, drifting clouds, and varied campus population
 */
export default function CampusWorldCanvas() {
  const containerRef = useRef<HTMLDivElement>(null);
  const reducedMotion = usePrefersReducedMotion();

  const {
    mouseSensitivity,
    setPointerLocked,
    viewState,
    activeSpace,
    setWalkedSpace,
    activeExhibitIndex,
    hoveredSpace,
    hoveredExhibit,
    teleportRequest,
    hudTelemetryRef,
    projectedMarkersRef,
    touchWalkRef,
    saveCurrentCampusPose,
    enterBuilding,
    selectExhibit,
    setHoveredSpace,
    setHoveredExhibit,
    setWebglReady,
    setWebglFailed,
  } = useExperience();

  const stateRef = useRef({
    mouseSensitivity,
    viewState,
    activeSpace,
    activeExhibitIndex,
    hoveredSpace,
    hoveredExhibit,
    saveCurrentCampusPose,
    enterBuilding,
    selectExhibit,
    setHoveredSpace,
    setHoveredExhibit,
    setWalkedSpace,
  });

  useEffect(() => {
    stateRef.current = {
      mouseSensitivity,
      viewState,
      activeSpace,
      activeExhibitIndex,
      hoveredSpace,
      hoveredExhibit,
      saveCurrentCampusPose,
      enterBuilding,
      selectExhibit,
      setHoveredSpace,
      setHoveredExhibit,
      setWalkedSpace,
    };
  }, [
    mouseSensitivity,
    viewState,
    activeSpace,
    activeExhibitIndex,
    hoveredSpace,
    hoveredExhibit,
    saveCurrentCampusPose,
    enterBuilding,
    selectExhibit,
    setHoveredSpace,
    setHoveredExhibit,
    setWalkedSpace,
  ]);

  // First-person explorer state (XZ floor movement strictly independent of camera pitch)
  const playerRef = useRef({
    pos: new THREE.Vector3(0, 0.08, 21),
    vel: new THREE.Vector3(0, 0, 0),
    targetYaw: 0,
    targetPitch: -0.02,
    currentYaw: 0,
    currentPitch: -0.02,
    floorZones: [] as BuildingFloorZone[],
  });

  const wasdRef = useRef({
    w: false,
    a: false,
    s: false,
    d: false,
  });

  useEffect(() => {
    if (teleportRequest.nonce === 0) return;
    const p = playerRef.current;
    const [tx, , tz] = teleportRequest.position;
    let floorY = 0.08;
    for (let i = 0; i < p.floorZones.length; i++) {
      const fz = p.floorZones[i];
      if (tx >= fz.minX && tx <= fz.maxX && tz >= fz.minZ && tz <= fz.maxZ) {
        floorY = fz.floorY;
        break;
      }
    }
    p.pos.set(tx, Math.max(0.08, floorY), tz);
    p.vel.set(0, 0, 0);
    p.targetYaw = teleportRequest.yaw;
    p.targetPitch = teleportRequest.pitch;
    p.currentYaw = teleportRequest.yaw;
    p.currentPitch = teleportRequest.pitch;
  }, [teleportRequest]);

  // WASD keyboard listener (horizontal movement only, ignores text inputs)
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      const target = e.target as HTMLElement | null;
      if (
        target &&
        (target.tagName === "INPUT" ||
          target.tagName === "TEXTAREA" ||
          target.tagName === "SELECT")
      ) {
        return;
      }
      const k = e.key.toLowerCase();
      if (k === "w" || k === "a" || k === "s" || k === "d") {
        wasdRef.current[k] = true;
      }
    };
    const onKeyUp = (e: KeyboardEvent) => {
      const k = e.key.toLowerCase();
      if (k === "w" || k === "a" || k === "s" || k === "d") {
        wasdRef.current[k] = false;
      }
    };
    const onBlur = () => {
      wasdRef.current = { w: false, a: false, s: false, d: false };
    };

    window.addEventListener("keydown", onKeyDown);
    window.addEventListener("keyup", onKeyUp);
    window.addEventListener("blur", onBlur);
    return () => {
      window.removeEventListener("keydown", onKeyDown);
      window.removeEventListener("keyup", onKeyUp);
      window.removeEventListener("blur", onBlur);
    };
  }, []);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({
        antialias: true,
        powerPreference: "high-performance",
        alpha: false,
      });
    } catch {
      setWebglFailed(true);
      return;
    }

    let disposed = false;
    const isDisposed = () => disposed;

    const width = container.clientWidth || window.innerWidth;
    const height = container.clientHeight || window.innerHeight;
    const isMobileGpu = width < 768;
    renderer.setPixelRatio(
      Math.min(window.devicePixelRatio, isMobileGpu ? 1.5 : 2)
    );
    renderer.setSize(width, height);
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.08;
    renderer.shadowMap.enabled = true;
    renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    container.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    const initialSky = createDaylightSkyTexture();
    scene.background = initialSky;
    scene.environment = initialSky;
    scene.fog = new THREE.FogExp2(0xe6e8e3, 0.0044);

    const camera = new THREE.PerspectiveCamera(58, width / height, 0.18, 260);
    camera.position.set(0, 12.2, 34);

    const camPos = new THREE.Vector3(0, 12.2, 34);
    const lookQuat = new THREE.Quaternion();
    const targetEuler = new THREE.Euler(0, 0, 0, "YXZ");

    const disposables: (THREE.Texture | THREE.Material)[] = [initialSky];
    let hdriDisposer: (() => void) | null = null;
    const animatedParts: THREE.Object3D[] = [];
    const slidingDoors: SlidingDoorPair[] = [];
    const exhibitMarkers: ExhibitMarkerRef[] = [];
    const colliders: WorldColliderRect[] = [];
    const floorZones: BuildingFloorZone[] = [];
    const interactiveRoots: THREE.Object3D[] = [];
    const buildingGroups = new Map<CampusSpaceId, THREE.Group>();

    // Daytime Lighting
    const hemi = new THREE.HemisphereLight(0xf6f9fc, 0x8f8a79, 1.05);
    scene.add(hemi);

    const sun = new THREE.DirectionalLight(0xfff4df, 2.45);
    sun.position.set(34, 48, 28);
    sun.castShadow = true;
    const shadowRes = isMobileGpu ? 1024 : 2048;
    sun.shadow.mapSize.set(shadowRes, shadowRes);
    sun.shadow.camera.near = 5;
    sun.shadow.camera.far = 140;
    sun.shadow.camera.left = -46;
    sun.shadow.camera.right = 46;
    sun.shadow.camera.top = 46;
    sun.shadow.camera.bottom = -46;
    sun.shadow.bias = -0.0005;
    sun.shadow.normalBias = 0.03;
    scene.add(sun);

    const fill = new THREE.DirectionalLight(0xd9e8f5, 0.68);
    fill.position.set(-32, 18, -24);
    scene.add(fill);

    void loadCampusHdri(renderer)
      .then((res) => {
        if (disposed) {
          res.dispose();
          return;
        }
        hdriDisposer = res.dispose;
        scene.environment = res.envTexture;
        scene.background = res.envTexture;
        scene.backgroundBlurriness = 0.04;
      })
      .catch(() => {});

    // Shared 1K PBR Texture Sets
    const grassPbr = loadPbrSet("leafy_grass", 26, 26);
    const granitePbr = loadPbrSet("granite_tile_04", 12, 12);
    const travertinePbr = loadPbrSet("beige_wall_001", 3, 2);
    const concretePbr = loadPbrSet("concrete_wall_008", 3, 2);
    const oakPbr = loadPbrSet("oak_veneer_01", 3, 2);
    const waterNormalTex = createWaterNormalTexture(5, 8);
    const aoTexture = createContactShadowTexture();

    [grassPbr, granitePbr, travertinePbr, concretePbr, oakPbr].forEach((set) =>
      disposables.push(set.map, set.normalMap, set.roughnessMap)
    );
    disposables.push(waterNormalTex, aoTexture);

    const materials: CampusPbrMaterials = {
      travertine: new THREE.MeshStandardMaterial({
        map: travertinePbr.map,
        normalMap: travertinePbr.normalMap,
        roughnessMap: travertinePbr.roughnessMap,
        roughness: 0.85,
        metalness: 0.04,
      }),
      concrete: new THREE.MeshStandardMaterial({
        map: concretePbr.map,
        normalMap: concretePbr.normalMap,
        roughnessMap: concretePbr.roughnessMap,
        roughness: 0.82,
        metalness: 0.06,
      }),
      oak: new THREE.MeshStandardMaterial({
        map: oakPbr.map,
        normalMap: oakPbr.normalMap,
        roughnessMap: oakPbr.roughnessMap,
        roughness: 0.65,
        metalness: 0.04,
      }),
      granite: new THREE.MeshStandardMaterial({
        map: granitePbr.map,
        normalMap: granitePbr.normalMap,
        roughnessMap: granitePbr.roughnessMap,
        roughness: 0.72,
        metalness: 0.08,
      }),
      steel: new THREE.MeshStandardMaterial({
        color: 0x2c3438,
        roughness: 0.36,
        metalness: 0.78,
      }),
      basalt: new THREE.MeshStandardMaterial({
        color: 0x262928,
        roughness: 0.58,
        metalness: 0.25,
      }),
      terracotta: new THREE.MeshStandardMaterial({
        color: 0xc65d3b,
        roughness: 0.72,
        metalness: 0.08,
      }),
      brass: new THREE.MeshStandardMaterial({
        color: 0xc99c49,
        roughness: 0.28,
        metalness: 0.86,
      }),
      glass: new THREE.MeshPhysicalMaterial({
        color: 0xdff0f5,
        transmission: 0.76,
        opacity: 0.5,
        transparent: true,
        roughness: 0.08,
        metalness: 0.05,
        ior: 1.5,
        reflectivity: 0.78,
        depthWrite: false,
      }),
      warmInteriorWall: new THREE.MeshStandardMaterial({
        color: 0xf4eee3,
        roughness: 0.82,
        metalness: 0.02,
      }),
      warmCoveLight: new THREE.MeshBasicMaterial({
        color: 0xfff3db,
      }),
      labFloor: new THREE.MeshStandardMaterial({
        map: granitePbr.map,
        normalMap: granitePbr.normalMap,
        color: 0xebebe6,
        roughness: 0.55,
        metalness: 0.12,
      }),
      water: new THREE.MeshPhysicalMaterial({
        color: 0x45736e,
        normalMap: waterNormalTex,
        normalScale: new THREE.Vector2(0.32, 0.32),
        roughness: 0.1,
        metalness: 0.12,
        reflectivity: 0.92,
        clearcoat: 0.95,
        clearcoatRoughness: 0.08,
      }),
      turf: new THREE.MeshStandardMaterial({
        map: grassPbr.map,
        normalMap: grassPbr.normalMap,
        roughnessMap: grassPbr.roughnessMap,
        roughness: 0.92,
        metalness: 0.02,
      }),
    };

    Object.values(materials).forEach((m) => disposables.push(m));

    // =========================================================================
    // 1. NATURAL EARTH TERRAIN, ROLLING HILLS, GRASS, CLOUDS, TREES & PATHS
    // =========================================================================
    const natureWorld = buildNaturalEarthEnvironment(
      scene,
      materials,
      colliders,
      isDisposed
    );

    const landscape = new THREE.Group();

    const spineWalk = new THREE.Mesh(
      new THREE.BoxGeometry(9.2, 0.08, 66),
      materials.granite
    );
    spineWalk.position.set(0, 0.04, 4);
    spineWalk.receiveShadow = true;
    landscape.add(spineWalk);

    [-4, 18].forEach((zAxis) => {
      const cross = new THREE.Mesh(
        new THREE.BoxGeometry(40, 0.08, 5.2),
        materials.granite
      );
      cross.position.set(0, 0.04, zAxis);
      cross.receiveShadow = true;
      landscape.add(cross);
    });

    const canalRim = new THREE.Mesh(
      new THREE.BoxGeometry(3.4, 0.14, 22),
      materials.basalt
    );
    canalRim.position.set(0, 0.07, -6);
    const canalWater = new THREE.Mesh(
      new THREE.BoxGeometry(2.8, 0.16, 21.4),
      materials.water
    );
    canalWater.position.set(0, 0.08, -6);
    landscape.add(canalRim, canalWater);
    colliders.push({ minX: -1.7, maxX: 1.7, minZ: -17.0, maxZ: 5.0 });

    const gardenBeds: [number, number, number, number][] = [
      [-9.5, -15, 7.2, 6.2],
      [9.5, -15, 7.2, 6.2],
      [-9.5, 7, 7.2, 6.2],
      [9.5, 7, 7.2, 6.2],
    ];
    gardenBeds.forEach(([x, z, w, d]) => {
      const curb = new THREE.Mesh(
        new THREE.BoxGeometry(w + 0.35, 0.24, d + 0.35),
        materials.basalt
      );
      curb.position.set(x, 0.12, z);
      const bed = new THREE.Mesh(new THREE.BoxGeometry(w, 0.28, d), materials.turf);
      bed.position.set(x, 0.14, z);
      landscape.add(curb, bed);
    });

    scene.add(landscape);

    // =========================================================================
    // 2. SIX CAMPUS SPACES WITH INTERIOR LIGHTING & COLLISION GEOMETRY
    // =========================================================================
    const hookCtx: BuildingHookContext = {
      materials,
      aoTexture,
      disposables,
      animatedParts,
      slidingDoors,
      exhibitMarkers,
      colliders,
      floorZones,
    };

    const builders: Record<
      CampusSpaceId,
      (ctx: BuildingHookContext, isDisposed: () => boolean) => THREE.Group
    > = {
      entrance: buildCampusEntrancePlaza,
      "tech-projects": buildTechProjectsHall,
      "research-lab": buildResearchInnovationLab,
      experience: buildExperienceHall,
      education: buildEducationPavilion,
      journey: buildJourneyGallery,
    };

    Object.values(CAMPUS_SPACES).forEach((space) => {
      const group = builders[space.id](hookCtx, isDisposed);
      group.position.set(...space.position);
      group.rotation.y = space.rotationY;

      group.traverse((obj) => {
        if ((obj as THREE.Mesh).isMesh) {
          const mesh = obj as THREE.Mesh;
          mesh.castShadow = mesh.material !== materials.glass;
          mesh.receiveShadow = true;
          if (!mesh.userData.spaceId) {
            mesh.userData.spaceId = space.id;
          }
          interactiveRoots.push(mesh);
        }
      });

      if (space.id !== "entrance") {
        const lightMain = new THREE.PointLight(0xfff1dc, 14, 22, 1.35);
        lightMain.position.set(0, 4.35, -0.4);
        const lightRear = new THREE.PointLight(0xfff5e4, 7.5, 16, 1.4);
        lightRear.position.set(0, 3.8, -2.8);
        group.add(lightMain, lightRear);
      }

      scene.add(group);
      buildingGroups.set(space.id, group);
    });

    playerRef.current.floorZones = floorZones;

    // Landmark beacons & glowing entrance threshold strips for selective hover highlighting
    const aerialIndicators = new Map<CampusSpaceId, THREE.Mesh>();
    const entranceThresholdStrips = new Map<CampusSpaceId, THREE.Mesh>();

    CAMPUS_BUILDING_LIST.forEach((bldg) => {
      const ringMat = new THREE.MeshStandardMaterial({
        color: new THREE.Color(bldg.accentHex),
        emissive: new THREE.Color(bldg.accentHex),
        emissiveIntensity: 0.35,
        roughness: 0.3,
        metalness: 0.4,
      });
      disposables.push(ringMat);
      const pin = new THREE.Mesh(
        new THREE.OctahedronGeometry(0.45, 0),
        ringMat
      );
      pin.position.set(bldg.position[0], 7.4, bldg.position[2]);
      pin.userData.spaceId = bldg.id;
      interactiveRoots.push(pin);
      scene.add(pin);
      aerialIndicators.set(bldg.id, pin);

      // Luminous doorway guide strip on terrace entrance
      const stripMat = new THREE.MeshStandardMaterial({
        color: new THREE.Color(bldg.accentHex),
        emissive: new THREE.Color(bldg.accentHex),
        emissiveIntensity: 0.25,
        roughness: 0.4,
      });
      disposables.push(stripMat);
      const stripPos = localToWorld(bldg, [0, 0.39, 4.45]);
      const strip = new THREE.Mesh(
        new THREE.BoxGeometry(3.2, 0.04, 0.35),
        stripMat
      );
      strip.position.copy(stripPos);
      strip.rotation.y = bldg.rotationY;
      strip.userData.spaceId = bldg.id;
      interactiveRoots.push(strip);
      scene.add(strip);
      entranceThresholdStrips.set(bldg.id, strip);
    });

    // =========================================================================
    // 3. CAMPUS STREET LAMPS
    // =========================================================================
    [
      [-5.2, -16],
      [5.2, -16],
      [-5.2, 4],
      [5.2, 4],
      [-5.2, 22],
      [5.2, 22],
    ].forEach(([lx, lz]) => {
      void instantiateStaticModel(
        "/assets/models/street_lamp_01/street_lamp_01.gltf",
        3.9
      )
        .then((lamp) => {
          if (disposed) return;
          lamp.position.set(lx, 0, lz);
          scene.add(lamp);
        })
        .catch(() => {});
    });

    // =========================================================================
    // 4. LIVING CAMPUS POPULATION (LOD + VARIED CLOTHED ACTORS)
    // =========================================================================
    let campusPopulation: CampusPopulationSystem | null = null;

    void loadCampusHumanAssets(1.55)
      .then((assets: HumanRigAssets) => {
        if (disposed) return;
        campusPopulation = populateCampusLife(scene, buildingGroups, assets);
      })
      .catch(() => {});

    // =========================================================================
    // 5. POINTER-LOCK MOUSE-LOOK + CLICK INTERACTION
    // =========================================================================
    const raycaster = new THREE.Raycaster();
    const pointerNdc = new THREE.Vector2();

    let isDragging = false;
    let dragDistance = 0;
    let lastClientX = 0;
    let lastClientY = 0;

    const hitTest = (clientX: number, clientY: number) => {
      if (document.pointerLockElement === renderer.domElement) {
        pointerNdc.set(0, 0);
      } else {
        const rect = renderer.domElement.getBoundingClientRect();
        pointerNdc.x = ((clientX - rect.left) / rect.width) * 2 - 1;
        pointerNdc.y = -((clientY - rect.top) / rect.height) * 2 + 1;
      }
      raycaster.setFromCamera(pointerNdc, camera);
      const hits = raycaster.intersectObjects(interactiveRoots, false);
      return hits[0]?.object ?? null;
    };

    const onPointerLockChange = () => {
      const locked = document.pointerLockElement === renderer.domElement;
      setPointerLocked(locked);
      renderer.domElement.style.cursor = locked ? "none" : "default";
    };

    const onPointerDown = (e: PointerEvent) => {
      if (document.pointerLockElement === renderer.domElement) return;
      isDragging = true;
      dragDistance = 0;
      lastClientX = e.clientX;
      lastClientY = e.clientY;
    };

    const onPointerMove = (e: PointerEvent) => {
      const st = stateRef.current;

      // 1) Pointer Lock Mouselook (separate from WASD, spike-guarded & pitch-clamped)
      if (document.pointerLockElement === renderer.domElement) {
        const sens = st.mouseSensitivity * 0.0021;
        const dx = THREE.MathUtils.clamp(e.movementX, -100, 100);
        const dy = THREE.MathUtils.clamp(e.movementY, -100, 100);
        playerRef.current.targetYaw -= dx * sens;
        playerRef.current.targetPitch = THREE.MathUtils.clamp(
          playerRef.current.targetPitch - dy * sens,
          -1.18,
          1.18
        );
      } else if (isDragging) {
        const dx = e.clientX - lastClientX;
        const dy = e.clientY - lastClientY;
        dragDistance += Math.hypot(dx, dy);
        lastClientX = e.clientX;
        lastClientY = e.clientY;

        if (st.viewState !== "welcome" && st.activeExhibitIndex === null) {
          const sens = st.mouseSensitivity * 0.003;
          playerRef.current.targetYaw -= dx * sens;
          playerRef.current.targetPitch = THREE.MathUtils.clamp(
            playerRef.current.targetPitch - dy * sens,
            -1.18,
            1.18
          );
        }
        renderer.domElement.style.cursor = "grabbing";
        return;
      }

      // 2) Raycast interactive buildings / exhibits cleanly
      const hit = hitTest(e.clientX, e.clientY);
      if (!hit) {
        if (document.pointerLockElement !== renderer.domElement) {
          renderer.domElement.style.cursor = "default";
        }
        if (st.hoveredSpace !== null) st.setHoveredSpace(null);
        if (st.hoveredExhibit !== null) st.setHoveredExhibit(null);
        return;
      }

      const spaceId = hit.userData.spaceId as CampusSpaceId | undefined;
      const exhibitIdx = hit.userData.exhibitIndex as number | undefined;

      if (typeof exhibitIdx === "number" && spaceId) {
        const ex = CAMPUS_SPACES[spaceId].exhibits[exhibitIdx];
        if (document.pointerLockElement !== renderer.domElement) {
          renderer.domElement.style.cursor = "pointer";
        }
        st.setHoveredExhibit({
          spaceId,
          exhibitIndex: exhibitIdx,
          label: ex?.label ?? "Exhibit",
          sublabel: ex?.sublabel ?? "Interactive Showcase",
        });
        if (st.hoveredSpace !== null) st.setHoveredSpace(null);
      } else if (spaceId && st.viewState !== "interior") {
        if (document.pointerLockElement !== renderer.domElement) {
          renderer.domElement.style.cursor = "pointer";
        }
        st.setHoveredSpace(spaceId);
        if (st.hoveredExhibit !== null) st.setHoveredExhibit(null);
      } else {
        if (document.pointerLockElement !== renderer.domElement) {
          renderer.domElement.style.cursor = "default";
        }
        if (st.hoveredSpace !== null) st.setHoveredSpace(null);
        if (st.hoveredExhibit !== null) st.setHoveredExhibit(null);
      }
    };

    const onPointerUp = (e: PointerEvent) => {
      const locked = document.pointerLockElement === renderer.domElement;
      const wasClick = locked || (isDragging && dragDistance < 7);
      isDragging = false;
      if (!locked) {
        renderer.domElement.style.cursor = "default";
      }
      if (!wasClick) return;

      const st = stateRef.current;
      const hit = hitTest(e.clientX, e.clientY);

      if (hit) {
        const spaceId = hit.userData.spaceId as CampusSpaceId | undefined;
        const exhibitIdx = hit.userData.exhibitIndex as number | undefined;

        if (typeof exhibitIdx === "number" && spaceId) {
          if (st.activeSpace !== spaceId) {
            const p = playerRef.current;
            if (st.viewState === "campus") {
              st.saveCurrentCampusPose([p.pos.x, 0.08, p.pos.z], p.currentYaw);
            }
            st.enterBuilding(spaceId, exhibitIdx);
          } else {
            st.selectExhibit(exhibitIdx);
          }
          return;
        }

        if (spaceId && st.viewState !== "interior") {
          const p = playerRef.current;
          if (st.viewState === "campus") {
            st.saveCurrentCampusPose([p.pos.x, 0.08, p.pos.z], p.currentYaw);
          }
          st.enterBuilding(spaceId, spaceId === "entrance" ? 0 : null);
          return;
        }
      }

      // Request Pointer Lock only on fine-pointer desktop/laptop devices
      const isFinePointer =
        typeof window !== "undefined" &&
        window.matchMedia?.("(hover: hover) and (pointer: fine)").matches;
      if (
        isFinePointer &&
        !locked &&
        st.viewState !== "welcome" &&
        st.activeExhibitIndex === null
      ) {
        try {
          renderer.domElement.requestPointerLock();
        } catch {
          // Graceful drag-look remains active if blocked
        }
      }
    };

    document.addEventListener("pointerlockchange", onPointerLockChange);
    renderer.domElement.addEventListener("pointerdown", onPointerDown);
    window.addEventListener("pointermove", onPointerMove);
    window.addEventListener("pointerup", onPointerUp);

    const onResize = () => {
      if (!container || disposed) return;
      const w = container.clientWidth || window.innerWidth;
      const h = container.clientHeight || window.innerHeight;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    };
    window.addEventListener("resize", onResize);

    const onContextLost = (e: Event) => {
      e.preventDefault();
      setWebglFailed(true);
    };
    renderer.domElement.addEventListener("webglcontextlost", onContextLost);

    // =========================================================================
    // 6. MAIN SIMULATION LOOP & LANDMARK SCREEN PROJECTION
    // =========================================================================
    const clock = new THREE.Clock();
    let rafId = 0;
    let lastZoneTitle = "";
    const projVec = new THREE.Vector3();

    const landmarkAnchors = CAMPUS_BUILDING_LIST.map((b) => ({
      spaceId: b.id,
      label: b.shortLabel,
      numberLabel: b.numberLabel,
      doorWorld: localToWorld(b, [0, 3.8, 4.1]),
    }));

    const sampleFloorHeight = (
      x: number,
      z: number
    ): { y: number; zoneName: string; spaceId: CampusSpaceId | null } => {
      for (let i = 0; i < floorZones.length; i++) {
        const fz = floorZones[i];
        if (x >= fz.minX && x <= fz.maxX && z >= fz.minZ && z <= fz.maxZ) {
          return {
            y: Math.max(0.08, fz.floorY),
            zoneName: CAMPUS_SPACES[fz.spaceId].title,
            spaceId: fz.spaceId,
          };
        }
      }
      return { y: 0.08, zoneName: "Main Campus Courtyard", spaceId: null };
    };

    const animate = () => {
      if (disposed) return;
      rafId = window.requestAnimationFrame(animate);
      const dt = Math.min(clock.getDelta(), 0.05);
      const elapsed = clock.elapsedTime;
      const st = stateRef.current;
      const p = playerRef.current;

      natureWorld.update(dt, elapsed, reducedMotion);

      if (!reducedMotion) {
        campusPopulation?.update(dt, elapsed, p.pos);
        waterNormalTex.offset.y = (elapsed * 0.024) % 1;
        waterNormalTex.offset.x = Math.sin(elapsed * 0.25) * 0.014;

        animatedParts.forEach((part, idx) => {
          if (idx < 2) {
            part.rotation.y += dt * (idx === 0 ? 0.28 : -0.36);
            part.rotation.z = Math.sin(elapsed * 0.6 + idx) * 0.12;
          } else {
            part.rotation.y = Math.sin(elapsed * 0.75 + idx) * 0.35;
          }
        });
      }

      // Selective Highlight: Highlight ONLY hovered exhibit beacon/ring
      exhibitMarkers.forEach((mk, idx) => {
        mk.ring.visible = true;
        mk.beacon.visible = true;
        if (!reducedMotion) {
          mk.beacon.rotation.y += dt * 1.3;
        }
        const isHovered =
          st.hoveredExhibit?.spaceId === mk.spaceId &&
          st.hoveredExhibit?.exhibitIndex === mk.exhibitIndex;
        const isSelected =
          st.activeSpace === mk.spaceId &&
          st.activeExhibitIndex === mk.exhibitIndex;
        const bump = isHovered || isSelected;
        mk.beacon.position.y =
          (mk.spaceId === "entrance" ? 0.22 : 0.44) +
          (bump ? 1.92 : 1.55) +
          (reducedMotion ? 0 : Math.sin(elapsed * 2.4 + idx) * 0.07);
        const s = isHovered ? 1.48 : isSelected ? 1.32 : 0.92;
        mk.ring.scale.set(s, s, 1);
        (mk.beacon.material as THREE.MeshStandardMaterial).emissiveIntensity =
          isHovered ? 1.15 : isSelected ? 0.85 : 0.38;
      });

      // Selective Highlight: Highlight ONLY hovered building beacon & doorway threshold
      aerialIndicators.forEach((pin, bldgId) => {
        const showPin = st.viewState === "welcome" || st.viewState === "campus";
        pin.visible = showPin;
        const isHovered = st.hoveredSpace === bldgId;
        if (showPin) {
          if (!reducedMotion) pin.rotation.y += dt * 1.1;
          pin.position.y =
            (isHovered ? 8.1 : 7.3) +
            (reducedMotion ? 0 : Math.sin(elapsed * 2.1) * 0.18);
          pin.scale.setScalar(isHovered ? 1.48 : 0.95);
          (pin.material as THREE.MeshStandardMaterial).emissiveIntensity =
            isHovered ? 1.1 : 0.35;
        }
        const strip = entranceThresholdStrips.get(bldgId);
        if (strip) {
          (strip.material as THREE.MeshStandardMaterial).emissiveIntensity =
            isHovered ? 1.15 : 0.28;
        }
      });

      // Automatic Proximity Sliding Entrance Doors
      slidingDoors.forEach((pair) => {
        const bldg = CAMPUS_SPACES[pair.spaceId];
        const doorWorld = localToWorld(bldg, [0, 0.5, 3.85]);
        const playerNear =
          Math.hypot(p.pos.x - doorWorld.x, p.pos.z - doorWorld.z) < 7.2;
        const openByClick =
          (st.viewState === "approaching" || st.viewState === "interior") &&
          st.activeSpace === pair.spaceId;
        const open = Boolean(playerNear || openByClick);
        const targetOffset = open ? 1.3 : 0;
        pair.leftLeaf.position.x = THREE.MathUtils.lerp(
          pair.leftLeaf.position.x,
          pair.leftClosedX - targetOffset,
          1 - Math.exp(-6.5 * dt)
        );
        pair.rightLeaf.position.x = THREE.MathUtils.lerp(
          pair.rightLeaf.position.x,
          pair.rightClosedX + targetOffset,
          1 - Math.exp(-6.5 * dt)
        );
      });

      // =======================================================================
      // CAMERA-RELATIVE HORIZONTAL WASD MOVEMENT (ZERO VERTICAL Y DRIFT)
      // =======================================================================
      if (st.viewState === "welcome") {
        camPos.lerp(new THREE.Vector3(0, 12.2, 34), 1 - Math.exp(-4 * dt));
        camera.position.copy(camPos);
        camera.lookAt(0, 2.0, 2);
      } else if (st.viewState === "approaching") {
        const space = CAMPUS_SPACES[st.activeSpace];
        const appCam = new THREE.Vector3(...space.approachCameraPos);
        const appLook = new THREE.Vector3(...space.approachTarget);
        camPos.lerp(appCam, 1 - Math.exp(-5.5 * dt));
        camera.position.copy(camPos);
        camera.lookAt(appLook);
      } else if (st.activeExhibitIndex !== null) {
        const space = CAMPUS_SPACES[st.activeSpace];
        const ex = space.exhibits[st.activeExhibitIndex];
        if (ex) {
          const focusLook = localToWorld(space, [
            ex.localPosition[0],
            ex.localPosition[1] + 0.25,
            ex.localPosition[2],
          ]);
          const focusCam = localToWorld(space, ex.focusCameraOffset);
          focusCam.y = Math.max(p.pos.y + 1.5, focusCam.y);
          camPos.lerp(focusCam, 1 - Math.exp(-5.2 * dt));
          camera.position.copy(camPos);
          camera.lookAt(focusLook);
        }
      } else {
        // First-person mouse-look rotation smoothing
        const rotAlpha = 1 - Math.exp(-(reducedMotion ? 30 : 22) * dt);
        p.currentYaw = THREE.MathUtils.lerp(
          p.currentYaw,
          p.targetYaw,
          rotAlpha
        );
        p.currentPitch = THREE.MathUtils.lerp(
          p.currentPitch,
          p.targetPitch,
          rotAlpha
        );

        // Camera-facing XZ forward & right unit vectors
        const fwdX = -Math.sin(p.currentYaw);
        const fwdZ = -Math.cos(p.currentYaw);
        const rightX = Math.cos(p.currentYaw);
        const rightZ = -Math.sin(p.currentYaw);

        const keys = wasdRef.current;
        const touch = touchWalkRef.current;
        let moveF = touch.forward;
        let moveR = touch.right;
        if (keys.w) moveF += 1;
        if (keys.s) moveF -= 1;
        if (keys.d) moveR += 1;
        if (keys.a) moveR -= 1;

        const len = Math.hypot(moveF, moveR);
        if (len > 1) {
          moveF /= len;
          moveR /= len;
        }

        const speed = 5.8;
        const wishX = (fwdX * moveF + rightX * moveR) * speed;
        const wishZ = (fwdZ * moveF + rightZ * moveR) * speed;

        const accel = len > 0.05 ? 11.5 : 9.5;
        const velAlpha = 1 - Math.exp(-accel * dt);
        p.vel.x = THREE.MathUtils.lerp(p.vel.x, wishX, velAlpha);
        p.vel.z = THREE.MathUtils.lerp(p.vel.z, wishZ, velAlpha);

        const nextX = p.pos.x + p.vel.x * dt;
        const resX = resolveXzCollisions(nextX, p.pos.z, colliders, 0.45);
        const nextZ = p.pos.z + p.vel.z * dt;
        const resXZ = resolveXzCollisions(resX.x, nextZ, colliders, 0.45);
        p.pos.x = resXZ.x;
        p.pos.z = resXZ.z;

        // Ground height strictly follows physical floor >= 0.08
        const floorInfo = sampleFloorHeight(p.pos.x, p.pos.z);
        const targetFloorY = Math.max(0.08, floorInfo.y);
        p.pos.y = THREE.MathUtils.lerp(
          p.pos.y,
          targetFloorY,
          1 - Math.exp(-16 * dt)
        );
        if (p.pos.y < 0.08) p.pos.y = 0.08;

        if (floorInfo.zoneName !== lastZoneTitle) {
          lastZoneTitle = floorInfo.zoneName;
          st.setWalkedSpace(floorInfo.spaceId);
        }

        camPos.set(p.pos.x, p.pos.y + 1.68, p.pos.z);
        camera.position.copy(camPos);
        targetEuler.set(p.currentPitch, p.currentYaw, 0, "YXZ");
        lookQuat.setFromEuler(targetEuler);
        camera.quaternion.copy(lookQuat);
      }

      // Sync lightweight HUD telemetry + screen-projected entrance indicators
      hudTelemetryRef.current.x = p.pos.x;
      hudTelemetryRef.current.z = p.pos.z;
      hudTelemetryRef.current.yaw = p.currentYaw;

      camera.updateMatrixWorld();
      const markers: typeof projectedMarkersRef.current = [];
      for (let i = 0; i < landmarkAnchors.length; i++) {
        const a = landmarkAnchors[i];
        projVec.copy(a.doorWorld);
        projVec.project(camera);
        const dx = a.doorWorld.x - p.pos.x;
        const dz = a.doorWorld.z - p.pos.z;
        const dist = Math.hypot(dx, dz);
        const angleToTarget = Math.atan2(-dx, -dz);
        const relAngle = angleToTarget - p.currentYaw;

        const inFront = projVec.z < 1 && projVec.z > -1;
        const sx = (projVec.x * 0.5 + 0.5) * 100;
        const sy = (-projVec.y * 0.5 + 0.5) * 100;
        const inBounds = inFront && sx >= 8 && sx <= 92 && sy >= 14 && sy <= 78;

        markers.push({
          spaceId: a.spaceId,
          label: a.label,
          numberLabel: a.numberLabel,
          x: sx,
          y: sy,
          visible: inBounds && dist > 6.5 && dist < 52,
          angleRad: relAngle,
          distance: Math.round(dist),
        });
      }
      projectedMarkersRef.current = markers;

      renderer.render(scene, camera);
    };

    setWebglReady(true);
    animate();

    return () => {
      disposed = true;
      window.cancelAnimationFrame(rafId);
      document.removeEventListener("pointerlockchange", onPointerLockChange);
      renderer.domElement.removeEventListener("pointerdown", onPointerDown);
      window.removeEventListener("pointermove", onPointerMove);
      window.removeEventListener("pointerup", onPointerUp);
      window.removeEventListener("resize", onResize);
      renderer.domElement.removeEventListener("webglcontextlost", onContextLost);

      if (document.pointerLockElement === renderer.domElement) {
        document.exitPointerLock();
      }

      natureWorld.dispose();
      campusPopulation?.dispose();
      disposables.forEach((d) => d.dispose());
      if (hdriDisposer) hdriDisposer();

      scene.traverse((obj) => {
        if ((obj as THREE.Mesh).isMesh) {
          (obj as THREE.Mesh).geometry.dispose();
        }
      });

      renderer.dispose();
      if (renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement);
      }
    };
  }, [
    hudTelemetryRef,
    projectedMarkersRef,
    reducedMotion,
    setPointerLocked,
    setWebglFailed,
    setWebglReady,
    touchWalkRef,
  ]);

  return (
    <div
      ref={containerRef}
      aria-label="Interactive 3D Innovation Campus Environment"
      className="fixed inset-0 z-0 select-none touch-none"
    />
  );
}
