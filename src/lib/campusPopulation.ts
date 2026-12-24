import * as THREE from "three";
import { CampusSpaceId } from "@/data/campusSpaces";
import {
  HumanAppearance,
  HumanPosture,
  HumanRigAssets,
  SpawnedHumanController,
  spawnCampusHuman,
} from "@/lib/campusEnvironmentLoader";

export interface CampusWalkerAgent {
  controller: SpawnedHumanController;
  path: THREE.Vector3[];
  progress: number;
  speed: number;
  worldPos: THREE.Vector3;
}

export interface CampusStationAgent {
  controller: SpawnedHumanController;
  worldPos: THREE.Vector3;
  phase: number;
}

export interface CampusPopulationSystem {
  update: (dt: number, elapsed: number, playerPos: THREE.Vector3) => void;
  dispose: () => void;
}

const WARDROBE_PRESETS: HumanAppearance[] = [
  {
    topColor: "#355854",
    bottomColor: "#2C3540",
    footwearColor: "#222425",
    skinColor: "#D49B74",
    hairColor: "#221D1A",
    hasBeard: false,
    heightScale: 0.96,
    hasBackpack: true,
    backpackColor: "#7F4F35",
  },
  {
    topColor: "#C65D3B",
    bottomColor: "#363A3E",
    footwearColor: "#ECE6DA",
    skinColor: "#E6B99B",
    hairColor: "#3D2B1F",
    hasBeard: true,
    heightScale: 1.03,
    hasBackpack: true,
    backpackColor: "#2D3B34",
  },
  {
    topColor: "#293A4F",
    bottomColor: "#A08D72",
    footwearColor: "#3B2F27",
    skinColor: "#B77C54",
    hairColor: "#1B1918",
    hasBeard: false,
    heightScale: 0.98,
    hasBackpack: true,
    backpackColor: "#333A42",
  },
  {
    topColor: "#D4C9B8",
    bottomColor: "#2F3E4E",
    footwearColor: "#252627",
    skinColor: "#8F5A3B",
    hairColor: "#191716",
    hasBeard: true,
    heightScale: 1.05,
    hasBackpack: false,
  },
  {
    topColor: "#5C6D56",
    bottomColor: "#26292B",
    footwearColor: "#E2DDD2",
    skinColor: "#E9C3A8",
    hairColor: "#63452E",
    hasBeard: false,
    heightScale: 0.95,
    hasBackpack: true,
    backpackColor: "#5A3D31",
  },
  {
    topColor: "#783E46",
    bottomColor: "#30353B",
    footwearColor: "#282828",
    skinColor: "#CE966F",
    hairColor: "#201B18",
    hasBeard: false,
    heightScale: 1.0,
    hasBackpack: false,
  },
  {
    topColor: "#9B743A",
    bottomColor: "#2B3238",
    footwearColor: "#423329",
    skinColor: "#BA8058",
    hairColor: "#2A201A",
    hasBeard: true,
    heightScale: 1.04,
    hasBackpack: false,
  },
  {
    topColor: "#465564",
    bottomColor: "#8B7D68",
    footwearColor: "#2A2C2E",
    skinColor: "#DFB090",
    hairColor: "#3A2C23",
    hasBeard: false,
    heightScale: 0.97,
    hasBackpack: true,
    backpackColor: "#2E4F3E",
  },
];

