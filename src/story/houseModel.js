/**
 * The house, as data. No Three.js here: only boxes (surfaces) and ordered line strokes.
 *
 * Units are roughly metres, measured back from the reference sketch.
 *   x runs along the left facade (0 = glazed corner, increasing to the left on screen)
 *   y is height (0 = ground)
 *   z runs along the right facade (0 = glazed corner, increasing to the right on screen)
 * So the left facade is the plane z = 0 and the right facade is the plane x = 0.
 *
 * Each stage is a list of "layers". Within a layer, strokes draw in the order listed.
 * `from` / `to` say which slice of that stage's scroll progress the layer draws in.
 */

const LIFT = 0.025; // keeps surface details just proud of the wall they sit on

// ---------------------------------------------------------------- helpers
const seg = (a, b) => [a, b];
const path = (points, closed = false) => {
  const out = points.slice(1).map((p, i) => seg(points[i], p));
  if (closed) out.push(seg(points[points.length - 1], points[0]));
  return out;
};

/** Rectangle on a plane of constant z (left facade direction). */
const rectZ = (z, x0, x1, y0, y1) =>
  path([[x0, y0, z], [x1, y0, z], [x1, y1, z], [x0, y1, z]], true);
/** Rectangle on a plane of constant x (right facade direction). */
const rectX = (x, z0, z1, y0, y1) =>
  path([[x, y0, z0], [x, y0, z1], [x, y1, z1], [x, y1, z0]], true);
/** Horizontal rectangle at height y. */
const rectY = (y, x0, x1, z0, z1) =>
  path([[x0, y, z0], [x1, y, z0], [x1, y, z1], [x0, y, z1]], true);

const boxEdges = ([x0, x1, y0, y1, z0, z1]) => [
  ...rectY(y0, x0, x1, z0, z1),
  seg([x0, y0, z0], [x0, y1, z0]),
  seg([x1, y0, z0], [x1, y1, z0]),
  seg([x1, y0, z1], [x1, y1, z1]),
  seg([x0, y0, z1], [x0, y1, z1]),
  ...rectY(y1, x0, x1, z0, z1),
];

/** Deterministic "hand" jitter, so the drawing is identical on every visit. */
const seeded = (seed) => () => {
  seed = (seed * 16807) % 2147483647;
  return (seed - 1) / 2147483646;
};

/** The floor band that wraps the glazed corner, as one L-shaped outline. */
const cornerBand = (y0, y1) => {
  const outline = [[-0.6, -0.6], [7.95, -0.6], [7.95, 0], [0, 0], [0, 4.25], [-0.6, 4.25]];
  return [
    ...[y0, y1].flatMap((y) => path(outline.map(([x, z]) => [x, y, z]), true)),
    ...outline.map(([x, z]) => seg([x, y0, z], [x, y1, z])),
  ];
};

/** Horizontal boarding between y0..y1 and u0..u1, skipping the openings. */
const siding = (toPoint, [u0, u1], [y0, y1], holes = [], gap = 0.2) => {
  const out = [];
  for (let y = y0 + gap; y < y1 - 0.05; y += gap) {
    let spans = [[u0, u1]];
    holes
      .filter(([, , hy0, hy1]) => y > hy0 - 0.04 && y < hy1 + 0.04)
      .forEach(([h0, h1]) => {
        spans = spans.flatMap(([a, b]) => {
          if (h1 <= a || h0 >= b) return [[a, b]];
          return [[a, h0], [h1, b]].filter(([s, e]) => e - s > 0.08);
        });
      });
    spans.forEach(([a, b]) => out.push(seg(toPoint(a, y), toPoint(b, y))));
  }
  return out;
};

/** Parallel 45° pencil strokes filling a rectangle in 2D (u, v). */
const hatch = (toPoint, [u0, u1], [v0, v1], gap = 0.22, slope = 1) => {
  const out = [];
  const w = u1 - u0;
  const h = v1 - v0;
  for (let c = gap / 2; c < w + h / slope; c += gap) {
    const a = Math.max(0, c - h / slope);
    const b = Math.min(w, c);
    if (b - a < 0.02) continue;
    out.push(seg(toPoint(u0 + a, v0 + (c - a) * slope), toPoint(u0 + b, v0 + (c - b) * slope)));
  }
  return out;
};

