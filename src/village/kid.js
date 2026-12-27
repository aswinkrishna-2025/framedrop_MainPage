// The players of Snowball Fight 3D: one skinned mesh each, built from coloured shapes.
// look: k character 0-7, c shirt colour 0-9, h hat 0-9 (-1 the character's own hat, -2 no hat)
import * as THREE from "three";
import { Build, lit, paperStar } from "./build.js";

const PI = Math.PI,
  clamp = (v, a, b) => (v < a ? a : v > b ? b : v),
  lerp = (a, b, k) => a + (b - a) * k;
const TOPS = [
  0xe2362f, 0x2f7bea, 0x2fa45a, 0xf7b81f, 0x8b46d6, 0xf4752a, 0xf06aa8, 0x17a5a2, 0x9ccc2e, 0x3a3550,
];
const TRIM = [
  0xfff4e4, 0xffd34a, 0xff5a4a, 0x2f6fd8, 0xffcf4a, 0x14787c, 0xffffff, 0xffa53a, 0x7a3fc0, 0xffc83a,
];
const HATS = 10,
  SNOW = 0xf6f9ff;
const HAIR = 0x1f1822,
  GREY = 0xd9dbe6,
  WHITE = 0xffffff,
  BOOT = 0x4a2f3c,
  CLOTH = 0xfdf8ec,
  GOLDB = 0xe0a92e;

// skin colour and usual hat of LEO, MIA, MAX, GRANNY ROSE, CAPTAIN JACK, SAM, FROSTY and SANTA
const CHARS = [
  { sk: 0xdb9a66, h: 0 },
  { sk: 0xf2be94, h: 2 },
  { sk: 0xc98652, h: 1 },
  { sk: 0xdb9a66, h: -1 },
  { sk: 0x8c5535, h: -1 },
  { sk: 0xb97747, h: -1 },
  { sk: SNOW, h: 6 },
  { sk: 0xf2be94, h: 0 },
];

