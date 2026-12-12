/* Escena de la portada: los cuadros de la transición, renderizados en Blender sin
   fondo (el color lo pone la página). El scroll elige cuál se ve. Se importa solo
   desde BocTransformacion (carga diferida). Para rehacerlos:
   scripts/cuadros-transicion.cjs */
const archivos = import.meta.glob('../assets/optimized/transicion/*.webp', { eager: true, query: '?url', import: 'default' });
const cuadros = Object.keys(archivos).sort().map((ruta) => archivos[ruta]);

const cargar = (src) => new Promise((ok, error) => {
  const imagen = new Image();
  imagen.onload = () => ok(imagen);
  imagen.onerror = error;
  imagen.src = src;
});

export async function crearEscena(canvas) {
  const ctx = canvas.getContext('2d');
  const imagenes = [await cargar(cuadros[0])]; // sin el primero queda la foto fija
  let progreso = 0;
  const indice = () => Math.round(progreso * (cuadros.length - 1));

  const dibujar = () => {
    // mientras carga, el cuadro más cercano que ya esté
    const i = indice();
    let imagen;
    for (let d = 0; !imagen && d < cuadros.length; d++) imagen = imagenes[i - d] || imagenes[i + d];
    // a la altura del escenario; a los lados sobra transparencia
    const ancho = (canvas.height * imagen.width) / imagen.height;
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    ctx.drawImage(imagen, (canvas.width - ancho) / 2, 0, ancho, canvas.height);
  };

  cuadros.slice(1).forEach((src, k) => {
    cargar(src).then((imagen) => {
      imagenes[k + 1] = imagen;
      if (indice() === k + 1) dibujar();
    }, () => {}); // si uno falla se ve el vecino
  });

  const medir = new ResizeObserver(() => {
    const { clientWidth, clientHeight } = canvas;
    if (!clientWidth || !clientHeight) return;
    const densidad = Math.min(devicePixelRatio, 2);
    canvas.width = clientWidth * densidad;
    canvas.height = clientHeight * densidad;
    dibujar();
  });
  medir.observe(canvas);

  return {
    poner(p) {
      progreso = p;
      dibujar();
    },
    liberar() {
      medir.disconnect();
    },
  };
}
