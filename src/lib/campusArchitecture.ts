import * as THREE from "three";
import { instantiateStaticModel } from "@/lib/campusEnvironmentLoader";
import { CAMPUS_SPACES, CampusSpaceId } from "@/data/campusSpaces";

export interface CampusPbrMaterials {
  travertine: THREE.MeshStandardMaterial;
  concrete: THREE.MeshStandardMaterial;
  oak: THREE.MeshStandardMaterial;
  granite: THREE.MeshStandardMaterial;
  steel: THREE.MeshStandardMaterial;
  basalt: THREE.MeshStandardMaterial;
  terracotta: THREE.MeshStandardMaterial;
  brass: THREE.MeshStandardMaterial;
  glass: THREE.MeshPhysicalMaterial;
  warmInteriorWall: THREE.MeshStandardMaterial;
  warmCoveLight: THREE.MeshBasicMaterial;
  labFloor: THREE.MeshStandardMaterial;
  water: THREE.MeshStandardMaterial;
  turf: THREE.MeshStandardMaterial;
}

export interface SlidingDoorPair {
  spaceId: CampusSpaceId;
  leftLeaf: THREE.Object3D;
  rightLeaf: THREE.Object3D;
  leftClosedX: number;
  rightClosedX: number;
}

export interface ExhibitMarkerRef {
  spaceId: CampusSpaceId;
  exhibitIndex: number;
  ring: THREE.Mesh;
  beacon: THREE.Mesh;
}

export interface WorldColliderRect {
  minX: number;
  maxX: number;
  minZ: number;
  maxZ: number;
}

export interface BuildingFloorZone {
  spaceId: CampusSpaceId;
  minX: number;
  maxX: number;
  minZ: number;
  maxZ: number;
  floorY: number;
}

export interface BuildingHookContext {
  materials: CampusPbrMaterials;
  aoTexture: THREE.Texture;
  disposables: (THREE.Texture | THREE.Material)[];
  animatedParts: THREE.Object3D[];
  slidingDoors: SlidingDoorPair[];
  exhibitMarkers: ExhibitMarkerRef[];
  colliders: WorldColliderRect[];
  floorZones: BuildingFloorZone[];
}

function localBoxToWorldCollider(
  spaceId: CampusSpaceId,
  lx: number,
  lz: number,
  w: number,
  d: number
): WorldColliderRect {
  const space = CAMPUS_SPACES[spaceId];
  const [bx, , bz] = space.position;
  const cos = Math.cos(space.rotationY);
  const sin = Math.sin(space.rotationY);
  const hw = w / 2;
  const hd = d / 2;
  const corners: [number, number][] = [
    [lx - hw, lz - hd],
    [lx + hw, lz - hd],
    [lx - hw, lz + hd],
    [lx + hw, lz + hd],
  ];
  let minX = Infinity;
  let maxX = -Infinity;
  let minZ = Infinity;
  let maxZ = -Infinity;
  corners.forEach(([cx, cz]) => {
    const wx = bx + cx * cos + cz * sin;
    const wz = bz - cx * sin + cz * cos;
    minX = Math.min(minX, wx);
    maxX = Math.max(maxX, wx);
    minZ = Math.min(minZ, wz);
    maxZ = Math.max(maxZ, wz);
  });
  return { minX, maxX, minZ, maxZ };
}

function registerLocalCollider(
  ctx: BuildingHookContext,
  spaceId: CampusSpaceId,
  lx: number,
  lz: number,
  w: number,
  d: number
) {
  ctx.colliders.push(localBoxToWorldCollider(spaceId, lx, lz, w, d));
}

function registerFloorZone(
  ctx: BuildingHookContext,
  spaceId: CampusSpaceId,
  lx: number,
  lz: number,
  w: number,
  d: number,
  floorY: number
) {
  const rect = localBoxToWorldCollider(spaceId, lx, lz, w, d);
  ctx.floorZones.push({ spaceId, ...rect, floorY });
}

function addAcousticCeiling(
  parent: THREE.Group,
  mats: CampusPbrMaterials,
  w: number,
  d: number,
  y: number
) {
  const soffit = new THREE.Mesh(
    new THREE.BoxGeometry(w - 0.6, 0.14, d - 0.6),
    mats.warmInteriorWall
  );
  soffit.position.set(0, y, 0);
  parent.add(soffit);

  [-w * 0.25, w * 0.25].forEach((cx) => {
    const coveStrip = new THREE.Mesh(
      new THREE.BoxGeometry(0.18, 0.06, d * 0.66),
      mats.warmCoveLight
    );
    coveStrip.position.set(cx, y - 0.08, -0.2);
    parent.add(coveStrip);
  });
}

function tagInteractiveMesh(
  root: THREE.Object3D,
  spaceId: CampusSpaceId,
  exhibitIndex?: number
) {
  root.traverse((obj) => {
    if ((obj as THREE.Mesh).isMesh) {
      obj.userData.spaceId = spaceId;
      if (typeof exhibitIndex === "number") {
        obj.userData.exhibitIndex = exhibitIndex;
      }
    }
  });
}

function addContactAoDecal(
  parent: THREE.Object3D,
  aoTexture: THREE.Texture,
  disposables: (THREE.Texture | THREE.Material)[],
  x: number,
  y: number,
  z: number,
  w: number,
  d: number,
  opacity = 0.54
) {
  const mat = new THREE.MeshBasicMaterial({
    map: aoTexture,
    transparent: true,
    opacity,
    depthWrite: false,
  });
  disposables.push(mat);
  const m = new THREE.Mesh(new THREE.PlaneGeometry(w, d), mat);
  m.rotation.x = -Math.PI / 2;
  m.position.set(x, y, z);
  parent.add(m);
}

/**
 * High-DPI architectural graphic panel mounted in 3D interiors (screens, plaques, diagrams).
 */
function createArchitecturalPanelTexture(
  kicker: string,
  title: string,
  subtitle: string,
  accentHex: string,
  bullets: string[],
  darkPanel = false
): THREE.CanvasTexture {
  const canvas = document.createElement("canvas");
  canvas.width = 512;
  canvas.height = 320;
  const ctx = canvas.getContext("2d")!;

  ctx.fillStyle = darkPanel ? "#19211d" : "#faf6ee";
  ctx.fillRect(0, 0, 512, 320);

  // Subtle architectural grid lines
  ctx.strokeStyle = darkPanel
    ? "rgba(255,255,255,0.06)"
    : "rgba(31,36,33,0.07)";
  ctx.lineWidth = 1;
  for (let gx = 32; gx < 512; gx += 48) {
    ctx.beginPath();
    ctx.moveTo(gx, 0);
    ctx.lineTo(gx, 320);
    ctx.stroke();
  }
  for (let gy = 32; gy < 320; gy += 48) {
    ctx.beginPath();
    ctx.moveTo(0, gy);
    ctx.lineTo(512, gy);
    ctx.stroke();
  }

  // Top accent bar
  ctx.fillStyle = accentHex;
  ctx.fillRect(24, 24, 464, 5);

  ctx.fillStyle = accentHex;
  ctx.font = "bold 15px monospace";
  ctx.fillText(kicker.toUpperCase(), 24, 56);

  ctx.fillStyle = darkPanel ? "#f5efe4" : "#1f2421";
  ctx.font = "bold 28px sans-serif";
  ctx.fillText(title.slice(0, 32), 24, 96);

  ctx.fillStyle = darkPanel ? "#c8d0c8" : "#4a524c";
  ctx.font = "16px sans-serif";
  ctx.fillText(subtitle.slice(0, 48), 24, 126);

  ctx.strokeStyle = darkPanel
    ? "rgba(245,239,228,0.16)"
    : "rgba(31,36,33,0.12)";
  ctx.beginPath();
  ctx.moveTo(24, 146);
  ctx.lineTo(488, 146);
  ctx.stroke();

  ctx.font = "15px monospace";
  bullets.slice(0, 4).forEach((line, i) => {
    const py = 182 + i * 31;
    ctx.fillStyle = accentHex;
    ctx.fillRect(24, py - 9, 8, 8);
    ctx.fillStyle = darkPanel ? "#e7e2d8" : "#2e3530";
    ctx.fillText(line.slice(0, 44), 42, py);
  });

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.needsUpdate = true;
  return tex;
}

