import { reservar } from '../data/avisame';
import './MobileBuyBar.css';

export default function MobileBuyBar() {
  return (
    <div className="mobile-buy-bar">
      <div className="mobile-price">
        <span className="price-label">BOC</span>
        <strong>Ya disponible</strong>
      </div>
      <a href={reservar()} target="_blank" rel="noreferrer" className="btn-buy-mobile">
        Comprar ahora
      </a>
    </div>
  );
}
