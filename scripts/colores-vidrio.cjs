// Colores del vidrio de los .glb web, sacados de las fotos de las pipas reales.
// Fija valores absolutos (se puede correr las veces que sea). Si se regenera un .glb,
// volver a correrlo (el verde, después de vidrio-verde.cjs):
//   node scripts/colores-vidrio.cjs src/assets/optimized/modelo-verde.glb src/assets/optimized/poc-95.glb
/* global require, process, Buffer */
const fs = require('fs');

// material -> color base (lineal, con opacidad) y, si el vidrio brilla por sí solo, emisivo
const COLORES = {
  'Verde teal oscuro': { base: [0.001, 0.07, 0.048, 1], rugosidad: 0.04 },
  'Cuenco quemador verde teal': { base: [0.001, 0.05, 0.035, 1], rugosidad: 0.04 },
  'Bordes teal casi negro': { base: [0.001, 0.016, 0.012, 1] },
  'Vidrio verde oliva': { base: [0.01, 0.2, 0.14, 0.7], emisivo: [0.002, 0.05, 0.036] },
  'Camisa verde limon': { base: [0.05, 0.25, 0.002, 0.85], emisivo: [0.12, 0.46, 0.002] },
  'Pared divisoria verde oliva': { base: [0.08, 0.3, 0.004, 0.6], emisivo: [0.035, 0.13, 0.001] },
  'Azul cobalto': { base: [0.003, 0.008, 0.34, 1], rugosidad: 0.04 },
  'Cuenco quemador': { base: [0.002, 0.006, 0.26, 1], rugosidad: 0.04 },
  'Bordes azul oscuro': { base: [0.002, 0.004, 0.09, 1] },
  'Azul superior translúcido': { base: [0.004, 0.012, 0.4, 0.76] },
  'Vidrio central': { base: [0.1, 0.26, 0.85, 0.55], emisivo: [0.02, 0.07, 0.3] },
  'Tubo percolador': { base: [0.01, 0.025, 0.18, 0.92] },
};

for (const archivo of process.argv.slice(2)) {
  const b = fs.readFileSync(archivo);
  const largo = b.readUInt32LE(12);
  const json = JSON.parse(b.subarray(20, 20 + largo).toString());
  const resto = b.subarray(20 + largo); // bloque binario, intacto
  let cambiados = 0;
  for (const material of json.materials) {
    const color = COLORES[material.name];
    if (!color) continue;
    material.pbrMetallicRoughness.baseColorFactor = color.base;
    if (color.rugosidad) material.pbrMetallicRoughness.roughnessFactor = color.rugosidad;
    material.alphaMode = color.base[3] < 1 ? 'BLEND' : 'OPAQUE';
    if (color.emisivo) material.emissiveFactor = color.emisivo;
    delete material.extensions?.KHR_materials_transmission; // sobre fondo transparente se apaga
    cambiados++;
  }
  let texto = Buffer.from(JSON.stringify(json));
  texto = Buffer.concat([texto, Buffer.alloc((4 - (texto.length % 4)) % 4, 0x20)]);
  const cabecera = Buffer.from(b.subarray(0, 20));
  cabecera.writeUInt32LE(20 + texto.length + resto.length, 8);
  cabecera.writeUInt32LE(texto.length, 12);
  fs.writeFileSync(archivo, Buffer.concat([cabecera, texto, resto]));
  console.log(archivo, 'materiales cambiados:', cambiados);
}
