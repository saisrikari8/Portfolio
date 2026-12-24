import * as THREE from "three";
import { GLTFLoader } from "three/examples/jsm/loaders/GLTFLoader.js";
import { DRACOLoader } from "three/examples/jsm/loaders/DRACOLoader.js";
import { RGBELoader } from "three/examples/jsm/loaders/RGBELoader.js";
import * as SkeletonUtils from "three/examples/jsm/utils/SkeletonUtils.js";

export interface LoadedPbrSet {
  map: THREE.Texture;
  normalMap: THREE.Texture;
  roughnessMap: THREE.Texture;
}

const staticModelCache = new Map<string, Promise<THREE.Group>>();
let sharedDraco: DRACOLoader | null = null;
let sharedGltfLoader: GLTFLoader | null = null;

function getGltfLoader(): GLTFLoader {
  if (!sharedGltfLoader) {
    sharedDraco = new DRACOLoader();
    sharedDraco.setDecoderPath("/draco/");
    sharedGltfLoader = new GLTFLoader();
    sharedGltfLoader.setDRACOLoader(sharedDraco);
  }
  return sharedGltfLoader;
}

/**
 * Loads a Poly Haven 1K PBR map set (Diffuse, nor_gl, Rough) with repeat & anisotropy.
 */
export function loadPbrSet(
  folder: string,
  repX: number,
  repY: number
): LoadedPbrSet {
  const loader = new THREE.TextureLoader();
  const basePath = `/assets/textures/${folder}`;

  const configure = (tex: THREE.Texture, isColor: boolean) => {
    tex.wrapS = THREE.RepeatWrapping;
    tex.wrapT = THREE.RepeatWrapping;
    tex.repeat.set(repX, repY);
    tex.anisotropy = 8;
    tex.colorSpace = isColor ? THREE.SRGBColorSpace : THREE.NoColorSpace;
    return tex;
  };

  return {
    map: configure(loader.load(`${basePath}/Diffuse.jpg`), true),
    normalMap: configure(loader.load(`${basePath}/nor_gl.jpg`), false),
    roughnessMap: configure(loader.load(`${basePath}/Rough.jpg`), false),
  };
}

/**
 * Natural clear-day sky gradient used synchronously until the 1K HDRI sky finishes streaming.
 */
export function createDaylightSkyTexture(): THREE.CanvasTexture {
  const canvas = document.createElement("canvas");
  canvas.width = 1024;
  canvas.height = 512;
  const ctx = canvas.getContext("2d")!;

  const grad = ctx.createLinearGradient(0, 0, 0, 512);
  grad.addColorStop(0.0, "#4f86b8");
  grad.addColorStop(0.28, "#8fb9dc");
  grad.addColorStop(0.47, "#dce6ee");
  grad.addColorStop(0.51, "#e8e6de");
  grad.addColorStop(0.58, "#859777");
  grad.addColorStop(1.0, "#5c6d50");
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, 1024, 512);

  const sun = ctx.createRadialGradient(730, 140, 8, 730, 140, 210);
  sun.addColorStop(0, "rgba(255, 252, 236, 0.96)");
  sun.addColorStop(0.22, "rgba(255, 241, 206, 0.55)");
  sun.addColorStop(1, "rgba(255, 241, 206, 0)");
  ctx.fillStyle = sun;
  ctx.fillRect(460, 0, 520, 360);

  const tex = new THREE.CanvasTexture(canvas);
  tex.mapping = THREE.EquirectangularReflectionMapping;
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.needsUpdate = true;
  return tex;
}

/**
 * Loads the CC0 Poly Haven 1K daylight HDRI sky and builds a prefiltered PMREM envMap.
 */