function addArchitecturalScreen(
  parent: THREE.Group,
  ctx: BuildingHookContext,
  spaceId: CampusSpaceId,
  exhibitIndex: number,
  w: number,
  h: number,
  x: number,
  y: number,
  z: number,
  ry: number,
  kicker: string,
  title: string,
  subtitle: string,
  bullets: string[],
  accentHex: string,
  darkPanel = true
) {
  const tex = createArchitecturalPanelTexture(
    kicker,
    title,
    subtitle,
    accentHex,
    bullets,
    darkPanel
  );
  const screenMat = new THREE.MeshStandardMaterial({
    map: tex,
    roughness: 0.35,
    metalness: 0.08,
    emissive: new THREE.Color(darkPanel ? "#141a16" : "#2a241c"),
    emissiveMap: tex,
    emissiveIntensity: 0.25,
  });
  ctx.disposables.push(tex, screenMat);

  const g = new THREE.Group();
  g.position.set(x, y, z);
  g.rotation.y = ry;

  const bezel = new THREE.Mesh(
    new THREE.BoxGeometry(w + 0.14, h + 0.14, 0.08),
    ctx.materials.basalt
  );
  const screen = new THREE.Mesh(new THREE.PlaneGeometry(w, h), screenMat);
  screen.position.z = 0.045;

  g.add(bezel, screen);
  tagInteractiveMesh(g, spaceId, exhibitIndex);
  parent.add(g);
}

/**
 * Interactive 3D exhibit hotspot disc + subtle vertical locator ring + invisible roomy hitbox.
 */
function addExhibitHotspot(
  parent: THREE.Group,
  ctx: BuildingHookContext,
  spaceId: CampusSpaceId,
  exhibitIndex: number,
  x: number,
  floorY: number,
  z: number,
  accentHex: string
) {
  const ringMat = new THREE.MeshStandardMaterial({
    color: new THREE.Color(accentHex),
    roughness: 0.35,
    metalness: 0.25,
    emissive: new THREE.Color(accentHex),
    emissiveIntensity: 0.32,
  });
  const beaconMat = new THREE.MeshStandardMaterial({
    color: new THREE.Color("#FAF6EE"),
    roughness: 0.25,
    metalness: 0.55,
    emissive: new THREE.Color(accentHex),
    emissiveIntensity: 0.45,
  });
  const hitMat = new THREE.MeshBasicMaterial({
    transparent: true,
    opacity: 0,
    depthWrite: false,
  });
  ctx.disposables.push(ringMat, beaconMat, hitMat);

  const ring = new THREE.Mesh(new THREE.TorusGeometry(0.46, 0.025, 10, 32), ringMat);
  ring.rotation.x = Math.PI / 2;
  ring.position.set(x, floorY + 0.03, z);

  const beacon = new THREE.Mesh(new THREE.OctahedronGeometry(0.11, 0), beaconMat);
  beacon.position.set(x, floorY + 1.55, z);

  const hitbox = new THREE.Mesh(
    new THREE.CylinderGeometry(0.95, 0.95, 2.2, 12),
    hitMat
  );
  hitbox.position.set(x, floorY + 1.1, z);

  tagInteractiveMesh(ring, spaceId, exhibitIndex);
  tagInteractiveMesh(beacon, spaceId, exhibitIndex);
  tagInteractiveMesh(hitbox, spaceId, exhibitIndex);

  parent.add(ring, beacon, hitbox);
  ctx.exhibitMarkers.push({ spaceId, exhibitIndex, ring, beacon });
}

function addCurtainWall(
  parent: THREE.Group,
  mats: CampusPbrMaterials,
  w: number,
  h: number,
  x: number,
  y: number,
  z: number,
  mullions = 8,
  rotY = 0
) {
  const g = new THREE.Group();
  g.position.set(x, y, z);
  g.rotation.y = rotY;

  const glass = new THREE.Mesh(new THREE.BoxGeometry(w, h, 0.06), mats.glass);
  const spandrel = new THREE.Mesh(
    new THREE.BoxGeometry(w + 0.14, 0.24, 0.22),
    mats.basalt
  );
  spandrel.position.y = -h / 2;
  const cove = new THREE.Mesh(
    new THREE.BoxGeometry(w * 0.88, 0.07, 0.12),
    mats.warmCoveLight
  );
  cove.position.set(0, h * 0.42, -0.35);

  g.add(glass, spandrel, cove);

  for (let i = 0; i <= mullions; i++) {
    const mx = -w / 2 + (i / mullions) * w;
    const mul = new THREE.Mesh(new THREE.BoxGeometry(0.09, h + 0.08, 0.18), mats.steel);
    mul.position.set(mx, 0, 0.02);
    g.add(mul);
  }

  const transom = new THREE.Mesh(new THREE.BoxGeometry(w, 0.07, 0.15), mats.steel);
  transom.position.set(0, h * 0.14, 0.02);
  g.add(transom);

  parent.add(g);
}

/**
 * Framed sliding double glass entryway that parts smoothly when entered.
 */
function addSlidingEntranceDoorway(
  parent: THREE.Group,
  ctx: BuildingHookContext,
  spaceId: CampusSpaceId,
  x: number,
  yBase: number,
  z: number
) {
  const { materials: mats, slidingDoors } = ctx;
  const door = new THREE.Group();
  door.position.set(x, yBase + 1.4, z);

  // Outer portal lintel & jambs
  const jambL = new THREE.Mesh(new THREE.BoxGeometry(0.16, 2.8, 0.3), mats.steel);
  jambL.position.set(-1.62, 0, 0);
  const jambR = jambL.clone();
  jambR.position.set(1.62, 0, 0);
  const header = new THREE.Mesh(new THREE.BoxGeometry(3.4, 0.22, 0.32), mats.steel);
  header.position.set(0, 1.4, 0);
  const canopy = new THREE.Mesh(new THREE.BoxGeometry(4.2, 0.14, 1.45), mats.basalt);
  canopy.position.set(0, 1.56, 0.65);

  const buildLeaf = (side: -1 | 1) => {
    const leaf = new THREE.Group();
    const closedX = side * 0.72;
    leaf.position.set(closedX, -0.04, 0);

    const glass = new THREE.Mesh(new THREE.BoxGeometry(1.4, 2.6, 0.05), mats.glass);
    const topRail = new THREE.Mesh(new THREE.BoxGeometry(1.44, 0.09, 0.09), mats.steel);
    topRail.position.y = 1.28;
    const botRail = topRail.clone();
    botRail.position.y = -1.28;
    const pull = new THREE.Mesh(
      new THREE.CylinderGeometry(0.025, 0.025, 0.85, 10),
      mats.brass
    );
    pull.position.set(-side * 0.5, 0, 0.09);

    leaf.add(glass, topRail, botRail, pull);
    return { leaf, closedX };
  };

  const left = buildLeaf(-1);
  const right = buildLeaf(1);

  door.add(jambL, jambR, header, canopy, left.leaf, right.leaf);
  parent.add(door);

  slidingDoors.push({
    spaceId,
    leftLeaf: left.leaf,
    rightLeaf: right.leaf,
    leftClosedX: left.closedX,
    rightClosedX: right.closedX,
  });
}

