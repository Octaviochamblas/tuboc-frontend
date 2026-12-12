/* Línea de tiempo de la transformación POC → BOC: todo sale del scroll (0 a 1),
   así que al subir se devuelve sola. */
const tramo = (p, desde, hasta) => {
  const t = Math.min(1, Math.max(0, (p - desde) / (hasta - desde)));
  return t * t * (3 - 2 * t);
};

export function estadoEn(p) {
  return {
    separar: tramo(p, 0.15, 0.4) * (1 - tramo(p, 0.6, 0.8)),
    cambio: tramo(p, 0.4, 0.6),
    boca: tramo(p, 0.8, 0.88), // la cámara mira dentro y la parte superior se trasluce
    hielo: tramo(p, 0.85, 0.98),
  };
}

/* Qué texto va: 0 la POC, 1 el cambio, 2 el BOC; -1 ninguno. */
export function textoEn(p) {
  if (p < 0.15) return 0;
  if (p < 0.4) return -1;
  return p < 0.8 ? 1 : 2;
}