function hat(b, h, top, trim) {
  if (h === 0) {
    b.tor(0xffffff, 0, 1.4, -0.02, 0.3, 0.085, PI / 2 - 0.12, 14);
    b.cyl(0xd9262b, 0, 1.56, -0.06, 0.3, 0.32, 0.17, 12, 0, -0.16, 0, 0, true);
    b.rod(0xd9262b, [0, 1.7, -0.1], [0.2, 1.84, -0.2], 0.17, 0.1, 9, 0);
    b.rod(0xc51f25, [0.2, 1.84, -0.2], [0.42, 1.66, -0.22], 0.1, 0.06, 8, 0);
    b.sph(0xffffff, 0.45, 1.6, -0.22, 0.11, 0.11, 0.11, 9, 0);
  } else if (h === 1) {
    b.tor(0xd9262b, 0, 1.4, -0.02, 0.31, 0.075, PI / 2 - 0.1, 14);
    b.cyl(0x1f9a4c, 0, 1.68, -0.06, 0.31, 0.56, 0.03, 10, 0, -0.16, 0, 0, true);
    b.sph(0xffd34a, 0, 1.98, -0.11, 0.08, 0.08, 0.08, 8, 0);
    for (let i = 0; i < 5; i++) {
      const a = (i / 5) * 6.283;
      b.cyl(0xffd34a, Math.cos(a) * 0.3, 1.33, Math.sin(a) * 0.3 - 0.02, 0.01, 0.14, 0.07, 4, a, 0, 0, 0);
    }
    for (const s of [-1, 1]) b.cyl(0xf2be94, s * 0.42, 1.24, 0, 0.08, 0.26, 0.001, 6, 0, 0, -s * 1.1, 0);
  } else if (h === 2) {
    b.tor(0x8a5530, 0, 1.4, -0.02, 0.32, 0.07, PI / 2 - 0.1, 14);
    for (const s of [-1, 1]) {
      b.rod(0x9a6438, [s * 0.2, 1.42, -0.04], [s * 0.36, 1.8, -0.08], 0.055, 0.045, 6, 0);
      b.rod(0x9a6438, [s * 0.3, 1.64, -0.06], [s * 0.54, 1.74, 0.02], 0.045, 0.03, 6, 0);
      b.rod(0x9a6438, [s * 0.36, 1.8, -0.08], [s * 0.28, 2, -0.04], 0.045, 0.025, 6, 0);
      b.rod(0x9a6438, [s * 0.36, 1.8, -0.08], [s * 0.56, 1.96, -0.12], 0.045, 0.025, 6, 0);
      b.sph(0xa87042, s * 0.38, 1.36, -0.02, 0.14, 0.08, 0.05, 7, 0, 0, s * 0.5);
    }
    b.sph(0xff2d2d, 0, 1.17, 0.37, 0.085, 0.085, 0.085, 9, 0);
  } else if (h === 3) {
    b.cyl(0xd9b06a, 0, 1.53, -0.02, 0.66, 0.3, 0.06, 16, 0, -0.08, 0, 0);
    b.tor(0xb98a44, 0, 1.4, 0, 0.65, 0.03, PI / 2 - 0.08, 18);
    b.tor(0xb98a44, 0, 1.53, -0.02, 0.35, 0.02, PI / 2 - 0.08, 14);
    b.tor(0xd9262b, 0, 1.46, -0.01, 0.5, 0.022, PI / 2 - 0.08, 16);
    b.sph(0xb98a44, 0, 1.7, -0.04, 0.06, 0.05, 0.06, 7, 0);
  } else if (h === 4) {
    b.tor(0xffd34a, 0, 1.4, -0.02, 0.3, 0.05, PI / 2 - 0.1, 14);
    b.rod(0x8a5530, [0, 1.42, -0.03], [0, 1.62, -0.04], 0.03, 0.03, 5, 0);
    b.push(0, 1.92, -0.04);
    paperStar(b, 0.42, 0xff4a3a, 0xffd34a, false);
    b.pop();
  } else if (h === 5) {
    b.dome(0x5fa23c, 0, 1.4, -0.02, 0.4, 0.38, 0.39, 12, 0);
    b.dome(0x76b84a, 0, 1.52, -0.02, 0.32, 0.32, 0.31, 10, 0);
    b.cyl(0xfdfbf0, 0, 1.84, -0.03, 0.13, 0.05, 0.12, 10, 0, 0, 0, 0);
    b.rod(0xff4a4a, [0.03, 1.84, 0], [0.14, 2.14, 0.04], 0.025, 0.025, 6, 0);
    b.rod(0xffffff, [0.14, 2.14, 0.04], [0.26, 2.18, 0.08], 0.025, 0.025, 6, 0);
    for (let i = 0; i < 6; i++) {
      const a = (i / 6) * 6.283;
      b.tri(
        [0xffd34a, 0xff5a8a][i % 2],
        [-0.12, 2.1, -0.06],
        [-0.12 + Math.cos(a) * 0.17, 2.02, -0.06 + Math.sin(a) * 0.17],
        [-0.12 + Math.cos(a + 1.047) * 0.17, 2.02, -0.06 + Math.sin(a + 1.047) * 0.17],
        true,
        0,
      );
    }
    b.rod(0x8a5530, [-0.06, 1.84, -0.04], [-0.12, 2.1, -0.06], 0.012, 0.012, 4, 0);
  } else if (h === 6) {
    b.cyl(0x5a2f1c, 0, 1.5, -0.03, 0.36, 0.26, 0.34, 16, 0, -0.08, 0, 0, true);
    b.cyl(0xfff6ea, 0, 1.65, -0.04, 0.365, 0.1, 0.33, 16, 0, -0.08, 0, 0, true);
    for (let i = 0; i < 9; i++) {
      const a = (i / 9) * 6.283;
      b.sph(
        0xfff6ea,
        Math.cos(a) * 0.345,
        1.56 - (i % 3) * 0.035,
        Math.sin(a) * 0.345 - 0.03,
        0.065,
        0.1,
        0.05,
        7,
        0,
      );
    }
    for (let i = 0; i < 7; i++) {
      const a = i * 2.4;
      b.sph(
        [0xd9262b, 0x2fa45a, 0xffc53a][i % 3],
        Math.cos(a) * 0.22,
        1.71,
        Math.sin(a) * 0.22 - 0.04,
        0.045,
        0.04,
        0.045,
        6,
        0,
      );
    }
    b.cyl(0xffffff, 0, 1.82, -0.05, 0.035, 0.22, 0.035, 7, 0, 0, 0, 0);
    b.sph(0xffb52a, 0, 1.98, -0.05, 0.04, 0.08, 0.04, 7, 0);
  } else if (h === 7) {
    const E = 0x8a879e;
    b.dome(E, 0, 1.36, -0.04, 0.39, 0.36, 0.39, 12, 0);
    for (const s of [-1, 1]) {
      b.sph(0x9c99b2, s * 0.46, 1.48, -0.06, 0.24, 0.27, 0.05, 9, 0, 0, s * 0.15);
      b.sph(0xf3b9c4, s * 0.47, 1.47, -0.02, 0.15, 0.18, 0.03, 8, 0, 0, s * 0.15);
      b.sph(0x17131c, s * 0.15, 1.58, 0.27, 0.04, 0.05, 0.03, 6, 0);
      b.rod(0xfff4e0, [s * 0.13, 1.44, 0.34], [s * 0.17, 1.46, 0.54], 0.035, 0.012, 5, 0);
    }
    b.rod(E, [0, 1.5, 0.32], [0, 1.54, 0.54], 0.1, 0.08, 7, 0);
    b.rod(E, [0, 1.54, 0.54], [0, 1.78, 0.64], 0.08, 0.06, 7, 0);
    b.sph(0xffc83a, 0, 1.64, 0.28, 0.1, 0.14, 0.05, 7, 0);
    b.sph(0xd9262b, 0, 1.66, 0.32, 0.035, 0.035, 0.03, 6, 0);
  } else if (h === 8) {
    b.rod(0x8a5530, [0, 1.42, -0.03], [0, 1.78, -0.03], 0.025, 0.025, 5, 0);
    b.tor(0x3a3550, 0, 1.42, -0.02, 0.3, 0.04, PI / 2 - 0.1, 12);
    const c = [0xe2362f, 0xffd34a, 0x2fa45a, 0x2f7bea];
    for (let i = 0; i < 8; i++) {
      const a = (i / 8) * 6.283,
        a2 = ((i + 1) / 8) * 6.283,
        m = [Math.cos(a) * 0.4, 1.8, Math.sin(a) * 0.4 - 0.03],
        n = [Math.cos(a2) * 0.4, 1.8, Math.sin(a2) * 0.4 - 0.03],
        p = [Math.cos(a) * 0.68, 1.6, Math.sin(a) * 0.68 - 0.03],
        q = [Math.cos(a2) * 0.68, 1.6, Math.sin(a2) * 0.68 - 0.03];
      b.tri(c[i % 4], [0, 1.9, -0.03], n, m, true, 0);
      b.quad(c[i % 4], m, n, q, p, true, 0);
    }
    b.sph(0xffd34a, 0, 1.94, -0.03, 0.05, 0.07, 0.05, 6, 0);
  } else if (h === 9) {
    b.cyl(0xffc42e, 0, 1.45, -0.03, 0.31, 0.16, 0.34, 14, 0, -0.08, 0, 0);
    for (let i = 0; i < 7; i++) {
      const a = (i / 7) * 6.283 + PI / 2;
      b.cyl(0xffd34a, Math.cos(a) * 0.33, 1.62, Math.sin(a) * 0.33 - 0.04, 0.095, 0.24, 0.001, 4, a, 0, 0, 0);
      b.sph(
        [0xff4a6a, 0x59c8ff, 0x7dff9a][i % 3],
        Math.cos(a) * 0.335,
        1.47,
        Math.sin(a) * 0.335 - 0.03,
        0.045,
        0.045,
        0.045,
        6,
        0,
      );
    }
    b.push(0, 1.72, 0.28);
    paperStar(b, 0.24, 0xfff2a8, 0xffb01e, false);
    b.pop();
    b.dome(0xd9262b, 0, 1.46, -0.03, 0.28, 0.22, 0.28, 10, 0);
  }
}
function face(b, e, sk, o = {}) {
  const x = o.dz || 0,
    br = o.brow || HAIR;
  for (const s of [-1, 1]) {
    e.sph(0x1b1322, s * 0.125, 1.2, 0.285 + x, 0.052, 0.078, 0.04, 9, 0);
    e.sph(WHITE, s * 0.125 + 0.018, 1.232, 0.318 + x, 0.018, 0.022, 0.012, 6, 0);
    b.box(
      br,
      s * 0.13,
      1.325,
      0.3 + x,
      0.11,
      o.thick ? 0.04 : 0.026,
      0.03,
      0,
      0,
      s * (o.sad ? -0.35 : o.bold ? 0.2 : -0.12),
      0,
    );
    b.sph(0xff8a80, s * 0.215, 1.105, 0.248 + x, 0.058, 0.036, 0.03, 7, 0);
  }
  if (!o.carrot) b.sph(sk, 0, 1.135, 0.335 + x, 0.04, 0.032, 0.035, 7, 0);
  if (o.beard) return;
  if (o.sad) b.sph(0x6a2430, 0, 1.04, 0.29 + x, 0.05, 0.04, 0.03, 8, 0);
  else {
    b.sph(0x7a2432, 0, 1.055, 0.286 + x, 0.078, 0.042, 0.034, 9, 0);
    b.box(WHITE, 0, 1.08, 0.305 + x, 0.1, 0.022, 0.03, 0, 0, 0, 0);
  }
}
const geos = new Map();
function skin(parts) {
  const P = [],
    N = [],
    C = [],
    I = [],
    W = [];
  for (const [b, k] of parts) {
    for (const v of b.pos) P.push(v);
    for (const v of b.nor) N.push(v);
    for (const v of b.col) C.push(v);
    for (let i = 0; i < b.pos.length / 3; i++) {
      I.push(k, 0, 0, 0);
      W.push(1, 0, 0, 0);
    }
  }
  const g = new THREE.BufferGeometry();
  g.setAttribute("position", new THREE.Float32BufferAttribute(P, 3));
  g.setAttribute("normal", new THREE.Float32BufferAttribute(N, 3));
  g.setAttribute("color", new THREE.Float32BufferAttribute(C, 3));
  g.setAttribute("skinIndex", new THREE.Uint16BufferAttribute(I, 4));
  g.setAttribute("skinWeight", new THREE.Float32BufferAttribute(W, 4));
  return g;
}
const hatOf = (L) => (L.h === -2 ? -1 : L.h >= 0 && L.h < HATS ? L.h : CHARS[L.k % 8].h);
function kidGeo(L) {
  const key = "k" + [L.k, L.c, L.h];
  if (geos.has(key)) return geos.get(key);
  const k = L.k % 8,
    T = TOPS[L.c % 10],
    R = TRIM[L.c % 10],
    sk = CHARS[k].sk,
    h = hatOf(L),
    B = new Build(0),
    H = new Build(0),
    A = [new Build(0), new Build(0)],
    G = [new Build(0), new Build(0)],
    E = new Build(0),
    bw = [1, 0.95, 1.24, 1.04, 1.02, 1.05, 1.2, 1.26][k],
    done = () => {
      const g = skin([
        [B, 0],
        [H, 1],
        [A[0], 2],
        [A[1], 3],
        [G[0], 4],
        [G[1], 5],
        [E, 6],
      ]);
      geos.set(key, g);
      return g;
    };
  // body
  const shirt = k === 3 ? CLOTH : k === 5 ? 0xf2f0ea : k === 6 ? SNOW : T;
  B.sph(shirt, 0, 0.7, k === 7 || k === 2 ? 0.02 : 0, 0.275 * bw, 0.3, 0.225 * bw, 14, 0);
  if (k === 0 || k === 1) {
    B.tor(R, 0, 0.64, 0, 0.262 * bw, 0.036, PI / 2, 16);
    B.tor(R, 0, 0.92, 0.01, 0.19, 0.075, PI / 2 + 0.1, 14);
    B.rod(R, [-0.1, 0.9, 0.2], [-0.16, 0.62, 0.27], 0.06, 0.05, 6, 0);
    B.box(R, -0.165, 0.58, 0.275, 0.1, 0.08, 0.04, 0, -0.1, 0, 0);
  }
  if (k === 2) {
    for (const y of [0.58, 0.7, 0.82])
      B.tor(R, 0, y, 0.02, 0.335 - Math.abs(y - 0.7) * 0.3, 0.026, PI / 2, 16);
    B.tor(T, 0, 0.93, 0.01, 0.2, 0.06, PI / 2, 14);
  }
  if (k === 3) {
    B.tor(T, 0, 0.84, 0.02, 0.24, 0.09, PI / 2 + 0.25, 14);
    B.rod(T, [-0.2, 0.84, 0.12], [0.12, 0.46, 0.24], 0.09, 0.07, 7, 0);
    B.rod(T, [0.2, 0.86, -0.05], [-0.1, 0.5, -0.24], 0.09, 0.06, 7, 0);
    B.tor(0xffd34a, 0, 0.93, 0.04, 0.15, 0.02, PI / 2 + 0.3, 12);
  }
  if (k === 4) {
    B.box(WHITE, 0, 0.72, 0.222, 0.05, 0.2, 0.03, 0, 0, -0.2, 0);
    B.box(WHITE, -0.035, 0.81, 0.222, 0.13, 0.04, 0.03, 0, 0, 0, 0);
    B.box(WHITE, 0.0, 0.74, -0.226, 0.06, 0.24, 0.03, 0, 0, 0.2, 0);
    B.box(WHITE, -0.02, 0.85, -0.222, 0.16, 0.05, 0.03, 0, 0, 0, 0);
    B.tor(R, 0, 0.93, 0.01, 0.17, 0.045, PI / 2, 14);
    for (const s of [-1, 1]) B.rod(R, [s * 0.24, 0.9, 0.06], [s * 0.26, 0.52, 0.06], 0.03, 0.03, 5, 0);
  }
  if (k === 5) {
    B.box(T, -0.13, 0.72, 0.2, 0.14, 0.42, 0.08, 0.3, 0, 0, 0);
    B.box(T, 0.13, 0.72, 0.2, 0.14, 0.42, 0.08, -0.3, 0, 0, 0);
    B.sph(T, 0, 0.71, -0.03, 0.29, 0.29, 0.22, 12, 0);
    for (const z of [0.13, -0.16])
      B.rod(0xe2362f, [-0.19, 0.97, z * 0.4], [-0.24, 0.56, z * 1.7], 0.075, 0.06, 6, 0);
    B.box(WHITE, -0.235, 0.6, 0.22, 0.13, 0.03, 0.04, 0, 0, 0, 0);
  }
  if (k === 6) {
    B.sph(SNOW, 0, 0.44, 0, 0.36, 0.27, 0.34, 14, 0);
    for (const y of [0.62, 0.73, 0.84])
      B.sph(0x2a2230, 0, y, 0.3 - Math.abs(y - 0.7) * 0.2, 0.03, 0.03, 0.02, 6, 0);
    B.tor(T, 0, 0.95, 0.01, 0.21, 0.075, PI / 2 + 0.1, 14);
    B.rod(T, [-0.12, 0.92, 0.2], [-0.18, 0.6, 0.32], 0.06, 0.05, 6, 0);
    B.box(R, -0.185, 0.57, 0.32, 0.11, 0.07, 0.04, 0, -0.1, 0, 0);
  }
  if (k === 7) {
    B.tor(WHITE, 0, 0.46, 0.02, 0.34, 0.055, PI / 2, 16);
    B.box(WHITE, 0, 0.72, 0.285, 0.09, 0.44, 0.04, 0, -0.05, 0, 0);
    B.tor(0x201820, 0, 0.62, 0.02, 0.338, 0.035, PI / 2, 16);
    B.box(0xffd34a, 0, 0.62, 0.365, 0.13, 0.1, 0.04, 0, 0, 0, 0);
    B.sph(0x8a5533, 0.04, 0.74, -0.36, 0.24, 0.28, 0.2, 11, 0);
    B.tor(0xe0a92e, 0.04, 1, -0.36, 0.08, 0.03, PI / 2, 9);
    B.rod(0x6e4027, [-0.22, 0.9, 0.16], [0.12, 0.92, -0.24], 0.025, 0.025, 5, 0);
  }
  // below the waist
  if (k === 1) {
    B.cyl(T, 0, 0.47, 0, 0.37, 0.3, 0.22, 14, 0, 0, 0, 0, true);
    B.cyl(R, 0, 0.335, 0, 0.378, 0.05, 0.365, 14, 0, 0, 0, 0);
  } else if (k === 0) {
    B.cyl(CLOTH, 0, 0.46, 0, 0.27, 0.3, 0.245, 12, 0, 0, 0, 0, true);
    B.cyl(GOLDB, 0, 0.33, 0, 0.276, 0.045, 0.272, 12, 0, 0, 0, 0);
    B.box(GOLDB, 0.05, 0.46, 0.255, 0.05, 0.28, 0.02, 0, 0, 0, 0);
  } else if (k === 3) {
    B.cyl(CLOTH, 0, 0.4, 0, 0.31, 0.42, 0.25, 13, 0, 0, 0, 0, true);
    B.cyl(GOLDB, 0, 0.22, 0, 0.315, 0.05, 0.31, 13, 0, 0, 0, 0);
    for (let i = 0; i < 3; i++)
      B.box(0xeee6d4, 0, 0.4, -0.26 - i * 0.03, 0.2 - i * 0.05, 0.36, 0.03, 0, 0.08, 0, 0);
  } else if (k === 5) {
    B.cyl(0x2f5fa8, 0, 0.44, 0, 0.29, 0.34, 0.25, 13, 0, 0, 0, 0, true);
    for (let i = 0; i < 9; i++) {
      const a = (i / 9) * 6.283;
      B.box(0xdfe8ff, Math.cos(a) * 0.275, 0.44, Math.sin(a) * 0.275, 0.025, 0.33, 0.025, -a, 0, 0, 0);
    }
    for (const y of [0.34, 0.5]) B.tor(0xdfe8ff, 0, y, 0, 0.285 - (y - 0.34) * 0.1, 0.012, PI / 2, 14);
  } else if (k === 2 || k === 4)
    B.cyl(k === 4 ? WHITE : 0x3a4a78, 0, 0.47, 0, 0.27 * bw, 0.24, 0.25 * bw, 12, 0, 0, 0, 0, true);
  else if (k === 7) B.cyl(T, 0, 0.42, 0, 0.31, 0.2, 0.32, 12, 0, 0, 0, 0, true);
  G.forEach((b, i) => {
    const s = i ? 1 : -1,
      x = s * (k === 2 || k === 7 ? 0.15 : 0.125);
    if (k === 6) {
      b.sph(SNOW, x, 0.16, 0.03, 0.15, 0.16, 0.17, 10, 0);
      return;
    }
    b.cap(
      k === 1 ? R : k === 4 ? R : k === 7 ? T : k === 3 ? CLOTH : sk,
      x,
      0.27,
      0,
      k === 2 || k === 7 ? 0.092 : 0.078,
      0.2,
      7,
    );
    b.sph(
      k === 5 || k === 3 ? 0x6a4428 : k === 4 ? 0xffd34a : k === 7 ? 0x201820 : BOOT,
      x,
      0.09,
      0.045,
      0.1,
      0.085,
      0.15,
      9,
      0,
    );
    if (k !== 5 && k !== 3) b.tor(k === 4 ? T : WHITE, x, 0.175, 0.01, 0.085, 0.03, PI / 2, 9);
  });
  // arms
  A.forEach((b, i) => {
    const s = i ? 1 : -1,
      w = 0.24 * (bw > 1.15 ? 1.12 : 1);
    if (k === 6) {
      b.rod(0x6a4428, [s * w, 0.85, 0], [s * 0.36, 0.56, 0.03], 0.035, 0.03, 6, 0);
      b.sph(R, s * 0.375, 0.49, 0.035, 0.1, 0.1, 0.1, 9, 0);
      b.tor(T, s * 0.36, 0.565, 0.03, 0.075, 0.03, PI / 2 - 0.1, 8);
      return;
    }
    const sl = k === 3 ? CLOTH : k === 5 || k === 4 || k === 2 ? T : T;
    b.rod(
      sl,
      [s * w, 0.85, 0],
      k === 4 || k === 5 ? [s * 0.3, 0.7, 0.015] : [s * 0.36, 0.56, 0.03],
      0.098,
      0.088,
      8,
      0,
    );
    b.sph(sl, s * w, 0.85, 0, 0.1, 0.1, 0.1, 8, 0);
    if (k === 4 || k === 5) {
      b.rod(sk, [s * 0.3, 0.7, 0.015], [s * 0.36, 0.56, 0.03], 0.07, 0.065, 7, 0);
      if (k === 5) b.tor(0xffd34a, s * 0.355, 0.55, 0.03, 0.07, 0.014, PI / 2 - 0.1, 8);
      else b.tor(WHITE, s * 0.355, 0.57, 0.03, 0.074, 0.03, PI / 2 - 0.1, 8);
    } else b.tor(k === 7 ? WHITE : R, s * 0.355, 0.565, 0.03, 0.085, 0.032, PI / 2 - 0.1, 8);
    b.sph(
      k === 7 ? 0x201820 : k === 3 || k === 4 || k === 5 ? sk : R,
      s * 0.375,
      0.49,
      0.035,
      0.1,
      0.1,
      0.1,
      9,
      0,
    );
  });
  // head
  H.sph(sk, 0, 1.2, 0, k === 2 ? 0.37 : 0.345, 0.33, 0.325, 16, 0);
  if (k !== 6)
    for (const s of [-1, 1]) H.sph(sk, s * (k === 2 ? 0.37 : 0.345), 1.17, -0.01, 0.06, 0.085, 0.05, 7, 0);
  const nohat = h < 0;
  if (k === 6) {
    H.cyl(0xff8a2a, 0, 1.135, 0.46, 0.05, 0.3, 0.004, 7, 0, PI / 2, 0, 0);
    if (nohat) {
      H.cyl(0x201820, 0, 1.44, -0.02, 0.34, 0.04, 0.34, 16, 0, -0.08, 0, 0);
      H.cyl(0x201820, 0, 1.6, -0.04, 0.22, 0.3, 0.22, 14, 0, -0.08, 0, 0);
      H.cyl(T, 0, 1.49, -0.03, 0.226, 0.06, 0.226, 14, 0, -0.08, 0, 0);
    }
  } else {
    const hc = k === 3 || k === 7 ? GREY : HAIR;
    if (k === 2) {
      H.dome(hc, 0, 1.235, -0.03, 0.385, 0.33, 0.35, 14, 0, -0.28);
      H.sph(hc, 0, 1.19, -0.12, 0.345, 0.28, 0.26, 12, 0);
    } else {
      H.dome(hc, 0, 1.225, -0.035, 0.368, 0.35, 0.355, 14, 0, -0.34);
      H.sph(hc, 0, 1.17, -0.12, 0.335, 0.3, 0.26, 12, 0);
    }
    if (k === 1)
      for (const s of [-1, 1]) {
        H.sph(hc, s * 0.39, 1.08, -0.1, 0.11, 0.13, 0.11, 8, 0);
        H.sph(hc, s * 0.43, 0.93, -0.1, 0.085, 0.11, 0.085, 8, 0);
        H.sph(R, s * 0.37, 1.2, -0.08, 0.075, 0.06, 0.075, 7, 0);
      }
    if (k === 3) {
      H.sph(hc, 0, nohat ? 1.52 : 1.22, nohat ? -0.14 : -0.42, 0.15, 0.13, 0.14, 10, 0);
      for (const s of [-1, 1]) {
        H.tor(0x3a3440, s * 0.13, 1.19, 0.315, 0.092, 0.016, 0, 14);
        H.sph(0xffd34a, s * 0.37, 1.06, 0, 0.035, 0.045, 0.035, 6, 0);
      }
      H.box(0x3a3440, 0, 1.2, 0.335, 0.07, 0.016, 0.016, 0, 0, 0, 0);
      if (nohat) H.sph(WHITE, 0.1, 1.54, -0.02, 0.05, 0.04, 0.05, 6, 0);
    }
    if (k === 4) {
      if (nohat) {
        for (let i = 0; i < 12; i++) {
          const a = i * 2.399,
            r = Math.sqrt(i / 12) * 0.27;
          H.cyl(
            hc,
            Math.cos(a) * r,
            1.52 - r * 0.5,
            Math.sin(a) * r - 0.06,
            0.07,
            0.2,
            0.005,
            5,
            a,
            Math.sin(a) * 0.5,
            -Math.cos(a) * 0.5,
            0,
          );
        }
        H.tor(T, 0, 1.37, -0.02, 0.34, 0.045, PI / 2 - 0.16, 18);
        H.sph(WHITE, 0, 1.415, 0.32, 0.05, 0.04, 0.02, 7, 0);
      }
    }
    if (k === 5) {
      for (const s of [-1, 1]) {
        H.rod(HAIR, [0, 1.09, 0.325], [s * 0.15, 1.075, 0.285], 0.045, 0.03, 7, 0);
        H.rod(HAIR, [s * 0.15, 1.075, 0.285], [s * 0.2, 1.12, 0.25], 0.03, 0.012, 6, 0);
      }
      if (nohat) {
        H.dome(hc, 0.04, 1.36, 0.05, 0.3, 0.2, 0.26, 12, 0, 0.15, -0.12);
        H.box(0xc8342c, 0, 1.33, 0.325, 0.035, 0.04, 0.02, 0, 0, 0, 0);
      }
    }
    if (k === 2) {
      for (const s of [-1, 1]) H.sph(sk, s * 0.2, 1.07, 0.2, 0.12, 0.1, 0.1, 9, 0);
    }
    if (k === 7) {
      H.sph(WHITE, 0, 0.99, 0.17, 0.27, 0.24, 0.16, 12, 0);
      H.sph(WHITE, 0, 0.86, 0.2, 0.17, 0.18, 0.11, 10, 0);
      for (const s of [-1, 1]) {
        H.sph(WHITE, s * 0.09, 1.075, 0.32, 0.1, 0.05, 0.05, 8, 0);
        H.sph(WHITE, s * 0.29, 1.08, 0.06, 0.1, 0.18, 0.12, 8, 0);
      }
      H.sph(0xff9f80, 0, 1.135, 0.35, 0.055, 0.05, 0.05, 7, 0);
    }
    if (k === 0 && (nohat || h === 4 || h === 2))
      for (let i = 0; i < 4; i++) H.sph(HAIR, -0.12 + i * 0.08, 1.5, 0.1, 0.07, 0.07, 0.09, 6, 0);
  }
  face(H, E, sk, {
    brow: k === 3 || k === 7 ? WHITE : HAIR,
    thick: k === 5 || k === 7 || k === 2,
    bold: k === 4,
    beard: k === 7,
    carrot: k === 6,
  });
  if (!nohat) hat(H, h, T, R);
  if (k === 1)
    for (const s of [-1, 1])
      for (const q of [0, 1])
        E.box(
          0x1b1322,
          s * (0.165 + q * 0.018),
          1.245 - q * 0.03,
          0.292,
          0.035,
          0.012,
          0.012,
          0,
          0,
          s * 0.5,
          0,
        );
  return done();
}
// a snowman: decoys that stand around, players who pretend to be one, and players who are out (those get a sad face)
export function snowman(b, L) {
  const R = TRIM[(L.c || 0) % 10],
    T = TOPS[(L.c || 0) % 10],
    h = L.h >= 0 && L.h < HATS ? L.h : 0;
  b.sph(SNOW, 0, 0.4, 0, 0.58, 0.5, 0.56, 16, 0);
  b.sph(SNOW, 0, 0.9, 0, 0.43, 0.36, 0.41, 14, 0);
  for (let i = 0; i < 7; i++) {
    const a = i * 2.4;
    b.sph(
      0xe4ebff,
      Math.cos(a) * 0.42,
      0.18 + ((i * 0.37) % 1) * 0.42,
      Math.sin(a) * 0.4,
      0.15,
      0.12,
      0.15,
      7,
      0,
    );
  }
  b.push(0, 0.16, 0);
  b.sph(SNOW, 0, 1.2, -0.03, 0.4, 0.37, 0.37, 16, 0);
  {
    for (const s of [-1, 1]) b.sph(0x1b1322, s * 0.125, 1.25, 0.31, 0.05, 0.055, 0.035, 8, 0);
    for (let i = 0; i < 5; i++)
      b.sph(
        0x1b1322,
        -0.14 + i * 0.07,
        1.08 - Math.sin((i / 4) * PI) * 0.045,
        0.325,
        0.024,
        0.024,
        0.02,
        5,
        0,
      );
  }
  b.cyl(0xff8a2a, 0, 1.15, 0.48, 0.05, 0.3, 0.004, 7, 0, PI / 2, 0, 0);
  hat(b, h, T, R);
  b.pop();
  b.tor(T, 0, 1.06, 0.02, 0.3, 0.085, PI / 2 + 0.08, 14);
  b.rod(T, [-0.14, 1.02, 0.3], [-0.2, 0.7, 0.42], 0.07, 0.06, 6, 0);
  for (const [y, z] of [
    [0.92, 0.4],
    [0.76, 0.42],
    [0.5, 0.55],
  ])
    b.sph(0x2a2230, 0, y, z, 0.045, 0.045, 0.03, 7, 0);
  for (const s of [-1, 1]) {
    b.rod(0x6a4428, [s * 0.36, 0.92, 0], [s * 0.8, 1.14, 0.06], 0.035, 0.025, 5, 0);
    b.rod(0x6a4428, [s * 0.68, 1.08, 0.04], [s * 0.8, 1, 0.12], 0.02, 0.015, 4, 0);
    b.rod(0x6a4428, [s * 0.72, 1.1, 0.05], [s * 0.76, 1.28, 0.04], 0.02, 0.015, 4, 0);
  }
}
const BALL = new THREE.IcosahedronGeometry(1, 1),
  BALLM = new THREE.MeshLambertMaterial({ color: 0xffffff, emissive: 0x8fa6e8, emissiveIntensity: 0.35 });

