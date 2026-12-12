/* Cotas de largo y diámetro sobre el visor 3D. Cuatro hotspots de model-viewer
   marcan los extremos y acompañan a la cámara, para quedar siempre de frente.
   Supone la pipa parada sobre el eje Y, desde y=0, en mm (así vienen los .glb). */
export const PUNTOS = ['largo-a', 'largo-b', 'ancho-a', 'ancho-b'];

/* Segmento de a hasta b con un tope en cada punta. */
function trazo(a, b) {
  const largo = Math.hypot(b.x - a.x, b.y - a.y) || 1;
  const nx = (-(b.y - a.y) / largo) * 5;
  const ny = ((b.x - a.x) / largo) * 5;
  const tope = (p) => `M${p.x - nx} ${p.y - ny}L${p.x + nx} ${p.y + ny}`;
  return `M${a.x} ${a.y}L${b.x} ${b.y}${tope(a)}${tope(b)}`;
}

export function dibujarCotas(visor, svg, { largo, diametro }) {
  if (!visor.getCameraOrbit) return;
  const { theta } = visor.getCameraOrbit();
  const radio = diametro / 2;
  const aire = diametro * 0.35; // separación entre la línea y la pipa
  // k mm hacia la derecha de la cámara, a la altura y
  const en = (k, y) => `${k * Math.cos(theta)} ${y} ${-k * Math.sin(theta)}`;
  const posiciones = [en(-radio - aire, 0), en(-radio - aire, largo), en(-radio, -aire), en(radio, -aire)];
  const [a, b, c, d] = PUNTOS.map((punto, i) => {
    const name = `hotspot-${punto}`;
    visor.updateHotspot({ name, position: posiciones[i] });
    return visor.queryHotspot(name)?.canvasPosition;
  });
  if (!a || !b || !c || !d) return;

  const [lineaLargo, textoLargo, lineaAncho, textoAncho] = svg.children;
  lineaLargo.setAttribute('d', trazo(a, b));
  const giro = (Math.atan2(b.y - a.y, b.x - a.x) * 180) / Math.PI;
  textoLargo.setAttribute('transform', `translate(${(a.x + b.x) / 2} ${(a.y + b.y) / 2}) rotate(${giro})`);
  lineaAncho.setAttribute('d', trazo(c, d));
  textoAncho.setAttribute('transform', `translate(${(c.x + d.x) / 2} ${(c.y + d.y) / 2})`);
}
