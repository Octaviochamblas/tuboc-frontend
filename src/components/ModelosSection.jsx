import { motion, useReducedMotion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import { modelos } from '../data/modelos';
import './ModelosSection.css';

export default function ModelosSection() {
  const reduceMotion = useReducedMotion();

  return (
    <section className="modelos-section" id="modelos" aria-labelledby="modelos-title">
      <div className="container">
        <div className="modelos-header">
          <h2 id="modelos-title">Modelos</h2>
          <p>Elige tu color. La compra se hace en tuboc.shop.</p>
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
              <a href={modelo.enlace} target="_blank" rel="noreferrer" className="glass-card modelo-card">
                <div className="modelo-media">
                  <picture>
                    <source srcSet={modelo.imagen.avif} type="image/avif" />
                    <source srcSet={modelo.imagen.webp} type="image/webp" />
                    <img
                      src={modelo.imagen.jpg}
                      alt={`${modelo.nombre}, pipa de agua portátil color ${modelo.color.toLowerCase()}`}
                      loading="lazy"
                      decoding="async"
                    />
                  </picture>
                  {modelo.referencial && <span className="modelo-nota">Imagen referencial</span>}
                </div>
                <div className="modelo-info">
                  <span className="modelo-coleccion">{modelo.coleccion}</span>
                  <h3>{modelo.nombre}</h3>
                  {modelo.medidas && <p className="modelo-medidas">{modelo.medidas}</p>}
                  <span className="modelo-cta">
                    Comprar <ArrowRight size={16} aria-hidden="true" />
                  </span>
                </div>
              </a>
            </motion.li>
          ))}
        </ul>
      </div>
    </section>
  );
}
