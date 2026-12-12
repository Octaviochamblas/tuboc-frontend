/* Lista única de modelos. Para sumar uno: dejar sus archivos en
   src/assets/optimized/modelo-<color>.{avif,webp,jpg,glb} y agregar un elemento
   (sin .glb, la tarjeta no ofrece 3D).
   orientacion: giro para que el .glb quede de pie y de frente.
   medidas: null hasta confirmarlas (no se muestran). Sin precios. */
const fotos = import.meta.glob('../assets/optimized/modelo-*.{avif,webp,jpg}', { eager: true, import: 'default' });
const glbs = import.meta.glob('../assets/optimized/modelo-*.glb', { eager: true, query: '?url', import: 'default' });

const archivos = (base) => ({
  imagen: Object.fromEntries(['avif', 'webp', 'jpg'].map((ext) => [ext, fotos[`../assets/optimized/${base}.${ext}`]])),
  modelo3d: glbs[`../assets/optimized/${base}.glb`],
});

export const modelos = [
  {
    nombre: 'Poc Negra',
    coleccion: 'Colección Carbón',
    color: 'Negro',
    medidas: null,
    ...archivos('modelo-negra'),
    orientacion: '0deg 90deg 0deg', // este .glb viene acostado
    referencial: true,
    enlace: 'https://tuboc.shop/products/poc-negra',
  },
  {
    nombre: 'Poc Verde',
    coleccion: 'Colección Esmeralda',
    color: 'Verde',
    medidas: null,
    ...archivos('modelo-verde'),
    orientacion: '0deg 0deg -25deg', // de frente la U del tubo se ve de canto
    referencial: true,
    enlace: 'https://tuboc.shop/products/poc-verde',
  },
];
