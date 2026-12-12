/* Preventa del BOC. Reservar abre el WhatsApp del sitio con el mensaje ya escrito;
   cuando el producto exista en tuboc.shop, el destino se cambia solo aquí. */
export const reservar = (modelo = 'BOC') =>
  `https://wa.me/56976141490?text=${encodeURIComponent(`Quiero reservar el ${modelo}`)}`;

export const GARANTIAS = 'Envíos a todo Chile · Se repone si llega dañado · +18';
