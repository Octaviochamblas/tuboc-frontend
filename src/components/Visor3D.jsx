import { useEffect, useRef, useState } from 'react';
import { useReducedMotion } from 'framer-motion';
import './Visor3D.css';

/* Pipa giratoria. El loop de fondo se ve solo mientras se presiona el visor
   (un dedo o más, o el clic sostenido); en reposo el fondo es neutro. */
export default function Visor3D({ src, alt, fractal, orientacion }) {
  const ref = useRef(null);
  const reduceMotion = useReducedMotion();
  const [estado, setEstado] = useState('cargando'); // cargando | listo | error
  const [tocando, setTocando] = useState(false);
  const dedos = useRef(new Set());
  const soltarMouse = useRef(null);

  // Touch events y no pointer events: si el dedo desplaza la página, el navegador
  // cancela el puntero aunque el dedo siga apoyado.
  const tocar = (e) => {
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
    setTocando(true);
  };
  useEffect(() => () => soltarMouse.current?.(), []);

  useEffect(() => {
    const visor = ref.current;
    const listo = () => setEstado('listo');
    const fallo = () => setEstado('error');

    visor.addEventListener('load', listo);
    visor.addEventListener('error', fallo);
    import('@google/model-viewer').catch(fallo); // se descarga solo al pedir el 3D

    return () => {
      visor.removeEventListener('load', listo);
      visor.removeEventListener('error', fallo);
    };
  }, [src]);

  return (
    <div
      className={`visor visor--${estado}${tocando ? ' visor--tocando' : ''}`}
      data-lenis-prevent
      onTouchStart={tocar}
      onTouchEnd={levantar}
      onTouchCancel={levantar}
      onPointerDown={presionar}
      onContextMenu={(e) => e.preventDefault()}
    >
      {!reduceMotion && (
        <video className="visor-fractal" src={fractal} autoPlay muted loop playsInline aria-hidden="true" />
      )}
      <model-viewer
        ref={ref}
        class="visor-modelo"
        src={src}
        alt={alt}
        camera-controls=""
        orientation={orientacion}
        camera-orbit="0deg 85deg 160%"
        max-camera-orbit="Infinity 157.5deg 200%"
        exposure="1.1"
      />
      {estado !== 'listo' && (
        <span className="visor-aviso" role="status">
          {estado === 'error' ? 'No se pudo cargar el 3D.' : 'Cargando 3D…'}
        </span>
      )}
    </div>
  );
}
