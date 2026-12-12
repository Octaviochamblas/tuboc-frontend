import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronDown } from 'lucide-react';
import './FAQSection.css';

const faqs = [
  { question: '¿Qué es TUBOC?', answer: 'Somos una empresa dedicada a la creación de pipas de agua orientadas a la portabilidad y discreción.' },
  { question: '¿Qué es BOC?', answer: 'Es el nuevo modelo de pipa de agua portátil de TUBOC, con la boca superior abierta para ponerle hielo. Está en preventa.' },
  { question: '¿Cómo reservo?', answer: 'Toca «Reservar mi BOC»: se abre WhatsApp con el mensaje escrito. Te confirmamos precio, fecha estimada de entrega y forma de pago.' },
  { question: '¿Cuándo llega?', answer: 'Estamos en preventa: antes de que pagues te confirmamos la fecha estimada de entrega. El plazo final depende de la ciudad de destino y del servicio de transporte.' },
  { question: '¿Cómo se paga?', answer: 'El pago puede realizarse mediante transferencia bancaria o compra directa, según la modalidad disponible al momento de concretar la reserva.' },
  { question: '¿Qué incluye?', answer: 'Tu BOC de vidrio borosilicato y una carcasa protectora para guardarlo y transportarlo.' },
  { question: '¿Se le puede poner hielo?', answer: 'Sí, por la boca superior, que va abierta.' },
  { question: '¿Hacen envíos a regiones?', answer: 'Sí. Realizamos envíos a todo Chile. El costo de despacho se informa al coordinar la compra.' },
  { question: '¿Qué pasa si llega dañado?', answer: 'Si el producto llega dañado durante el transporte, realizaremos la reposición correspondiente previa revisión de fotografías del empaque y de la pieza recibida.' },
  { question: '¿Es para mayores de 18 años?', answer: 'Sí. Los productos TUBOC son de venta exclusiva para mayores de 18 años y están dirigidos únicamente a personas adultas.' },
];

const faqColumns = [
  faqs.filter((_, index) => index % 2 === 0),
  faqs.filter((_, index) => index % 2 !== 0),
];

export default function FAQSection() {
  const [openIndex, setOpenIndex] = useState(null);

  return (
    <section className="faq-section" id="faq">
      <div className="container">
        <div className="faq-header">
          <h2>Preguntas <span>frecuentes</span></h2>
          <p style={{ color: 'var(--faq-text)', marginTop: '16px' }}>
            Resolvemos las dudas principales sobre compra, despacho, cuidado y condiciones de adquisición de TUBOC.
          </p>
        </div>

        <div className="faq-list">
          {faqColumns.map((column, columnIndex) => (
            <div className="faq-column" key={`faq-column-${columnIndex}`}>
              {column.map((faq, itemIndex) => {
                const index = itemIndex * 2 + columnIndex;

                return (
                  <motion.div
                    key={faq.question}
                    className={`faq-item glass-card ${openIndex === index ? 'open' : ''}`}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: false, margin: '-50px' }}
                    transition={{ delay: (index % 5) * 0.1 }}
                  >
                    <button
                      type="button"
                      className="faq-question"
                      onClick={() => setOpenIndex(openIndex === index ? null : index)}
                      aria-expanded={openIndex === index}
                      aria-controls={`faq-answer-${index}`}
                    >
                      <span className="faq-question-title">{faq.question}</span>
                      <ChevronDown className="faq-icon" size={24} />
                    </button>
                    <AnimatePresence>
                      {openIndex === index && (
                        <motion.div
                          id={`faq-answer-${index}`}
                          initial={{ height: 0, opacity: 0 }}
                          animate={{ height: 'auto', opacity: 1 }}
                          exit={{ height: 0, opacity: 0 }}
                          className="faq-answer"
                        >
                          <p>{faq.answer}</p>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </motion.div>
                );
              })}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