function addFoundationTerrace(
  parent: THREE.Group,
  ctx: BuildingHookContext,
  w: number,
  d: number,
  stairZSign = 1
) {
  const { materials, aoTexture, disposables } = ctx;
  const plinth = new THREE.Mesh(
    new THREE.BoxGeometry(w + 1.4, 0.36, d + 1.4),
    materials.granite
  );
  plinth.position.y = 0.18;

  for (let s = 0; s < 3; s++) {
    const step = new THREE.Mesh(
      new THREE.BoxGeometry(5.0 - s * 0.2, 0.12, 0.45),
      materials.granite
    );
    step.position.set(
      0,
      0.06 + s * 0.1,
      stairZSign * (d / 2 + 0.95 - s * 0.32)
    );
    parent.add(step);
  }
  parent.add(plinth);
  addContactAoDecal(parent, aoTexture, disposables, 0, 0.02, 0, w + 3.2, d + 3.2, 0.5);
}

function streamProp(
  parent: THREE.Group,
  url: string,
  targetH: number,
  x: number,
  y: number,
  z: number,
  ry: number,
  spaceId: CampusSpaceId,
  isDisposed: () => boolean,
  exhibitIndex?: number
) {
  void instantiateStaticModel(url, targetH)
    .then((obj) => {
      if (isDisposed()) return;
      obj.position.set(x, y, z);
      obj.rotation.y = ry;
      tagInteractiveMesh(obj, spaceId, exhibitIndex);
      parent.add(obj);
    })
    .catch(() => {
      // Optional asset fallback
    });
}

/**
 * 00. MAIN CAMPUS ENTRANCE & REFLECTING COURTYARD
 */
export function buildCampusEntrancePlaza(
  ctx: BuildingHookContext,
  isDisposed: () => boolean
): THREE.Group {
  const { materials: m, animatedParts } = ctx;
  const space = CAMPUS_SPACES.entrance;
  const g = new THREE.Group();

  const deck = new THREE.Mesh(new THREE.BoxGeometry(10.8, 0.22, 8.2), m.granite);
  deck.position.y = 0.11;
  const rim = new THREE.Mesh(new THREE.BoxGeometry(5.8, 0.3, 4.4), m.basalt);
  rim.position.set(0, 0.17, -1.0);
  registerLocalCollider(ctx, "entrance", 0, -1.0, 5.8, 4.4);
  registerFloorZone(ctx, "entrance", 0, 0, 11.4, 8.8, 0.22);
  const water = new THREE.Mesh(new THREE.BoxGeometry(5.1, 0.32, 3.8), m.water);
  water.position.set(0, 0.18, -1.0);

  // Kinetic Signature Sculpture above the water mirror
  const plinth = new THREE.Mesh(new THREE.CylinderGeometry(0.42, 0.56, 1.05, 24), m.travertine);
  plinth.position.set(0, 0.72, -1.0);
  const orbBrass = new THREE.Mesh(new THREE.TorusGeometry(0.88, 0.045, 16, 48), m.brass);
  orbBrass.position.set(0, 1.98, -1.0);
  const orbTerra = new THREE.Mesh(new THREE.TorusGeometry(0.62, 0.036, 16, 48), m.terracotta);
  orbTerra.position.set(0, 1.98, -1.0);
  orbTerra.rotation.x = Math.PI / 3;
  animatedParts.push(orbBrass, orbTerra);

  // Oak & steel welcome canopy arch
  const pergola = new THREE.Mesh(new THREE.BoxGeometry(9.6, 0.18, 2.2), m.oak);
  pergola.position.set(0, 3.4, 2.4);
  [-4.4, 4.4].forEach((px) => {
    const col = new THREE.Mesh(new THREE.BoxGeometry(0.24, 3.3, 0.24), m.steel);
    col.position.set(px, 1.72, 2.4);
    g.add(col);
  });

  g.add(deck, rim, water, plinth, orbBrass, orbTerra, pergola);

  // 3 Interactive courtyard pedestals matching exhibits[0..2]
  const cards = [
    {
      kicker: "00.1 · IDENTITY",
      title: "Sai Srikari Somavarapu",
      sub: "CSE Sophomore · VIT",
      bullets: ["About & Trajectory", "Engineering Mindset", "Portrait & Profile"],
    },
    {
      kicker: "00.2 · SYSTEMS",
      title: "Technical Universe",
      sub: "Verified Stack Map",
      bullets: ["Python · TS · SQL · R", "Next.js · PostgreSQL", "ML & Analytics"],
    },
    {
      kicker: "00.3 · CONNECT",
      title: "Contact & Links",
      sub: "Recruiter Direct Access",
      bullets: ["LinkedIn · GitHub", "Direct Mail Composer", "Printable Résumé"],
    },
  ];
  space.exhibits.forEach((ex, i) => {
    const c = cards[i];
    const stand = new THREE.Mesh(new THREE.BoxGeometry(1.1, 1.05, 0.55), m.travertine);
    stand.position.set(ex.localPosition[0], 0.74, ex.localPosition[2]);
    g.add(stand);

    addArchitecturalScreen(
      g,
      ctx,
      "entrance",
      i,
      1.6,
      1.0,
      ex.localPosition[0],
      1.8,
      ex.localPosition[2] - 0.1,
      0,
      c.kicker,
      c.title,
      c.sub,
      c.bullets,
      space.accentHex,
      false
    );
    addExhibitHotspot(g, ctx, "entrance", i, ex.localPosition[0], 0.22, ex.localPosition[2] + 0.65, space.accentHex);
  });

  streamProp(g, "/assets/models/modular_street_seating/modular_street_seating.gltf", 0.85, -3.9, 0.22, 1.4, 0.35, "entrance", isDisposed, 0);
  streamProp(g, "/assets/models/outdoor_table_chair_set_01/outdoor_table_chair_set_01.gltf", 0.78, 3.8, 0.22, 1.4, -0.4, "entrance", isDisposed, 2);
  streamProp(g, "/assets/models/pachira_aquatica_01/pachira_aquatica_01.gltf", 1.9, -4.4, 0.22, -2.8, 0.2, "entrance", isDisposed);
  streamProp(g, "/assets/models/fern_02/fern_02.gltf", 0.85, 4.3, 0.22, -2.8, -0.3, "entrance", isDisposed);

  return g;
}