export function loadCampusHdri(
  renderer: THREE.WebGLRenderer,
  url = "/assets/hdr/campus_daylight_1k.hdr"
): Promise<{ envTexture: THREE.Texture; dispose: () => void }> {
  return new Promise((resolve, reject) => {
    const rgbe = new RGBELoader();
    rgbe.load(
      url,
      (hdr) => {
        hdr.mapping = THREE.EquirectangularReflectionMapping;
        const pmrem = new THREE.PMREMGenerator(renderer);
        pmrem.compileEquirectangularShader();
        const rt = pmrem.fromEquirectangular(hdr);
        hdr.dispose();
        pmrem.dispose();
        resolve({
          envTexture: rt.texture,
          dispose: () => rt.dispose(),
        });
      },
      undefined,
      (err) => reject(err)
    );
  });
}

/**
 * Seamless rippling water normal map for reflecting pools & courtyard channels.
 */
export function createWaterNormalTexture(repX = 4, repY = 4): THREE.CanvasTexture {
  const canvas = document.createElement("canvas");
  canvas.width = 256;
  canvas.height = 256;
  const ctx = canvas.getContext("2d")!;
  const img = ctx.createImageData(256, 256);
  const d = img.data;

  for (let y = 0; y < 256; y++) {
    for (let x = 0; x < 256; x++) {
      const u = (x / 256) * Math.PI * 2;
      const v = (y / 256) * Math.PI * 2;
      const dx = Math.cos(u * 4 + v * 2) * 0.45 + Math.cos(u * 7 - v * 5) * 0.28;
      const dy = Math.sin(v * 5 + u * 3) * 0.45 + Math.sin(v * 6 - u * 4) * 0.28;
      const idx = (y * 256 + x) * 4;
      d[idx] = Math.round((dx * 0.5 + 0.5) * 255);
      d[idx + 1] = Math.round((dy * 0.5 + 0.5) * 255);
      d[idx + 2] = 235;
      d[idx + 3] = 255;
    }
  }
  ctx.putImageData(img, 0, 0);

  const tex = new THREE.CanvasTexture(canvas);
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  tex.repeat.set(repX, repY);
  tex.needsUpdate = true;
  return tex;
}

/**
 * Soft radial ground contact shadow texture for ambient occlusion under trees, buildings, & people.
 */
export function createContactShadowTexture(): THREE.CanvasTexture {
  const canvas = document.createElement("canvas");
  canvas.width = 256;
  canvas.height = 256;
  const ctx = canvas.getContext("2d")!;
  const grad = ctx.createRadialGradient(128, 128, 16, 128, 128, 124);
  grad.addColorStop(0, "rgba(22, 26, 22, 0.58)");
  grad.addColorStop(0.5, "rgba(22, 26, 22, 0.24)");
  grad.addColorStop(1, "rgba(22, 26, 22, 0.0)");
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, 256, 256);

  const tex = new THREE.CanvasTexture(canvas);
  tex.needsUpdate = true;
  return tex;
}

/**
 * Loads, caches, centers, bottoms at y=0, and scales static GLTF/GLB assets.
 */
export async function instantiateStaticModel(
  url: string,
  targetHeight: number
): Promise<THREE.Group> {
  let promise = staticModelCache.get(url);
  if (!promise) {
    const loader = getGltfLoader();
    promise = new Promise<THREE.Group>((resolve, reject) => {
      loader.load(
        url,
        (gltf) => {
          const root = gltf.scene;
          root.updateMatrixWorld(true);
          const box = new THREE.Box3().setFromObject(root);
          const size = new THREE.Vector3();
          const center = new THREE.Vector3();
          box.getSize(size);
          box.getCenter(center);

          const scale = targetHeight / Math.max(size.y, 0.001);
          const wrapper = new THREE.Group();
          root.position.set(-center.x * scale, -box.min.y * scale, -center.z * scale);
          root.scale.setScalar(scale);

          root.traverse((obj) => {
            if ((obj as THREE.Mesh).isMesh) {
              const m = obj as THREE.Mesh;
              m.castShadow = true;
              m.receiveShadow = true;
            }
          });
          wrapper.add(root);
          resolve(wrapper);
        },
        undefined,
        (err) => reject(err)
      );
    });
    staticModelCache.set(url, promise);
  }

  const template = await promise;
  return template.clone(true);
}

