import {
  BoxGeometry,
  BufferGeometry,
  Color,
  Float32BufferAttribute,
  Mesh,
  MeshBasicMaterial,
  PerspectiveCamera,
  PlaneGeometry,
  Scene,
  Vector3,
  WebGLRenderer,
} from 'three';
import { LineMaterial } from 'three/addons/lines/LineMaterial.js';
import { LineSegments2 } from 'three/addons/lines/LineSegments2.js';
import { LineSegmentsGeometry } from 'three/addons/lines/LineSegmentsGeometry.js';
import { CAMERAS, MASSES, PANES, STAGES } from './houseModel';

// Mirrors the tokens in tailwind.config.js.
const BACKGROUND = new Color('#131411'); // surface
const INK = new Color('#e5e2dd'); // on-surface
const GOLD = new Color('#e9c176'); // secondary

const WEIGHTS = {
  edge: { width: 1.5, strength: 0.92 },
  detail: { width: 1.1, strength: 0.68 },
  foliage: { width: 1, strength: 0.52 },
  faint: { width: 0.9, strength: 0.34 },
};
// How far foliage and lines fall back, relative to their own weight.
const CONSTRUCTION_FADE = 0.45;

// Box face order in BoxGeometry: +x, -x, +y, -y, +z, -z. Slightly different tones give volume.
const FACE_TONES = ['#161714', '#1a1b18', '#242521', '#0f100d', '#181916', '#21221e'];

const clamp = (v) => Math.min(1, Math.max(0, v));
const smooth = (v) => {
  const t = clamp(v);
  return t * t * (3 - 2 * t);
};
const mix = (a, b, t) => a + (b - a) * t;
const mixList = (a, b, t) => a.map((v, i) => mix(v, b[i], t));

/** One revealable batch of line segments. */
function createLayer({ weight, from, to, strokes, construction = false }) {
  const positions = new Float32Array(strokes.length * 6);
  const lengths = new Float32Array(strokes.length + 1);
  strokes.forEach(([a, b], i) => {
    positions.set([...a, ...b], i * 6);
    lengths[i + 1] = lengths[i] + Math.hypot(b[0] - a[0], b[1] - a[1], b[2] - a[2]);
  });

  const geometry = new LineSegmentsGeometry();
  geometry.setPositions(positions.slice());
  const material = new LineMaterial({ linewidth: WEIGHTS[weight].width });
  const object = new LineSegments2(geometry, material);
  object.frustumCulled = false;
  object.visible = false;

  const buffer = geometry.attributes.instanceStart.data;
  let partial = -1;

  const reveal = (progress) => {
    const q = clamp((progress - from) / (to - from));
    if (partial >= 0) {
      buffer.array.set(positions.subarray(partial * 6, partial * 6 + 6), partial * 6);
      partial = -1;
      buffer.needsUpdate = true;
    }
    object.visible = q > 0;
    if (q <= 0) return;
    if (q >= 1) {
      geometry.instanceCount = strokes.length;
      return;
    }
    const target = q * lengths[strokes.length];
    let low = 0;
    let high = strokes.length - 1;
    while (low < high) {
      const mid = (low + high) >> 1;
      if (lengths[mid + 1] < target) low = mid + 1;
      else high = mid;
    }
    // Shorten the leading segment so the pen tip moves continuously.
    const span = lengths[low + 1] - lengths[low] || 1;
    const t = clamp((target - lengths[low]) / span);
    const o = low * 6;
    for (let k = 0; k < 3; k += 1) {
      buffer.array[o + 3 + k] = mix(positions[o + k], positions[o + 3 + k], t);
    }
    partial = low;
    buffer.needsUpdate = true;
    geometry.instanceCount = low + 1;
  };

  return { object, material, geometry, reveal, construction, ...WEIGHTS[weight] };
}

/**
 * Creates the drawing inside `container`. Throws if WebGL is unavailable.
 * Nothing renders continuously: a frame is drawn only when progress or size changes.
 */