/** A framed window or door on the left facade (z) or right facade (x). */
const opening = (rect, u0, u1, y0, y1, { panes = 1, inset = 0.09, sill = true } = {}) => {
  const out = [...rect(u0, u1, y0, y1)];
  const width = (u1 - u0) / panes;
  for (let i = 0; i < panes; i += 1) {
    out.push(...rect(u0 + i * width + inset, u0 + (i + 1) * width - inset, y0 + (sill ? inset : 0), y1 - inset));
  }
  return out;
};

// Screen-facing "right" direction for flat foliage, in model space.
const FACE = [-0.663, 0, 0.749];
const onCard = (c, u, v) => [c[0] + FACE[0] * u, c[1] + v, c[2] + FACE[2] * u];

/** Loose scribbled leaf cluster. */
const scribble = (centre, rx, ry, loops, rand) => {
  const out = [];
  for (let i = 0; i < loops; i += 1) {
    const angle = rand() * Math.PI * 2;
    const reach = Math.sqrt(rand()) * 0.82;
    const cu = Math.cos(angle) * reach * rx;
    const cv = Math.sin(angle) * reach * ry;
    const r = (0.1 + rand() * 0.14) * Math.min(rx, ry);
    const start = rand() * Math.PI * 2;
    const points = [];
    for (let k = 0; k <= 9; k += 1) {
      const t = start + (k / 9) * Math.PI * 1.35;
      const wobble = r * (0.9 + rand() * 0.2);
      points.push(onCard(centre, cu + Math.cos(t) * wobble, cv + Math.sin(t) * wobble * 0.8));
    }
    out.push(...path(points));
  }
  return out;
};

const tree = (x, z, height, spread, rand) => {
  const base = [x, 0, z];
  const crown = [x, height - spread * 0.9, z];
  return [
    ...path([onCard(base, -0.14, 0), onCard(base, -0.07, height * 0.45), onCard(crown, -0.5, 0.2)]),
    ...path([onCard(base, 0.14, 0), onCard(base, 0.07, height * 0.4), onCard(crown, 0.6, 0.1)]),
    ...path([onCard(base, 0, height * 0.3), onCard(crown, 0.05, 0.7)]),
    ...scribble(crown, spread, spread * 0.95, 120, rand),
  ];
};

const shrub = (x, z, radius, rand) => [
  ...scribble([x, radius * 0.62, z], radius, radius * 0.65, 30, rand),
  ...Array.from({ length: 9 }, (_, i) => {
    const u = (i / 8 - 0.5) * radius * 1.9;
    return seg(onCard([x, 0, z], u * 0.5, 0), onCard([x, 0, z], u, radius * (0.5 + rand() * 0.8)));
  }),
];

// ---------------------------------------------------------------- surfaces
// [x0, x1, y0, y1, z0, z1]
export const MASSES = {
  body: [0, 12.5, 0, 5.95, 0, 9.55],
  roof: [-1.25, 13.15, 5.95, 6.5, -1.25, 10.3],
  fin: [11.9, 12.8, 0, 5.95, -1.25, 0],
  bandLeft: [-0.6, 7.95, 2.75, 3.17, -0.6, 0],
  bandRight: [-0.6, 0, 2.75, 3.17, 0, 4.25],
  portal: [7.26, 7.95, 0, 2.75, -0.6, 0],
  garage: [-2.3, 0, 0, 3.22, 4.25, 10.36],
};

// Openings: [along-facade start, end, bottom, top]
const LEFT_OPENINGS = {
  upperFar: [10.5, 11.75, 3.25, 5.7],
  upperMid: [6.3, 7.55, 3.35, 5.72],
  lowerFar: [10.35, 11.65, 0.05, 2.55],
  entry: [6.25, 7.12, 0.05, 2.5],
  cornerUpper: [0, 2.85, 3.25, 5.9],
  cornerLower: [0, 2.85, 0.06, 2.57],
};
const RIGHT_OPENINGS = {
  terraceDoor: [5.23, 6.27, 3.22, 5.64],
  upperEnd: [8.6, 9.5, 4.0, 5.9],
  cornerUpper: [0, 2.5, 3.25, 5.9],
  cornerLower: [0, 2.55, 0.06, 2.57],
};

/** Glass panes, lit warmly once the house is complete. */
export const PANES = [
  ...Object.values(LEFT_OPENINGS).map(([a, b, c, d]) => rectZ(-LIFT / 2, a, b, c, d)),
  ...Object.values(RIGHT_OPENINGS).map(([a, b, c, d]) => rectX(-LIFT / 2, a, b, c, d)),
].map((edges) => edges.map((e) => e[0]));

