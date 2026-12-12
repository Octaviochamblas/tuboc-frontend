// Ajusta el vidrio del .glb verde para el visor web. Del vidrio central solo se
// dibuja la pared de atrás: el tubo (opaco) queda negro y el verde limón detrás.
// Para regenerar el modelo:
//   npx @gltf-transform/cli optimize <editor-de-video>/public/tecnico/pipa_2.glb src/assets/optimized/modelo-verde.glb --compress quantize --texture-compress false --palette false --join false --flatten false --instance false --simplify false
//   node scripts/vidrio-verde.cjs src/assets/optimized/modelo-verde.glb
/* global require, process, Buffer */
const fs = require('fs');
const f = process.argv[2];
const b = fs.readFileSync(f);
const n = b.readUInt32LE(12);
const j = JSON.parse(b.slice(20, 20 + n).toString());
const resto = Buffer.from(b.slice(20 + n)); // cabecera BIN (8 bytes) + datos
const bin = resto.subarray(8);

const nodo = j.nodes.find((x) => x.name === 'POC_04_Camisa_Vidrio_Central');
const prims = j.meshes[nodo.mesh].primitives;
for (const p of prims) {
  const a = j.accessors[p.indices];
  const v = j.bufferViews[a.bufferView];
  const size = { 5121: 1, 5123: 2, 5125: 4 }[a.componentType];
  const base = (v.byteOffset || 0) + (a.byteOffset || 0);
  // La camisa es un tubo con grosor: dejar solo la pared exterior.
  const pa = j.accessors[p.attributes.POSITION];
  const pv = j.bufferViews[pa.bufferView];
  const tipo = { 5120: ['readInt8', 1], 5121: ['readUInt8', 1], 5122: ['readInt16LE', 2], 5123: ['readUInt16LE', 2], 5126: ['readFloatLE', 4] }[pa.componentType];
  const paso = pv.byteStride || 3 * tipo[1];
  const ini = (pv.byteOffset || 0) + (pa.byteOffset || 0);
  const pos = Array.from({ length: pa.count }, (_, q) => [0, 1, 2].map((e) => bin[tipo[0]](ini + q * paso + e * tipo[1])));
  const lim = [0, 1, 2].map((e) => [Math.min(...pos.map((q) => q[e])), Math.max(...pos.map((q) => q[e]))]);
  const ancho = lim.map(([m, M]) => M - m);
  // el eje del cilindro es el que no comparte diámetro con los otros dos
  const eje = [0, 1, 2].sort((x, y) => {
    const dif = (e) => Math.abs(ancho[(e + 1) % 3] - ancho[(e + 2) % 3]);
    return dif(x) - dif(y);
  })[0];
  const radio = (q) => Math.hypot(...[0, 1, 2].filter((e) => e !== eje).map((e) => q[e] - (lim[e][0] + lim[e][1]) / 2));
  const rMax = Math.max(...pos.map(radio));
  const leer = (o) => bin.readUIntLE(o, size);
  let quedan = 0;
  for (let t = 0; t + 2 < a.count; t += 3) {
    const o = [0, 1, 2].map((d) => base + (t + d) * size);
    if (o.every((x) => radio(pos[leer(x)]) > 0.985 * rMax)) { quedan++; continue; }
    const primero = leer(o[0]);
    bin.writeUIntLE(primero, o[1], size);
    bin.writeUIntLE(primero, o[2], size);
  }
  console.log('eje', eje, 'triangulos', a.count / 3, 'quedan', quedan);
  // invertir el orden de cada triángulo: intercambiar el 2º y 3er índice
  for (let t = 0; t + 2 < a.count; t += 3) {
    const i = base + (t + 1) * size;
    const k = base + (t + 2) * size;
    const tmp = Buffer.from(bin.subarray(i, i + size));
    bin.copy(bin, i, k, k + size);
    tmp.copy(bin, k);
  }
  // material propio: los bulbos comparten el original y no deben cambiar
  const m = JSON.parse(JSON.stringify(j.materials[p.material]));
  m.name = 'Camisa verde limon';
  delete m.doubleSided;
  delete m.extensions.KHR_materials_transmission;
  m.pbrMetallicRoughness.baseColorFactor = [0.05, 0.2, 0.005, 0.85];
  m.emissiveFactor = [0.1, 0.42, 0.01];
  p.material = j.materials.push(m) - 1;
}
// pared divisoria y bulbos: sin transmisión, que sobre fondo transparente se apaga
for (const m of j.materials) {
  if (!/Vidrio verde|Pared divisoria verde/.test(m.name)) continue;
  delete m.extensions.KHR_materials_transmission;
  m.emissiveFactor = [0.015, 0.06, 0.01];
}
let s = Buffer.from(JSON.stringify(j));
s = Buffer.concat([s, Buffer.alloc((4 - (s.length % 4)) % 4, 0x20)]);
const h = Buffer.from(b.slice(0, 20));
h.writeUInt32LE(20 + s.length + resto.length, 8);
h.writeUInt32LE(s.length, 12);
fs.writeFileSync(f, Buffer.concat([h, s, resto]));
console.log('primitivas', prims.length);
