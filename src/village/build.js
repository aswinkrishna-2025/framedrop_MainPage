// A small modelling kit, shared with Snowball Fight 3D: collect coloured shapes into one mesh.
// Snow settles on every face that points up.
import * as THREE from "three";

const V = THREE.Vector3,
  _p = new V(),
  _q = new THREE.Quaternion(),
  _e = new THREE.Euler(),
  _s = new V(),
  _a = new V(),
  _b = new V(),
  _c = new V(),
  _n = new V();
const prims = new Map();
function prim(key, make) {
  let g = prims.get(key);
  if (!g) {
    const a = make(),
      b = a.index ? a.toNonIndexed() : a;
    g = { p: b.attributes.position.array, n: b.attributes.normal.array };
    prims.set(key, g);
  }
  return g;
}
export const mtx = (x = 0, y = 0, z = 0, rx = 0, ry = 0, rz = 0, sx = 1, sy = sx, sz = sx) =>
  new THREE.Matrix4().compose(
    _p.set(x, y, z),
    _q.setFromEuler(_e.set(rx, ry, rz, "YXZ")),
    _s.set(sx, sy, sz),
  );
const colors = new Map();
export const col = (c) => {
  if (c.isColor) return c;
  let k = colors.get(c);
  if (!k) {
    k = new THREE.Color(c);
    colors.set(c, k);
  }
  return k;
};
export const SNOW = new THREE.Color(0xeef3ff);
let seed = 7;
export const srand = (s) => {
  seed = s;
};
export const rand = () => {
  seed = (seed * 16807) % 2147483647;
  return seed / 2147483647;
};
export const rr = (a, b) => a + rand() * (b - a);

