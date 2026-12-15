"use client";

import { useEffect, useRef } from "react";
import {
  DoubleSide, DynamicDrawUsage, Group, Mesh, MeshBasicMaterial, OrthographicCamera, PlaneGeometry, Scene,
  SRGBColorSpace, TextureLoader, WebGLRenderer, type BufferAttribute, type Texture,
} from "three";
import styles from "./liga-retro.module.css";

const columns = 54;
const rows = 72;
const hangerIndices = columns * 8 * 6;

/** Relief from the shared silhouette gives the chest, sleeves and hanger physical depth. */
function garmentGeometry(source: HTMLImageElement) {
  const raster = document.createElement("canvas");
  const width = raster.width = columns + 1;
  raster.height = rows + 1;
  const canvas = raster.getContext("2d", { willReadFrequently: true });
  if (!canvas) throw new Error("Garment texture could not be sampled");
  canvas.drawImage(source, 0, 0, raster.width, raster.height);
  const rgba = canvas.getImageData(0, 0, raster.width, raster.height).data;
  const distance = new Float32Array(width * raster.height);
  for (let i = 0; i < distance.length; i++) distance[i] = rgba[i * 4 + 3] > 125 ? width : 0;
  // Two passes approximate the distance to either the outer edge or an opening.
  for (let y = 1; y <= rows; y++) {
    for (let x = 1; x <= columns; x++) {
      const i = y * width + x;
      distance[i] = Math.min(distance[i], distance[i - 1] + 1, distance[i - width] + 1);
    }
  }
  for (let y = rows - 1; y >= 0; y--) {
    for (let x = columns - 1; x >= 0; x--) {
      const i = y * width + x;
      distance[i] = Math.min(distance[i], distance[i + 1] + 1, distance[i + width] + 1);
    }
  }

  const geometry = new PlaneGeometry(1.5, 2, columns, rows);
  geometry.addGroup(0, hangerIndices, 0);
  geometry.addGroup(hangerIndices, columns * rows * 6 - hangerIndices, 1);
  const vertices = geometry.attributes.position;
  for (let i = 0; i < vertices.count; i++) {
    const y = Math.floor(i / width) / rows;
    const fullness = 1 - Math.exp(-Math.max(0, distance[i] - 1.5) / 5);
    const cloth = Math.min(1, Math.max(0, (y - 0.15) * 12));
    vertices.setZ(i, 0.001 + fullness * (0.025 + 0.13 * cloth));
  }
  geometry.computeBoundingSphere();
  return geometry;
}

function deformCloth(geometry: PlaneGeometry) {
  const positions = geometry.attributes.position as BufferAttribute;
  positions.setUsage(DynamicDrawUsage);
  const rest = Float32Array.from(positions.array);
  const weight = new Float32Array(positions.count);
  for (let i = 0; i < positions.count; i++) {
    const offset = 3 * i;
    const drop = Math.max(0, (0.58 - rest[offset + 1]) / 1.58);
    const sleeve = Math.max(0, Math.abs(rest[offset]) - 0.43);
    weight[i] = drop * drop * (1 + sleeve * 0.85);
  }

  return (sway: number) => {
    for (let i = 0; i < positions.count; i++) {
      const offset = 3 * i;
      const bend = sway * weight[i];
      positions.setX(i, rest[offset] + bend);
      positions.setZ(i, rest[offset + 2] + bend * rest[offset] * 0.9);
    }
    positions.needsUpdate = true;
  };
}

type Stage = {
  group: Group;
  draw: () => void;
  maxAnisotropy: number;
  hang: (deform: ((sway: number) => void) | null, onPaint?: () => void) => void;
  showBackWhenReady: (onPaint: () => void) => void;
};

export type JerseyModelStatus = { front: string; backReady: boolean };

