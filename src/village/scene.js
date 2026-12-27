// The home page picture: a frame that drops on the page with a small Kerala village standing up out of it.
// All five games are being played in it at the same time.
import * as THREE from "three";
import { Build, lit, palmCrown, srand, rr, rand } from "./build.js";
import { Kid, snowman } from "./kid.js";
import { MARK, FRAMEDROP, INTERACTIVE } from "../logo-paths.js";

const PI = Math.PI,
  SN = 0xf4f7ff,
  WOOD = 0x6e4027,
  WALL = 0xfbeecb,
  OXIDE = 0x9c3324,
  SOIL = 0xdc8f4f;
const clamp = (v, a = 0, b = 1) => Math.max(a, Math.min(b, v)),
  lerp = (a, b, k) => a + (b - a) * k,
  ease = (k) => k * k * (3 - 2 * k),
  out = (k) => 1 - (1 - k) ** 3;
const at = (t, a, b) => clamp((t - a) / (b - a));
const pop = (k) => (k <= 0 ? 0 : k >= 1 ? 1 : 1 + 2.7 * (k - 1) ** 3 + 1.7 * (k - 1) ** 2); // grows a little too far, then settles

// ---------------- pieces ----------------
function hip(b, x, y, z, w, d, h, rw) {
  // a hipped roof, laid tile by tile
  const rows = 8,
    lift = 0.06,
    T = [0xd9603a, 0xc94c2b, 0xe06f45, 0xbd4526],
    P = (u, sx, sz, up = 0) => [x + sx * lerp(w / 2, rw / 2, u), y + h * u + up, z + sz * lerp(d / 2, 0, u)];
  const mix = (A, B, k) => A.map((v, i) => lerp(v, B[i], k));
  for (const [s0, s1, n] of [
    [[-1, 1], [1, 1], 17],
    [[1, -1], [-1, -1], 9],
    [[1, 1], [1, -1], 12],
    [[-1, -1], [-1, 1], 12],
  ])
    for (let i = 0; i < rows; i++) {
      const lo = i / rows,
        hi = (i + 1.12) / rows,
        A = P(lo, ...s0, lift),
        B = P(lo, ...s1, lift),
        C = P(Math.min(1, hi), ...s1),
        D = P(Math.min(1, hi), ...s0),
        m = Math.max(2, Math.round(n * (1 - lo * (n > 12 ? 0.5 : 0.8))));
      for (let j = 0; j < m; j++) {
        const c = T[Math.floor(rand() * 4)],
          a = mix(A, B, j / m),
          e = mix(A, B, (j + 0.93) / m);
        b.quad(c, a, e, mix(D, C, (j + 0.93) / m), mix(D, C, j / m));
        b.quad(0x8f3320, [a[0], a[1] - lift * 1.3, a[2]], [e[0], e[1] - lift * 1.3, e[2]], e, a);
      }
      b.quad(
        0x8f3320,
        P(lo, ...s0, 0.01),
        P(lo, ...s1, 0.01),
        P(Math.min(1, hi), ...s1, -0.02),
        P(Math.min(1, hi), ...s0, -0.02),
      );
    }
  b.rod(0xa83c22, [x - rw / 2, y + h, z], [x + rw / 2, y + h, z], 0.11, 0.11, 7);
  for (const s of [-1, 1]) {
    b.cyl(0xf0c45a, x + (s * rw) / 2, y + h + 0.22, z, 0.07, 0.4, 0.01, 7);
    for (const t of [-1, 1])
      b.rod(
        0xa83c22,
        [x + (s * w) / 2, y + 0.07, z + (t * d) / 2],
        [x + (s * rw) / 2, y + h, z],
        0.08,
        0.08,
        5,
      );
  }
  b.quad(
    0x7a3a22,
    [x - w / 2, y - 0.03, z - d / 2],
    [x + w / 2, y - 0.03, z - d / 2],
    [x + w / 2, y - 0.03, z + d / 2],
    [x - w / 2, y - 0.03, z + d / 2],
    true,
  );
}
function windowBars(b, x, y, z, w, h, open) {
  b.box(WOOD, x, y, z, w + 0.26, h + 0.26, 0.1);
  b.box(0x2a3a4a, x, y, z + 0.03, w, h, 0.08);
  for (let i = 1; i < 4; i++) b.box(0xb98a5a, x - w / 2 + (w * i) / 4, y, z + 0.1, 0.05, h, 0.04);
  for (const s of [-0.17, 0.17]) b.box(0xb98a5a, x, y + s * h, z + 0.1, w, 0.05, 0.04);
  b.box(0x8a5533, x, y - h / 2 - 0.16, z + 0.1, w + 0.4, 0.1, 0.26);
  if (open)
    for (const s of [-1, 1])
      b.box(0x3f8f86, x + s * (w / 2 + 0.33), y, z + 0.16, 0.5, h + 0.16, 0.07, s * -0.55);
}
function palm(b, x, z, h, lean, yaw, size, snow = 0) {
  const P = (u) => [
    x + Math.cos(yaw) * lean * (1 - (1 - u) ** 2),
    h * u,
    z + Math.sin(yaw) * lean * (1 - (1 - u) ** 2),
  ];
  let a = P(0);
  b.cyl(0x7d5c44, x, 0.12, z, 0.42, 0.3, 0.3, 9);
  for (let i = 1; i <= 9; i++) {
    const c = P(i / 9),
      r = 0.25 - i * 0.012;
    b.rod(i % 2 ? 0x9a7a5c : 0x86664a, a, c, r + 0.035, r, 8);
    a = c;
  }
  b.push(a[0], a[1], a[2], 0, yaw, 0, size);
  palmCrown(b, 2.6, 13, snow, [0x3f8f45, 0x57a63e, 0x2f7a43, 0x72b944]);
  for (let i = 0; i < 6; i++)
    b.sph(
      [0xd98a2a, 0x8fb03a, 0xc77722][i % 3],
      Math.cos(i * 1.1) * 0.28,
      -0.26 - (i % 2) * 0.12,
      Math.sin(i * 1.1) * 0.28,
      0.19,
      0.21,
      0.19,
      8,
    );
  if (snow) {
    b.dome(SN, 0, 0.1, 0, 0.8, 0.5, 0.8, 9);
    for (let i = 0; i < 7; i++)
      b.dome(SN, Math.cos(i * 2.4) * 1.1, 0.28, Math.sin(i * 2.4) * 1.1, 0.5, 0.3, 0.5, 8);
  }
  b.pop();
}
const tuft = (b, x, z, s = 1) => {
  for (let i = 0; i < 6; i++) {
    const a = i * 1.05 + x,
      w = 0.05 * s;
    b.tri(
      [0x4f9a3a, 0x6fb545, 0x3f8538][i % 3],
      [x + Math.cos(a) * 0.1 - w, 0, z + Math.sin(a) * 0.1],
      [x + Math.cos(a) * 0.1 + w, 0, z + Math.sin(a) * 0.1],
      [x + Math.cos(a) * 0.3 * s, rr(0.24, 0.5) * s, z + Math.sin(a) * 0.3 * s],
      true,
    );
  }
};
function bush(b, x, z, r) {
  b.jit = 0.16;
  for (let i = 0; i < 7; i++) {
    const a = i * 2.4,
      q = i < 5 ? r * 0.6 : r * 0.2;
    b.ico(
      [0x3f8f3f, 0x58a63f, 0x2f7a3c][i % 3],
      x + Math.cos(a) * q,
      r * (i < 5 ? 0.42 : 0.85),
      z + Math.sin(a) * q,
      r * rr(0.55, 0.72),
      r * rr(0.5, 0.66),
      r * rr(0.55, 0.72),
      a,
      1,
    );
  }
  b.jit = 0;
}
function blob(b, c, x, z, rx, rz, y, n = 22, seedy = 0.1) {
  // a flat patch with an uneven edge
  const P = (i) => {
    const a = (i / n) * 2 * PI,
      k = 1 + Math.sin(a * 3 + x) * seedy + Math.sin(a * 5 + z) * seedy * 0.6;
    return [x + Math.cos(a) * rx * k, y, z + Math.sin(a) * rz * k];
  };
  for (let i = 0; i < n; i++) b.tri(c, [x, y, z], P(i + 1), P(i));
}

