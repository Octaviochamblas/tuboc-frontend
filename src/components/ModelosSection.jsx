import { motion, useReducedMotion } from 'framer-motion';
import { ShoppingBag } from 'lucide-react';
import { modelos } from '../data/modelos';
import { reservar, GARANTIAS } from '../data/avisame';
import Visor3D from './Visor3D';
import FotoBoc from './FotoBoc';
import './ModelosSection.css';

function ModeloCard({ modelo }) {
  const alt = `${modelo.nombre}, bong portátil color ${modelo.color.toLowerCase()}`;

  return (
    <article className="glass-card modelo-card">
      <div className="modelo-media">
        <picture>
          <source srcSet={modelo.imagen.avif} type="image/avif" />
          <source srcSet={modelo.imagen.webp} type="image/webp" />
          <img src={modelo.imagen.jpg} alt={alt} loading="lazy" decoding="async" />
        </picture>
        {modelo.modelo3d && <Visor3D src={modelo.modelo3d} alt={`${alt}, vista 3D giratoria`} orientacion={modelo.orientacion} medidas={modelo.medidas} />}
        {modelo.referencial && <span className="modelo-nota">Imagen referencial</span>}
      </div>
      <div className="modelo-info">
        <h3>{modelo.nombre}</h3>
        <span className="modelo-estado">En preventa</span>
        <a
          href={reservar(modelo.nombre)}
          target="_blank"
          rel="noreferrer"
          className="modelo-cta"
          aria-label={`Reservar el ${modelo.nombre} por WhatsApp`}
        >
          <ShoppingBag size={16} aria-hidden="true" /> Reservar el {modelo.nombre.split(' ').at(-1)}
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
          <h2 id="modelos-title">¿Carbono o Esmeralda?</h2>
          <p>Los dos se cargan con hielo. {GARANTIAS}.</p>
        </div>

        <FotoBoc
          className="modelos-juntas"
          nombre="juntas"
          alt="Los dos BOC de pie, uno junto al otro: el Carbono es más alto que el Esmeralda"
          pie={modelos.map((m) => `${m.nombre.split(' ').at(-1)} ${m.medidas.largo} mm`).join(' · ')}
        />

        <ul className="modelos-grid">
          {modelos.map((modelo, index) => (
            <motion.li
              key={modelo.nombre}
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
