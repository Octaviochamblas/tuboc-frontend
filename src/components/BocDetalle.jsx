import { EyeOff, Hand, Lock, Shield, ShieldCheck, ShoppingBag, Snowflake } from 'lucide-react';
import { modelos } from '../data/modelos';
import { reservar, GARANTIAS } from '../data/avisame';
import carcasaAvif from '../assets/optimized/poc-case-2.avif';
import carcasaWebp from '../assets/optimized/poc-case-2.webp';
import carcasaJpg from '../assets/optimized/poc-case-2.jpg';
import hieloAvif from '../assets/optimized/boc-hielo.avif';
import hieloWebp from '../assets/optimized/boc-hielo.webp';
import './BocDetalle.css';

const razones = [
  { Icono: Snowflake, titulo: 'Frío', texto: 'Ponle hielo por la boca superior: el agua suaviza la calada y el hielo la enfría.' },
  { Icono: Hand, titulo: 'Portátil', texto: 'Cabe en tu mano. Llévalo contigo donde quieras, sin el volumen de un bong tradicional.' },
  { Icono: EyeOff, titulo: 'Discreto', texto: 'Guardado en su carcasa pasa desapercibido y no llama la atención.' },
  { Icono: ShieldCheck, titulo: 'Protegido', texto: 'Forma tubular sin puntos frágiles, y una carcasa que absorbe los golpes.' },
];

const carcasa = [
  { Icono: EyeOff, titulo: 'Discreción', texto: 'Opaca: lo que llevas dentro queda reservado.' },
  { Icono: Shield, titulo: 'Protección', texto: 'Absorbe impactos y resguarda el vidrio en el uso diario y el traslado.' },
  { Icono: Lock, titulo: 'Aislación', texto: 'Contiene los olores y guarda la pieza de forma higiénica.' },
];

const ficha = [
  ['Largo', (m) => `${m.medidas.largo} mm`],
  ['Diámetro', (m) => `${m.medidas.diametro} mm`],
  ['Color', (m) => m.color],
  ['Vidrio', () => 'Borosilicato'],
  ['Hielo', () => 'Sí'],
  ['Carcasa', () => 'Incluida'],
];

const corto = (modelo) => modelo.nombre.split(' ').at(-1);

/* Lo que convence, a la vista (sin desplegables): razones, carcasa y ficha. */
export default function BocDetalle() {
  return (
    <>
      <section className="boc-bloque" id="por-que" aria-labelledby="por-que-title">
        <div className="container">
          <h2 id="por-que-title">Por qué BOC</h2>
          <ul className="boc-razones">
            {razones.map(({ Icono, titulo, texto }) => (
              <li key={titulo} className="glass-card">
                <Icono size={26} aria-hidden="true" />
                <h3>{titulo}</h3>
                <p>{texto}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="boc-bloque boc-bloque--marca" id="carcasa" aria-labelledby="carcasa-title">
        <div className="container boc-carcasa">
          <figure>
            <picture>
              <source srcSet={carcasaAvif} type="image/avif" />
              <source srcSet={carcasaWebp} type="image/webp" />
              <img src={carcasaJpg} alt="Carcasa protectora TUBOC" loading="lazy" decoding="async" />
            </picture>
            <figcaption>Imagen referencial</figcaption>
          </figure>
          <div>
            <h2 id="carcasa-title">Protección y discreción en una sola pieza.</h2>
            <p>Cada BOC viene con su carcasa protectora, para guardarlo, transportarlo y conservarlo.</p>
            <ul className="boc-puntos">
              {carcasa.map(({ Icono, titulo, texto }) => (
                <li key={titulo}>
                  <Icono size={22} aria-hidden="true" />
                  <span><strong>{titulo}.</strong> {texto}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <section className="boc-bloque" id="ficha" aria-labelledby="ficha-title">
        <div className="container">
          <h2 id="ficha-title">Ficha técnica</h2>
          <table className="glass-card boc-ficha">
            <thead>
              <tr>
                <td />
                {modelos.map((m) => <th key={m.nombre} scope="col">{corto(m)}</th>)}
              </tr>
            </thead>
            <tbody>
              {ficha.map(([nombre, valor]) => (
                <tr key={nombre}>
                  <th scope="row">{nombre}</th>
                  {modelos.map((m) => <td key={m.nombre}>{valor(m)}</td>)}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>
    </>
  );
}

/* Último empujón, después de las preguntas. */
export function CierreBoc() {
  return (
    <section className="boc-bloque boc-bloque--marca boc-cierre" aria-labelledby="cierre-title">
      <div className="container">
        <picture>
          <source srcSet={hieloAvif} type="image/avif" />
          <img src={hieloWebp} alt="BOC Esmeralda con hielo en la boca superior. Imagen referencial" width="238" height="624" loading="lazy" decoding="async" />
        </picture>
        <h2 id="cierre-title">Tu BOC, con hielo.</h2>
        <p>En preventa. Elige Carbono o Esmeralda.</p>
        <a href={reservar()} target="_blank" rel="noreferrer" className="boc-reservar">
          <ShoppingBag size={18} aria-hidden="true" /> Reservar mi BOC
        </a>
        <span className="boc-garantias">{GARANTIAS}</span>
      </div>
    </section>
  );
}
