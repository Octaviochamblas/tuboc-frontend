import { AVISAME } from '../data/avisame';
import './MobileBuyBar.css';

export default function MobileBuyBar() {
  return (
    <div className="mobile-buy-bar">
      <div className="mobile-price">
        <span className="price-label">BOC</span>
        <strong>Próximamente</strong>
      </div>
      <a href={AVISAME} target="_blank" rel="noreferrer" className="btn-buy-mobile">
        Avísame
      </a>
    </div>
  );
}
