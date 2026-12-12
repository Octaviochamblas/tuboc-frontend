import { useEffect, useRef, useState } from 'react';
import { useMotionValueEvent, useReducedMotion, useScroll } from 'framer-motion';
import { ShoppingBag } from 'lucide-react';
import { reservar, GARANTIAS } from '../data/avisame';
import avif from '../assets/optimized/modelo-verde.avif';
import webp from '../assets/optimized/modelo-verde.webp';
import jpg from '../assets/optimized/modelo-verde.jpg';
import { estadoEn, textoEn } from './bocProgreso';
import './BocTransformacion.css';

function Reservar() {
  return (
    <a href={reservar()} target="_blank" rel="noreferrer" className="boc-reservar">
      <ShoppingBag size={18} aria-hidden="true" /> Reservar mi BOC
    </a>
  );
}

/* El fondo de la página pasa de azul a verde junto con la pipa. */
function teñir(verde) {
  document.documentElement.style.setProperty('--verde', `${Math.round(verde * 100)}%`);
}

/* Portada: al bajar, la POC se abre y queda convertida en BOC. Con "reducir
   movimiento" o sin WebGL queda una foto fija con el mismo mensaje. */
export default function BocTransformacion() {
  const seccion = useRef(null);
  const canvas = useRef(null);
  const reduceMotion = useReducedMotion();
  const [estado, setEstado] = useState('cargando'); // cargando | listo | error
  const [texto, setTexto] = useState(0);
  const escena = useRef(null);
  const fija = reduceMotion || estado === 'error';
  const { scrollYProgress } = useScroll({ target: seccion, offset: ['start start', 'end end'] });

  useMotionValueEvent(scrollYProgress, 'change', (p) => {
    setTexto(textoEn(p));
    teñir(estadoEn(p).cambio);
    escena.current?.poner(p);
  });

  // Al cargar (o recargar a media página) y con la foto fija, que ya muestra la verde.
  useEffect(() => {
    teñir(fija ? 1 : estadoEn(scrollYProgress.get()).cambio);
    return () => teñir(0);
  }, [fija, scrollYProgress]);

  useEffect(() => {
    if (reduceMotion) return undefined;
    let cancelado = false;
    import('./bocEscena')
      .then(({ crearEscena }) => crearEscena(canvas.current))
      .then((nueva) => {
        if (cancelado) return nueva.liberar();
        escena.current = nueva;
        nueva.poner(scrollYProgress.get());
        setTexto(textoEn(scrollYProgress.get()));
        return setEstado('listo');
      })
      .catch(() => !cancelado && setEstado('error'));
    return () => {
      cancelado = true;
      escena.current?.liberar();
      escena.current = null;
    };
  }, [reduceMotion, scrollYProgress]);

  if (fija) {
    return (
      <section className="boc boc--fija" id="boc" aria-labelledby="boc-title">
        <span className="boc-kicker">Preventa abierta</span>
        <h1 id="boc-title">¿Conoces el nuevo modelo de pipa BOC?</h1>
        <p>La pipa de bolsillo a la que le pones hielo.</p>
        <picture>
          <source srcSet={avif} type="image/avif" />
          <source srcSet={webp} type="image/webp" />
          <img src={jpg} alt="BOC Esmeralda, bong portátil con la boca superior abierta. Imagen referencial" />
        </picture>
        <Reservar />
        <span className="boc-garantias">{GARANTIAS}</span>
      </section>
    );
  }

  return (
    <section className="boc" id="boc" ref={seccion} aria-labelledby="boc-title">
      <div className={`boc-escenario${estado === 'listo' ? ' boc--listo' : ''}`}>
        <canvas ref={canvas} role="img" aria-label="La pipa se abre, cambia de color y queda convertida en el bong BOC, que recibe hielo por arriba" />

        <div className={`boc-texto${texto === 0 ? ' activo' : ''}`}>
          <span className="boc-kicker">Preventa abierta</span>
          <p className="boc-frase">¿Conoces el nuevo modelo de pipa BOC?</p>
          <p>La pipa de bolsillo a la que le pones hielo.</p>
          <Reservar />
          <span className="boc-pista">Desliza para abrirla</span>
        </div>
        <div className={`boc-texto${texto === 1 ? ' activo' : ''}`}>
          <p className="boc-frase">La abrimos.</p>
        </div>
        <div className={`boc-texto${texto === 2 ? ' activo' : ''}`}>
          <h1 id="boc-title">BOC. Ahora con hielo.</h1>
          <Reservar />
          <span className="boc-garantias">{GARANTIAS}</span>
        </div>

        {estado !== 'listo' && <span className="boc-cargando" role="status">Cargando 3D…</span>}
      </div>
    </section>
  );
}