// ---------------------------------------------------------------- stage 1: the plot
const plot = () => {
  const site = rectY(0, -7, 19, -7, 15);
  const ticks = [[-7, -7], [19, -7], [19, 15], [-7, 15]].flatMap(([x, z]) => [
    seg([x - 1.2, 0, z], [x + 1.2, 0, z]),
    seg([x, 0, z - 1.2], [x, 0, z + 1.2]),
    seg([x, 0, z], [x, 0.9, z]),
  ]);
  // Faint construction lines that run toward the two vanishing points.
  const guides = [
    seg([-9, 0, -1.25], [22, 0, -1.25]),
    seg([-2.3, 0, -9], [-2.3, 0, 18]),
    seg([-9, 0, 0], [22, 0, 0]),
    seg([0, 0, -9], [0, 0, 18]),
    seg([12.8, 0, -5], [12.8, 0, 12]),
    seg([-6, 0, 10.36], [16, 0, 10.36]),
  ];
  const rand = seeded(11);
  const ground = Array.from({ length: 46 }, () => {
    const x = -6 + rand() * 24;
    const z = -6.5 + rand() * 4.4;
    return seg([x, 0, z], [x + 0.5 + rand() * 1.8, 0, z]);
  });
  return [
    { weight: 'faint', from: 0, to: 0.55, strokes: guides, construction: true },
    { weight: 'edge', from: 0.2, to: 0.85, strokes: [...site, ...ticks] },
    { weight: 'faint', from: 0.6, to: 1, strokes: ground, construction: true },
  ];
};

// ---------------------------------------------------------------- stage 2: foundation
const foundation = () => {
  const footprint = path(
    [[-0.6, 0, -0.6], [12.8, 0, -1.25], [12.8, 0, 9.55], [0, 0, 9.55], [0, 0, 10.36], [-2.3, 0, 10.36], [-2.3, 0, 4.25], [-0.6, 0, 4.25]],
    true,
  );
  const plinth = boxEdges([-0.9, 13.1, -0.3, 0, -1.5, 9.85]);
  const garagePad = boxEdges([-2.6, -0.9, -0.3, 0, 4.0, 10.65]);
  const footings = [];
  const grid = [];
  [0.2, 4.2, 8.3, 12.3].forEach((x) => {
    [0.2, 4.8, 9.35].forEach((z) => {
      footings.push(
        ...boxEdges([x - 0.65, x + 0.65, -1.75, -1.35, z - 0.65, z + 0.65]),
        ...boxEdges([x - 0.2, x + 0.2, -1.35, -0.3, z - 0.2, z + 0.2]),
      );
    });
    grid.push(seg([x, 0, -3.2], [x, 0, 11.6]));
  });
  [0.2, 4.8, 9.35].forEach((z) => grid.push(seg([-4, 0, z], [14.8, 0, z])));
  return [
    { weight: 'faint', from: 0, to: 0.4, strokes: grid, construction: true },
    { weight: 'edge', from: 0.15, to: 0.55, strokes: footprint },
    { weight: 'detail', from: 0.35, to: 0.85, strokes: footings },
    { weight: 'edge', from: 0.65, to: 1, strokes: [...plinth, ...garagePad] },
  ];
};

// ---------------------------------------------------------------- stage 3: structure
const structure = () => {
  const { body, roof, fin, portal, garage } = MASSES;
  // Small overshoots past the corners, as on a drafting table.
  const overshoot = [
    seg([-1.25, 6.5, -1.25], [-2.4, 6.5, -1.25]),
    seg([-1.25, 6.5, -1.25], [-1.25, 6.5, -2.4]),
    seg([-1.25, 6.5, -1.25], [-1.25, 7.5, -1.25]),
    seg([13.15, 6.5, -1.25], [14.4, 6.5, -1.25]),
    seg([-1.25, 6.5, 10.3], [-1.25, 6.5, 11.5]),
    seg([12.8, 6.5, -1.25], [12.8, 7.2, -1.25]),
    seg([0, 6.5, 0], [0, 7.4, 0]),
    seg([-0.6, 3.17, -0.6], [-0.6, 3.17, -1.7]),
  ];
  return [
    { weight: 'edge', from: 0, to: 0.4, strokes: boxEdges(body) },
    { weight: 'edge', from: 0.25, to: 0.6, strokes: [...boxEdges(fin), ...boxEdges(portal)] },
    { weight: 'edge', from: 0.4, to: 0.75, strokes: [...cornerBand(2.75, 3.17), ...boxEdges(garage)] },
    { weight: 'edge', from: 0.62, to: 0.95, strokes: boxEdges(roof) },
    { weight: 'faint', from: 0.8, to: 1, strokes: overshoot },
  ];
};