/**
 * 01. BUILDING 1 — TECHNOLOGY & PROJECTS (Engineering Hall + 4 Project Workstations + Stack Bay)
 */
export function buildTechProjectsHall(
  ctx: BuildingHookContext,
  isDisposed: () => boolean
): THREE.Group {
  const { materials: m } = ctx;
  const g = new THREE.Group();
  addFoundationTerrace(g, ctx, 13.6, 8.6, 1);

  const backWall = new THREE.Mesh(new THREE.BoxGeometry(13.6, 5.2, 0.44), m.travertine);
  backWall.position.set(0, 2.95, -4.05);
  const leftWall = new THREE.Mesh(new THREE.BoxGeometry(0.42, 5.2, 8.6), m.concrete);
  leftWall.position.set(-6.6, 2.95, 0);
  const rightWall = new THREE.Mesh(new THREE.BoxGeometry(0.42, 5.2, 8.6), m.concrete);
  rightWall.position.set(6.6, 2.95, 0);
  const floor = new THREE.Mesh(new THREE.BoxGeometry(12.8, 0.14, 7.9), m.oak);
  floor.position.set(0, 0.37, 0);

  const roof = new THREE.Mesh(new THREE.BoxGeometry(14.2, 0.34, 9.2), m.concrete);
  roof.position.set(0, 5.58, 0);
  const roofTrim = new THREE.Mesh(new THREE.BoxGeometry(14.3, 0.14, 9.3), m.terracotta);
  roofTrim.position.set(0, 5.8, 0);
  const skylight = new THREE.Mesh(new THREE.BoxGeometry(7.5, 0.32, 3.2), m.glass);
  skylight.position.set(0, 5.9, -0.4);

  // Exterior architectural fins flanking glass curtain front
  [-5.2, -3.6, 3.6, 5.2].forEach((fx) => {
    const fin = new THREE.Mesh(new THREE.BoxGeometry(0.18, 4.9, 0.55), m.terracotta);
    fin.position.set(fx, 2.9, 4.28);
    g.add(fin);
  });

  // Front glass bays leaving center 3.4m doorway clear for walking straight inside
  addCurtainWall(g, m, 4.4, 4.5, -4.2, 2.65, 3.95, 3);
  addCurtainWall(g, m, 4.4, 4.5, 4.2, 2.65, 3.95, 3);
  addSlidingEntranceDoorway(g, ctx, "tech-projects", 0, 0.38, 3.98);
  addAcousticCeiling(g, m, 13.0, 8.0, 5.25);

  // Partitioned rear Hardware & Engineering Stack corridor with open 3.2m central portal
  [-4.1, 4.1].forEach((px) => {
    const partGlass = new THREE.Mesh(new THREE.BoxGeometry(4.6, 3.6, 0.12), m.glass);
    partGlass.position.set(px, 2.24, -1.55);
    const frame = new THREE.Mesh(new THREE.BoxGeometry(4.65, 0.14, 0.18), m.steel);
    frame.position.set(px, 4.05, -1.55);
    g.add(partGlass, frame);
    registerLocalCollider(ctx, "tech-projects", px, -1.55, 4.6, 0.35);
  });

  // Perimeter wall colliders & floor height zone (with center entrance gap x in [-1.6, 1.6])
  registerFloorZone(ctx, "tech-projects", 0, 0.35, 13.8, 10.6, 0.44);
  registerLocalCollider(ctx, "tech-projects", 0, -4.05, 13.6, 0.55);
  registerLocalCollider(ctx, "tech-projects", -6.6, 0, 0.55, 8.6);
  registerLocalCollider(ctx, "tech-projects", 6.6, 0, 0.55, 8.6);
  registerLocalCollider(ctx, "tech-projects", -4.2, 3.95, 4.6, 0.45);
  registerLocalCollider(ctx, "tech-projects", 4.2, 3.95, 4.6, 0.45);

  g.add(backWall, leftWall, rightWall, floor, roof, roofTrim, skylight);

  // 4 Distinct Interactive Project Workstations (VELTRIX, Rent & Share, Smart Laptop Finder, Focus Cannon)
  const projectScreens = [
    {
      kicker: "PROJECT 01 · ACTIVE DEV",
      title: "VELTRIX",
      sub: "Beyond the Numbers.",
      bullets: [
        "PostgreSQL: core, analytics, audit",
        "Python + R hybrid pipeline",
        "GST & ITC risk indicators",
      ],
      accent: "#3B6E8C",
    },
    {
      kicker: "PROJECT 02 · MARKETPLACE",
      title: "Rent and Share",
      sub: "India-First Equipment Sharing",
      bullets: [
        "Discovery, search & filters",
        "Booking & owner workflows",
        "Live Base44 prototype explore",
      ],
      accent: "#2E6F5E",
    },
    {
      kicker: "PROJECT 03 · ALGORITHM",
      title: "Smart Laptop Finder",
      sub: "24-Laptop Weighted Comparator",
      bullets: [
        "ES6+ pure client-side ranking",
        "Indian pricing & retail checks",
        "Zero external dependencies",
      ],
      accent: "#2B7A78",
    },
    {
      kicker: "PROJECT 04 · WORKSPACE",
      title: "Focus Cannon",
      sub: "Next.js 16 + TypeScript App",
      bullets: [
        "8 App Router productivity routes",
        "Typed Mission & Session engine",
        "Optional Groq / Supabase sync",
      ],
      accent: "#C65D3B",
    },
    {
      kicker: "ENGINEERING STACK",
      title: "Technical Systems",
      sub: "Languages, Data & Tooling",
      bullets: [
        "Python · TypeScript · JS · R · SQL",
        "Next.js · React · Tailwind · Three.js",
        "PostgreSQL · Git · Case Links",
      ],
      accent: "#D97736",
    },
    {
      kicker: "PORTFOLIO ARCHITECTURE",
      title: "Behind the Experience",
      sub: "Verified Stack Building This Site",
      bullets: [
        "Next.js 15 · React 19 · TypeScript",
        "Three.js · GLTF/Draco · GLSL Shader",
        "Framer Motion · GSAP · Tailwind · SCSS",
      ],
      accent: "#2E4F3E",
    },
  ];

  // Arrange 4 front workstations + 2 rear developer bays inside Partitioned Wing
  const stationPositions: { pos: [number, number, number]; ry: number }[] = [
    { pos: [-4.2, 0.44, 0.8], ry: 0.42 },
    { pos: [-1.5, 0.44, -0.4], ry: 0.14 },
    { pos: [1.5, 0.44, -0.4], ry: -0.14 },
    { pos: [4.2, 0.44, 0.8], ry: -0.42 },
    { pos: [-2.2, 0.44, -2.7], ry: 0 },
    { pos: [2.2, 0.44, -2.7], ry: 0 },
  ];

  stationPositions.forEach((st, idx) => {
    const sc = projectScreens[idx];
    const [sx, sy, sz] = st.pos;
    streamProp(g, "/assets/models/metal_office_desk/metal_office_desk.gltf", 0.78, sx, sy, sz, st.ry, "tech-projects", isDisposed, idx);
    streamProp(g, "/assets/models/classic_laptop/classic_laptop.gltf", 0.34, sx - 0.18, sy + 0.76, sz, st.ry + 0.1, "tech-projects", isDisposed, idx);
    streamProp(g, "/assets/models/desk_lamp_arm_01/desk_lamp_arm_01.gltf", 0.44, sx + 0.38, sy + 0.76, sz - 0.15, st.ry, "tech-projects", isDisposed, idx);

    addArchitecturalScreen(
      g,
      ctx,
      "tech-projects",
      idx,
      2.05,
      1.25,
      sx,
      sy + 1.95,
      sz - 0.55,
      st.ry,
      sc.kicker,
      sc.title,
      sc.sub,
      sc.bullets,
      sc.accent,
      true
    );
    addExhibitHotspot(g, ctx, "tech-projects", idx, sx, sy, sz + 0.65, sc.accent);
  });

  // Robotics & Hardware Tooling bay inside right wall near Engineering Stack
  streamProp(g, "/assets/models/tool_cart/tool_cart.gltf", 0.96, 4.9, 0.44, -2.3, -0.45, "tech-projects", isDisposed, 4);
  streamProp(g, "/assets/models/bench_vice_01/bench_vice_01.gltf", 0.28, 4.85, 1.38, -2.2, 0.2, "tech-projects", isDisposed, 4);
  streamProp(g, "/assets/models/hanging_industrial_lamp/hanging_industrial_lamp.gltf", 0.55, -2.6, 4.35, -0.2, 0, "tech-projects", isDisposed);
  streamProp(g, "/assets/models/hanging_industrial_lamp/hanging_industrial_lamp.gltf", 0.55, 2.6, 4.35, -0.2, 0, "tech-projects", isDisposed);

  return g;
}

