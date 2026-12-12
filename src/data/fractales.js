/* Transiciones del visor 3D: cada src/assets/optimized/fractal-*.mp4 entra al sorteo.
   Solo se descarga el que sale. */
export const fractales = Object.values(
  import.meta.glob('../assets/optimized/fractal-*.mp4', { eager: true, import: 'default' }),
);

let ultimo = -1;

/* Uno al azar, nunca el mismo dos veces seguidas. */
export function siguienteFractal() {
  const primera = ultimo < 0;
  let i = Math.floor(Math.random() * (fractales.length - (primera ? 0 : 1)));
  if (!primera && i >= ultimo) i += 1;
  ultimo = i;
  return fractales[i];
}