export interface HumanRigAssets {
  baseScene: THREE.Group;
  scaleToTarget: number;
  yOffset: number;
  clips: {
    walk?: THREE.AnimationClip;
    idle?: THREE.AnimationClip;
    talk?: THREE.AnimationClip;
  };
}

let humanAssetsPromise: Promise<HumanRigAssets> | null = null;

/**
 * Loads the licensed Ready Player Me character + walk/idle/talk GLB animations once.
 */
export function loadCampusHumanAssets(targetHeight = 1.55): Promise<HumanRigAssets> {
  if (!humanAssetsPromise) {
    const loader = getGltfLoader();
    const loadGltf = (url: string) =>
      new Promise<import("three/examples/jsm/loaders/GLTFLoader.js").GLTF>(
        (resolve, reject) => loader.load(url, resolve, undefined, reject)
      );

    humanAssetsPromise = Promise.all([
      loadGltf("/assets/humans/rpm_person.glb"),
      loadGltf("/assets/humans/anim_walk.glb"),
      loadGltf("/assets/humans/anim_idle.glb"),
      loadGltf("/assets/humans/anim_talk.glb"),
    ]).then(([avatar, walkGltf, idleGltf, talkGltf]) => {
      avatar.scene.updateMatrixWorld(true);
      const box = new THREE.Box3().setFromObject(avatar.scene);
      const size = new THREE.Vector3();
      box.getSize(size);
      const scale = targetHeight / Math.max(size.y, 0.001);
      const yOffset = -box.min.y * scale;

      avatar.scene.traverse((obj) => {
        if ((obj as THREE.Mesh).isMesh) {
          const m = obj as THREE.Mesh;
          m.castShadow = true;
          m.receiveShadow = true;
          m.frustumCulled = false;
        }
      });

      return {
        baseScene: avatar.scene,
        scaleToTarget: scale,
        yOffset,
        clips: {
          walk: walkGltf.animations[0],
          idle: idleGltf.animations[0],
          talk: talkGltf.animations[0],
        },
      };
    });
  }
  return humanAssetsPromise;
}

export type HumanPosture =
  | "walk"
  | "idle"
  | "talk"
  | "sit-bench"
  | "type-work"
  | "read-study"
  | "examine-display";

export interface HumanAppearance {
  topColor?: string;
  bottomColor?: string;
  footwearColor?: string;
  skinColor?: string;
  hairColor?: string;
  hasBeard?: boolean;
  heightScale?: number;
  hasBackpack?: boolean;
  backpackColor?: string;
}

export interface SpawnedHumanController {
  group: THREE.Group;
  mixer: THREE.AnimationMixer;
  posture: HumanPosture;
  applyPosture: (elapsed: number, phase: number) => void;
  dispose: () => void;
}

function attachBackpackToSpine(
  spine: THREE.Object3D,
  colorHex: string,
  extraDisposables: (THREE.Material | THREE.BufferGeometry)[]
) {
  const bagMat = new THREE.MeshStandardMaterial({
    color: new THREE.Color(colorHex),
    roughness: 0.84,
    metalness: 0.05,
  });
  const trimMat = new THREE.MeshStandardMaterial({
    color: new THREE.Color("#232524"),
    roughness: 0.7,
    metalness: 0.15,
  });
  const bodyGeo = new THREE.BoxGeometry(0.26, 0.36, 0.15);
  const pocketGeo = new THREE.BoxGeometry(0.2, 0.16, 0.05);
  const strapGeo = new THREE.BoxGeometry(0.045, 0.32, 0.08);
  extraDisposables.push(bagMat, trimMat, bodyGeo, pocketGeo, strapGeo);

  const pack = new THREE.Group();
  pack.position.set(0, 0.03, -0.15);

  const body = new THREE.Mesh(bodyGeo, bagMat);
  const pocket = new THREE.Mesh(pocketGeo, trimMat);
  pocket.position.set(0, -0.06, -0.08);
  const strapL = new THREE.Mesh(strapGeo, trimMat);
  strapL.position.set(-0.09, 0.01, 0.09);
  const strapR = new THREE.Mesh(strapGeo, trimMat);
  strapR.position.set(0.09, 0.01, 0.09);

  pack.add(body, pocket, strapL, strapR);
  spine.add(pack);
}

