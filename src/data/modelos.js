/* Lista única de modelos. Para sumar uno: dejar sus fotos en
   src/assets/optimized/modelo-<color>.{avif,webp,jpg} y agregar un elemento.
   medidas: null hasta confirmarlas (no se muestran). Sin precios. */
const fotos = import.meta.glob('../assets/optimized/modelo-*', { eager: true, import: 'default' });

const imagen = (base) =>
  Object.fromEntries(['avif', 'webp', 'jpg'].map((ext) => [ext, fotos[`../assets/optimized/${base}.${ext}`]]));

export const modelos = [
  {
    nombre: 'Poc Negra',
    coleccion: 'Colección Carbón',
    color: 'Negro',
    medidas: null,
    imagen: imagen('modelo-negra'),
    referencial: true,
    enlace: 'https://tuboc.shop/products/poc-negra',
  },
  {
    nombre: 'Poc Verde',
    coleccion: 'Colección Esmeralda',
    color: 'Verde',
    medidas: null,
    imagen: imagen('modelo-verde'),
    referencial: true,
    enlace: 'https://tuboc.shop/products/poc-verde',
  },
];