/**
 * 02. BUILDING 2 — RESEARCH & INNOVATION LAB (ICSCNA 2026 + XAI + Robotics Arm Bay)
 */
export function buildResearchInnovationLab(
  ctx: BuildingHookContext,
  isDisposed: () => boolean
): THREE.Group {
  const { materials: m, animatedParts } = ctx;
  const g = new THREE.Group();
  addFoundationTerrace(g, ctx, 13.0, 8.6, 1);

  const rear = new THREE.Mesh(new THREE.BoxGeometry(13.0, 5.2, 0.45), m.concrete);
  rear.position.set(0, 2.95, -4.05);
  const left = new THREE.Mesh(new THREE.BoxGeometry(0.42, 5.2, 8.6), m.concrete);
  left.position.set(-6.3, 2.95, 0);
  const right = left.clone();
  right.position.set(6.3, 2.95, 0);
  const floor = new THREE.Mesh(new THREE.BoxGeometry(12.2, 0.14, 7.9), m.labFloor);
  floor.position.set(0, 0.37, 0);

  const roof = new THREE.Mesh(new THREE.BoxGeometry(13.8, 0.38, 9.2), m.concrete);
  roof.position.set(0, 5.55, 0);
  const skylight = new THREE.Mesh(new THREE.BoxGeometry(6.4, 0.28, 3.0), m.glass);
  skylight.position.set(0, 5.85, -0.3);

  // Rooftop botanical pergola strip
  const greenRim = new THREE.Mesh(new THREE.BoxGeometry(12.0, 0.26, 1.3), m.turf);
  greenRim.position.set(0, 5.84, 3.6);

  addCurtainWall(g, m, 4.1, 4.4, -3.9, 2.6, 3.95, 3);
  addCurtainWall(g, m, 4.1, 4.4, 3.9, 2.6, 3.95, 3);
  addSlidingEntranceDoorway(g, ctx, "research-lab", 0, 0.38, 3.98);
  addAcousticCeiling(g, m, 12.4, 8.0, 5.22);

  // Dual glass laboratory wing dividers separating Central Presentation Stage, XAI Microscopy, and Robotics Wings
  [-2.05, 2.05].forEach((px) => {
    const labGlass = new THREE.Mesh(new THREE.BoxGeometry(0.1, 3.8, 3.2), m.glass);
    labGlass.position.set(px, 2.34, -2.0);
    const mullion = new THREE.Mesh(new THREE.BoxGeometry(0.16, 3.85, 0.16), m.steel);
    mullion.position.set(px, 2.34, -0.4);
    g.add(labGlass, mullion);
    registerLocalCollider(ctx, "research-lab", px, -2.0, 0.32, 3.2);
  });

  registerFloorZone(ctx, "research-lab", 0, 0.35, 13.2, 10.6, 0.44);
  registerLocalCollider(ctx, "research-lab", 0, -4.05, 13.0, 0.55);
  registerLocalCollider(ctx, "research-lab", -6.3, 0, 0.55, 8.6);
  registerLocalCollider(ctx, "research-lab", 6.3, 0, 0.55, 8.6);
  registerLocalCollider(ctx, "research-lab", -3.9, 3.95, 4.3, 0.45);
  registerLocalCollider(ctx, "research-lab", 3.9, 3.95, 4.3, 0.45);

  g.add(rear, left, right, floor, roof, skylight, greenRim);

  // Exhibit 0: Central ICSCNA 2026 Featured Paper Wall & Projector Stage
  addArchitecturalScreen(
    g,
    ctx,
    "research-lab",
    0,
    3.6,
    2.05,
    0,
    2.45,
    -3.65,
    0,
    "ICSCNA 2026 · PAPER ICSCNA_654",
    "Explainable ML for Student Attention",
    "& Adaptive Study Prompting · 5 Nov 2026",
    [
      "Session 5 · Parallel Session 6 · 2:00 PM",
      "6 Verified Co-Authors incl. Sai Srikari",
      "Transparent XAI + Pedagogical Prompts",
      "Verified Schedule · Non-fabricated slots",
    ],
    "#2E4F3E",
    false
  );
  streamProp(g, "/assets/models/projector_screen/projector_screen.gltf", 2.2, 0, 0.44, -2.5, 0, "research-lab", isDisposed, 0);
  addExhibitHotspot(g, ctx, "research-lab", 0, 0, 0.44, -1.3, "#2E4F3E");

  // Exhibit 1 (Left Lab Bay): XAI Computational Workbench & Optical Microscope
  streamProp(g, "/assets/models/metal_office_desk/metal_office_desk.gltf", 0.78, -3.4, 0.44, -1.2, 0.32, "research-lab", isDisposed, 1);
  streamProp(g, "/assets/models/industrial_microscope/industrial_microscope.gltf", 0.56, -3.6, 1.2, -1.1, 0.5, "research-lab", isDisposed, 1);
  streamProp(g, "/assets/models/classic_laptop/classic_laptop.gltf", 0.34, -3.0, 1.2, -1.3, 0.25, "research-lab", isDisposed, 1);
  addArchitecturalScreen(
    g,
    ctx,
    "research-lab",
    1,
    2.1,
    1.2,
    -3.6,
    2.25,
    -2.55,
    0.35,
    "EXHIBIT 02 · METHODOLOGY",
    "XAI Attribution & State",
    "Explainability Before Prompting",
    [
      "Attention-state window modeling",
      "Human-inspectable attribution signals",
      "Editable manuscript slots ready",
    ],
    "#355854",
    true
  );
  addExhibitHotspot(g, ctx, "research-lab", 1, -3.3, 0.44, -0.35, "#355854");

  // Exhibit 2 (Right Lab Bay): Articulated Robotics & Sensor Testbench
  const bench = new THREE.Mesh(new THREE.BoxGeometry(2.2, 0.88, 1.3), m.basalt);
  bench.position.set(3.4, 0.88, -1.2);
  const rail = new THREE.Mesh(new THREE.BoxGeometry(1.9, 0.08, 0.2), m.steel);
  rail.position.set(3.4, 1.36, -1.2);

  const armBase = new THREE.Group();
  armBase.position.set(3.4, 1.4, -1.2);
  const turret = new THREE.Mesh(new THREE.CylinderGeometry(0.24, 0.28, 0.26, 20), m.terracotta);
  turret.position.y = 0.13;
  const armJoint = new THREE.Group();
  armJoint.position.y = 0.28;
  const lowerArm = new THREE.Mesh(new THREE.BoxGeometry(0.14, 0.72, 0.14), m.brass);
  lowerArm.position.set(0, 0.36, 0);
  lowerArm.rotation.z = 0.24;
  const foreArm = new THREE.Mesh(new THREE.BoxGeometry(0.11, 0.56, 0.11), m.steel);
  foreArm.position.set(-0.22, 0.78, 0.1);
  foreArm.rotation.z = -0.85;
  const gripper = new THREE.Mesh(new THREE.BoxGeometry(0.18, 0.09, 0.22), m.terracotta);
  gripper.position.set(-0.48, 0.62, 0.16);
  armJoint.add(lowerArm, foreArm, gripper);
  armBase.add(turret, armJoint);
  animatedParts.push(armJoint);
  tagInteractiveMesh(bench, "research-lab", 2);
  tagInteractiveMesh(armBase, "research-lab", 2);
  g.add(bench, rail, armBase);

  streamProp(g, "/assets/models/tool_cart/tool_cart.gltf", 0.92, 4.9, 0.44, -2.0, -0.5, "research-lab", isDisposed, 2);
  streamProp(g, "/assets/models/calathea_orbifolia_01/calathea_orbifolia_01.gltf", 0.75, -5.2, 0.44, 2.2, 0, "research-lab", isDisposed);
  addArchitecturalScreen(
    g,
    ctx,
    "research-lab",
    2,
    2.1,
    1.2,
    3.6,
    2.25,
    -2.55,
    -0.35,
    "EXHIBIT 03 · LAB INSTRUMENTATION",
    "Robotics & Sensor Rig",
    "Human-Centered Research Bench",
    [
      "Collaborative experimentation setup",
      "Connected to Python & ML workflows",
      "Full paper dossier on /research",
    ],
    "#C65D3B",
    true
  );
  addExhibitHotspot(g, ctx, "research-lab", 2, 3.4, 0.44, -0.1, "#C65D3B");

  return g;
}