function createOfficeTaskChair(
  disposables: (THREE.Material | THREE.BufferGeometry)[]
): THREE.Group {
  const fabric = new THREE.MeshStandardMaterial({
    color: "#333A38",
    roughness: 0.85,
  });
  const metal = new THREE.MeshStandardMaterial({
    color: "#232729",
    roughness: 0.38,
    metalness: 0.72,
  });
  const seatGeo = new THREE.BoxGeometry(0.46, 0.07, 0.44);
  const backGeo = new THREE.BoxGeometry(0.42, 0.44, 0.06);
  const stemGeo = new THREE.CylinderGeometry(0.035, 0.04, 0.42, 10);
  const baseGeo = new THREE.CylinderGeometry(0.28, 0.28, 0.04, 16);
  disposables.push(fabric, metal, seatGeo, backGeo, stemGeo, baseGeo);

  const chair = new THREE.Group();
  const base = new THREE.Mesh(baseGeo, metal);
  base.position.y = 0.02;
  const stem = new THREE.Mesh(stemGeo, metal);
  stem.position.y = 0.23;
  const seat = new THREE.Mesh(seatGeo, fabric);
  seat.position.y = 0.45;
  const back = new THREE.Mesh(backGeo, fabric);
  back.position.set(0, 0.71, -0.2);
  back.rotation.x = -0.1;

  chair.add(base, stem, seat, back);
  return chair;
}

/**
 * Populates exterior campus pathways, benches, discussion groups, and all 5 furnished building interiors
 * with varied clothed Ready Player Me characters and distance-based animation LOD.
 */
