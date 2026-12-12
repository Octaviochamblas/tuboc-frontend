import { reservar } from '../data/avisame';
import './MobileBuyBar.css';

export default function MobileBuyBar() {
  return (
    <div className="mobile-buy-bar">
      <div className="mobile-price">
        <span className="price-label">BOC</span>
        <strong>En preventa</strong>
      </div>
      <a href={reservar()} target="_blank" rel="noreferrer" className="btn-buy-mobile">
        Reservar
      </a>
    </div>
  );
}