// ---------------------------------------------------------------- stage 4: rooms
const rooms = () => {
  const walls = [];
  const doors = [];
  const furniture = [];
  const H = 2.55;

  /** Partition along x at depth z, with an optional doorway starting at `door`. */
  const wallX = (y, z, x0, x1, door) => {
    const parts = door === undefined ? [[x0, x1]] : [[x0, door], [door + 0.95, x1]];
    parts.forEach(([a, b]) => walls.push(...rectZ(z, a, b, y, y + H)));
    if (door !== undefined) {
      doors.push(...rectZ(z, door, door + 0.95, y, y + 2.1));
      const swing = Array.from({ length: 9 }, (_, i) => {
        const t = (i / 8) * (Math.PI / 2);
        return [door + Math.cos(t) * 0.95, y + 0.02, z + Math.sin(t) * 0.95];
      });
      doors.push(...path(swing), seg([door, y + 0.02, z], [door, y + 0.02, z + 0.95]));
    }
  };
  /** Partition along z at position x, with an optional doorway. */
  const wallZ = (y, x, z0, z1, door) => {
    const parts = door === undefined ? [[z0, z1]] : [[z0, door], [door + 0.95, z1]];
    parts.forEach(([a, b]) => walls.push(...rectX(x, a, b, y, y + H)));
    if (door !== undefined) {
      doors.push(...rectX(x, door, door + 0.95, y, y + 2.1));
      const swing = Array.from({ length: 9 }, (_, i) => {
        const t = (i / 8) * (Math.PI / 2);
        return [x + Math.sin(t) * 0.95, y + 0.02, door + Math.cos(t) * 0.95];
      });
      doors.push(...path(swing), seg([x, y + 0.02, door], [x + 0.95, y + 0.02, door]));
    }
  };

  // Ground floor
  const floors = [...rectY(0.05, 0.15, 12.35, 0.15, 9.4), ...rectY(3.05, 0.15, 12.35, 0.15, 9.4)];
  wallX(0.05, 5.2, 0.15, 5.8, 3.6); // living / kitchen
  wallZ(0.05, 5.8, 0.15, 9.4, 1.4); // living / hall
  wallZ(0.05, 8.4, 0.15, 9.4, 2.2); // hall / study
  wallX(0.05, 5.6, 8.4, 12.35, 9.0);
  // Upper floor
  wallX(3.05, 4.2, 0.15, 5.4, 3.9);
  wallZ(3.05, 5.4, 0.15, 9.4, 2.6);
  wallZ(3.05, 8.6, 0.15, 9.4, 4.6);
  wallX(3.05, 6.4, 0.15, 5.4, 1.2);

  // Stair: two stringers with treads
  const stair = [];
  for (let i = 0; i < 14; i += 1) {
    const z = 4.0 + i * 0.32;
    const y = 0.05 + i * 0.214;
    [6.6, 7.8].forEach((x) =>
      stair.push(seg([x, y, z], [x, y + 0.214, z]), seg([x, y + 0.214, z], [x, y + 0.214, z + 0.32])),
    );
    stair.push(seg([6.6, y + 0.214, z], [7.8, y + 0.214, z]));
  }

  // Minimal furnishing, enough to read each room
  furniture.push(
    ...boxEdges([1.0, 3.6, 0.05, 0.5, 3.6, 4.5]), // sofa
    ...boxEdges([1.0, 3.6, 0.5, 0.95, 4.25, 4.5]),
    ...boxEdges([1.6, 3.0, 0.05, 0.4, 2.1, 2.9]), // low table
    ...boxEdges([1.4, 4.0, 0.75, 0.83, 6.7, 8.0]), // dining table
    ...boxEdges([9.4, 11.6, 0.75, 0.83, 1.6, 2.6]), // desk
    ...boxEdges([1.0, 3.2, 3.05, 3.55, 1.2, 3.7]), // bed
    ...boxEdges([1.0, 3.2, 3.55, 4.05, 3.45, 3.7]),
    ...boxEdges([9.6, 11.8, 3.05, 3.55, 1.0, 3.4]), // second bed
    ...boxEdges([1.0, 2.9, 3.05, 3.65, 7.8, 8.9]), // bath
  );

  return [
    { weight: 'detail', from: 0.05, to: 0.3, strokes: floors },
    { weight: 'edge', from: 0.2, to: 0.75, strokes: walls },
    { weight: 'detail', from: 0.5, to: 0.9, strokes: [...stair, ...doors] },
    { weight: 'faint', from: 0.65, to: 1, strokes: furniture },
  ];
};

