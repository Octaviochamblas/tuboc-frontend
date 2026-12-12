/* Lista única de modelos. Para sumar uno: dejar sus archivos en
   src/assets/optimized/modelo-<color>.{avif,webp,jpg,glb} y agregar un elemento
   (sin .glb, la tarjeta no ofrece 3D).
   orientacion: giro para que el .glb quede de frente. El .glb va parado sobre el
   eje Y, desde y=0 y en mm (las cotas del visor cuentan con eso).
   medidas: las del diseño (mm), se dibujan sobre el 3D. Sin precios. */
const fotos = import.meta.glob('../assets/optimized/modelo-*.{avif,webp,jpg}', { eager: true, import: 'default' });
const glbs = import.meta.glob('../assets/optimized/modelo-*.glb', { eager: true, query: '?url', import: 'default' });

const archivos = (base) => ({
  imagen: Object.fromEntries(['avif', 'webp', 'jpg'].map((ext) => [ext, fotos[`../assets/optimized/${base}.${ext}`]])),
  modelo3d: glbs[`../assets/optimized/${base}.glb`],
});

export const modelos = [
  {
    nombre: 'BOC edición Carbono',
    color: 'Negro',
    medidas: { largo: 130, diametro: 38 },
    ...archivos('modelo-negra'),
    orientacion: '0deg 0deg 0deg',
    referencial: true,
  },
  {
    nombre: 'BOC Esmeralda',
    color: 'Verde',
    medidas: { largo: 100, diametro: 32 },
    ...archivos('modelo-verde'),
    orientacion: '0deg 0deg -25deg', // de frente la U del tubo se ve de canto
    referencial: true,
  },
];