export function createHouseScene(container) {
  const renderer = new WebGLRenderer({ antialias: true, alpha: true });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
  renderer.domElement.style.display = 'block';
  renderer.domElement.setAttribute('aria-hidden', 'true');
  container.appendChild(renderer.domElement);

  const scene = new Scene();
  const camera = new PerspectiveCamera();
  const disposables = [];

  // Surfaces draw after the lines and never write depth, so they veil
  // whatever sits behind them instead of erasing it.
  const surfaceMaterials = FACE_TONES.map(
    (tone) =>
      new MeshBasicMaterial({
        color: tone,
        transparent: true,
        opacity: 0,
        depthWrite: false,
        polygonOffset: true,
        polygonOffsetFactor: 2,
        polygonOffsetUnits: 4,
      }),
  );
  disposables.push(...surfaceMaterials);
  Object.values(MASSES).forEach(([x0, x1, y0, y1, z0, z1]) => {
    const geometry = new BoxGeometry(x1 - x0, y1 - y0, z1 - z0);
    const mesh = new Mesh(geometry, surfaceMaterials);
    mesh.position.set((x0 + x1) / 2, (y0 + y1) / 2, (z0 + z1) / 2);
    mesh.renderOrder = 1;
    scene.add(mesh);
    disposables.push(geometry);
  });

  const glass = new MeshBasicMaterial({ color: GOLD, transparent: true, opacity: 0, depthWrite: false, side: 2 });
  disposables.push(glass);
  PANES.forEach(([a, b, c, d]) => {
    const geometry = new BufferGeometry();
    geometry.setAttribute('position', new Float32BufferAttribute([...a, ...b, ...c, ...a, ...c, ...d], 3));
    const mesh = new Mesh(geometry, glass);
    mesh.renderOrder = 2;
    scene.add(mesh);
    disposables.push(geometry);
  });

  // Ground veil, just under the plinth, so the footings recede once the house stands.
  const ground = new MeshBasicMaterial({ color: BACKGROUND, transparent: true, opacity: 0, depthWrite: false });
  const groundGeometry = new PlaneGeometry(90, 90);
  const groundMesh = new Mesh(groundGeometry, ground);
  groundMesh.rotation.x = -Math.PI / 2;
  groundMesh.position.set(5, -0.32, 4);
  groundMesh.renderOrder = 0;
  scene.add(groundMesh);
  disposables.push(ground, groundGeometry);

  const stages = STAGES.map((build) =>
    build().map((definition) => {
      const layer = createLayer(definition);
      scene.add(layer.object);
      disposables.push(layer.geometry, layer.material);
      return layer;
    }),
  );

  const point = new Vector3();
  /** Aims the camera, then fits an off-centre frustum around the framing box. */
  const aim = (progress) => {
    let { eye, look, frame } = CAMERAS[0];
    for (let i = 1; i < CAMERAS.length; i += 1) {
      const t = smooth(progress[i] / 0.55);
      if (t === 0) continue;
      eye = mixList(eye, CAMERAS[i].eye, t);
      look = mixList(look, CAMERAS[i].look, t);
      frame = mixList(frame, CAMERAS[i].frame, t);
    }
    camera.position.set(...eye);
    camera.lookAt(...look);
    camera.updateMatrixWorld();

    let left = Infinity;
    let right = -Infinity;
    let bottom = Infinity;
    let top = -Infinity;
    for (let corner = 0; corner < 8; corner += 1) {
      point.set(frame[corner & 1], frame[2 + ((corner >> 1) & 1)], frame[4 + ((corner >> 2) & 1)]);
      point.applyMatrix4(camera.matrixWorldInverse);
      const u = point.x / -point.z;
      const v = point.y / -point.z;
      left = Math.min(left, u);
      right = Math.max(right, u);
      bottom = Math.min(bottom, v);
      top = Math.max(top, v);
    }
    const aspect = (container.clientWidth || 1) / (container.clientHeight || 1);
    const halfWidth = (Math.max(right - left, (top - bottom) * aspect) / 2) * 1.06;
    const halfHeight = halfWidth / aspect;
    const cx = (left + right) / 2;
    const cy = (bottom + top) / 2;
    const near = 0.5;
    camera.projectionMatrix.makePerspective(
      (cx - halfWidth) * near,
      (cx + halfWidth) * near,
      (cy + halfHeight) * near,
      (cy - halfHeight) * near,
      near,
      200,
    );
    camera.projectionMatrixInverse.copy(camera.projectionMatrix).invert();
  };

  const current = [0, 0, 0, 0, 0, 0];

  const draw = () => {
    const p = current;
    const settled = smooth((p[2] - 0.3) / 0.6);
    // While the rooms are drawn, everything built before them steps back.
    const interiorFocus = smooth(p[3] / 0.35) * (1 - smooth(p[4] / 0.4));
    stages.forEach((layers, i) => {
      // Gold while a stage is being drawn, settling to ink once the next begins.
      const heat = i < stages.length - 1 ? 1 - smooth(p[i + 1] / 0.4) : 1 - smooth((p[i] - 0.8) / 0.2);
      layers.forEach((layer) => {
        layer.reveal(p[i]);
        let { strength } = layer;
        if (layer.construction) strength *= mix(1, CONSTRUCTION_FADE, settled);
        if (i < 3) strength *= mix(1, i === 1 ? 0.35 : 0.6, interiorFocus);
        layer.material.color.copy(INK).lerp(GOLD, heat).lerp(BACKGROUND, 1 - strength);
      });
    });

    // Walls: absent, then solid, see-through for the rooms, solid again.
    let opacity = mix(0, 0.82, smooth((p[2] - 0.35) / 0.65));
    opacity = mix(opacity, 0.08, smooth(p[3] / 0.35));
    opacity = mix(opacity, 0.84, smooth(p[4] / 0.4));
    opacity = mix(opacity, 0.9, p[5]);
    surfaceMaterials.forEach((material) => {
      material.opacity = opacity;
    });
    ground.opacity = mix(mix(0, 0.92, settled), 0.45, interiorFocus);
    glass.opacity = 0.11 * smooth((p[5] - 0.45) / 0.55);

    aim(p);
    renderer.render(scene, camera);
  };

  let frameRequest = 0;
  const requestDraw = () => {
    if (frameRequest) return;
    frameRequest = requestAnimationFrame(() => {
      frameRequest = 0;
      draw();
    });
  };

  const resize = () => {
    const { clientWidth, clientHeight } = container;
    if (!clientWidth || !clientHeight) return;
    renderer.setSize(clientWidth, clientHeight, false);
    renderer.domElement.style.width = '100%';
    renderer.domElement.style.height = '100%';
    // Thinner pencil on small panels, so dense areas do not fill in.
    const pen = Math.min(1, Math.max(0.6, clientWidth / 760));
    stages.flat().forEach((layer) => {
      layer.material.linewidth = layer.width * pen;
    });
    draw();
  };
  // Mobile browsers can drop the GPU context in the background; redraw when it returns.
  renderer.domElement.addEventListener('webglcontextrestored', requestDraw);
  const observer = new ResizeObserver(resize);
  observer.observe(container);
  resize();

  return {
    setProgress(progress) {
      progress.forEach((value, i) => {
        current[i] = value;
      });
      requestDraw();
    },
    /** A still image of the house with stages 0..index fully drawn. */
    snapshot(index) {
      current.forEach((_, i) => {
        current[i] = i <= index ? 1 : 0;
      });
      draw();
      return renderer.domElement.toDataURL('image/png');
    },
    dispose() {
      observer.disconnect();
      cancelAnimationFrame(frameRequest);
      disposables.forEach((item) => item.dispose());
      renderer.dispose();
      renderer.forceContextLoss();
      renderer.domElement.remove();
    },
  };
}