export class Build {
  constructor(snow = 0) {
    this.pos = [];
    this.nor = [];
    this.col = [];
    this.snow = snow;
    this.st = [new THREE.Matrix4()];
    this.jit = 0;
  }
  get m() {
    return this.st[this.st.length - 1];
  }
  push(...a) {
    this.st.push(this.m.clone().multiply(a[0] && a[0].isMatrix4 ? a[0] : mtx(...a)));
    return this;
  }
  pop() {
    this.st.pop();
    return this;
  }
  // one triangle in local space; flat normal unless normals are given
  _tri(a, b, c, k, na, nb, nc, snow) {
    _n.subVectors(b, a).cross(_s.subVectors(c, a)).normalize();
    let r = k.r,
      g = k.g,
      bl = k.b;
    if (this.jit) {
      const j = 1 + (rand() - 0.5) * this.jit;
      r *= j;
      g *= j;
      bl *= j;
    }
    const sn = snow === undefined ? this.snow : snow;
    if (sn > 0) {
      let u = Math.min(1, Math.max(0, (_n.y - 0.42) / 0.3));
      u *= sn;
      r += (SNOW.r - r) * u;
      g += (SNOW.g - g) * u;
      bl += (SNOW.b - bl) * u;
    }
    this.pos.push(a.x, a.y, a.z, b.x, b.y, b.z, c.x, c.y, c.z);
    if (na) this.nor.push(na.x, na.y, na.z, nb.x, nb.y, nb.z, nc.x, nc.y, nc.z);
    else for (let i = 0; i < 3; i++) this.nor.push(_n.x, _n.y, _n.z);
    for (let i = 0; i < 3; i++) this.col.push(r, g, bl);
  }
  add(g, color, m, smooth, snow) {
    const M = this.m.clone().multiply(m),
      N = new THREE.Matrix3().getNormalMatrix(M),
      k = col(color),
      flip = M.determinant() < 0,
      na = new V(),
      nb = new V(),
      nc = new V();
    for (let i = 0; i < g.p.length; i += 9) {
      _a.fromArray(g.p, i).applyMatrix4(M);
      _b.fromArray(g.p, i + 3).applyMatrix4(M);
      _c.fromArray(g.p, i + 6).applyMatrix4(M);
      if (smooth) {
        na.fromArray(g.n, i).applyMatrix3(N).normalize();
        nb.fromArray(g.n, i + 3)
          .applyMatrix3(N)
          .normalize();
        nc.fromArray(g.n, i + 6)
          .applyMatrix3(N)
          .normalize();
      }
      if (flip) this._tri(_a, _c, _b, k, smooth && na, nc, nb, snow);
      else this._tri(_a, _b, _c, k, smooth && na, nb, nc, snow);
    }
    return this;
  }
  box(c, x, y, z, w, h, d, ry = 0, rx = 0, rz = 0, snow) {
    return this.add(
      prim("box", () => new THREE.BoxGeometry()),
      c,
      mtx(x, y, z, rx, ry, rz, w, h, d),
      false,
      snow,
    );
  }
  // cylinder/cone standing on y, r bottom, r2 top
  cyl(c, x, y, z, r, h, r2 = r, n = 8, ry = 0, rx = 0, rz = 0, snow, smooth) {
    const k = r2 / (r || 1e-6);
    return this.add(
      prim("c" + k.toFixed(3) + "," + n, () => new THREE.CylinderGeometry(k, 1, 1, n)),
      c,
      mtx(x, y, z, rx, ry, rz, r, h, r),
      !!smooth,
      snow,
    );
  }
  ico(c, x, y, z, sx, sy = sx, sz = sx, ry = 0, d = 1, snow) {
    return this.add(
      prim("i" + d, () => new THREE.IcosahedronGeometry(1, d)),
      c,
      mtx(x, y, z, 0, ry, 0, sx, sy, sz),
      false,
      snow,
    );
  }
  sph(c, x, y, z, sx, sy = sx, sz = sx, n = 12, snow, rx = 0, rz = 0) {
    return this.add(
      prim("s" + n, () => new THREE.SphereGeometry(1, n, Math.max(5, (n * 0.66) | 0))),
      c,
      mtx(x, y, z, rx, 0, rz, sx, sy, sz),
      true,
      snow,
    );
  }
  dome(c, x, y, z, sx, sy = sx, sz = sx, n = 12, snow, rx = 0, rz = 0) {
    return this.add(
      prim("d" + n, () => new THREE.SphereGeometry(1, n, 6, 0, 6.2832, 0, Math.PI * 0.52)),
      c,
      mtx(x, y, z, rx, 0, rz, sx, sy, sz),
      true,
      snow,
    );
  }
  cap(c, x, y, z, r, len, n = 7, rx = 0, rz = 0, ry = 0) {
    return this.add(
      prim("p" + (len / r).toFixed(2) + "," + n, () => new THREE.CapsuleGeometry(1, len / r, 3, n)),
      c,
      mtx(x, y, z, rx, ry, rz, r),
      true,
      0,
    );
  }
  tor(c, x, y, z, r, t, rx = Math.PI / 2, n = 12, ry = 0, arc = 6.2832) {
    return this.add(
      prim("t" + (t / r).toFixed(2) + n + arc.toFixed(1), () => new THREE.TorusGeometry(1, t / r, 6, n, arc)),
      c,
      mtx(x, y, z, rx, ry, 0, r),
      true,
      0,
    );
  }
  // rod between two points
  rod(c, a, b, r, r2 = r, n = 6, snow) {
    _a.set(...a);
    _b.set(...b);
    const len = _a.distanceTo(_b),
      mid = _a.clone().lerp(_b, 0.5),
      q = new THREE.Quaternion().setFromUnitVectors(new V(0, 1, 0), _b.clone().sub(_a).normalize());
    const k = r2 / r;
    return this.add(
      prim("c" + k.toFixed(3) + "," + n, () => new THREE.CylinderGeometry(k, 1, 1, n)),
      c,
      new THREE.Matrix4().compose(mid, q, new V(r, len, r)),
      false,
      snow,
    );
  }
  tri(c, a, b, d, two, snow) {
    const M = this.m,
      k = col(c),
      A = new V(...a).applyMatrix4(M),
      B = new V(...b).applyMatrix4(M),
      D = new V(...d).applyMatrix4(M);
    this._tri(A, B, D, k, null, null, null, snow);
    if (two) this._tri(A, D, B, k, null, null, null, snow);
    return this;
  }
  quad(c, a, b, d, e, two, snow) {
    this.tri(c, a, b, d, two, snow);
    return this.tri(c, a, d, e, two, snow);
  }
  geometry() {
    const g = new THREE.BufferGeometry();
    g.setAttribute("position", new THREE.Float32BufferAttribute(this.pos, 3));
    g.setAttribute("normal", new THREE.Float32BufferAttribute(this.nor, 3));
    g.setAttribute("color", new THREE.Float32BufferAttribute(this.col, 3));
    return g;
  }
  mesh(mat = lit, cast = true, recv = true) {
    const m = new THREE.Mesh(this.geometry(), mat);
    m.castShadow = cast;
    m.receiveShadow = recv;
    return m;
  }
}
export const lit = new THREE.MeshLambertMaterial({ vertexColors: true });
export const litSide = new THREE.MeshLambertMaterial({ vertexColors: true, side: THREE.DoubleSide });