export function JerseyModel({
  front, back, angle, showingBack, onReady,
}: {
  front: string;
  back: string;
  angle: number;
  showingBack: boolean;
  onReady: (status: JerseyModelStatus | null) => void;
}) {
  const host = useRef<HTMLDivElement>(null);
  const stage = useRef<Stage | null>(null);
  const pose = useRef({ angle, showingBack });

  useEffect(() => {
    const element = host.current;
    if (!element) return;
    const canvas = document.createElement("canvas");
    const context = canvas.getContext("webgl2", { alpha: true, antialias: true });
    if (!context) return;
    let renderer: WebGLRenderer;
    try {
      renderer = new WebGLRenderer({ canvas, context, alpha: true, antialias: true });
    } catch {
      return;
    }
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 1.65));
    renderer.setClearColor(0x000000, 0);
    canvas.setAttribute("aria-hidden", "true");
    element.appendChild(canvas);

    const scene = new Scene();
    const group = new Group();
    scene.add(group);
    const camera = new OrthographicCamera(-1, 1, 1.13, -1.13, 0.1, 10);
    camera.position.z = 4;
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
    let frame = 0;
    let lost = false;
    let deform: ((sway: number) => void) | null = null;
    let lastFrame = 0;
    let tilt = 0;
    let sway = 0;
    let velocity = 0;
    let seenBack = false;
    let hasBack = false;
    let opacity = 1;
    let afterPaint: (() => void) | undefined;
    function draw() {
      if (!frame && !lost) frame = requestAnimationFrame(render);
    }
    function hang(update: typeof deform, onPaint?: () => void) {
      deform = update;
      tilt = pose.current.angle;
      seenBack = false;
      hasBack = false;
      opacity = 1;
      sway = 0;
      velocity = update && !reducedMotion.matches ? 0.54 : 0;
      lastFrame = 0;
      afterPaint = onPaint;
      draw();
    }
    function showBackWhenReady(onPaint: () => void) {
      hasBack = true;
      // A pending back selection is already showing the still image. Reveal the matching pose.
      if (pose.current.showingBack) {
        seenBack = true;
        opacity = 1;
      }
      afterPaint = onPaint;
      draw();
    }
    function render(time: number) {
      frame = 0;
      if (!deform) {
        renderer.render(scene, camera);
        return;
      }
      const requested = pose.current;
      const requestedBack = hasBack && requested.showingBack;
      const elapsed = lastFrame ? (time - lastFrame) / 1000 : 1 / 60;
      const step = Math.min(elapsed, 0.032);
      lastFrame = time;

      if (reducedMotion.matches) {
        opacity = 1;
        seenBack = requestedBack;
        tilt = requested.angle;
        sway = 0;
        velocity = 0;
      } else {
        const fadeStep = Math.min(elapsed, 0.085);
        if (seenBack !== requestedBack) {
          // Change the displayed side at zero opacity and keep every visible turn shallow.
          opacity = Math.max(0, opacity - fadeStep / 0.10);
          if (opacity === 0) {
            seenBack = requestedBack;
            tilt = 0;
            sway = 0;
            velocity = 0.24;
          }
        } else {
          opacity = Math.min(1, opacity + fadeStep / 0.20);
        }

        const delta = requested.angle - tilt;
        const movement = Math.abs(delta) < 0.001 ? delta : delta * (1 - Math.exp(-12 * step));
        tilt += movement;
        // Angular acceleration pulls the hem out of line. Fabric weight and damping bring it back.
        velocity += (-68 * sway - 13 * velocity) * step - 1.3 * movement;
        sway += velocity * step;
      }

      const settling = opacity < 1 || Math.abs(tilt - requested.angle) > 0.001 || Math.abs(sway) > 0.0004 || Math.abs(velocity) > 0.004;
      if (!settling) {
        tilt = requested.angle;
        sway = 0;
        velocity = 0;
        lastFrame = 0;
      }
      group.rotation.y = (seenBack ? Math.PI : 0) + tilt;
      canvas.style.opacity = String(opacity);
      deform(sway);
      renderer.render(scene, camera);
      const painted = afterPaint;
      afterPaint = undefined;
      painted?.();
      if (settling) draw();
    }
    const observer = new ResizeObserver(([entry]) => {
      const { width, height } = entry.contentRect;
      if (!width || !height) return;
      const aspect = width / height;
      const edge = Math.max(1.12, 0.81 / aspect);
      camera.left = -edge * aspect;
      camera.right = edge * aspect;
      camera.top = edge;
      camera.bottom = -edge;
      camera.updateProjectionMatrix();
      renderer.setSize(width, height, false);
      draw();
    });
    const contextLost = () => {
      lost = true;
      stage.current = null;
      onReady(null);
    };
    canvas.addEventListener("webglcontextlost", contextLost);
    observer.observe(element);
    stage.current = {
      group, draw, hang, showBackWhenReady,
      maxAnisotropy: Math.min(4, renderer.capabilities.getMaxAnisotropy()),
    };
    return () => {
      lost = true;
      observer.disconnect();
      canvas.removeEventListener("webglcontextlost", contextLost);
      cancelAnimationFrame(frame);
      stage.current = null;
      renderer.dispose();
      canvas.remove();
    };
  }, [onReady]);

  useEffect(() => {
    pose.current = { angle, showingBack };
    stage.current?.draw();
  }, [angle, showingBack]);

  useEffect(() => {
    const current = stage.current;
    if (!current) return;
    let cancelled = false;
    let disposeGarment: (() => void) | undefined;
    let rearTexture: Texture | undefined;
    let attachRear: ((texture: Texture) => void) | undefined;
    const loader = new TextureLoader();
    const load = (url: string) => loader.loadAsync(url).then((texture) => {
      if (cancelled || stage.current !== current) {
        texture.dispose();
        return;
      }
      texture.colorSpace = SRGBColorSpace;
      texture.anisotropy = current.maxAnisotropy;
      return texture;
    }, () => undefined);
    function face(geometry: PlaneGeometry, map: Texture) {
      const hanger = new MeshBasicMaterial({ map, alphaTest: 0.48, toneMapped: false });
      // The hook has a distinct silhouette on each side. The cloth should also show at grazing angles.
      const cloth = new MeshBasicMaterial({ map, alphaTest: 0.48, toneMapped: false, side: DoubleSide });
      return new Mesh(geometry, [hanger, cloth]);
    }

    void load(front).then((texture) => {
      if (!texture || cancelled) return;
      let geometry: PlaneGeometry;
      try {
        geometry = garmentGeometry(texture.image);
      } catch {
        texture.dispose();
        return;
      }
      const reverse = geometry.clone().rotateY(Math.PI);
      const drapeFront = deformCloth(geometry);
      const drapeBack = deformCloth(reverse);
      const faces = [face(geometry, texture)];
      current.group.add(...faces);
      current.hang((offset) => {
        drapeFront(offset);
        if (faces.length > 1) drapeBack(offset);
      }, () => onReady({ front, backReady: false }));
      attachRear = (map) => {
        const rear = face(reverse, map);
        faces.push(rear);
        current.group.add(rear);
        current.showBackWhenReady(() => onReady({ front, backReady: true }));
      };
      if (rearTexture) attachRear(rearTexture);
      disposeGarment = () => {
        current.group.remove(...faces);
        for (const face of faces) face.material.forEach((material) => material.dispose());
        texture.dispose();
        geometry.dispose();
        reverse.dispose();
        current.hang(null);
      };
    });
    void load(back).then((texture) => {
      if (!texture || cancelled) return;
      rearTexture = texture;
      attachRear?.(texture);
    });
    return () => {
      cancelled = true;
      disposeGarment?.();
      rearTexture?.dispose();
    };
  }, [front, back, onReady]);

  return <div ref={host} className={styles.model} aria-hidden="true" />;
}
