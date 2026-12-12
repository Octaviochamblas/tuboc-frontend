import { useEffect, useRef, useState } from 'react';
import { useReducedMotion } from 'framer-motion';
import { siguienteFractal } from '../data/fractales';
import './Visor3D.css';

const CADA = 3000; // ms entre un fondo y el siguiente mientras se presiona
const FUNDIDO = 1300; // ms; algo más que la transición del CSS

/* Pipa giratoria. En reposo el fondo parpadea cada 3 s (ver el CSS), cada vez
   con otra animación; mientras se presiona el visor (un dedo o más, o el clic
   sostenido) queda visible y van rotando. Hasta que carga se ve la foto. */
export default function Visor3D({ src, alt, orientacion }) {
  const ref = useRef(null);
  const reduceMotion = useReducedMotion();
  const [listo, setListo] = useState(false);
  // Con mouse la rueda desplaza la página en vez de acercar la pipa.
  const [conMouse] = useState(() => matchMedia('(pointer: fine)').matches);
  const [tocando, setTocando] = useState(false);
  const dedos = useRef(new Set());
  const soltarMouse = useRef(null);
  // Dos videos apilados: se ve el activo y el otro espera con el siguiente ya cargado.
  const [capas, setCapas] = useState(() => Array(2).fill(siguienteFractal()));
  const [activa, setActiva] = useState(0);
  const cambiar = () => setActiva((a) => 1 - a);

  useEffect(() => {
    const t = setTimeout(() => {
      const nuevo = siguienteFractal();
      setCapas((c) => c.map((video, i) => (i === activa ? video : nuevo)));
    }, FUNDIDO);
    return () => clearTimeout(t);
  }, [activa]);

  useEffect(() => {
    if (!tocando) return undefined;
    const t = setInterval(cambiar, CADA);
    return () => clearInterval(t);
  }, [tocando]);

  // Touch events y no pointer events: si el dedo desplaza la página, el navegador
  // cancela el puntero aunque el dedo siga apoyado.
  const tocar = (e) => {
    if (!dedos.current.size) cambiar(); // el segundo dedo (zoom) no cambia
    for (const t of e.changedTouches) dedos.current.add(t.identifier);
    setTocando(true);
  };
  const levantar = (e) => {
    for (const t of e.changedTouches) dedos.current.delete(t.identifier);
    if (!dedos.current.size) setTocando(false);
  };
  // Mouse: se suelta en cualquier parte de la ventana.
  const presionar = (e) => {
    if (e.pointerType === 'touch' || e.button !== 0) return;
    soltarMouse.current?.();
    const soltar = () => {
      ['pointerup', 'pointercancel', 'blur'].forEach((n) => window.removeEventListener(n, soltar));
      setTocando(false);
    };
    ['pointerup', 'pointercancel', 'blur'].forEach((n) => window.addEventListener(n, soltar));
    soltarMouse.current = soltar;
    cambiar();
    setTocando(true);
  };
  useEffect(() => () => soltarMouse.current?.(), []);

  useEffect(() => {
    const visor = ref.current;
    const cargado = () => setListo(true);

    visor.addEventListener('load', cargado);
    import('@google/model-viewer').catch(() => {}); // si falla queda la foto

    return () => visor.removeEventListener('load', cargado);
  }, [src]);

  return (
    <div
      className={`visor${listo ? ' visor--listo' : ''}${tocando ? ' visor--tocando' : ''}`}
      onTouchStart={tocar}
      onTouchEnd={levantar}
      onTouchCancel={levantar}
      onPointerDown={presionar}
      onContextMenu={(e) => e.preventDefault()}
    >
      {!reduceMotion && (
        <div className="visor-fondo" aria-hidden="true" onAnimationIteration={cambiar}>
          {capas.map((video, i) => (
            <video key={i} className={`visor-fractal${i === activa ? ' activa' : ''}`} src={video} autoPlay muted loop playsInline />
          ))}
        </div>
      )}
      <model-viewer
        ref={ref}
        class="visor-modelo"
        src={src}
        alt={alt}
        camera-controls=""
        disable-zoom={conMouse ? '' : undefined}
        orientation={orientacion}
        camera-orbit="0deg 85deg 160%"
        max-camera-orbit="Infinity 157.5deg 200%"
        exposure="1.1"
      />
    </div>
  );
}
