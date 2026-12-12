import { useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { ArrowRight, Rotate3d, X } from 'lucide-react';
import { modelos } from '../data/modelos';
import { siguienteFractal } from '../data/fractales';
import Visor3D from './Visor3D';
import './ModelosSection.css';

function ModeloCard({ modelo }) {
  const [fractal, setFractal] = useState(null); // con fractal = 3D abierto
  const ver3d = fractal !== null;
  const alt = `${modelo.nombre}, pipa de agua portátil color ${modelo.color.toLowerCase()}`;

  return (
    <article className="glass-card modelo-card">
      <div className="modelo-media">
        <picture>
          <source srcSet={modelo.imagen.avif} type="image/avif" />
          <source srcSet={modelo.imagen.webp} type="image/webp" />
          <img src={modelo.imagen.jpg} alt={alt} loading="lazy" decoding="async" />
        </picture>
        {ver3d && <Visor3D src={modelo.modelo3d} alt={`${alt}, vista 3D giratoria`} fractal={fractal} orientacion={modelo.orientacion} />}
        {modelo.referencial && <span className="modelo-nota">Imagen referencial</span>}
        {modelo.modelo3d && (
          <button
            type="button"
            className="modelo-3d"
            onClick={() => setFractal(ver3d ? null : siguienteFractal())}
            aria-pressed={ver3d}
            aria-label={ver3d ? `Cerrar el 3D de ${modelo.nombre}` : `Ver ${modelo.nombre} en 3D`}
          >
            {ver3d ? <X size={16} aria-hidden="true" /> : <Rotate3d size={16} aria-hidden="true" />}
            {ver3d ? 'Cerrar 3D' : <span><span className="modelo-3d-verbo">Ver en </span>3D</span>}
          </button>
        )}
      </div>
      <div className="modelo-info">
        <span className="modelo-coleccion">{modelo.coleccion}</span>
        <h3>{modelo.nombre}</h3>
        {modelo.medidas && <p className="modelo-medidas">{modelo.medidas}</p>}
        <a
          href={modelo.enlace}
          target="_blank"
          rel="noreferrer"
          className="modelo-cta"
          aria-label={`Comprar ${modelo.nombre} en tuboc.shop`}
        >
          Comprar <ArrowRight size={16} aria-hidden="true" />
        </a>
      </div>
    </article>
  );
}

export default function ModelosSection() {
  const reduceMotion = useReducedMotion();

  return (
    <section className="modelos-section" id="modelos" aria-labelledby="modelos-title">
      <div className="container">
        <div className="modelos-header">
          <h1 id="modelos-title">Elige tu POC</h1>
          <p>La compra se hace en tuboc.shop.</p>
        </div>

        <ul className="modelos-grid">
          {modelos.map((modelo, index) => (
            <motion.li
              key={modelo.enlace}
              className="modelo-item"
              initial={reduceMotion ? false : { opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-50px' }}
              transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1], delay: index * 0.08 }}
            >
              <ModeloCard modelo={modelo} />
            </motion.li>
          ))}
        </ul>
      </div>
    </section>
  );
}
