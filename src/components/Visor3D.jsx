import { useEffect, useRef, useState } from 'react';
import { useReducedMotion } from 'framer-motion';
import fractalMp4 from '../assets/optimized/transicion-fractal.mp4';
import './Visor3D.css';

/* Pipa giratoria. El túnel fractal cubre la carga y reaparece al moverla. */
export default function Visor3D({ src, alt }) {
  const ref = useRef(null);
  const reduceMotion = useReducedMotion();
  const [estado, setEstado] = useState('cargando'); // cargando | listo | error
  const [moviendo, setMoviendo] = useState(false);

  useEffect(() => {
    const visor = ref.current;
    const inicio = performance.now();
    const minimo = reduceMotion ? 0 : 1200; // que la transición alcance a verse
    let espera;
    let reposo;
    const listo = () => {
      espera = setTimeout(() => setEstado('listo'), Math.max(0, minimo - (performance.now() - inicio)));
    };
    const fallo = () => setEstado('error');
    const mover = (e) => {
      if (e.detail.source !== 'user-interaction') return;
      setMoviendo(true);
      clearTimeout(reposo);
      reposo = setTimeout(() => setMoviendo(false), 600);
    };

    visor.addEventListener('load', listo);
    visor.addEventListener('error', fallo);
    visor.addEventListener('camera-change', mover);
    import('@google/model-viewer').catch(fallo); // se descarga solo al pedir el 3D

    return () => {
      visor.removeEventListener('load', listo);
      visor.removeEventListener('error', fallo);
      visor.removeEventListener('camera-change', mover);
      clearTimeout(espera);
      clearTimeout(reposo);
    };
  }, [src, reduceMotion]);

  return (
    <div className={`visor visor--${estado}${moviendo ? ' visor--moviendo' : ''}`} data-lenis-prevent>
      {!reduceMotion && (
        <video className="visor-fractal" src={fractalMp4} autoPlay muted loop playsInline aria-hidden="true" />
      )}
      {/* El .glb viene acostado sobre el eje Z: orientation lo para de frente. */}
      <model-viewer
        ref={ref}
        class="visor-modelo"
        src={src}
        alt={alt}
        camera-controls=""
        orientation="0deg 90deg 0deg"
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