// ---------------------------------------------------------------- stage 5: details
const details = () => {
  const L = LEFT_OPENINGS;
  const R = RIGHT_OPENINGS;
  const left = (u0, u1, y0, y1) => rectZ(-LIFT, u0, u1, y0, y1);
  const right = (u0, u1, y0, y1) => rectX(-LIFT, u0, u1, y0, y1);

  const glazing = [
    ...opening(left, ...L.cornerUpper, { panes: 2 }),
    ...opening(right, ...R.cornerUpper, { panes: 2 }),
    ...opening(left, ...L.cornerLower, { panes: 2 }),
    ...opening(right, ...R.cornerLower, { panes: 2 }),
    ...opening(left, ...L.upperMid),
    ...opening(left, ...L.upperFar),
    ...opening(right, ...R.terraceDoor, { sill: false }),
    ...opening(right, ...R.upperEnd),
    ...opening(left, ...L.lowerFar, { sill: false }),
    ...opening(left, ...L.entry, { sill: false }),
    seg([6.48, 1.0, -LIFT * 2], [6.48, 1.35, -LIFT * 2]), // door pull
  ];

  // Garage: concrete frame, then the door
  const gx = -2.3 - LIFT;
  const garage = [
    ...path([[gx, 0, 4.86], [gx, 2.75, 4.86], [gx, 2.75, 9.5], [gx, 0, 9.5]]),
    ...rectX(gx, 5.62, 8.57, 0.05, 2.36),
    ...rectX(gx, 5.74, 8.45, 0.05, 2.24),
    seg([gx, 1.45, 5.74], [gx, 1.45, 8.45]),
  ];

  // Glass balustrades: terrace over the garage and across the corner glazing
  const rail = [
    ...path([[-0.02, 4.08, 4.35], [-2.2, 4.08, 4.35], [-2.2, 4.08, 10.28], [-0.02, 4.08, 10.28]]),
    ...path([[-0.02, 3.98, 4.35], [-2.2, 3.98, 4.35], [-2.2, 3.98, 10.28], [-0.02, 3.98, 10.28]]),
    ...[[-2.2, 4.35], [-1.1, 4.35], [-2.2, 6.3], [-2.2, 8.3], [-2.2, 10.28]].map(([x, z]) =>
      seg([x, 3.22, z], [x, 4.08, z]),
    ),
    seg([-0.08, 4.18, -0.08], [2.85, 4.18, -0.08]),
    seg([-0.08, 4.18, -0.08], [-0.08, 4.18, 2.5]),
    seg([-0.08, 3.25, -0.08], [-0.08, 4.18, -0.08]),
  ];

  const onLeft = (x, y) => [x, y, -LIFT];
  const onRight = (z, y) => [-LIFT, y, z];
  const onGarage = (z, y) => [gx, y, z];
  const boards = [
    // left facade, upper floor
    ...siding(onLeft, [2.95, 7.95], [3.17, 5.95], [L.upperMid]),
    // left facade, beyond the entry portal
    ...siding(onLeft, [7.95, 11.9], [0, 5.95], [L.upperFar, L.lowerFar]),
    // inside the entry portal
    ...siding(onLeft, [2.95, 7.26], [0, 2.75], [L.entry]),
    // right facade, upper floor
    ...siding(onRight, [2.6, 9.55], [3.22, 5.95], [R.terraceDoor, R.upperEnd]),
    // garage front, around the door
    ...siding(onGarage, [4.86, 9.5], [0, 2.75], [[5.62, 8.57, 0, 2.36]]),
  ];

  // Tie holes in the exposed concrete
  const holes = [];
  const hole = (centre, du, dv) =>
    holes.push(
      ...path(
        [[1, 0], [0, 1], [-1, 0], [0, -1]].map(([a, b]) => centre.map((c, i) => c + (du[i] * a + dv[i] * b) * 0.05)),
        true,
      ),
    );
  [-1.85, -1.15, -0.45].forEach((x) =>
    [0.55, 1.35, 2.15, 2.9].forEach((y) => hole([x, y, 4.25 - LIFT], [1, 0, 0], [0, 1, 0])),
  );
  [4.9, 5.9, 6.9, 7.9, 8.9, 9.9].forEach((z) => hole([gx, 2.98, z], [0, 0, 1], [0, 1, 0]));

  return [
    { weight: 'edge', from: 0, to: 0.5, strokes: glazing },
    { weight: 'detail', from: 0.3, to: 0.65, strokes: [...garage, ...rail] },
    { weight: 'faint', from: 0.45, to: 1, strokes: boards },
    { weight: 'detail', from: 0.75, to: 1, strokes: holes },
  ];
};

