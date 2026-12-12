import { motion } from 'framer-motion';
import { CreditCard, RotateCcw, ShieldCheck, Truck } from 'lucide-react';
import './TrustSection.css';

const pasos = [
  { titulo: 'Reservas', texto: 'Escríbenos por WhatsApp con el modelo que quieres.' },
  { titulo: 'Te confirmamos', texto: 'Precio, fecha estimada de entrega y forma de pago, antes de que pagues.' },
  { titulo: 'Te llega', texto: 'Despacho a todo Chile.' },
];

const trustItems = [
  {
    icon: <ShieldCheck size={24} />,
    title: '+18',
    detail: 'Venta exclusiva para personas adultas.',
  },
  {
    icon: <Truck size={24} />,
    title: 'Envíos a Chile',
    detail: 'Despacho coordinado según ciudad y disponibilidad.',
  },
  {
    icon: <CreditCard size={24} />,
    title: 'Pago coordinado',
    detail: 'Transferencia bancaria o compra directa según modalidad disponible.',
  },
  {
    icon: <RotateCcw size={24} />,
    title: 'Reposición',
    detail: 'Si llega dañado en transporte, se revisa con fotografías del empaque y pieza.',
  },
];

export default function TrustSection() {
  return (
    <section className="trust-section" aria-labelledby="trust-title">
      <div className="container">
        <motion.div
          className="trust-panel"
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: false, margin: '-80px' }}
          transition={{ duration: 0.7, ease: 'easeOut' }}
        >
          <div className="trust-heading">
            <span>Preventa</span>
            <h2 id="trust-title">Reserva tu BOC en 3 pasos.</h2>
          </div>

          <ol className="trust-pasos">
            {pasos.map((paso) => (
              <li className="trust-item" key={paso.titulo}>
                <div>
                  <h3>{paso.titulo}</h3>
                  <p>{paso.texto}</p>
                </div>
              </li>
            ))}
          </ol>

          <div className="trust-grid">
            {trustItems.map((item) => (
              <article className="trust-item" key={item.title}>
                <span className="trust-icon">{item.icon}</span>
                <div>
                  <h3>{item.title}</h3>
                  <p>{item.detail}</p>
                </div>
              </article>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
