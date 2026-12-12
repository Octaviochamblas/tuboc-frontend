/* Fondos del visor 3D: cada src/assets/optimized/fractal-*.mp4 entra al sorteo.
   Se descargan a medida que salen. */
export const fractales = Object.values(
  import.meta.glob('../assets/optimized/fractal-*.mp4', { eager: true, import: 'default' }),
);

let bolsa = [];
let ultimo;

/* Al azar, sin repetir hasta que hayan salido los demás. */
export function siguienteFractal() {
  if (!bolsa.length) bolsa = fractales.filter((f) => f !== ultimo);
  [ultimo] = bolsa.splice(Math.floor(Math.random() * bolsa.length), 1);
  return ultimo;
}