// ---------------------------------------------------------------- stage 6: complete
const complete = () => {
  const rand = seeded(23);
  const shade = [
    // underside of the roof
    ...hatch((x, z) => [x, 5.93, z], [-1.2, 13.1], [-1.2, -0.05], 0.26),
    ...hatch((x, z) => [x, 5.93, z], [-1.2, -0.05], [0, 10.25], 0.26),
    // inner face of the side fin, and the portal reveal
    ...hatch((z, y) => [11.88, y, z], [-1.22, -0.03], [0.05, 5.9], 0.2),
    ...hatch((z, y) => [7.24, y, z], [-0.58, -0.03], [0.05, 2.72], 0.16),
    // recess beside the garage
    ...hatch((z, y) => [-0.04, y, z], [3.15, 4.2], [0.05, 2.7], 0.2),
  ];
  const ground = hatch((x, z) => [x, 0.01, z], [8.2, 17.5], [-3.6, -1.55], 0.85, 0.5);

  // Reflections across the glass
  const glint = [];
  const glintOn = (toPoint, [u0, u1, y0, y1]) => {
    const w = u1 - u0;
    const h = y1 - y0;
    [0.22, 0.34, 0.68].forEach((f) =>
      glint.push(seg(toPoint(u0 + w * f, y0 + h * 0.18), toPoint(u0 + w * Math.min(f + 0.22, 0.94), y0 + h * 0.74))),
    );
  };
  Object.values(LEFT_OPENINGS).forEach((o) => glintOn((u, y) => [u, y, -LIFT * 1.5], o));
  Object.values(RIGHT_OPENINGS).forEach((o) => glintOn((u, y) => [-LIFT * 1.5, y, u], o));

  const planting = [
    ...tree(18.6, -0.8, 5.4, 2, rand),
    ...tree(0.6, 15.2, 5.8, 2.2, rand),
    ...shrub(13.9, -1.2, 0.95, rand),
    ...shrub(5.4, -2.6, 0.7, rand),
    ...shrub(-2.2, 1.7, 0.65, rand),
    ...shrub(-2.7, 3.2, 0.75, rand),
    ...shrub(-1.6, 12.2, 0.8, rand),
  ];

  return [
    { weight: 'faint', from: 0, to: 0.45, strokes: [...shade, ...ground] },
    { weight: 'faint', from: 0.2, to: 0.5, strokes: glint },
    { weight: 'foliage', from: 0.3, to: 1, strokes: planting },
  ];
};

/** Stage order matches the story steps in storyContent.js. */
export const STAGES = [plot, foundation, structure, rooms, details, complete];

/**
 * One camera per stage. `eye` and `look` are positions; `frame` is the box
 * [x0, x1, y0, y1, z0, z1] that must stay fully visible.
 * The house is auto-fitted to the canvas, so only the viewing angle matters here.
 */
export const CAMERAS = [
  { eye: [-24, 17, -21], look: [5, 0, 4], frame: [-7.5, 19.5, 0, 1, -7.5, 15.5] },
  { eye: [-21, 11, -17], look: [5, -0.6, 4], frame: [-3.5, 14.5, -1.8, 0.5, -3, 11.5] },
  { eye: [-13.1, 1.4, -11.5], look: [5, 1.4, 4.5], frame: [-2.6, 13.4, 0, 7, -1.6, 10.8] },
  { eye: [-17, 17, -14], look: [5, 2, 4], frame: [-2.6, 13.4, 0, 6.5, -1.6, 10.8] },
  { eye: [-11.2, 1.7, -13], look: [5, 1.7, 4.5], frame: [-2.6, 13.4, 0, 6.8, -1.6, 10.8] },
  { eye: [-13.1, 1.15, -11.5], look: [5, 1.15, 4.5], frame: [-3, 19.5, 0, 6.8, -2.2, 14.6] },
];
