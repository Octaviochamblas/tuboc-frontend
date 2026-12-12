/* Foto real del BOC, con pie opcional. Los archivos salen de scripts/fotos-boc.cjs. */
import './BocDetalle.css';

const archivos = import.meta.glob('../assets/optimized/boc-foto-*.{avif,webp}', { eager: true, query: '?url', import: 'default' });

export default function FotoBoc({ nombre, alt, pie, className = '' }) {
  const base = `../assets/optimized/boc-foto-${nombre}`;
  return (
    <figure className={`foto-boc ${className}`}>
      <picture>
        <source srcSet={archivos[`${base}.avif`]} type="image/avif" />
        <img src={archivos[`${base}.webp`]} alt={alt} loading="lazy" decoding="async" />
      </picture>
      {pie && <figcaption>{pie}</figcaption>}
    </figure>
  );
}
