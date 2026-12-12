// Fotos reales del BOC para la portada. Los originales están en fotos-boc/ (fuera de git:
// el repositorio es público); aquí se recortan a 4:5 y se convierten, sin metadatos.
// Uso: node scripts/fotos-boc.cjs
/* global require */
const sharp = require('sharp');

const destino = 'src/assets/optimized/boc-foto-';
// original, nombre en la web, fila donde empieza el recorte, ancho final
const fotos = [
  ['17-dos-modelos-d', 'juntas', 200, 900],
  ['24-carbono-en-mano-b', 'mano-carbono', 300, 700],
  ['23-esmeralda-en-mano', 'mano-esmeralda', 320, 700],
  ['25-estuche-abierto-a', 'estuche-abierto', 250, 900],
  ['13-carbono-estuche-frente', 'estuche-carbono', 250, 600],
  ['31-esmeralda-estuche-b', 'estuche-esmeralda', 280, 600],
  ['05-carbono-acostada-boca', 'detalle-boca', 300, 700],
  ['18-dos-modelos-acostadas', 'detalle-base', 280, 700],
  ['30-esmeralda-acostada-estuche', 'detalle-esmeralda', 250, 700],
  ['02-carbono-frente', 'detalle-frente', 80, 700],
];

Promise.all(fotos.map(async ([origen, nombre, arriba, ancho]) => {
  const base = sharp(`fotos-boc/${origen}.jpg`)
    .extract({ left: 0, top: arriba, width: 1333, height: 1666 })
    .resize(ancho);
  const r = await Promise.all([
    base.clone().webp({ quality: 80 }).toFile(`${destino}${nombre}.webp`),
    base.clone().avif({ quality: 55 }).toFile(`${destino}${nombre}.avif`),
  ]);
  return r[1].size;
})).then((pesos) => console.log(pesos.length, 'fotos,', Math.round(pesos.reduce((s, p) => s + p, 0) / 1024), 'KB en AVIF'));

// Imagen al compartir el enlace: la foto entera al alto, y su fondo estirado a los lados.
sharp('fotos-boc/15-dos-modelos-b.jpg')
  .extract({ left: 0, top: 240, width: 1333, height: 1700 })
  .resize({ height: 630 })
  .toBuffer({ resolveWithObject: true })
  .then(({ data, info }) => sharp(data)
    .extend({ left: Math.floor((1200 - info.width) / 2), right: Math.ceil((1200 - info.width) / 2), extendWith: 'copy' })
    .jpeg({ quality: 84 })
    .toFile('public/og-boc.jpg'));
