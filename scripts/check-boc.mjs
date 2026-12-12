// Comprueba la línea de tiempo de la transformación: node scripts/check-boc.mjs
import assert from 'node:assert/strict';
import { estadoEn, textoEn } from '../src/components/bocProgreso.js';

assert.deepEqual(estadoEn(0), { separar: 0, cambio: 0, boca: 0, hielo: 0 }); // POC armada
assert.deepEqual(estadoEn(1), { separar: 0, cambio: 1, boca: 1, hielo: 1 }); // BOC armado con hielo
assert.equal(estadoEn(0.5).separar, 1); // el cambio ocurre con las piezas separadas
assert.deepEqual([0, 0.3, 0.5, 0.9].map(textoEn), [0, -1, 1, 2]);
console.log('transformación OK');
