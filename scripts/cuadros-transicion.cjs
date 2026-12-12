// Cuadros del scroll de la portada: PNG de Blender sin fondo -> WebP con transparencia.
// 1. En editor-de-video:
//    blender --background <pipa_poc_95mm_logo.blend> --python herramientas/blender/transicion-boc.py -- \
//        public/tecnico/pipa_2.glb out/boc-transicion/blender-web web
// 2. Aquí: node scripts/cuadros-transicion.cjs <editor-de-video>/out/boc-transicion/blender-web/cuadros
/* global require, process */
const fs = require('fs');
const path = require('path');
const sharp = require('sharp');

const origen = process.argv[2];
const destino = 'src/assets/optimized/transicion';
fs.mkdirSync(destino, { recursive: true });

const pngs = fs.readdirSync(origen).filter((n) => n.endsWith('.png')).sort();
Promise.all(
  pngs.map((n) => sharp(path.join(origen, n))
    .webp({ quality: 78, alphaQuality: 80 })
    .toFile(path.join(destino, n.replace('.png', '.webp')))),
).then((r) => console.log(r.length, 'cuadros,', Math.round(r.reduce((s, x) => s + x.size, 0) / 1024), 'KB'));