/**
 * 03. BUILDING 3 — PROFESSIONAL EXPERIENCE (Corporate Studio + Meeting Lounge)
 */
export function buildExperienceHall(
  ctx: BuildingHookContext,
  isDisposed: () => boolean
): THREE.Group {
  const { materials: m } = ctx;
  const g = new THREE.Group();
  addFoundationTerrace(g, ctx, 12.2, 8.0, 1);

  const rear = new THREE.Mesh(new THREE.BoxGeometry(12.2, 4.9, 0.42), m.travertine);
  rear.position.set(0, 2.82, -3.75);
  const left = new THREE.Mesh(new THREE.BoxGeometry(0.4, 4.9, 8.0), m.travertine);
  left.position.set(-5.9, 2.82, 0);
  const right = left.clone();
  right.position.set(5.9, 2.82, 0);
  const floor = new THREE.Mesh(new THREE.BoxGeometry(11.4, 0.14, 7.3), m.oak);
  floor.position.set(0, 0.37, 0);
  const roof = new THREE.Mesh(new THREE.BoxGeometry(12.8, 0.34, 8.6), m.concrete);
  roof.position.set(0, 5.32, 0);

  // Architectural oak louver portico
  for (let i = -5; i <= 5; i++) {
    if (Math.abs(i) < 2) continue;
    const slat = new THREE.Mesh(new THREE.BoxGeometry(0.14, 4.5, 0.36), m.oak);
    slat.position.set(i * 1.02, 2.68, 3.92);
    g.add(slat);
  }

  addCurtainWall(g, m, 3.7, 4.2, -3.7, 2.55, 3.65, 3);
  addCurtainWall(g, m, 3.7, 4.2, 3.7, 2.55, 3.65, 3);
  addSlidingEntranceDoorway(g, ctx, "experience", 0, 0.38, 3.68);
  addAcousticCeiling(g, m, 11.6, 7.4, 5.02);

  // Oak acoustic screen separating Collaboration Lounge from Experience Workstations Corridor
  [-3.8, 3.8].forEach((px) => {
    const oakDivider = new THREE.Mesh(new THREE.BoxGeometry(3.6, 3.4, 0.14), m.oak);
    oakDivider.position.set(px, 2.14, -0.35);
    g.add(oakDivider);
    registerLocalCollider(ctx, "experience", px, -0.35, 3.6, 0.32);
  });

  registerFloorZone(ctx, "experience", 0, 0.35, 12.4, 10.0, 0.44);
  registerLocalCollider(ctx, "experience", 0, -3.75, 12.2, 0.52);
  registerLocalCollider(ctx, "experience", -5.9, 0, 0.52, 8.0);
  registerLocalCollider(ctx, "experience", 5.9, 0, 0.52, 8.0);
  registerLocalCollider(ctx, "experience", -3.7, 3.65, 3.9, 0.45);
  registerLocalCollider(ctx, "experience", 3.7, 3.65, 3.9, 0.45);

  g.add(rear, left, right, floor, roof);

  // Exhibits 0..2 along executive studio wall
  const items = [
    {
      idx: 0,
      x: -3.2,
      z: -1.7,
      kicker: "INTERNSHIP · FEB–APR 2026",
      title: "Krutanic",
      sub: "Data Science Intern · India",
      bullets: ["3-month internship", "Data workflows & analysis", "Practical execution"],
      accent: "#D97736",
    },
    {
      idx: 1,
      x: 0,
      z: -2.1,
      kicker: "OPEN SOURCE · MAY–SEP 2026",
      title: "GSSoC Contributor",
      sub: "GirlScript Summer of Code",
      bullets: ["GitHub issues & PRs", "Upstream code reviews", "Community engineering"],
      accent: "#2E4F3E",
    },
    {
      idx: 2,
      x: 3.2,
      z: -1.7,
      kicker: "LEADERSHIP & COMMUNITY",
      title: "CampusCrew & Chapters",
      sub: "Ambassador · ML Club · ACM · CSI",
      bullets: ["CampusCrew Ambassador (Dec 2026+)", "ML Club Web Dev · VIT ACM · CSI", "Editable detail slots"],
      accent: "#C65D3B",
    },
  ];
  items.forEach((it) => {
    streamProp(g, "/assets/models/metal_office_desk/metal_office_desk.gltf", 0.78, it.x, 0.44, it.z, 0, "experience", isDisposed, it.idx);
    streamProp(g, "/assets/models/classic_laptop/classic_laptop.gltf", 0.34, it.x, 1.2, it.z, 0.12, "experience", isDisposed, it.idx);
    addArchitecturalScreen(g, ctx, "experience", it.idx, 2.2, 1.28, it.x, 2.25, it.z - 0.9, 0, it.kicker, it.title, it.sub, it.bullets, it.accent, false);
    addExhibitHotspot(g, ctx, "experience", it.idx, it.x, 0.44, it.z + 0.75, it.accent);
  });

  // Exhibit 3: Collaboration & Contact Lounge in front center
  streamProp(g, "/assets/models/sofa_03/sofa_03.gltf", 0.85, -1.35, 0.44, 1.2, 0.55, "experience", isDisposed, 3);
  streamProp(g, "/assets/models/modern_arm_chair_01/modern_arm_chair_01.gltf", 0.82, 1.5, 0.44, 1.3, -0.65, "experience", isDisposed, 3);
  streamProp(g, "/assets/models/modern_coffee_table_01/modern_coffee_table_01.gltf", 0.46, 0.1, 0.44, 1.2, 0, "experience", isDisposed, 3);
  streamProp(g, "/assets/models/modern_ceiling_lamp_01/modern_ceiling_lamp_01.gltf", 0.65, 0, 4.15, 0.4, 0, "experience", isDisposed);
  streamProp(g, "/assets/models/pachira_aquatica_01/pachira_aquatica_01.gltf", 1.8, -4.7, 0.44, 2.1, 0, "experience", isDisposed);
  addExhibitHotspot(g, ctx, "experience", 3, 0.1, 0.44, 2.1, "#355854");

  return g;
}

