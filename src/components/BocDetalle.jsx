import { EyeOff, Hand, Package, Shield, ShieldCheck, ShoppingBag, Snowflake } from 'lucide-react';
import { modelos } from '../data/modelos';
import { reservar, GARANTIAS } from '../data/avisame';
import hieloAvif from '../assets/optimized/boc-hielo.avif';
import hieloWebp from '../assets/optimized/boc-hielo.webp';
import FotoBoc from './FotoBoc';

const razones = [
  { Icono: Snowflake, titulo: 'Frío', texto: 'Ponle hielo por la boca superior: el agua suaviza la calada y el hielo la enfría.' },
  { Icono: Hand, titulo: 'Portátil', texto: 'Cabe en tu mano. Llévalo contigo donde quieras, sin el volumen de un bong tradicional.' },
  { Icono: EyeOff, titulo: 'Discreto', texto: 'Guardado en su estuche pasa desapercibido y no llama la atención.' },
  { Icono: ShieldCheck, titulo: 'Protegido', texto: 'Forma tubular y compacta, y un estuche que lo resguarda.' },
];

const estuche = [
  { Icono: EyeOff, titulo: 'Discreción', texto: 'Cerrado, no se ve lo que llevas dentro.' },
  { Icono: Shield, titulo: 'Protección', texto: 'Un elástico sujeta la pipa y el estuche la resguarda en el traslado.' },
  { Icono: Package, titulo: 'Orden', texto: 'Un bolsillo de malla para llevar lo demás.' },
];

const cerca = [
  { nombre: 'detalle-boca', pie: 'Boca superior abierta', alt: 'BOC edición Carbono acostado, con la boca superior abierta a la vista' },
  { nombre: 'detalle-base', pie: 'Base y quemador', alt: 'Los dos BOC acostados, mostrando la base y el quemador' },
  { nombre: 'detalle-esmeralda', pie: 'Vidrio Esmeralda', alt: 'BOC Esmeralda acostado junto a su estuche' },
  { nombre: 'detalle-frente', pie: 'Carbono de frente', alt: 'BOC edición Carbono de pie, de frente' },
];

const ficha = [
  ['Largo', (m) => `${m.medidas.largo} mm`],
  ['Diámetro', (m) => `${m.medidas.diametro} mm`],
  ['Color', (m) => m.color],
  ['Vidrio', () => 'Borosilicato'],
  ['Hielo', () => 'Sí'],
  ['Estuche', () => 'Incluido'],
];

const corto = (modelo) => modelo.nombre.split(' ').at(-1);

/* Lo que convence, a la vista (sin desplegables): razones, estuche, fotos y ficha. */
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
          <div className="boc-mano">
            <FotoBoc nombre="mano-carbono" pie="Carbono en la mano" alt="Una mano sostiene el BOC edición Carbono" />
            <FotoBoc nombre="mano-esmeralda" pie="Esmeralda en la mano" alt="Una mano sostiene el BOC Esmeralda" />
          </div>
        </div>
      </section>

      <section className="boc-bloque boc-bloque--marca" id="estuche" aria-labelledby="estuche-title">
        <div className="container boc-estuche">
          <div className="boc-estuche-fotos">
            <FotoBoc nombre="estuche-abierto" alt="Estuche abierto con el BOC sujeto por un elástico y un bolsillo de malla en la tapa" />
            <FotoBoc nombre="estuche-carbono" alt="Estuche TUBOC cerrado junto al BOC edición Carbono" />
            <FotoBoc nombre="estuche-esmeralda" alt="Estuche TUBOC junto al BOC Esmeralda" />
          </div>
          <div>
            <h2 id="estuche-title">Protección y discreción, en su estuche.</h2>
            <p>Cada BOC viene en un estuche con cierre, para guardarlo y llevarlo contigo.</p>
            <ul className="boc-puntos">
              {estuche.map(({ Icono, titulo, texto }) => (
                <li key={titulo}>
                  <Icono size={22} aria-hidden="true" />
                  <span><strong>{titulo}.</strong> {texto}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <section className="boc-bloque" id="de-cerca" aria-labelledby="cerca-title">
        <div className="container">
          <h2 id="cerca-title">Míralo de cerca</h2>
          <ul className="boc-tira" tabIndex={0} aria-label="Fotos del BOC de cerca">
            {cerca.map((foto) => (
              <li key={foto.nombre}>
                <FotoBoc {...foto} />
              </li>
            ))}
          </ul>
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
        <p>Ya disponible. Elige Carbono o Esmeralda.</p>
        <a href={reservar()} target="_blank" rel="noreferrer" className="boc-reservar">
          <ShoppingBag size={18} aria-hidden="true" /> Comprar ahora
        </a>
        <span className="boc-garantias">{GARANTIAS}</span>
      </div>
    </section>
  );
}
