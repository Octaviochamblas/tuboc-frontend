/* Preventa del BOC. Reservar lleva a tuboc.shop: cada modelo a su producto y,
   sin modelo, a la colección con los dos. */
const destinos = {
  'BOC edición Carbono': '/products/poc-negra',
  'BOC Esmeralda': '/products/poc-verde',
};
export const reservar = (modelo) => `https://tuboc.shop${destinos[modelo] ?? '/collections/modelos'}`;

export const GARANTIAS = 'Envíos a todo Chile · +18';