/**
 * 04. BUILDING 4 — EDUCATION PAVILION (VIT CSE + Verified Certifications + Study Wing)
 */
export function buildEducationPavilion(
  ctx: BuildingHookContext,
  isDisposed: () => boolean
): THREE.Group {
  const { materials: m } = ctx;
  const g = new THREE.Group();
  addFoundationTerrace(g, ctx, 12.2, 8.0, 1);

  const rear = new THREE.Mesh(new THREE.BoxGeometry(12.2, 4.9, 0.42), m.travertine);
  rear.position.set(0, 2.82, -3.75);
  const left = new THREE.Mesh(new THREE.BoxGeometry(0.4, 4.9, 8.0), m.travertine);
  left.position.set(-5.9, 2.82, 0);
  const right = left.clone();
  right.position.set(5.9, 2.82, 0);
  const floor = new THREE.Mesh(new THREE.BoxGeometry(11.4, 0.14, 7.3), m.oak);
  floor.position.set(0, 0.37, 0);

  // Pitched warm oak eaves canopy
  const roof = new THREE.Mesh(new THREE.BoxGeometry(12.8, 0.32, 8.8), m.travertine);
  roof.position.set(0, 5.25, 0);
  const soffit = new THREE.Mesh(new THREE.BoxGeometry(12.4, 0.12, 8.4), m.oak);
  soffit.position.set(0, 5.05, 0);

  addCurtainWall(g, m, 3.7, 4.2, -3.7, 2.55, 3.65, 3);
  addCurtainWall(g, m, 3.7, 4.2, 3.7, 2.55, 3.65, 3);
  addSlidingEntranceDoorway(g, ctx, "education", 0, 0.38, 3.68);
  addAcousticCeiling(g, m, 11.6, 7.4, 4.92);

  // Study carrel & archive partition divider
  const studyWall = new THREE.Mesh(new THREE.BoxGeometry(0.14, 3.5, 2.8), m.oak);
  studyWall.position.set(-1.35, 2.18, -2.1);
  g.add(studyWall);
  registerLocalCollider(ctx, "education", -1.35, -2.1, 0.3, 2.8);

  registerFloorZone(ctx, "education", 0, 0.35, 12.4, 10.0, 0.44);
  registerLocalCollider(ctx, "education", 0, -3.75, 12.2, 0.52);
  registerLocalCollider(ctx, "education", -5.9, 0, 0.52, 8.0);
  registerLocalCollider(ctx, "education", 5.9, 0, 0.52, 8.0);
  registerLocalCollider(ctx, "education", -3.7, 3.65, 3.9, 0.45);
  registerLocalCollider(ctx, "education", 3.7, 3.65, 3.9, 0.45);

  g.add(rear, left, right, floor, roof, soffit);

  // Exhibit 0 (Left): VIT B.Tech CSE Study Carrel
  streamProp(g, "/assets/models/metal_office_desk/metal_office_desk.gltf", 0.78, -3.0, 0.44, -1.3, 0.25, "education", isDisposed, 0);
  streamProp(g, "/assets/models/classic_laptop/classic_laptop.gltf", 0.34, -3.1, 1.2, -1.3, 0.25, "education", isDisposed, 0);
  addArchitecturalScreen(
    g,
    ctx,
    "education",
    0,
    2.3,
    1.35,
    -3.2,
    2.25,
    -2.6,
    0.25,
    "DEGREE · 2025–2029",
    "Vellore Institute of Tech",
    "B.Tech Computer Science (Core)",
    [
      "Algorithms & Data Structures",
      "Software Development & Systems",
      "Database Engineering & Applied ML",
    ],
    "#355854",
    false
  );
  addExhibitHotspot(g, ctx, "education", 0, -2.9, 0.44, -0.3, "#355854");

  // Exhibit 1 (Center): Wooden Bookshelf & Verified Credentials
  streamProp(g, "/assets/models/wooden_display_shelves_01/wooden_display_shelves_01.gltf", 2.05, 0.4, 0.44, -2.4, 0, "education", isDisposed, 1);
  streamProp(g, "/assets/models/book_encyclopedia_set_01/book_encyclopedia_set_01.gltf", 0.34, 0.3, 1.48, -2.35, 0, "education", isDisposed, 1);
  addArchitecturalScreen(
    g,
    ctx,
    "education",
    1,
    2.4,
    1.35,
    0.4,
    2.85,
    -3.35,
    0,
    "VERIFIED CREDENTIALS",
    "Badges & Certifications",
    "LinkedIn-Verified Records",
    [
      "AWS Educate Intro to GenAI",
      "MathWorks MATLAB Onramp",
      "Google Gemini QuizOff 2026",
    ],
    "#2E4F3E",
    true
  );
  addExhibitHotspot(g, ctx, "education", 1, 0.4, 0.44, -1.2, "#2E4F3E");

  // Exhibit 2 (Right): Editable Academic Record & Coursework Desk
  streamProp(g, "/assets/models/metal_office_desk/metal_office_desk.gltf", 0.78, 3.3, 0.44, -1.3, -0.25, "education", isDisposed, 2);
  streamProp(g, "/assets/models/desk_lamp_arm_01/desk_lamp_arm_01.gltf", 0.46, 3.55, 1.2, -1.4, -0.25, "education", isDisposed, 2);
  streamProp(g, "/assets/models/potted_plant_02/potted_plant_02.gltf", 0.9, 4.7, 0.44, 1.9, 0, "education", isDisposed);
  addArchitecturalScreen(
    g,
    ctx,
    "education",
    2,
    2.2,
    1.3,
    3.4,
    2.25,
    -2.6,
    -0.25,
    "ACADEMIC SLOTS",
    "Coursework & Honors",
    "Editable Verified Fields",
    [
      "[EDITABLE] CGPA / Dean's List",
      "[EDITABLE] Core CS Electives",
      "No invented academic metrics",
    ],
    "#B88933",
    false
  );
  addExhibitHotspot(g, ctx, "education", 2, 3.3, 0.44, -0.3, "#B88933");

  return g;
}

