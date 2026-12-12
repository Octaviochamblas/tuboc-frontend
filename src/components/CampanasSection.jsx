import { ArrowRight } from 'lucide-react';
import heroAvif from '../assets/optimized/poc-hero-1.avif';
import heroWebp from '../assets/optimized/poc-hero-1.webp';
import heroJpg from '../assets/optimized/poc-hero-1.jpg';
import './CampanasSection.css';

/* Una entrada por campaña guardada. */
const campanas = [
  {
    nombre: 'POC',
    etiqueta: 'Primera edición limitada',
    resumen: 'La pipa de agua portátil que cabe en tu mano.',
    enlace: '/poc.html',
    imagen: { avif: heroAvif, webp: heroWebp, jpg: heroJpg },
    alt: 'POC de TUBOC junto a su carcasa protectora',
  },
];

export default function CampanasSection() {
  return (
    <section className="campanas-section" aria-labelledby="campanas-title">
      <div className="container">
        <h1 id="campanas-title">Historial de campañas</h1>
        <ul className="campanas-lista">
          {campanas.map((campana) => (
            <li key={campana.enlace}>
              <a href={campana.enlace} className="glass-card campana-card">
                <picture>
                  <source srcSet={campana.imagen.avif} type="image/avif" />
                  <source srcSet={campana.imagen.webp} type="image/webp" />
                  <img src={campana.imagen.jpg} alt={campana.alt} />
                </picture>
                <span className="campana-texto">
                  <span className="campana-etiqueta">{campana.etiqueta}</span>
                  <strong>{campana.nombre}</strong>
                  <span>{campana.resumen}</span>
                  <span className="campana-ver">
                    Ver campaña <ArrowRight size={16} aria-hidden="true" />
                  </span>
                </span>
              </a>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