// a coconut palm crown at the origin: drooping fronds, king coconuts
export function palmCrown(b, len, n, snow = 0.0, greens = [0x2f6b3a, 0x3f7f3c, 0x2a5a3c, 0x568c3a]) {
  for (let j = 0; j < n; j++) {
    const a = j * 2.399 + rr(-0.1, 0.1),
      L = len * rr(0.88, 1.1),
      up = j < n * 0.34 ? 0.62 : j < n * 0.7 ? 0.34 : 0.1,
      fall = rr(0.42, 0.62),
      ca = Math.cos(a),
      sa = Math.sin(a),
      k = greens[j % greens.length],
      S = 6;
    const P = (t, w) => {
      const y = L * (up * Math.sin(t * 2.4) - fall * t * t) - Math.abs(w) * 0.62,
        r = L * t * (1 - 0.1 * t);
      return [ca * r - sa * w, y, sa * r + ca * w];
    };
    const W = (t) => L * (0.05 + 0.17 * Math.sin(Math.min(1, t * 1.06) * Math.PI)) * (1 - 0.35 * t);
    for (let i = 0; i < S; i++) {
      const t0 = i / S,
        t1 = (i + 0.82) / S,
        tip = (i + 1.25) / S;
      for (const s of [-1, 1])
        b.quad(
          k,
          P(t0, 0),
          P(t1, 0),
          P(Math.min(1.08, tip), s * W(t1)),
          P(t0 + 0.06, s * W(t0 + 0.03) * 0.86),
          true,
          i < 4 ? snow : snow * 0.5,
        );
    }
  }
}
// a five-pointed paper star lantern, facing z
export function paperStar(b, r, c1, c2, tail = true) {
  const o = [],
    q = (i) => {
      const a = Math.PI / 2 + (i * Math.PI) / 5,
        k = i % 2 ? r * 0.44 : r;
      return [Math.cos(a) * k, Math.sin(a) * k, 0];
    };
  for (let i = 0; i < 10; i++) o.push(q(i));
  for (let i = 0; i < 10; i++) {
    const a = o[i],
      d = o[(i + 1) % 10],
      c = i % 2 ? c1 : c2;
    b.tri(c, a, d, [0, 0, r * 0.32], false, 0);
    b.tri(c, d, a, [0, 0, -r * 0.32], false, 0);
  }
  if (tail)
    for (const s of [-0.35, 0, 0.35]) b.box(c2, s * r, -r * 1.12, 0, r * 0.07, r * 0.5, 0.01, 0, 0, 0, 0);
}
