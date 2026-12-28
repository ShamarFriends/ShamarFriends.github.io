// Writes a simple 16-tooth spur gear as a GLB, used as the placeholder 3D model.
import { writeFileSync } from 'node:fs';

const teeth = 16, outer = 1, root = 0.82, bore = 0.25, half = 0.14;
const outline = [];
for (let i = 0; i < teeth; i++) {
  for (const [f, r] of [[0, root], [0.2, outer], [0.45, outer], [0.65, root]]) {
    const a = ((i + f) / teeth) * Math.PI * 2;
    outline.push({ a, r });
  }
}
const pt = (a, r, y) => [Math.cos(a) * r, y, -Math.sin(a) * r];
const pos = [], nrm = [];
const tri = (a, b, c) => {
  const u = b.map((v, i) => v - a[i]), w = c.map((v, i) => v - a[i]);
  const n = [u[1] * w[2] - u[2] * w[1], u[2] * w[0] - u[0] * w[2], u[0] * w[1] - u[1] * w[0]];
  const len = Math.hypot(...n) || 1;
  for (const p of [a, b, c]) { pos.push(...p); nrm.push(...n.map((v) => v / len)); }
};
const quad = (a, b, c, d) => { tri(a, b, c); tri(a, c, d); };

outline.forEach((p, i) => {
  const q = outline[(i + 1) % outline.length];
  const [o1, o2, b1, b2] = [(y) => pt(p.a, p.r, y), (y) => pt(q.a, q.r, y), (y) => pt(p.a, bore, y), (y) => pt(q.a, bore, y)];
  quad(b1(half), o1(half), o2(half), b2(half));         // top
  quad(b1(-half), b2(-half), o2(-half), o1(-half));     // bottom
  quad(o1(-half), o2(-half), o2(half), o1(half));       // rim
  quad(b1(-half), b1(half), b2(half), b2(-half));       // bore
});

const bin = Buffer.concat([Buffer.from(new Float32Array(pos).buffer), Buffer.from(new Float32Array(nrm).buffer)]);
const size = pos.length * 4, count = pos.length / 3;
const axis = (i) => pos.filter((_, k) => k % 3 === i);
const json = {
  asset: { version: '2.0' }, scene: 0, scenes: [{ nodes: [0] }], nodes: [{ mesh: 0 }],
  meshes: [{ primitives: [{ attributes: { POSITION: 0, NORMAL: 1 }, material: 0 }] }],
  materials: [{ pbrMetallicRoughness: { baseColorFactor: [0.45, 0.55, 0.65, 1], metallicFactor: 0.6, roughnessFactor: 0.45 } }],
  buffers: [{ byteLength: bin.length }],
  bufferViews: [{ buffer: 0, byteOffset: 0, byteLength: size }, { buffer: 0, byteOffset: size, byteLength: size }],
  accessors: [
    { bufferView: 0, componentType: 5126, count, type: 'VEC3', min: [0, 1, 2].map((i) => Math.min(...axis(i))), max: [0, 1, 2].map((i) => Math.max(...axis(i))) },
    { bufferView: 1, componentType: 5126, count, type: 'VEC3' },
  ],
};
let text = Buffer.from(JSON.stringify(json));
text = Buffer.concat([text, Buffer.alloc((4 - (text.length % 4)) % 4, 0x20)]);
const u32 = (...n) => Buffer.from(new Uint32Array(n).buffer);
writeFileSync('public/models/sample-gear.glb', Buffer.concat([
  u32(0x46546c67, 2, 12 + 8 + text.length + 8 + bin.length),
  u32(text.length, 0x4e4f534a), text,
  u32(bin.length, 0x004e4942), bin,
]));