// ---------------- the frame ----------------
const X = 8.5,
  Z = 6.1,
  RIM = 1.15,
  DOWN = -1;
function frame(b) {
  const L = [
    [RIM, DOWN, 0xd9cdb4],
    [RIM, 0.02, 0xf7efdf],
    [RIM - 0.16, 0.26, 0xfffaf0],
    [0.42, 0.34, 0xf7efdf],
    [0.24, 0.16, 0xe2a63a],
    [0, 0.12, 0xf3c45c],
    [0, -0.12, 0xc98d2c],
  ];
  const P = (i, k) => {
    const [r, y] = L[k],
      sx = [-1, 1, 1, -1][i % 4],
      sz = [1, 1, -1, -1][i % 4];
    return [sx * (X + r), y, sz * (Z + r)];
  };
  const shade = [1, 0.985, 0.96, 0.985];
  for (let i = 0; i < 4; i++)
    for (let k = 0; k < L.length - 1; k++) {
      const c = new THREE.Color(L[k + 1][2]).multiplyScalar(shade[i]);
      b.quad(c, P(i, k), P(i + 1, k), P(i + 1, k + 1), P(i, k + 1));
    }
}
function ground(b) {
  b.box(SOIL, 0, -0.3, 0, X * 2, 0.6, Z * 2);
  srand(11);
  for (let i = 0; i < 34; i++)
    blob(
      b,
      [0xe49c5c, 0xd08245, 0xe8a869][i % 3],
      rr(-1, X - 1),
      rr(-Z + 0.8, Z - 0.8),
      rr(0.4, 1.2),
      rr(0.2, 0.5),
      0.004 + i * 0.0004,
      10,
      0.12,
    );
  blob(b, 0x6fae48, 6.6, -5.1, 1.9, 0.95, 0.03);
  blob(b, 0x7fbd50, 7.4, 1.2, 1.05, 1.5, 0.031);
  blob(b, 0x6fae48, 0.7, -5.6, 1.6, 0.45, 0.032);
  // cricket strip with its creases
  b.push(4.75, 0.035, 2.05, 0, -0.62, 0);
  b.box(0xefbd83, 0, 0, 0, 1.5, 0.02, 7.1);
  for (const s of [-1, 1]) {
    b.box(0xfffaf0, 0, 0.012, s * 2.72, 1.9, 0.015, 0.07);
    b.box(0xfffaf0, 0, 0.012, s * 3.18, 1.3, 0.015, 0.06);
  }
  b.pop();
  // football turf in two greens, with chalk
  for (let i = 0; i < 6; i++)
    b.box([0x55a53c, 0x64b446][i % 2], -X + 0.62 + i * 1.24, 0.025, 3.35, 1.24, 0.05, 5.3);
  const chalk = (x0, z0, x1, z1) =>
    b.box(
      0xfffef6,
      (x0 + x1) / 2,
      0.056,
      (z0 + z1) / 2,
      Math.abs(x1 - x0) + 0.08,
      0.012,
      Math.abs(z1 - z0) + 0.08,
    );
  chalk(-X + 0.1, 0.85, -X + 0.1, 5.85);
  chalk(-X + 0.1, 0.85, -1.35, 0.85);
  chalk(-X + 0.1, 5.85, -1.35, 5.85);
  chalk(-X + 0.1, 1.35, -5.6, 1.35);
  chalk(-X + 0.1, 5.35, -5.6, 5.35);
  chalk(-5.6, 1.35, -5.6, 5.35);
  b.cyl(0xfffef6, -4.35, 0.06, 3.35, 0.11, 0.014, 0.11, 12);
  // snow, with a soft rolled edge
  blob(b, SN, -5.6, -3.4, 3.2, 2.9, 0.05, 26, 0.05);
  b.box(SN, -6.4, 0.0, -4.6, 4.2, 0.1, 3);
  for (let i = 0; i < 17; i++) {
    const a = -0.95 + (i / 16) * 2.75;
    b.dome(
      i % 2 ? SN : 0xe6edff,
      -5.6 + Math.cos(a) * 3.05,
      -0.04,
      -3.4 + Math.sin(a) * 2.75,
      rr(0.45, 0.75),
      rr(0.14, 0.26),
      rr(0.4, 0.6),
      10,
    );
  }
}
function snowCorner(b) {
  for (const [x, z, w, h, d] of [
    [-9.3, -5.2, 1.1, 0.75, 1.3],
    [-8.9, -6.9, 1.6, 0.85, 0.9],
    [-6.4, -7, 1.7, 0.6, 0.8],
    [-9.5, -3.1, 0.8, 0.55, 1.2],
    [-4.2, -6.9, 1.2, 0.5, 0.7],
    [-9.6, -1.6, 0.55, 0.4, 0.8],
  ])
    b.dome(SN, x, 0.1, z, w, h, d, 12);
  // the wall of snow blocks
  b.push(-6.05, 0.02, -2.05, 0, 1.32, 0);
  for (let r = 0; r < 3; r++)
    for (let i = 0; i < (r % 2 ? 3 : 4); i++)
      b.box(
        [0xdde7ff, 0xcfdcfb, 0xeaf0ff][(i + r) % 3],
        (i - (r % 2 ? 1 : 1.5)) * 0.56,
        0.17 + r * 0.33,
        0,
        0.53,
        0.31,
        0.42,
      );
  for (const s of [-1, 0, 1]) b.dome(SN, s * 0.7, 0, 0.25, 0.42, 0.2, 0.26, 8);
  b.pop();
  b.push(-4.35, 0.02, -4.75, 0, 0.35, 0, 1.12);
  snowman(b, { c: 0, h: 3 });
  b.pop();
  b.push(-7.35, 0, -5.05, 0, 0, 0, 0.62);
  b.cyl(WOOD, 0, 0.6, 0, 0.3, 1.2, 0.24, 8);
  for (let i = 0; i < 5; i++) {
    const y = 1.35 + i * 0.92,
      r = 2.05 - i * 0.39;
    b.cyl([0x1f7a4c, 0x2a8a58][i % 2], 0, y + 0.35, 0, r, 1.35, r * 0.2, 12, i * 0.4);
    for (let j = 0; j < 9; j++) {
      const a = (j / 9) * 2 * PI + i,
        q = r * 0.86;
      b.dome(SN, Math.cos(a) * q, y - 0.2, Math.sin(a) * q, r * 0.27, 0.17, r * 0.27, 7);
      if (j % 2)
        b.sph(
          [0xff4a3a, 0xffd34a, 0x59b8ff][(i + j) % 3],
          Math.cos(a + 0.35) * r * 0.82,
          y - 0.02,
          Math.sin(a + 0.35) * r * 0.82,
          0.12,
          0.12,
          0.12,
          7,
        );
    }
  }
  b.cyl(0xffd34a, 0, 6.35, 0, 0.32, 0.5, 0.02, 5);
  b.pop();
}
const HOUSE = { x: 2.45, z: -4.35 },
  WIN = [1.05, 1.32, -2.72],
  POT = [5.15, -2.35],
  TREE = [7.25, -3.35],
  HAY = [7.75, -0.55];