export class Kid {
  constructor(look) {
    const bone = (x, y, z) => {
      const b = new THREE.Bone();
      b.position.set(x, y, z);
      return b;
    };
    this.g = new THREE.Group();
    this.g.rotation.order = "YXZ";
    const b = (this.b = {
      body: bone(0, 0.42, 0),
      head: bone(0, 0.53, 0),
      al: bone(-0.24, 0.43, 0),
      ar: bone(0.24, 0.43, 0),
      ll: bone(-0.125, 0.4, 0),
      lr: bone(0.125, 0.4, 0),
      eye: bone(0, 0.25, 0.28),
    });
    b.head.add(b.eye);
    b.body.add(b.head, b.al, b.ar);
    this.root = new THREE.Bone();
    this.root.add(b.body, b.ll, b.lr);
    const skeleton = new THREE.Skeleton([b.body, b.head, b.al, b.ar, b.ll, b.lr, b.eye]),
      m = (this.m = new THREE.SkinnedMesh(kidGeo(look), lit));
    m.castShadow = true;
    m.frustumCulled = false;
    m.add(this.root);
    this.g.add(m);
    m.updateMatrixWorld(true);
    skeleton.calculateInverses();
    m.bind(skeleton, m.matrixWorld);
    this.hand = new THREE.Mesh(BALL, BALLM);
    this.hand.position.set(0.15, -0.42, 0.06);
    this.hand.scale.setScalar(0.12);
    this.hand.visible = false;
    b.ar.add(this.hand);
    this.ph = Math.random() * 6;
    this.t = Math.random() * 9;
    this.thr = 9;
    this.hurt = 9;
    this.hx = this.hz = 0;
    this.blink = 2;
    this.sp = 0;
    this.cr = 0;
    this.dance = 0;
  }
  throwAnim() {
    this.thr = 0;
  }
  hit(dx, dz) {
    this.hurt = 0;
    this.hx = dx;
    this.hz = dz;
  }
  // s: x, y, z, yaw, vx, vz, cr crouch, ch wind-up 0..1, am has a snowball, ready arm up, pose 0 play 1 win 2 lose 3 wave
  // after(bones, t) can bend the bones further, for a bat swing or a kick
  update(dt, s, after) {
    this.t += dt;
    this.thr += dt;
    this.hurt += dt;
    const t = this.t,
      b = this.b,
      g = this.g;
    g.position.set(s.x, s.y || 0, s.z);
    let d = s.yaw - g.rotation.y;
    while (d > PI) d -= 2 * PI;
    while (d < -PI) d += 2 * PI;
    g.rotation.y += d * Math.min(1, dt * 14);
    if (s.snap) g.rotation.y = s.yaw;
    this.sp += (Math.min(1.6, Math.hypot(s.vx || 0, s.vz || 0) / 3.4) - this.sp) * Math.min(1, dt * 12);
    this.cr += ((s.cr || 0) - this.cr) * Math.min(1, dt * 14);
    const v = this.sp,
      cr = this.cr,
      pose = s.pose || 0,
      run = clamp(v * 1.4, 0, 1),
      idle = 1 - run;
    this.ph += dt * (3 + v * 11.5) * (v > 0.06 ? 1 : 0);
    const sn = Math.sin(this.ph),
      cs = Math.cos(this.ph);
    let by = 0.42 + Math.abs(cs) * 0.075 * run + Math.sin(t * 2.6) * 0.012 * idle,
      rx = 0.2 * run,
      ry = 0,
      rz = sn * 0.06 * run,
      hx = 0,
      hy = Math.sin(t * 0.7) * 0.1 * idle,
      hz = Math.sin(t * 1.3) * 0.05 * idle,
      sq = 1,
      jump = 0,
      leg = 1 - 0.36 * cr;
    let lL = sn * 0.95 * run,
      lR = -lL,
      aL = [-lL, 0, -0.12 - 0.18 * run - Math.sin(t * 2.6) * 0.05 * idle],
      aR = [lL, 0, 0.12 + 0.18 * run + Math.sin(t * 2.6) * 0.05 * idle];
    if (s.ready) {
      const u = 0.35 + 0.65 * (s.ch || 0);
      aR = [lerp(aR[0], -1.95 - 0.5 * (s.ch || 0), u), 0, lerp(aR[2], 0.42, u)];
      aL[0] = lerp(aL[0], -0.7, 0.5);
      ry -= 0.3 * u;
      hy += 0.3 * u;
    }
    if (cr > 0.01) {
      by -= 0.15 * cr;
      rx += 0.3 * cr;
      hx -= 0.22 * cr;
      lL += -0.5 * cr * (1 - run * 0.5);
      lR += 0.55 * cr * (1 - run * 0.5);
    }
    if (this.thr < 0.32) {
      const u = this.thr / 0.32,
        k = u < 0.2 ? u / 0.2 : 1 - (u - 0.2) / 0.8;
      aR = [lerp(-2.6, 0.35, Math.min(1, u / 0.32)), 0, 0.1];
      if (u > 0.5) aR[0] = lerp(aR[0], -1.5, (u - 0.5) / 0.5);
      ry += 0.65 * k;
      rx += 0.26 * k;
      hy -= 0.5 * k;
    }
    if (this.hurt < 0.42) {
      const k = 1 - this.hurt / 0.42,
        a = Math.atan2(this.hx, this.hz) - g.rotation.y,
        f = Math.cos(a),
        r = Math.sin(a);
      rx += f * 0.5 * k;
      rz -= r * 0.5 * k;
      hx += f * 0.35 * k;
      aL[2] -= 0.9 * k;
      sq = 1 - 0.12 * k * Math.sin(this.hurt * 30);
    }
    if (pose === 1) {
      const p = t * 7.4,
        u = this.dance;
      jump = Math.abs(Math.sin(p)) * 0.3;
      if (u === 0) {
        aL = [-2.9, 0, -0.35 + Math.sin(p * 2) * 0.2];
        aR = [-2.9, 0, 0.35 - Math.sin(p * 2) * 0.2];
        ry = Math.sin(p) * 0.3;
      } else {
        aL = [-2.4 + Math.sin(p) * 0.6, 0, -0.7];
        aR = [-2.4 - Math.sin(p) * 0.6, 0, 0.7];
        rz = Math.sin(p) * 0.2;
        lL = Math.sin(p) * 0.5;
        lR = -lL;
      }
      hz = Math.sin(p) * 0.12;
    } else if (pose === 2) {
      rx = 0.16;
      hx = 0.34 + Math.sin(t * 2) * 0.05;
      hy = Math.sin(t * 1.1) * 0.22;
      aL = [-0.2, 0, -0.05];
      aR = [-0.2, 0, 0.05];
    } else if (pose === 3) {
      aR = [-2.75, 0, 0.4 + Math.sin(t * 9) * 0.35];
      aL = [-0.25, 0, -0.42];
      hz += Math.sin(t * 2) * 0.08;
    }
    b.body.position.y = by;
    b.body.rotation.set(rx, ry, rz, "YXZ");
    b.body.scale.set(1 / Math.sqrt(sq), sq, 1 / Math.sqrt(sq));
    b.head.rotation.set(hx - rx * 0.6, hy - ry * 0.5, hz - rz * 0.5, "YXZ");
    b.al.rotation.set(...aL);
    b.ar.rotation.set(...aR);
    b.ll.rotation.set(lL, 0, 0);
    b.lr.rotation.set(lR, 0, 0);
    b.ll.scale.y = b.lr.scale.y = leg;
    const lb = 0.4 - (1 - leg) * 0.4;
    b.ll.position.y = lb + Math.max(0, -cs) * 0.05 * run;
    b.lr.position.y = lb + Math.max(0, cs) * 0.05 * run;
    g.position.y += jump;
    g.rotation.x = g.rotation.z = 0;
    this.blink -= dt;
    if (this.blink < 0) this.blink = 1.6 + Math.random() * 3;
    b.eye.scale.y = this.blink < 0.1 ? 0.12 : this.hurt < 0.4 ? 0.3 : 1;
    this.hand.visible = !!s.am && this.thr > 0.24;
    if (after) after(b, g, t);
  }
}
