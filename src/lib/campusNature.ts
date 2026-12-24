import * as THREE from "three";
import {
  CampusPbrMaterials,
  WorldColliderRect,
} from "@/lib/campusArchitecture";
import { instantiateStaticModel } from "@/lib/campusEnvironmentLoader";

export interface NaturalWorldController {
  update: (dt: number, elapsed: number, reducedMotion: boolean) => void;
  dispose: () => void;
}

interface CloudCluster {
  group: THREE.Group;
  speed: number;
  baseY: number;
  phase: number;
}

interface WindTree {
  obj: THREE.Object3D;
  baseRx: number;
  baseRz: number;
  phase: number;
  amp: number;
}

/**
 * Deterministic pseudo-random helper for organic, asymmetrical landscape placement.
 */
function seeded(i: number, salt: number): number {
  const x = Math.sin(i * 127.1 + salt * 311.7) * 43758.5453123;
  return x - Math.floor(x);
}

/**
 * Builds an organic, Earth-like campus setting:
 * - Rolling outer hills outside the flat courtyard footprint
 * - Instanced GPU-wind-animated meadow grass tufts
 * - Varied trees & natural shrubbery swaying gently in wind
 * - Soft drifting daytime clouds & shaded pathway benches
 */
export function buildNaturalEarthEnvironment(
  scene: THREE.Scene,
  materials: CampusPbrMaterials,
  colliders: WorldColliderRect[],
  isDisposed: () => boolean
): NaturalWorldController {
  const disposables: (THREE.Material | THREE.BufferGeometry | THREE.Texture)[] = [];
  const clouds: CloudCluster[] = [];
  const windTrees: WindTree[] = [];
  const timeUniform = { value: 0 };

  const root = new THREE.Group();

  // ---------------------------------------------------------------------------
  // 1. ROLLING TERRAIN OUTSIDE GRADED CAMPUS PAD
  // ---------------------------------------------------------------------------
  const terrainGeo = new THREE.PlaneGeometry(210, 210, 68, 68);
  terrainGeo.rotateX(-Math.PI / 2);
  const posAttr = terrainGeo.attributes.position;
  for (let i = 0; i < posAttr.count; i++) {
    const x = posAttr.getX(i);
    const z = posAttr.getZ(i);
    const edgeX = Math.max(0, Math.abs(x) - 36);
    const edgeZ = Math.max(0, Math.abs(z) - 36);
    const distOut = Math.hypot(edgeX, edgeZ);
    if (distOut > 0) {
      const ramp = Math.min(1, distOut / 28);
      const hill =
        Math.sin(x * 0.045 + 0.6) * Math.cos(z * 0.04 - 0.4) * 3.4 +
        Math.sin(x * 0.09 - z * 0.07) * 1.4 +
        1.8;
      posAttr.setY(i, Math.max(0, hill * ramp * ramp));
    }
  }
  terrainGeo.computeVertexNormals();
  disposables.push(terrainGeo);

  const lawn = new THREE.Mesh(terrainGeo, materials.turf);
  lawn.receiveShadow = true;
  root.add(lawn);

  // Subtle distant treeline horizon silhouettes so the horizon feels Earth-connected
  const ridgeMat = new THREE.MeshStandardMaterial({
    color: "#6A7D5E",
    roughness: 0.95,
    metalness: 0.0,
  });
  const boulderMat = new THREE.MeshStandardMaterial({
    color: "#8D887D",
    roughness: 0.92,
    metalness: 0.04,
  });
  const boulderGeo = new THREE.IcosahedronGeometry(1.0, 1);
  disposables.push(ridgeMat, boulderMat, boulderGeo);

  // Distant hillside woodland masses
  [
    [-58, 2.2, -62, 18],
    [-26, 2.6, -70, 22],
    [12, 2.5, -72, 24],
    [54, 2.3, -64, 20],
    [-68, 2.1, -18, 18],
    [68, 2.1, -14, 18],
    [-64, 2.0, 28, 16],
    [66, 2.0, 32, 16],
  ].forEach(([x, y, z, r]) => {
    const moundGeo = new THREE.SphereGeometry(r, 14, 10);
    moundGeo.scale(1.4, 0.34, 1.1);
    disposables.push(moundGeo);
    const mound = new THREE.Mesh(moundGeo, ridgeMat);
    mound.position.set(x, y - 1.2, z);
    root.add(mound);
  });

  // Natural mossy garden boulders scattered along landscaped edges
  const stoneSpots: [number, number, number, number][] = [
    [-12.2, -16.8, 0.85, 0.4],
    [-11.3, -17.3, 0.55, 1.2],
    [12.0, -16.4, 0.78, 2.1],
    [-12.4, 8.8, 0.75, 0.9],
    [12.1, 9.2, 0.65, 1.8],
    [-7.8, 19.5, 0.6, 2.5],
    [7.9, 19.8, 0.52, 0.3],
  ];
  stoneSpots.forEach(([x, z, s, ry]) => {
    const rock = new THREE.Mesh(boulderGeo, boulderMat);
    rock.position.set(x, s * 0.25, z);
    rock.scale.set(s * 1.35, s * 0.62, s * 1.05);
    rock.rotation.set(0.15, ry, 0.08);
    rock.castShadow = true;
    rock.receiveShadow = true;
    root.add(rock);
  });

  // Landscaped wooden seating benches facing courtyard lawn (matches seated actors in campusPopulation.ts!)
  const avenueBenches: [number, number, number][] = [
    [-6.6, 1.2, Math.PI / 2],
    [6.6, 1.2, -Math.PI / 2],
  ];
  avenueBenches.forEach(([bx, bz, bry]) => {
    colliders.push({
      minX: bx - 0.55,
      maxX: bx + 0.55,
      minZ: bz - 1.0,
      maxZ: bz + 1.0,
    });
    void instantiateStaticModel(
      "/assets/models/modular_street_seating/modular_street_seating.gltf",
      0.84
    )
      .then((bench) => {
        if (isDisposed()) return;
        bench.position.set(bx, 0, bz);
        bench.rotation.y = bry;
        root.add(bench);
      })
      .catch(() => {});
  });

  // ---------------------------------------------------------------------------
  // 2. INSTANCED WIND-SWAYING MEADOW GRASS (Single Draw Call!)
  // ---------------------------------------------------------------------------
  const bladeGeo = new THREE.ConeGeometry(0.055, 0.42, 4, 2);
  bladeGeo.translate(0, 0.21, 0);
  const grassMat = new THREE.MeshStandardMaterial({
    color: "#6A8752",
    roughness: 0.88,
    metalness: 0.02,
  });
  grassMat.onBeforeCompile = (shader) => {
    shader.uniforms.uTime = timeUniform;
    shader.vertexShader =
      `uniform float uTime;\n` +
      shader.vertexShader.replace(
        "#include <begin_vertex>",
        `#include <begin_vertex>
         float swayWeight = clamp(position.y / 0.42, 0.0, 1.0);
         vec4 wp = instanceMatrix * vec4(0.0, 0.0, 0.0, 1.0);
         float wave = sin(uTime * 1.9 + wp.x * 0.45 + wp.z * 0.35) * 0.11
                    + cos(uTime * 1.2 + wp.x * 0.22 - wp.z * 0.4) * 0.05;
         transformed.x += wave * swayWeight;
         transformed.z += wave * 0.45 * swayWeight;`
      );
  };
  disposables.push(bladeGeo, grassMat);

  const grassTransforms: { x: number; y: number; z: number; s: number; ry: number; c: THREE.Color }[] = [];
  const sampleGrassZone = (cx: number, cz: number, rx: number, rz: number, count: number, yBase = 0) => {
    for (let i = 0; i < count; i++) {
      const a = seeded(i, cx + cz) * Math.PI * 2;
      const rad = Math.sqrt(seeded(i, cx * 3 + 7));
      const x = cx + Math.cos(a) * rx * rad;
      const z = cz + Math.sin(a) * rz * rad;
      // Never place grass on central granite walks or inside building footprints
      if (Math.abs(x) < 4.9 && z > -26 && z < 32) continue;
      if (Math.abs(z + 4) < 3.0 && Math.abs(x) < 16) continue;
      if (Math.abs(z - 18) < 3.0 && Math.abs(x) < 16) continue;
      const shade = new THREE.Color().setHSL(
        0.24 + seeded(i, 19) * 0.05,
        0.34 + seeded(i, 23) * 0.12,
        0.36 + seeded(i, 29) * 0.14
      );
      grassTransforms.push({
        x,
        y: yBase,
        z,
        s: 0.72 + seeded(i, 31) * 0.65,
        ry: seeded(i, 41) * Math.PI * 2,
        c: shade,
      });
    }
  };

  // Garden beds (higher y=0.28) + open lawn swaths + hillsides
  sampleGrassZone(-9.5, -15, 3.2, 2.7, 190, 0.25);
  sampleGrassZone(9.5, -15, 3.2, 2.7, 190, 0.25);
  sampleGrassZone(-9.5, 7, 3.2, 2.7, 190, 0.25);
  sampleGrassZone(9.5, 7, 3.2, 2.7, 190, 0.25);
  sampleGrassZone(-15, 29, 8.0, 5.5, 260, 0);
  sampleGrassZone(15, 29, 8.0, 5.5, 260, 0);
  sampleGrassZone(-17, -23, 6.5, 5.5, 240, 0);
  sampleGrassZone(17, -23, 6.5, 5.5, 240, 0);

  const grassInst = new THREE.InstancedMesh(
    bladeGeo,
    grassMat,
    grassTransforms.length
  );
  const dummy = new THREE.Object3D();
  grassTransforms.forEach((gt, idx) => {
    dummy.position.set(gt.x, gt.y, gt.z);
    dummy.rotation.set(0, gt.ry, 0);
    dummy.scale.set(gt.s, gt.s, gt.s);
    dummy.updateMatrix();
    grassInst.setMatrixAt(idx, dummy.matrix);
    grassInst.setColorAt(idx, gt.c);
  });
  grassInst.instanceMatrix.needsUpdate = true;
  if (grassInst.instanceColor) grassInst.instanceColor.needsUpdate = true;
  grassInst.receiveShadow = true;
  root.add(grassInst);

  // ---------------------------------------------------------------------------
  // 3. SOFT DRIFTING DAYTIME CLOUDS
  // ---------------------------------------------------------------------------
  const cloudPuffGeo = new THREE.SphereGeometry(1, 12, 10);
  const cloudMat = new THREE.MeshStandardMaterial({
    color: "#F9F8F4",
    emissive: "#EFECE4",
    emissiveIntensity: 0.28,
    roughness: 0.96,
    metalness: 0.0,
    transparent: true,
    opacity: 0.74,
    depthWrite: false,
  });
  disposables.push(cloudPuffGeo, cloudMat);

  for (let i = 0; i < 20; i++) {
    const cg = new THREE.Group();
    const x = -95 + (i / 20) * 190 + (seeded(i, 3) - 0.5) * 14;
    const baseY = 36 + seeded(i, 5) * 14;
    const z = -92 + seeded(i, 7) * 120;

    const puffs = 3 + Math.floor(seeded(i, 9) * 3);
    for (let p = 0; p < puffs; p++) {
      const m = new THREE.Mesh(cloudPuffGeo, cloudMat);
      const sx = 3.2 + seeded(i * 5 + p, 11) * 3.8;
      const sy = 1.2 + seeded(i * 5 + p, 13) * 1.1;
      const sz = 2.4 + seeded(i * 5 + p, 17) * 2.4;
      m.scale.set(sx, sy, sz);
      m.position.set((p - puffs / 2) * 2.8, seeded(p, i) * 0.6, (seeded(p, i + 2) - 0.5) * 1.8);
      cg.add(m);
    }
    cg.position.set(x, baseY, z);
    root.add(cg);
    clouds.push({
      group: cg,
      speed: 0.55 + seeded(i, 19) * 0.55,
      baseY,
      phase: seeded(i, 21) * Math.PI * 2,
    });
  }

  // ---------------------------------------------------------------------------
  // 4. ORGANIC VARIED TREES & NATURAL SHRUB CLUSTERS (Gently Swaying in Wind)
  // ---------------------------------------------------------------------------
  const treeSpecs: [number, number, number, number, number][] = [
    [-11.2, -16.2, 6.8, 0.3, 1.08],
    [10.8, -15.6, 5.9, 1.4, 0.94],
    [-11.0, 6.8, 6.2, 2.3, 1.02],
    [11.3, 7.2, 7.1, 0.7, 1.12],
    [-15.5, -24.2, 7.8, 1.1, 1.05],
    [16.2, -23.6, 6.4, 2.6, 0.92],
    [-14.2, 28.4, 5.6, 0.4, 0.95],
    [13.6, 27.6, 7.2, 1.9, 1.1],
    [-35.5, 4.4, 7.5, 1.2, 1.06],
    [35.2, 3.8, 6.7, 2.8, 0.96],
    [-34.0, -22.0, 8.2, 0.8, 1.15],
    [34.5, -21.5, 7.6, 2.1, 1.04],
    [-35.0, 29.0, 6.9, 1.7, 1.0],
    [34.8, 28.6, 7.9, 0.5, 1.12],
    [-22.5, -36.0, 8.4, 2.4, 1.08],
    [22.5, -35.2, 7.3, 1.3, 0.95],
    [-46.0, -6.0, 8.6, 0.9, 1.18],
    [46.5, 6.0, 8.1, 2.2, 1.14],
  ];

  treeSpecs.forEach(([x, z, h, ry, spread], idx) => {
    void instantiateStaticModel("/assets/models/campus_tree/campus_tree.glb", h)
      .then((tree) => {
        if (isDisposed()) return;
        tree.position.set(x, 0, z);
        tree.rotation.y = ry;
        tree.scale.set(spread, 1, spread * (0.94 + seeded(idx, 5) * 0.14));
        root.add(tree);
        windTrees.push({
          obj: tree,
          baseRx: 0,
          baseRz: 0,
          phase: seeded(idx, 13) * Math.PI * 2,
          amp: 0.012 + seeded(idx, 17) * 0.008,
        });
      })
      .catch(() => {});
  });

  const shrubSpots: [string, number, number, number, number][] = [
    ["/assets/models/shrub_02/shrub_02.gltf", -8.2, -13.5, 1.25, 0.2],
    ["/assets/models/shrub_03/shrub_03.gltf", -10.8, -14.8, 1.05, 1.4],
    ["/assets/models/shrub_04/shrub_04.gltf", 8.2, -13.5, 1.2, 0.8],
    ["/assets/models/shrub_02/shrub_02.gltf", 10.6, -15.2, 1.0, 2.1],
    ["/assets/models/shrub_04/shrub_04.gltf", -8.2, 8.5, 1.25, 1.1],
    ["/assets/models/shrub_03/shrub_03.gltf", -10.8, 6.2, 1.1, 0.3],
    ["/assets/models/shrub_02/shrub_02.gltf", 8.2, 8.5, 1.2, 2.5],
    ["/assets/models/shrub_04/shrub_04.gltf", 10.6, 6.4, 1.05, 1.6],
    ["/assets/models/shrub_03/shrub_03.gltf", -6.2, 14.5, 1.05, 0.5],
    ["/assets/models/shrub_04/shrub_04.gltf", 6.2, 14.5, 1.05, 1.9],
    ["/assets/models/shrub_02/shrub_02.gltf", -13.0, -25.5, 1.35, 0.7],
    ["/assets/models/shrub_03/shrub_03.gltf", 13.0, -25.5, 1.3, 2.3],
  ];
  shrubSpots.forEach(([url, x, z, h, ry], idx) => {
    void instantiateStaticModel(url, h)
      .then((shrub) => {
        if (isDisposed()) return;
        shrub.position.set(x, 0, z);
        shrub.rotation.y = ry;
        root.add(shrub);
        windTrees.push({
          obj: shrub,
          baseRx: 0,
          baseRz: 0,
          phase: seeded(idx + 30, 7) * Math.PI * 2,
          amp: 0.018,
        });
      })
      .catch(() => {});
  });

  scene.add(root);

  return {
    update: (dt: number, elapsed: number, reducedMotion: boolean) => {
      if (reducedMotion) return;
      timeUniform.value = elapsed;

      // Drifting soft clouds
      for (let i = 0; i < clouds.length; i++) {
        const c = clouds[i];
        c.group.position.x += c.speed * dt;
        c.group.position.y = c.baseY + Math.sin(elapsed * 0.18 + c.phase) * 0.35;
        if (c.group.position.x > 105) {
          c.group.position.x = -105;
        }
      }

      // Subtle breeze swaying trees & garden shrubs
      for (let i = 0; i < windTrees.length; i++) {
        const t = windTrees[i];
        t.obj.rotation.z = t.baseRz + Math.sin(elapsed * 1.15 + t.phase) * t.amp;
        t.obj.rotation.x = t.baseRx + Math.cos(elapsed * 0.85 + t.phase) * (t.amp * 0.6);
      }
    },
    dispose: () => {
      disposables.forEach((d) => d.dispose());
    },
  };
}