function house(b) {
  const { x, z } = HOUSE;
  b.box(OXIDE, x, 0.16, z + 0.32, 5.9, 0.32, 4.05);
  b.box(0xb5432f, x, 0.08, z + 2.5, 1.5, 0.16, 0.5);
  b.box(WALL, x, 1.42, z - 0.1, 5.1, 2.3, 3.2);
  b.box(OXIDE, x, 0.52, z - 0.1, 5.14, 0.42, 3.24);
  windowBars(b, WIN[0], WIN[1], WIN[2] - 0.12, 1.15, 1.02);
  windowBars(b, x + 1.55, 1.36, z + 1.5, 0.95, 0.95, true);
  b.box(WOOD, x + 0.1, 1.13, z + 1.5, 1.05, 1.62, 0.1);
  b.box(0x4a2a1c, x + 0.1, 1.1, z + 1.54, 0.8, 1.46, 0.06);
  for (const s of [-1, 1]) b.box(0x3f8f86, x + 0.1 + s * 0.58, 1.1, z + 1.72, 0.06, 1.44, 0.42, s * 0.3);
  for (const s of [-1, -0.36, 0.36, 1]) {
    b.box(OXIDE, x + s * 2.66, 0.5, z + 2.12, 0.3, 0.4, 0.3);
    b.cyl(0x7a4a30, x + s * 2.66, 1.55, z + 2.12, 0.1, 1.8, 0.085, 8);
  }
  hip(b, x, 2.42, z + 0.3, 6.7, 5, 1.85, 2.9);
  b.box(0xf0c45a, x, 2.4, z + 2.8, 6.6, 0.07, 0.05);
}
function yard(b) {
  const [px, pz] = POT;
  for (const [y, h, r, q] of [
    [0.18, 0.36, 0.34, 0.56],
    [0.55, 0.4, 0.56, 0.6],
    [0.92, 0.34, 0.6, 0.42],
    [1.13, 0.12, 0.42, 0.5],
  ])
    b.cyl(0xa8482f, px, y, pz, r, h, q, 14);
  b.cyl(0x3a1c14, px, 1.2, pz, 0.4, 0.02, 0.4, 14);
  const [tx, tz] = TREE;
  b.cyl(0x6b4a32, tx, 1.5, tz, 0.5, 3.2, 0.36, 9, 0.2);
  for (let i = 0; i < 5; i++)
    b.rod(
      0x6b4a32,
      [tx, 0.3, tz],
      [tx + Math.cos(i * 1.3) * 0.95, 0, tz + Math.sin(i * 1.3) * 0.85],
      0.17,
      0.06,
      6,
    );
  for (let i = 0; i < 5; i++)
    b.rod(
      0x6b4a32,
      [tx, 2.7, tz],
      [tx + Math.cos(i * 1.26 + 0.4) * 1.5, 4.1, tz + Math.sin(i * 1.26 + 0.4) * 1.4],
      0.2,
      0.08,
      6,
    );
  b.jit = 0.14;
  for (let i = 0; i < 17; i++) {
    const a = i * 2.4,
      q = Math.sqrt(i / 17) * 1.95;
    b.ico(
      [0x3a8a44, 0x4c9c42, 0x2c7440, 0x65ad47][i % 4],
      tx + Math.cos(a) * q,
      4.65 + (1 - q / 2) * 0.9 + rr(-0.2, 0.2),
      tz + Math.sin(a) * q * 0.95,
      rr(0.85, 1.15),
      rr(0.72, 0.95),
      rr(0.85, 1.15),
      a,
      1,
    );
  }
  b.jit = 0;
  for (let i = 0; i < 4; i++) {
    const a = i * 1.7 + 0.5;
    b.sph(0xb9b33a, tx + Math.cos(a) * 0.46, 1.75 + (i % 2) * 0.5, tz + Math.sin(a) * 0.46, 0.2, 0.3, 0.2, 9);
  } // jackfruit
  const [hx, hz] = HAY;
  b.push(hx, 0, hz, 0, 0, 0, 0.74);
  b.jit = 0.2;
  b.cyl(0xd9a842, 0, 0.6, 0, 1.45, 1.2, 1.55, 14);
  b.cyl(0xe6ba55, 0, 1.65, 0, 1.55, 0.95, 0.9, 14, 0.2);
  b.cyl(0xd9a842, 0, 2.45, 0, 0.9, 0.7, 0.14, 12);
  for (let i = 0; i < 30; i++) {
    const a = i * 2.399,
      y = rr(0.1, 1.9),
      r = y < 1.2 ? 1.5 : 1.5 - (y - 1.2) * 0.62;
    b.rod(
      0xf0cc72,
      [Math.cos(a) * r, y, Math.sin(a) * r],
      [Math.cos(a) * (r + rr(0.1, 0.3)), y - rr(0.1, 0.3), Math.sin(a) * (r + 0.2)],
      0.025,
      0.01,
      4,
    );
  }
  b.jit = 0;
  b.cyl(WOOD, 0, 2.95, 0, 0.06, 0.9, 0.05, 6);
  b.pop();
  palm(b, -1.5, -5.25, 6.3, 1.1, PI * 0.95, 1);
  palm(b, -0.35, -5.85, 5.1, 0.7, 0.3, 0.86);
  palm(b, 8.95, 3.3, 5.2, 1.5, 0.35, 0.92);
  bush(b, 5.95, -5.6, 0.85);
  bush(b, 7.9, -5.9, 0.7);
  bush(b, 8.35, 4.9, 0.55);
  bush(b, -1.95, -3.95, 0.5);
  bush(b, -0.95, -4.55, 0.7);
  for (const [x, z, s] of [
    [-0.6, 0.3, 1],
    [0.2, -1.9, 0.9],
    [8.1, 2.2, 1.1],
    [2.1, 5.6, 1],
    [7.8, 5.7, 1.2],
    [-1, 5.9, 0.9],
    [6.2, -1.2, 0.8],
    [0.4, 2.9, 0.8],
    [3.4, 5.9, 1],
  ])
    tuft(b, x, z, s);
}
function goal(b) {
  const x = -X + 0.1,
    z0 = 1.95,
    z1 = 4.75,
    H = 1.95,
    D = 1.05,
    W = 0xffffff;
  for (const z of [z0, z1]) {
    b.rod(W, [x, 0, z], [x, H, z], 0.085, 0.085, 9);
    b.rod(W, [x - D, 0.3, z], [x, H, z], 0.035, 0.035, 6);
  }
  b.rod(W, [x, H, z0 - 0.06], [x, H, z1 + 0.06], 0.085, 0.085, 9);
  b.rod(W, [x - D, 0.3, z0], [x - D, 0.3, z1], 0.035, 0.035, 6);
  const N = 0xf2f4f0,
    net = (A, B, C, E, n, m) => {
      const P = (u, v) => [0, 1, 2].map((i) => lerp(lerp(A[i], B[i], u), lerp(E[i], C[i], u), v));
      for (let i = 0; i <= n; i++) b.rod(N, P(i / n, 0), P(i / n, 1), 0.014, 0.014, 3);
      for (let j = 0; j <= m; j++) b.rod(N, P(0, j / m), P(1, j / m), 0.014, 0.014, 3);
    };
  net([x - D, 0.3, z0], [x - D, 0.3, z1], [x, H, z1], [x, H, z0], 9, 6);
  for (const z of [z0, z1]) net([x, 0, z], [x - D, 0.3, z], [x - D * 0.52, 1.1, z], [x, H, z], 3, 5);
}
function stumps(b, x, z, ry) {
  b.push(x, 0, z, 0, ry, 0);
  for (const s of [-1, 0, 1]) b.cyl(0xf6d9a0, s * 0.14, 0.42, 0, 0.04, 0.84, 0.04, 7);
  b.box(0xf6d9a0, 0, 0.85, 0, 0.36, 0.04, 0.05);
  b.pop();
}
function auto(b) {
  // the auto that drives out of the picture
  const Y = 0xffc21f,
    K = 0x26232c,
    wheel = (x, y, z, r, w) => {
      b.push(x, y, z);
      b.cyl(0x1c1a20, 0, 0, 0, r, w, r, 14, 0, 0, PI / 2);
      b.cyl(0xc8ccd8, 0, 0, 0, r * 0.5, w + 0.03, r * 0.5, 9, 0, 0, PI / 2);
      b.pop();
    };
  b.box(K, 0, 0.55, -0.35, 1.42, 0.5, 1.75);
  b.box(K, 0, 0.62, 0.72, 0.95, 0.62, 0.55);
  b.cyl(K, 0, 0.62, 0.98, 0.48, 0.62, 0.42, 12);
  b.box(Y, 0, 0.86, -0.35, 1.44, 0.12, 1.77);
  b.box(Y, 0, 1.02, -1.18, 1.36, 0.5, 0.1);
  b.quad(0xbfe0f4, [-0.55, 0.95, 0.98], [0.55, 0.95, 0.98], [0.5, 1.5, 0.62], [-0.5, 1.5, 0.62], true);
  for (const s of [-1, 1]) {
    b.rod(K, [s * 0.55, 0.9, 1], [s * 0.52, 1.56, 0.6], 0.035, 0.035, 5);
    b.rod(K, [s * 0.66, 0.9, -0.1], [s * 0.6, 1.56, -0.1], 0.03, 0.03, 5);
    b.rod(K, [s * 0.66, 0.9, -1.15], [s * 0.6, 1.56, -1.1], 0.03, 0.03, 5);
    wheel(s * 0.66, 0.28, -0.85, 0.28, 0.16);
  }
  b.box(0x7a3a2a, 0, 0.98, -0.8, 1.1, 0.16, 0.5);
  b.box(0x7a3a2a, 0, 1.2, -1.02, 1.1, 0.4, 0.12);
  wheel(0, 0.28, 1.12, 0.28, 0.14);
  b.box(Y, 0, 1.62, -0.28, 1.4, 0.14, 1.86);
  b.dome(Y, 0, 1.66, -0.28, 0.7, 0.2, 0.93, 12);
  b.cyl(0xc8ccd8, 0, 0.78, 1.38, 0.18, 0.1, 0.18, 12, 0, PI / 2);
  b.cyl(0xfff1b8, 0, 0.78, 1.43, 0.14, 0.06, 0.14, 12, 0, PI / 2);
  for (let i = 0; i < 9; i++) {
    const u = (i / 8) * 2 - 1;
    b.sph(
      [0xff4a4a, 0x5ae07a, 0xffd34a, 0x59b8ff][i % 4],
      u * 0.66,
      1.5,
      0.66 - Math.abs(u) * 0.06,
      0.05,
      0.05,
      0.05,
      7,
    );
  }
}
export function pen(b, c, dark, cap) {
  // lies along x, tip to the right
  b.cyl(0xf4f1ea, -0.2, 0, 0, 0.3, 5, 0.3, 14, 0, 0, PI / 2, 0, true);
  b.cyl(c, 2.62, 0, 0, 0.31, 0.7, 0.29, 14, 0, 0, -PI / 2, 0, true);
  b.cyl(0xd9b04a, 3.18, 0, 0, 0.29, 0.5, 0.09, 14, 0, 0, -PI / 2, 0, true);
  b.cyl(0x2a2a30, 3.52, 0, 0, 0.06, 0.2, 0.03, 8, 0, 0, -PI / 2);
  b.cyl(c, -2.75, 0, 0, 0.33, 0.9, 0.33, 14, 0, 0, PI / 2, 0, true);
  b.cyl(cap, -3.3, 0, 0, 0.17, 0.3, 0.17, 12, 0, 0, PI / 2, 0, true);
  b.box(c, -1.9, 0.36, 0, 1.9, 0.07, 0.17);
  b.box(dark, 0.4, 0.285, 0, 1.6, 0.05, 0.2);
}