export function populateCampusLife(
  scene: THREE.Scene,
  buildingGroups: Map<CampusSpaceId, THREE.Group>,
  assets: HumanRigAssets
): CampusPopulationSystem {
  const walkers: CampusWalkerAgent[] = [];
  const stationAgents: CampusStationAgent[] = [];
  const extraDisposables: (THREE.Material | THREE.BufferGeometry)[] = [];

  // ---------------------------------------------------------------------------
  // 1. OUTDOOR PATHWAY WALKERS (With Backpacks & Realistic Doorway Loops)
  // ---------------------------------------------------------------------------
  const walkingRoutes: {
    pts: THREE.Vector3[];
    speed: number;
    start: number;
    presetIdx: number;
  }[] = [
    // Student with backpack walking West avenue -> Courtyard -> Plaza -> East avenue
    {
      pts: [
        new THREE.Vector3(-4.0, 0.08, 22),
        new THREE.Vector3(-4.0, 0.08, -14),
        new THREE.Vector3(4.0, 0.08, -14),
        new THREE.Vector3(4.0, 0.08, 22),
      ],
      speed: 0.026,
      start: 0.08,
      presetIdx: 0,
    },
    // Student entering Building 01 (Tech & Projects) through glass entrance door & exiting
    {
      pts: [
        new THREE.Vector3(-3.8, 0.08, -4.2),
        new THREE.Vector3(-15.5, 0.08, -4.0),
        new THREE.Vector3(-21.2, 0.44, -4.0),
        new THREE.Vector3(-21.2, 0.44, -5.8),
        new THREE.Vector3(-21.2, 0.44, -4.0),
        new THREE.Vector3(-15.5, 0.08, -4.0),
        new THREE.Vector3(-3.8, 0.08, -3.8),
      ],
      speed: 0.032,
      start: 0.22,
      presetIdx: 1,
    },
    // Researcher commuting between Experience Hall courtyard & Research Lab entrance
    {
      pts: [
        new THREE.Vector3(-14.5, 0.08, 17.8),
        new THREE.Vector3(14.5, 0.08, 17.8),
        new THREE.Vector3(14.5, 0.08, -4.2),
        new THREE.Vector3(21.0, 0.44, -4.0),
        new THREE.Vector3(14.5, 0.08, -3.8),
        new THREE.Vector3(14.5, 0.08, 18.2),
      ],
      speed: 0.021,
      start: 0.55,
      presetIdx: 2,
    },
    // Student walking north toward Journey Gallery promenade
    {
      pts: [
        new THREE.Vector3(3.4, 0.08, -16),
        new THREE.Vector3(0.8, 0.08, -21),
        new THREE.Vector3(0.4, 0.44, -26.5),
        new THREE.Vector3(-1.2, 0.44, -26.5),
        new THREE.Vector3(-1.2, 0.08, -21),
        new THREE.Vector3(-3.6, 0.08, -16),
      ],
      speed: 0.028,
      start: 0.78,
      presetIdx: 4,
    },
  ];

  walkingRoutes.forEach((r, idx) => {
    const appearance = WARDROBE_PRESETS[r.presetIdx % WARDROBE_PRESETS.length];
    const ctrl = spawnCampusHuman(assets, "walk", idx * 1.15, appearance);
    ctrl.group.position.copy(r.pts[0]);
    scene.add(ctrl.group);
    walkers.push({
      controller: ctrl,
      path: r.pts,
      progress: r.start,
      speed: r.speed,
      worldPos: r.pts[0].clone(),
    });
  });

  // ---------------------------------------------------------------------------
  // 2. STATIONED HUMANS OUTDOORS & ACROSS ALL FIVE BUILDING INTERIORS
  // ---------------------------------------------------------------------------
  const addStationActor = (
    parent: THREE.Object3D,
    localPos: [number, number, number],
    rotY: number,
    posture: HumanPosture,
    presetIdx: number,
    phase: number,
    addChair = false
  ) => {
    const appearance = {
      ...WARDROBE_PRESETS[presetIdx % WARDROBE_PRESETS.length],
      hasBackpack: false, // Indoors / seated without wearing backpack
    };
    const ctrl = spawnCampusHuman(assets, posture, phase, appearance);
    ctrl.group.position.set(...localPos);
    ctrl.group.rotation.y = rotY;
    parent.add(ctrl.group);

    if (addChair) {
      const chair = createOfficeTaskChair(extraDisposables);
      chair.position.set(localPos[0], localPos[1], localPos[2]);
      chair.rotation.y = rotY;
      parent.add(chair);
    }

    const wp = new THREE.Vector3(...localPos);
    parent.updateMatrixWorld(true);
    wp.applyMatrix4(parent.matrixWorld);
    stationAgents.push({ controller: ctrl, worldPos: wp, phase });
  };

  const entranceGroup = buildingGroups.get("entrance") ?? scene;
  const techGroup = buildingGroups.get("tech-projects") ?? scene;
  const researchGroup = buildingGroups.get("research-lab") ?? scene;
  const expGroup = buildingGroups.get("experience") ?? scene;
  const eduGroup = buildingGroups.get("education") ?? scene;
  const journeyGroup = buildingGroups.get("journey") ?? scene;

  // --- OUTDOORS: Courtyard conversation trio + Benches sitters ---
  addStationActor(scene, [-3.0, 0.08, 6.2], 0.85, "talk", 3, 0.3);
  addStationActor(scene, [-1.9, 0.08, 6.7], -2.1, "idle", 5, 1.1);
  addStationActor(scene, [-2.5, 0.08, 7.3], 2.9, "talk", 7, 2.0);
  // Sitting on Entrance Plaza modular bench (-3.9, 0.22, 1.4) & outdoor patio chair (3.8, 0.22, 1.4)
  addStationActor(entranceGroup, [-3.85, 0.22, 1.48], 0.35, "sit-bench", 4, 0.4);
  addStationActor(entranceGroup, [3.55, 0.22, 1.35], -1.8, "sit-bench", 6, 1.7);
  // Sitting on avenue garden benches along West/East lawns
  addStationActor(scene, [-6.4, 0.08, 1.2], 1.57, "sit-bench", 0, 2.4);
  addStationActor(scene, [6.4, 0.08, 1.2], -1.57, "sit-bench", 2, 0.9);

  // --- BUILDING 01: TECHNOLOGY & PROJECTS (Devs typing + Small team meeting) ---
  addStationActor(techGroup, [-4.05, 0.44, 1.32], Math.PI + 0.42, "type-work", 1, 0.5, true);
  addStationActor(techGroup, [1.45, 0.44, 0.16], Math.PI - 0.14, "type-work", 3, 1.9, true);
  addStationActor(techGroup, [3.4, 0.44, 1.55], -0.8, "talk", 5, 0.7);
  addStationActor(techGroup, [2.5, 0.44, 1.85], 2.1, "idle", 6, 1.4);

  // --- BUILDING 02: RESEARCH & INNOVATION LAB (Presenter, XAI Researcher, Robotics Pair) ---
  addStationActor(researchGroup, [-1.4, 0.44, -1.7], 0.45, "examine-display", 2, 0.2);
  addStationActor(researchGroup, [-3.25, 0.44, -0.55], Math.PI + 0.32, "type-work", 4, 1.3, true);
  addStationActor(researchGroup, [2.6, 0.44, -0.25], 0.95, "talk", 7, 0.8);
  addStationActor(researchGroup, [4.0, 0.44, 0.25], -1.8, "idle", 0, 2.1);

  // --- BUILDING 03: PROFESSIONAL EXPERIENCE (Seated Lounge Meeting + Intern at Desk) ---
  addStationActor(expGroup, [-1.3, 0.44, 1.22], 0.55, "sit-bench", 6, 0.6);
  addStationActor(expGroup, [1.45, 0.44, 1.32], -0.65, "sit-bench", 3, 1.5);
  addStationActor(expGroup, [0.0, 0.44, -1.45], Math.PI, "type-work", 5, 2.2, true);

  // --- BUILDING 04: EDUCATION PAVILION (Studying, Reading Shelf, Study Pair) ---
  addStationActor(eduGroup, [-2.9, 0.44, -0.68], Math.PI + 0.25, "type-work", 0, 0.4, true);
  addStationActor(eduGroup, [0.45, 0.44, -1.35], Math.PI, "read-study", 4, 1.6);
  addStationActor(eduGroup, [2.75, 0.44, 0.4], 0.75, "talk", 2, 1.0);
  addStationActor(eduGroup, [3.7, 0.44, 0.7], -2.2, "read-study", 7, 2.5);

  // --- BUILDING 05: MY JOURNEY GALLERY (Gallery Visitors) ---
  addStationActor(journeyGroup, [-2.2, 0.44, -0.3], 0.35, "examine-display", 1, 0.9);
  addStationActor(journeyGroup, [2.6, 0.44, 0.2], -0.45, "idle", 6, 1.8);

  return {
    update: (dt: number, elapsed: number, playerPos: THREE.Vector3) => {
      // Animate pathway commuters smoothly
      for (let i = 0; i < walkers.length; i++) {
        const w = walkers[i];
        w.progress = (w.progress + dt * w.speed) % 1;
        const total = w.path.length;
        const scaled = w.progress * total;
        const i0 = Math.floor(scaled) % total;
        const i1 = (i0 + 1) % total;
        const f = scaled - Math.floor(scaled);
        w.worldPos.lerpVectors(w.path[i0], w.path[i1], f);
        w.controller.group.position.copy(w.worldPos);

        const dx = w.path[i1].x - w.path[i0].x;
        const dz = w.path[i1].z - w.path[i0].z;
        if (dx * dx + dz * dz > 0.0005) {
          w.controller.group.rotation.y = Math.atan2(dx, dz);
        }

        // Proximity Animation LOD: full update within 40m
        const distSq = w.worldPos.distanceToSquared(playerPos);
        if (distSq < 1600) {
          w.controller.mixer.update(dt);
        }
      }

      // Stationed humans update skeletal mixes & subtle pose overlays within 36m
      for (let i = 0; i < stationAgents.length; i++) {
        const ag = stationAgents[i];
        const distSq = ag.worldPos.distanceToSquared(playerPos);
        if (distSq < 1300) {
          ag.controller.mixer.update(dt);
          ag.controller.applyPosture(elapsed, ag.phase);
        }
      }
    },
    dispose: () => {
      walkers.forEach((w) => w.controller.dispose());
      stationAgents.forEach((a) => a.controller.dispose());
      extraDisposables.forEach((d) => d.dispose());
    },
  };
}