/**
 * 05. BUILDING 5 — MY JOURNEY GALLERY (North Skylight Exhibition Atrium & Chronological Plinths)
 */
export function buildJourneyGallery(
  ctx: BuildingHookContext,
  isDisposed: () => boolean
): THREE.Group {
  const { materials: m } = ctx;
  const g = new THREE.Group();
  addFoundationTerrace(g, ctx, 14.4, 8.2, 1);

  const rear = new THREE.Mesh(new THREE.BoxGeometry(14.4, 5.2, 0.44), m.travertine);
  rear.position.set(0, 2.95, -3.85);
  const left = new THREE.Mesh(new THREE.BoxGeometry(0.42, 5.2, 8.2), m.travertine);
  left.position.set(-7.0, 2.95, 0);
  const right = left.clone();
  right.position.set(7.0, 2.95, 0);
  const floor = new THREE.Mesh(new THREE.BoxGeometry(13.6, 0.14, 7.5), m.granite);
  floor.position.set(0, 0.37, 0);

  const roof = new THREE.Mesh(new THREE.BoxGeometry(15.0, 0.34, 8.8), m.travertine);
  roof.position.set(0, 5.55, 0);
  const skylight = new THREE.Mesh(new THREE.BoxGeometry(8.8, 0.8, 3.0), m.glass);
  skylight.position.set(0, 6.08, -0.2);

  // Ceremonial Terracotta & Brass Arch Portal
  const archL = new THREE.Mesh(new THREE.BoxGeometry(0.65, 4.6, 1.0), m.terracotta);
  archL.position.set(-2.3, 2.68, 4.2);
  const archR = archL.clone();
  archR.position.set(2.3, 2.68, 4.2);
  const lintel = new THREE.Mesh(new THREE.BoxGeometry(5.8, 0.62, 1.15), m.terracotta);
  lintel.position.set(0, 5.1, 4.2);
  const frieze = new THREE.Mesh(new THREE.BoxGeometry(3.4, 0.24, 0.18), m.brass);
  frieze.position.set(0, 5.1, 4.82);

  addCurtainWall(g, m, 4.4, 4.4, -4.6, 2.62, 3.82, 3);
  addCurtainWall(g, m, 4.4, 4.4, 4.6, 2.62, 3.82, 3);
  addSlidingEntranceDoorway(g, ctx, "journey", 0, 0.38, 3.84);
  addAcousticCeiling(g, m, 13.8, 7.6, 5.22);

  // Brass-trimmed gallery piers dividing entrance vestibule from West/East exhibition halls
  [-2.6, 2.6].forEach((px) => {
    const pier = new THREE.Mesh(new THREE.BoxGeometry(0.45, 4.2, 0.45), m.travertine);
    pier.position.set(px, 2.5, 0.75);
    g.add(pier);
    registerLocalCollider(ctx, "journey", px, 0.75, 0.55, 0.55);
  });

  registerFloorZone(ctx, "journey", 0, 0.35, 14.6, 10.2, 0.44);
  registerLocalCollider(ctx, "journey", 0, -3.85, 14.4, 0.55);
  registerLocalCollider(ctx, "journey", -7.0, 0, 0.55, 8.2);
  registerLocalCollider(ctx, "journey", 7.0, 0, 0.55, 8.2);
  registerLocalCollider(ctx, "journey", -4.6, 3.82, 4.6, 0.45);
  registerLocalCollider(ctx, "journey", 4.6, 3.82, 4.6, 0.45);

  g.add(rear, left, right, floor, roof, skylight, archL, archR, lintel, frieze);

  // Timeline spine floor inlay connecting the 4 chronological plinths
  const timelineRail = new THREE.Mesh(new THREE.BoxGeometry(10.0, 0.04, 0.14), m.brass);
  timelineRail.position.set(0, 0.45, -1.5);
  g.add(timelineRail);

  const milestones = [
    {
      x: -4.2,
      z: -1.5,
      kicker: "EPOCH 01 · 2025",
      title: "CS Foundations",
      sub: "VIT CSE & CSI Chapter",
      bullets: ["Entered B.Tech CSE Core", "Joined CSI Chapter VIT", "DSA & System fundamentals"],
      accent: "#355854",
    },
    {
      x: -1.4,
      z: -1.8,
      kicker: "EPOCH 02 · EARLY 2026",
      title: "Internship & OSS",
      sub: "Krutanic · GSSoC · VIT ACM",
      bullets: ["Data Science Intern (Feb–Apr)", "GSSoC Contributor (May–Sep)", "Member Technical at VIT ACM"],
      accent: "#D97736",
    },
    {
      x: 1.4,
      z: -1.8,
      kicker: "EPOCH 03 · LATE 2026",
      title: "Research & Community",
      sub: "ICSCNA 2026 · ML Club · CampusCrew",
      bullets: ["ML Club Web Dev (Oct 2026+)", "ICSCNA_654 (5 Nov 2026)", "CampusCrew Ambassador (Dec+)"],
      accent: "#2E4F3E",
    },
    {
      x: 4.2,
      z: -1.5,
      kicker: "EPOCH 04 · ONGOING",
      title: "Product Horizon",
      sub: "VELTRIX · Rent & Share · Builds",
      bullets: ["4Distinct software products", "Product-based SWE focus", "Editable future slots"],
      accent: "#C65D3B",
    },
  ];

  milestones.forEach((ms, idx) => {
    const plinth = new THREE.Mesh(new THREE.BoxGeometry(1.4, 1.05, 0.72), m.travertine);
    plinth.position.set(ms.x, 0.96, ms.z);
    const cap = new THREE.Mesh(new THREE.BoxGeometry(1.48, 0.08, 0.78), m.brass);
    cap.position.set(ms.x, 1.5, ms.z);
    tagInteractiveMesh(plinth, "journey", idx);
    tagInteractiveMesh(cap, "journey", idx);
    g.add(plinth, cap);

    addArchitecturalScreen(
      g,
      ctx,
      "journey",
      idx,
      2.2,
      1.32,
      ms.x,
      2.42,
      ms.z - 0.55,
      0,
      ms.kicker,
      ms.title,
      ms.sub,
      ms.bullets,
      ms.accent,
      idx % 2 === 1
    );
    addExhibitHotspot(g, ctx, "journey", idx, ms.x, 0.44, ms.z + 0.85, ms.accent);
  });

  streamProp(g, "/assets/models/wooden_display_shelves_01/wooden_display_shelves_01.gltf", 2.0, -5.6, 0.44, -2.5, 0.35, "journey", isDisposed);
  streamProp(g, "/assets/models/brass_vase_03/brass_vase_03.gltf", 0.5, -5.45, 1.48, -2.4, 0, "journey", isDisposed);
  streamProp(g, "/assets/models/fern_02/fern_02.gltf", 0.9, 5.5, 0.44, -2.2, -0.35, "journey", isDisposed);
  streamProp(g, "/assets/models/modern_ceiling_lamp_01/modern_ceiling_lamp_01.gltf", 0.65, 0, 4.15, -0.5, 0, "journey", isDisposed);

  return g;
}