function plate() {
  // the logo on the front of the frame
  const c = document.createElement("canvas"),
    g = c.getContext("2d");
  c.width = 1024;
  c.height = 128;
  g.fillStyle = "#17130f";
  const put = (d, x, y, k, ox, oy) => {
    g.save();
    g.translate(x, y);
    g.scale(k, k);
    g.translate(-ox, -oy);
    g.fill(new Path2D(d), "evenodd");
    g.restore();
  };
  put(MARK, 118, 10, 0.255, 392, 189);
  put(FRAMEDROP, 216, 24, 0.98, 208, 657);
  g.fillStyle = "#c8431f";
  put(INTERACTIVE, 830, 48, 0.0001, 298, 782);
  const t = new THREE.CanvasTexture(c);
  t.colorSpace = THREE.SRGBColorSpace;
  t.anisotropy = 8;
  const m = new THREE.Mesh(
    new THREE.PlaneGeometry(6.4, 0.8),
    new THREE.MeshLambertMaterial({ map: t, transparent: true }),
  );
  m.position.set(0, -0.5, Z + RIM + 0.012);
  return m;
}

// ---------------- the whole thing ----------------
export function createVillage(canvas, { quality = 1, onReady } = {}) {
  const renderer = new THREE.WebGLRenderer({
    canvas,
    antialias: true,
    alpha: true,
    powerPreference: "high-performance",
  });
  renderer.setClearColor(0, 0);
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = THREE.PCFSoftShadowMap;
  const scene = new THREE.Scene(),
    cam = new THREE.PerspectiveCamera(24, 1, 5, 120),
    world = new THREE.Group();
  scene.add(world);
  scene.add(new THREE.HemisphereLight(0xfff6ea, 0xe0643c, 1.75));
  const sun = new THREE.DirectionalLight(0xfff0d2, 2.5);
  sun.position.set(-11, 19, 13);
  sun.target.position.set(0, 0, 0);
  scene.add(sun, sun.target);
  sun.castShadow = true;
  Object.assign(sun.shadow.camera, { left: -15, right: 15, top: 14, bottom: -14, near: 4, far: 52 });
  sun.shadow.mapSize.setScalar(quality < 1 ? 1024 : 2048);
  sun.shadow.bias = -0.0006;
  sun.shadow.normalBias = 0.03;
  sun.shadow.radius = 3;
  const page = new THREE.Mesh(
    new THREE.PlaneGeometry(90, 60),
    new THREE.ShadowMaterial({ color: 0x4a0b00, opacity: 0.42 }),
  );
  page.rotation.x = -PI / 2;
  page.position.y = DOWN;
  page.receiveShadow = true;
  scene.add(page);
  const make = (f) => {
    srand(23);
    const b = new Build(0);
    f(b);
    return b.mesh(lit);
  };
  // pieces that jump up one after the other: [mesh, moment, where it grows from]
  const parts = [],
    add = (f, when, x = 0, z = 0) => {
      const g = new THREE.Group(),
        m = make(f);
      g.position.set(x, 0, z);
      m.position.set(-x, 0, -z);
      g.add(m);
      world.add(g);
      parts.push([g, when]);
      return g;
    };
  world.add(make(frame), make(ground), plate());
  add(snowCorner, 0.1, -6, -4);
  add(house, 0.22, HOUSE.x, HOUSE.z);
  add(yard, 0.36, 4, -3);
  add(goal, 0.3, -X, 3.35);
  add(
    (b) => {
      stumps(b, 6.72, 4.8, -0.62);
      stumps(b, 2.8, -0.68, -0.62);
    },
    0.5,
    5,
    2,
  );
  const rick = add(auto, 0.62);
  rick.position.set(0.55, 0.02, 4.5);
  rick.children[0].position.set(0, 0, 0);
  const pens = [
    [0x2459d6, 0x173a92, 0x173a92],
    [0xe5312a, 0x8f1713, 0x2a2a30],
  ].map((c) => {
    const m = make((b) => {
      b.push(0, 0, 0, 0, 0, 0, 0.84);
      pen(b, ...c);
      b.pop();
    });
    scene.add(m);
    return m;
  });

  // small things that fly about
  const mat = (c) => new THREE.MeshLambertMaterial({ color: c }),
    sphere = new THREE.SphereGeometry(1, 14, 10),
    ballOf = (c, r) => {
      const m = new THREE.Mesh(sphere, mat(c));
      m.scale.setScalar(r);
      m.castShadow = true;
      m.visible = false;
      world.add(m);
      return m;
    };
  const snowball = ballOf(0xffffff, 0.16),
    red = ballOf(0xe02418, 0.13),
    foot = new THREE.Mesh(
      new THREE.IcosahedronGeometry(0.27, 1),
      new THREE.MeshLambertMaterial({ color: 0xffffff, flatShading: true }),
    );
  foot.castShadow = true;
  world.add(foot);
  {
    const g = foot.geometry,
      n = g.attributes.position.count,
      c = new Float32Array(n * 3).fill(1);
    for (let f = 0; f < n / 3; f++) if (f % 7 === 0 || f % 11 === 3) c.fill(0.08, f * 9, f * 9 + 9);
    g.setAttribute("color", new THREE.BufferAttribute(c, 3));
    foot.material.vertexColors = true;
  }
  const N = 70,
    bits = new THREE.InstancedMesh(
      new THREE.IcosahedronGeometry(1, 0),
      new THREE.MeshLambertMaterial({ color: 0xffffff }),
      N,
    ),
    bit = Array.from({ length: N }, () => ({ l: 0, x: 0, y: 0, z: 0, vx: 0, vy: 0, vz: 0, s: 0.1 })),
    M4 = new THREE.Matrix4(),
    tint = new THREE.Color();
  let next = 0;
  bits.frustumCulled = false;
  for (let i = 0; i < N; i++) {
    bits.setColorAt(i, tint.set(0xffffff));
    bits.setMatrixAt(i, M4.makeScale(0, 0, 0));
  }
  world.add(bits);
  const burst = (x, y, z, n, c, sp = 2.4, s = 0.12) => {
    for (let i = 0; i < n; i++) {
      const k = next++ % N,
        a = Math.random() * 2 * PI,
        q = bit[k];
      Object.assign(q, {
        l: 1,
        x,
        y,
        z,
        vx: Math.cos(a) * sp * Math.random(),
        vy: (0.4 + Math.random()) * sp,
        vz: Math.sin(a) * sp * Math.random(),
        s: s * (0.6 + Math.random() * 0.8),
      });
      bits.setColorAt(k, tint.set(c));
    }
    bits.instanceColor.needsUpdate = true;
  };
  // a cloud that snows on one corner only
  const cloud = add((b) => {
    for (const [x, y, z, r] of [
      [0, 0, 0, 1.15],
      [-1.25, -0.1, 0.1, 0.85],
      [1.2, -0.12, 0.1, 0.92],
      [0.45, 0.5, -0.2, 0.85],
      [-0.6, 0.42, -0.1, 0.75],
      [2.05, -0.26, 0, 0.55],
      [-2, -0.28, 0, 0.5],
    ])
      b.sph(0xffffff, x, y, z, r, r * 0.72, r * 0.8, 14);
  }, 0.75);
  cloud.position.set(-6.2, 6.9, -3.9);
  const F = 90,
    flakes = new THREE.InstancedMesh(
      new THREE.IcosahedronGeometry(0.055, 0),
      new THREE.MeshBasicMaterial({ color: 0xffffff }),
      F,
    ),
    fl = Array.from({ length: F }, (_, i) => [rr(-2.3, 2.3), rand() * 6.5, rr(-1.7, 1.9), i]);
  flakes.frustumCulled = false;
  world.add(flakes);
  // broken window
  const crack = make((b) => {
    const [x, y, z] = [WIN[0], WIN[1], WIN[2] + 0.03];
    for (let i = 0; i < 9; i++) {
      const a = (i / 9) * 2 * PI + 0.2,
        r = 0.3 + (i % 3) * 0.17;
      b.tri(
        0xeafaff,
        [x, y, z],
        [x + Math.cos(a - 0.05) * r, y + Math.sin(a - 0.05) * r, z],
        [x + Math.cos(a + 0.07) * r, y + Math.sin(a + 0.07) * r, z],
        true,
      );
    }
    b.cyl(0x10161c, x, y, z + 0.005, 0.17, 0.02, 0.17, 9, 0, PI / 2);
  });
  crack.visible = false;
  crack.castShadow = false;
  world.add(crack);
  const kite = make((b) => {
    b.quad(0x17a08f, [0, 0.9, 0], [-0.68, 0.1, 0], [0, -0.85, 0], [0.68, 0.1, 0], true);
    b.quad(0xfff4dc, [0, 0.45, 0.01], [-0.3, 0.1, 0.01], [0, -0.35, 0.01], [0.3, 0.1, 0.01], true);
    b.rod(0x3a2a20, [0, 0.9, 0], [0, -0.85, 0], 0.025, 0.025, 4);
    for (let i = 0; i < 6; i++)
      b.box(
        [0xffd34a, 0xfffaf0, 0x2f8f86][i % 3],
        Math.sin(i * 1.1) * 0.16,
        -1.1 - i * 0.3,
        0,
        0.24,
        0.1,
        0.02,
        0,
        0,
        i,
      );
  });
  world.add(kite);
  const string = new THREE.Line(
    new THREE.BufferGeometry().setAttribute("position", new THREE.BufferAttribute(new Float32Array(48), 3)),
    new THREE.LineBasicMaterial({ color: 0xfff4e0, transparent: true, opacity: 0.8 }),
  );
  string.frustumCulled = false;
  world.add(string);
  const bat = make((b) => {
    b.cyl(0x2a3a52, 0, -0.1, 0, 0.045, 0.36, 0.045, 8);
    b.box(0xf2cf8a, 0, -0.68, 0, 0.24, 0.84, 0.09);
    b.box(0xe5312a, 0, -0.5, 0.05, 0.2, 0.2, 0.01);
  });

  // ---------------- who is out to play ----------------
  const kids = [],
    kid = (k, c, h, dance = 0) => {
      const o = new Kid({ k, c, h });
      o.dance = dance;
      world.add(o.g);
      kids.push(o);
      return o;
    };
  const leo = kid(0, 0, -1),
    mia = kid(1, 6, 1),
    batter = kid(5, 7, -2, 1),
    bowler = kid(4, 1, -1),
    granny = kid(3, 4, -1),
    striker = kid(4, 2, -2, 0),
    keeper = kid(4, 3, -2),
    seeker = kid(2, 5, -2),
    potKid = kid(5, 9, 5),
    hayKid = kid(1, 8, -2);
  batter.b.ar.add(bat);
  bat.position.set(0.14, -0.42, 0.02);
  bat.rotation.set(-1.15, 0, 0);
  const once = {},
    cue = (name, t, when, f) => {
      const k = once[name];
      if (t >= when && !(k > when - 1e-6 && k <= t)) f();
      once[name] = t;
    };
  const cues = {};
  const hitAt = (id, loop, t, when, f) => {
    const key = id + Math.floor(loop);
    if (t >= when && cues[id] !== key) {
      cues[id] = key;
      f();
    }
  };
  const arc = (m, a, b, k, h) => {
    m.visible = k > 0 && k < 1;
    m.position.set(lerp(a[0], b[0], k), lerp(a[1], b[1], k) + Math.sin(k * PI) * h, lerp(a[2], b[2], k));
  };
  const walk = (a, b, k0, k1, t) => {
    const k = at(t, k0, k1),
      go = k > 0 && k < 1 ? 1 / (k1 - k0) : 0;
    return { x: lerp(a[0], b[0], k), z: lerp(a[1], b[1], k), vx: (b[0] - a[0]) * go, vz: (b[1] - a[1]) * go };
  };

  function snowFight(T, dt) {
    const P = 4.4,
      n = T / P,
      t = T % P,
      L = [-3.35, -1.55],
      M = [-7.15, -1.75],
      yl = Math.atan2(M[0] - L[0], M[1] - L[1]),
      ym = yl + PI;
    hitAt("s1", n, t, 0.8, () => leo.throwAnim());
    hitAt("s2", n, t, 1.5, () => burst(-5.95, 1, -1.95, 12, 0xffffff));
    hitAt("s3", n, t, 2.9, () => mia.throwAnim());
    hitAt("s4", n, t, 3.5, () => {
      leo.hit(1, 0.1);
      burst(L[0] - 0.2, 1.35, L[1], 16, 0xffffff, 2.8, 0.14);
    });
    if (t < 2.2) arc(snowball, [L[0] - 0.3, 1.45, L[1]], [-5.95, 0.95, -1.95], at(t, 0.84, 1.5), 0.5);
    else arc(snowball, [M[0] + 0.3, 1.45, M[1]], [L[0] - 0.2, 1.3, L[1]], at(t, 2.94, 3.5), 0.9);
    leo.update(dt, {
      x: L[0],
      z: L[1],
      yaw: yl,
      am: t < 0.8 || t > 3.9,
      ready: 1,
      ch: at(t, 0.1, 0.75) * (t < 0.8 ? 1 : 0),
    });
    mia.update(dt, {
      x: M[0],
      z: M[1],
      yaw: ym,
      am: t > 1.9 && t < 2.9,
      ready: 1,
      cr: t > 1.1 && t < 2 ? 1 : 0,
      ch: at(t, 2.1, 2.8) * (t < 2.9 ? 1 : 0),
      pose: t > 3.6 && t < 4.3 ? 1 : 0,
    });
  }
  function cricket(T, dt) {
    const P = 6.2,
      n = T / P,
      t = T % P,
      B = [6.3, 4.05],
      S = [2.35, -1.35],
      R = [3.15, -0.2],
      W = [WIN[0], WIN[1], WIN[2]],
      yb = Math.atan2(R[0] - B[0], R[1] - B[1]),
      fly = at(t, 2.0, 2.95),
      smash = t > 2.95;
    hitAt("c1", n, t, 2.95, () => {
      burst(W[0], W[1], W[2] + 0.3, 16, 0xcdefff, 3, 0.1);
    });
    crack.visible = smash && t < 5.7;
    if (t > 1.15 && t < 2) {
      const k = at(t, 1.15, 2);
      red.visible = true;
      red.position.set(
        lerp(R[0], B[0] - 0.35, k),
        k < 0.62 ? 1.55 - 1.42 * (k / 0.62) ** 2 : 0.13 + Math.sin(((k - 0.62) / 0.38) * PI * 0.55) * 0.62,
        lerp(R[1], B[1] - 0.3, k),
      );
    } else arc(red, [B[0] - 0.35, 0.75, B[1] - 0.3], W, fly, 2.7);
    const run = walk(S, R, 0.25, 1.05, t),
      back = walk(R, S, 5.2, 6.1, t),
      sway = smash && t < 4.9;
    bowler.update(
      dt,
      { ...(t < 5.2 ? run : back), yaw: t > 5.2 && t < 6.1 ? yb : yb + PI, pose: sway ? 2 : 0 },
      (b) => {
        if (t > 0.7 && t < 1.5) b.ar.rotation.set(-lerp(0.4, 6.1, ease(at(t, 0.75, 1.3))), 0, 0.1);
        if (sway) {
          b.al.rotation.set(-2.7, 0, 0.55);
          b.ar.rotation.set(-2.7, 0, -0.55);
        }
      },
    );
    const sw = at(t, 1.86, 2.12);
    batter.update(
      dt,
      { x: B[0], z: B[1], yaw: yb + (t < 2.9 ? -1.05 : -0.15), pose: t > 3.3 && t < 5 ? 1 : 0 },
      (b) => {
        if (t < 2.9) {
          const u = ease(sw),
            w = at(t, 1.45, 1.8) * (1 - u);
          b.body.rotation.y = -0.35 * w + 1.5 * u;
          b.al.rotation.set(-1.05 - 0.5 * w - 1.1 * u, 0, 0.55);
          b.ar.rotation.set(-0.95 - 0.7 * w - 1.35 * u, 0, -0.42);
          b.ll.rotation.z = -0.2;
          b.lr.rotation.z = 0.2;
        } else {
          b.ll.rotation.z = b.lr.rotation.z = 0;
        }
        bat.rotation.x =
          t < 2.9
            ? lerp(-0.5, 1.1, 0) - at(t, 1.45, 1.8) * 0.9 * (1 - ease(sw)) - ease(sw) * 0.9
            : t > 3.3 && t < 5
              ? -0.15
              : -1.15;
      },
    );
    const g = at(t, 3.05, 3.45) - at(t, 5.3, 5.75);
    granny.update(
      dt,
      {
        x: HOUSE.x + 0.1,
        z: lerp(HOUSE.z + 0.9, HOUSE.z + 2.25, g),
        y: 0.32,
        vz: g > 0 && g < 1 ? 1.4 : 0,
        yaw: g < 1 && t > 5 ? PI : 0.5,
      },
      (b, q, tt) => {
        if (g >= 1) {
          b.ar.rotation.set(-2.5 + Math.sin(tt * 13) * 0.4, 0, 0.2);
          b.al.rotation.set(-0.3, 0, -0.75);
          b.head.rotation.y = Math.sin(tt * 6) * 0.2;
        }
      },
    );
    granny.g.visible = g > 0;
  }
  function football(T, dt) {
    const P = 5.4,
      n = T / P,
      t = T % P,
      spot = [-4.35, 3.35],
      A = [-2.0, 3.75],
      K = [-3.98, 3.42],
      G = [-X - 0.55, 1.25, 2.55],
      kick = 1.25;
    const run = t < 4.2 ? walk(A, K, 0.45, kick, t) : walk(K, A, 4.2, 5.2, t),
      won = t > 1.75 && t < 4;
    striker.update(dt, { ...run, yaw: t > 4.2 && t < 5.2 ? PI / 2 : -PI / 2, pose: won ? 1 : 0 }, (b) => {
      const k = at(t, kick - 0.22, kick - 0.02),
        f = at(t, kick - 0.02, kick + 0.5);
      if (k > 0 && f < 1) {
        b.lr.rotation.x =
          lerp(0, 1.15, ease(k)) * (1 - at(t, kick - 0.02, kick + 0.06)) -
          1.5 * Math.sin(at(t, kick - 0.02, kick + 0.5) * PI);
        b.body.rotation.x = -0.18;
        b.al.rotation.set(-0.6, 0, -1);
        b.ar.rotation.set(0.5, 0, 0.8);
      }
    });
    const k = at(t, kick, kick + 0.5),
      dropT = at(t, kick + 0.5, kick + 0.95),
      roll = at(t, 4.05, 5.1);
    if (t < kick) foot.position.set(spot[0], 0.31, spot[1]);
    else if (k < 1) {
      foot.position.set(
        lerp(spot[0], G[0], k),
        lerp(0.31, G[1], k) + Math.sin(k * PI) * 0.35,
        lerp(spot[1], G[2], k),
      );
      foot.rotation.z += dt * 14;
    } else if (roll <= 0) foot.position.set(G[0] + dropT * 0.2, lerp(G[1], 0.42, dropT * dropT), G[2]);
    else {
      foot.position.set(
        lerp(G[0] + 0.2, spot[0], out(roll)),
        0.31 + Math.abs(Math.sin(roll * 9)) * 0.35 * (1 - roll),
        lerp(G[2], spot[1], out(roll)),
      );
      foot.rotation.z -= dt * 6 * (1 - roll);
    }
    const d = ease(at(t, kick + 0.08, kick + 0.48)),
      up = ease(at(t, 2.7, 3.3)),
      dive = d * (1 - up),
      sway = t < kick ? Math.sin(t * 7) * 0.22 : 0;
    keeper.update(
      dt,
      {
        x: -X + 0.55,
        z: 3.35 + sway - dive * 0.95,
        y: Math.sin(d * PI) * 0.5 * (up ? 0 : 1) + dive * 0.12,
        vz: t < kick ? 1 : 0,
        yaw: PI / 2,
        cr: t < kick ? 0.5 : 0,
        pose: t > 3.3 && t < 4.3 ? 2 : 0,
      },
      (b, g) => {
        if (dive > 0) {
          g.rotation.x = 0;
          g.rotation.z = 0;
          g.rotation.order = "YXZ";
          b.body.parent.rotation.z = -dive * 1.25;
          b.al.rotation.set(-2.9 * dive, 0, 0);
          b.ar.rotation.set(-2.9 * dive, 0, 0);
        } else b.body.parent.rotation.z = 0;
        if (t < kick) {
          b.al.rotation.set(-0.5, 0, -0.9);
          b.ar.rotation.set(-0.5, 0, 0.9);
        }
      },
    );
  }
  function hideAndSeek(T, dt) {
    const P = 7.6,
      t = T % P,
      look = t > 5.4 && t < 7,
      [tx, tz] = TREE,
      sx = tx - 0.98,
      sz = tz + 0.42;
    seeker.update(
      dt,
      { x: sx, z: sz, yaw: look ? -0.75 + Math.sin((t - 5.4) * 3.2) * 0.55 : Math.atan2(tx - sx, tz - sz) },
      (b, g, tt) => {
        if (!look) {
          b.body.rotation.x = 0.2;
          b.head.rotation.x = 0.28 + Math.sin(tt * 5.2) * 0.05;
          b.al.rotation.set(-2.35, 0, 0.62);
          b.ar.rotation.set(-2.35, 0, -0.62);
        } else {
          b.ar.rotation.set(-2.3, 0, -0.5);
        }
      },
    );
    const up =
      Math.min(ease(at(t, 0.7, 1.05)), 1 - ease(at(t, 2.3, 2.55))) +
      Math.min(ease(at(t, 3.6, 3.9)), 1 - ease(at(t, 5.2, 5.35)));
    potKid.update(
      dt,
      { x: POT[0], z: POT[1], y: lerp(-0.72, 0.22, up), yaw: 0.1 + Math.sin(t * 2.4) * 0.7 },
      (b) => {
        b.al.rotation.set(-1.2, 0, -0.1);
        b.ar.rotation.set(-1.2, 0, 0.1);
      },
    );
    const pk =
      Math.min(ease(at(t, 1.8, 2.2)), 1 - ease(at(t, 3.3, 3.6))) +
      Math.min(ease(at(t, 4.1, 4.5)), 1 - ease(at(t, 5.2, 5.4)));
    hayKid.update(
      dt,
      { x: HAY[0] - 0.55 - pk * 0.95, z: HAY[1] - 0.62 + pk * 0.1, yaw: -0.9, cr: 0.6 },
      (b) => {
        b.body.rotation.z = pk * 0.22;
        b.ar.rotation.set(-0.4, 0, 0.3);
      },
    );
  }
  const PENS = [
    [0, [-3.0, 8.75, 0.22], [2.35, 8.95, -0.34]],
    [0.55, [-3.5, 8.62, 0.22], [2.35, 8.95, -0.34]],
    [0.7, [-1.75, 9.0, 0.22], [2.35, 8.95, -0.34]],
    [1.7, [-2.2, 8.9, 0.5], [4.3, 9.1, -2.4]],
    [3.4, [-2.2, 8.9, 0.5], [4.3, 9.1, -2.4]],
    [3.95, [-2.2, 8.9, 0.5], [4.8, 9.2, -2.4]],
    [4.1, [-2.2, 8.9, 0.5], [2.8, 9.0, -2.4]],
    [5.2, [-3.0, 8.75, 0.22 + PI], [2.35, 8.95, -0.34 - PI]],
    [6.6, [-3.0, 8.75, 0.22 + PI], [2.35, 8.95, -0.34 - PI]],
  ];
  function penFight(T) {
    const P = 6.6,
      turn = (Math.floor(T / P) % 2) * PI,
      t = T % P;
    let i = 0;
    while (i < PENS.length - 2 && t >= PENS[i + 1][0]) i++;
    const a = PENS[i],
      b = PENS[i + 1],
      q = at(t, a[0], b[0]),
      k = i === 2 || i === 6 ? out(q) : i === 1 || i === 5 ? q * q : ease(q);
    pens.forEach((m, j) => {
      m.position.set(lerp(a[j + 1][0], b[j + 1][0], k), DOWN + 0.27, lerp(a[j + 1][1], b[j + 1][1], k));
      m.rotation.set(0, lerp(a[j + 1][2], b[j + 1][2], k) + (j ? -turn : turn), 0);
    });
  }

  // ---------------- time ----------------
  let t = -1.05,
    sized = [0, 0],
    shake = 0,
    mx = 0,
    my = 0,
    ax = 0,
    ay = 0,
    drag = 0,
    spin = 0,
    landed = false;
  const LAND = 0;
  function step(dt) {
    t += dt;
    const fall = at(t, -1.05, LAND);
    world.position.y = t < LAND ? 15 * (1 - fall * fall) : 0;
    world.rotation.set(t < LAND ? (1 - fall) * 0.22 : 0, 0, t < LAND ? (1 - fall) * -0.16 : 0);
    if (t >= LAND) {
      const s = t - LAND,
        k = Math.exp(-s * 6.5);
      world.position.y = Math.abs(Math.sin(s * 9.5)) * 1.15 * k;
      world.rotation.z = Math.sin(s * 9.5) * 0.035 * k;
      if (!landed) {
        landed = true;
        shake = 1;
      }
    }
    shake = Math.max(0, shake - dt * 2.6);
    for (const [g, when] of parts) {
      const k = pop(at(t, LAND + when, LAND + when + 0.55));
      g.scale.set(lerp(0.55, 1, Math.min(1, k)), Math.max(0.0001, k), lerp(0.55, 1, Math.min(1, k)));
      g.visible = k > 0;
    }
    kids.forEach((o, i) => {
      const k = pop(at(t, LAND + 0.7 + i * 0.06, LAND + 1.15 + i * 0.06));
      o.g.scale.setScalar(Math.max(0.0001, k * 1.16));
    });
    const T = Math.max(0, t - 1.2);
    pens.forEach((m, j) => {
      const k = pop(at(t, LAND + 0.9 + j * 0.12, LAND + 1.4 + j * 0.12));
      m.scale.setScalar(Math.max(0.0001, k));
    });
    snowFight(T, dt);
    cricket(T + 0.4, dt);
    football(T, dt);
    hideAndSeek(T + 0.9, dt);
    penFight(T);
    rick.position.z = 4.5 + Math.sin(T * 0.9) * 0.06;
    rick.position.y = 0.02 + Math.abs(Math.sin(T * 17)) * 0.018;
    rick.rotation.y = 0.42;
    for (let i = 0; i < N; i++) {
      const q = bit[i];
      if (q.l > 0) {
        q.l -= dt * 1.35;
        q.vy -= 8 * dt;
        q.x += q.vx * dt;
        q.y = Math.max(0.05, q.y + q.vy * dt);
        q.z += q.vz * dt;
        const s = Math.max(0, q.l) * q.s;
        bits.setMatrixAt(i, M4.makeScale(s, s, s).setPosition(q.x, q.y, q.z));
      }
    }
    bits.instanceMatrix.needsUpdate = true;
    cloud.position.x = -6.2 + Math.sin(t * 0.35) * 0.3;
    const on = clamp((t - 1.4) * 2);
    for (const f of fl) {
      f[1] -= dt * (1.1 + (f[3] % 5) * 0.14);
      if (f[1] < 0) f[1] += 6.4;
      const s = on * (f[1] < 0.4 ? f[1] / 0.4 : 1);
      flakes.setMatrixAt(
        f[3],
        M4.makeScale(s, s, s).setPosition(
          cloud.position.x + f[0] + Math.sin(t + f[3]) * 0.16,
          f[1],
          -3.75 + f[2],
        ),
      );
    }
    flakes.instanceMatrix.needsUpdate = true;
    const kk = pop(at(t, 1, 1.6)),
      kx = -0.4 + Math.sin(t * 0.7) * 0.55,
      ky = 7.55 + Math.sin(t * 1.1) * 0.28;
    kite.position.set(kx, ky, -3.2);
    kite.rotation.set(-0.25, 0.2, -0.32 + Math.sin(t * 1.4) * 0.16);
    kite.scale.setScalar(Math.max(0.0001, kk * 1.12));
    const p = string.geometry.attributes.position;
    for (let i = 0; i < 16; i++) {
      const u = i / 15;
      p.setXYZ(
        i,
        lerp(kx, HOUSE.x - 1.35, u),
        lerp(ky, 4.35, u) - Math.sin(u * PI) * 0.55,
        lerp(-3.2, HOUSE.z + 0.3, u),
      );
    }
    p.needsUpdate = true;
    string.visible = t > 1.5;
    ax += (mx - ax) * Math.min(1, dt * 3.5);
    ay += (my - ay) * Math.min(1, dt * 3.5);
    spin += (drag - spin) * Math.min(1, dt * 7);
  }
  const view = { az: -0.2, el: 0.58, dist: 43, x: 0, y: 1.05, z: 1.55, fov: 24 };
  function place() {
    const a = view.az + ax * 0.13 + spin,
      e = clamp(view.el - ay * 0.06, 0.3, 1.1),
      d = view.dist,
      s = shake * shake * 0.16;
    cam.position.set(
      view.x + Math.sin(a) * Math.cos(e) * d + (Math.random() - 0.5) * s,
      view.y + Math.sin(e) * d + (Math.random() - 0.5) * s,
      view.z + Math.cos(a) * Math.cos(e) * d,
    );
    cam.lookAt(view.x, view.y, view.z);
  }
  const V = new THREE.Vector3(),
    SPOTS = {
      snow: [-6.2, 8.25, -3.9],
      cricket: [6.3, 2.35, 4.05],
      football: [-6.6, 2.35, 3.35],
      hide: [7.3, 6.75, -3.4],
      pens: [1.35, -0.4, 10.7],
    };
  const api = {
    view,
    step,
    render() {
      place();
      renderer.render(scene, cam);
    },
    resize(w, h, dpr) {
      if (sized[0] === w && sized[1] === h && sized[2] === dpr) return;
      sized = [w, h, dpr];
      renderer.setPixelRatio(dpr);
      renderer.setSize(w, h, false);
      cam.aspect = w / h;
      const need = view.fit || 1.32;
      cam.fov =
        cam.aspect < need
          ? (2 * Math.atan((Math.tan((view.fov * PI) / 360) * need) / cam.aspect) * 180) / PI
          : view.fov;
      const [sx, sy] = view.shift || [0, 0];
      cam.setViewOffset(w, h, -sx * w, -sy * h, w, h);
    },
    pointer(x, y) {
      mx = x;
      my = y;
    },
    drag(v) {
      drag = clamp(v, -0.8, 0.8);
    },
    get angle() {
      return drag;
    },
    spot(name) {
      V.set(...SPOTS[name]);
      if (name !== "pens") V.applyMatrix4(world.matrixWorld);
      V.project(cam);
      return [(V.x + 1) / 2, (1 - V.y) / 2];
    },
    skip(to = 1.6) {
      while (t < to) step(1 / 30);
    },
    get time() {
      return t;
    },
    info: () => renderer.info.render,
    dispose() {
      renderer.dispose();
      scene.traverse((o) => {
        o.geometry?.dispose();
      });
    },
  };
  if (onReady) onReady(api);
  return api;
}