function attachBookToHands(
  handBone: THREE.Object3D,
  extraDisposables: (THREE.Material | THREE.BufferGeometry)[]
) {
  const coverMat = new THREE.MeshStandardMaterial({
    color: new THREE.Color("#335449"),
    roughness: 0.78,
  });
  const pageMat = new THREE.MeshStandardMaterial({
    color: new THREE.Color("#f4efe2"),
    roughness: 0.9,
  });
  const coverGeo = new THREE.BoxGeometry(0.22, 0.025, 0.17);
  const pageGeo = new THREE.BoxGeometry(0.2, 0.02, 0.155);
  extraDisposables.push(coverMat, pageMat, coverGeo, pageGeo);

  const book = new THREE.Group();
  book.position.set(-0.04, 0.04, 0.08);
  book.rotation.set(0.45, 0.2, 0);
  const cover = new THREE.Mesh(coverGeo, coverMat);
  const pages = new THREE.Mesh(pageGeo, pageMat);
  pages.position.y = 0.012;
  book.add(cover, pages);
  handBone.add(book);
}

/**
 * Spawns an independent skinned human clone with individualized wardrobe materials,
 * optional backpack/book accessories, and natural everyday pose controllers.
 */
export function spawnCampusHuman(
  assets: HumanRigAssets,
  mode: HumanPosture,
  timeOffset = 0,
  appearance?: HumanAppearance
): SpawnedHumanController {
  const cloned = SkeletonUtils.clone(assets.baseScene) as THREE.Group;
  const hScale = appearance?.heightScale ?? 1.0;
  cloned.scale.setScalar(assets.scaleToTarget * hScale);
  cloned.position.y = assets.yOffset * hScale;

  const extraDisposables: (THREE.Material | THREE.BufferGeometry)[] = [];

  // Customize individual natural wardrobe, skin, hair tones & toggle beard cleanly
  cloned.traverse((obj) => {
    if ((obj as THREE.Mesh).isMesh) {
      const m = obj as THREE.Mesh;
      if (m.name === "Wolf3D_Beard" && appearance?.hasBeard === false) {
        m.visible = false;
      }
      if (!Array.isArray(m.material) && m.material) {
        const clonedMat = (m.material as THREE.MeshStandardMaterial).clone();
        extraDisposables.push(clonedMat);
        const matName = clonedMat.name;
        if (matName === "Wolf3D_Outfit_Top" && appearance?.topColor) {
          clonedMat.map = null;
          clonedMat.color.set(appearance.topColor);
          clonedMat.roughness = 0.78;
        } else if (matName === "Wolf3D_Outfit_Bottom" && appearance?.bottomColor) {
          clonedMat.map = null;
          clonedMat.color.set(appearance.bottomColor);
          clonedMat.roughness = 0.82;
        } else if (matName === "Wolf3D_Outfit_Footwear" && appearance?.footwearColor) {
          clonedMat.map = null;
          clonedMat.color.set(appearance.footwearColor);
          clonedMat.roughness = 0.72;
        } else if (matName === "Wolf3D_Skin" && appearance?.skinColor) {
          clonedMat.map = null;
          clonedMat.color.set(appearance.skinColor);
          clonedMat.roughness = 0.65;
        } else if (matName === "Wolf3D_Headwear" && appearance?.hairColor) {
          clonedMat.map = null;
          clonedMat.color.set(appearance.hairColor);
          clonedMat.roughness = 0.75;
        }
        clonedMat.needsUpdate = true;
        m.material = clonedMat;
      }
    }
  });

  const hips = cloned.getObjectByName("Hips");
  const baseHipsY = hips ? hips.position.y : 0;
  const spine = cloned.getObjectByName("Spine2") ?? cloned.getObjectByName("Spine1");
  const neck = cloned.getObjectByName("Neck");
  const head = cloned.getObjectByName("Head");
  const lUpLeg = cloned.getObjectByName("LeftUpLeg");
  const rUpLeg = cloned.getObjectByName("RightUpLeg");
  const lLeg = cloned.getObjectByName("LeftLeg");
  const rLeg = cloned.getObjectByName("RightLeg");
  const lArm = cloned.getObjectByName("LeftArm");
  const rArm = cloned.getObjectByName("RightArm");
  const lForeArm = cloned.getObjectByName("LeftForeArm");
  const rForeArm = cloned.getObjectByName("RightForeArm");
  const rHand = cloned.getObjectByName("RightHand");

  if (appearance?.hasBackpack && spine) {
    attachBackpackToSpine(
      spine,
      appearance.backpackColor ?? "#38463E",
      extraDisposables
    );
  }

  if (mode === "read-study" && rHand) {
    attachBookToHands(rHand, extraDisposables);
  }

  const wrapper = new THREE.Group();
  wrapper.add(cloned);

  const mixer = new THREE.AnimationMixer(cloned);
  const clipKey = mode === "walk" ? "walk" : mode === "talk" ? "talk" : "idle";
  const clip = assets.clips[clipKey] ?? assets.clips.idle;
  if (clip) {
    const action = mixer.clipAction(clip);
    action.play();
    mixer.update(timeOffset);
  }

  const applyPosture = (elapsed: number, phase: number) => {
    if (mode === "sit-bench" || mode === "type-work") {
      if (hips) hips.position.y = baseHipsY - 0.38;
      if (lUpLeg) lUpLeg.rotation.x = -1.36;
      if (rUpLeg) rUpLeg.rotation.x = -1.36;
      if (lLeg) lLeg.rotation.x = 1.42;
      if (rLeg) rLeg.rotation.x = 1.42;

      if (mode === "type-work") {
        if (lArm) lArm.rotation.x = -0.62;
        if (rArm) rArm.rotation.x = -0.62;
        if (lForeArm) lForeArm.rotation.x = -0.82 + Math.sin(elapsed * 6.5 + phase) * 0.05;
        if (rForeArm) rForeArm.rotation.x = -0.82 + Math.cos(elapsed * 7.2 + phase) * 0.05;
        if (head) {
          head.rotation.x = 0.14 + Math.sin(elapsed * 0.8 + phase) * 0.04;
          head.rotation.y = Math.sin(elapsed * 0.55 + phase) * 0.12;
        }
      } else {
        // Relaxed bench posture
        if (lArm) lArm.rotation.x = -0.25;
        if (rArm) rArm.rotation.x = -0.25;
        if (lForeArm) lForeArm.rotation.x = -0.55;
        if (rForeArm) rForeArm.rotation.x = -0.55;
        if (head) {
          head.rotation.y = Math.sin(elapsed * 0.45 + phase) * 0.22;
        }
      }
    } else if (mode === "read-study") {
      if (neck) neck.rotation.x = 0.22;
      if (head) head.rotation.x = 0.18;
      if (lArm) lArm.rotation.x = -0.45;
      if (rArm) rArm.rotation.x = -0.58;
      if (rForeArm) rForeArm.rotation.x = -0.85;
    } else if (mode === "examine-display") {
      if (head) {
        head.rotation.x = -0.14 + Math.sin(elapsed * 0.5 + phase) * 0.04;
        head.rotation.y = Math.sin(elapsed * 0.4 + phase) * 0.18;
      }
    }
  };

  applyPosture(0, timeOffset);

  return {
    group: wrapper,
    mixer,
    posture: mode,
    applyPosture,
    dispose: () => {
      extraDisposables.forEach((d) => d.dispose());
    },
  };
}
