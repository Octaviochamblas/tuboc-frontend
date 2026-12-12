/* Escena 3D de la transformación. Se importa solo desde BocTransformacion (carga
   diferida). Las piezas de los dos .glb se emparejan por nombre: las que ambos
   tienen cambian de color; las demás se desvanecen o aparecen. */
import * as THREE from 'three';
import { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js';
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js';
import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js';
import pocUrl from '../assets/optimized/poc-95.glb?url';
import bocUrl from '../assets/optimized/modelo-verde.glb?url';
import { estadoEn } from './bocProgreso';

const COMPARTIDAS = /Compartimiento|Quemador_Concavo|Aro_Union_Inferior|Pared_Divisoria_Sellada|Sello_Percolador/;
/* Cuánto sube cada pieza (mm) al separarse; gana la primera que calce. */
const SEPARACION = [
  [/Compartimiento|Quemador_Concavo|Aro_Union_Inferior/, -30],
  [/Pared_Divisoria_Sellada|Sello/, -16],
  [/Percolador/, 0],
  [/Camara_Central|Camisa|Nivel_Agua/, 66],
  [/Aro_Union_Superior/, 84],
  [/Pared_Divisoria_Vidrio/, 88],
  [/./, 108], // parte superior, logo, etiqueta y bulbos
];
/* Hielos: x, y, z (mm) donde quedan dentro de la cámara superior, y su giro. */
const HIELOS = [
  [-5.5, 70, 3, 0.3],
  [5.5, 70.5, -3, 1.1],
  [-3, 79, -5, 2],
  [5, 79.5, 4, 0.7],
  [-1, 88, 2, 1.6],
];

const mezcla = THREE.MathUtils.lerp;
const limitar = (t) => THREE.MathUtils.clamp(t, 0, 1);

function fondo() {
  const css = getComputedStyle(document.documentElement);
  const lienzo = document.createElement('canvas');
  lienzo.width = lienzo.height = 512;
  const ctx = lienzo.getContext('2d');
  const g = ctx.createRadialGradient(256, 256, 0, 256, 256, 360);
  [['--palette-cobalt', 0], ['--palette-navy', 0.4], ['--palette-ink', 0.72]].forEach(([nombre, en]) => {
    g.addColorStop(en, css.getPropertyValue(nombre).trim());
  });
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, 512, 512);
  const textura = new THREE.CanvasTexture(lienzo);
  textura.colorSpace = THREE.SRGBColorSpace;
  return textura;
}

/* Cada malla con su propio material, para poder variar opacidad y color. */
function piezas(modelo) {
  // Los .glb traen un nodo raíz (sin transformación) y las piezas cuelgan de él.
  return modelo.children[0].children.map((nodo) => {
    const mallas = [];
    nodo.traverse((o) => {
      if (!o.isMesh) return;
      o.material = o.material.clone();
      mallas.push({ malla: o, opacidad: o.material.opacity, transparente: o.material.transparent, color: o.material.color.clone() });
    });
    const [, sube] = SEPARACION.find(([patron]) => patron.test(nodo.name));
    return { nodo, nombre: nodo.name, mallas, sube, y: nodo.position.y, z: nodo.position.z };
  });
}

function opacar(pieza, valor) {
  pieza.nodo.visible = valor > 0.01;
  for (const { malla, opacidad, transparente } of pieza.mallas) {
    const m = malla.material;
    const traslucida = transparente || valor < 0.99;
    if (m.transparent !== traslucida) {
      m.transparent = traslucida;
      m.needsUpdate = true;
    }
    m.opacity = opacidad * valor;
    m.depthWrite = valor > 0.99;
  }
}

export async function crearEscena(canvas) {
  const cargador = new GLTFLoader();
  const [poc, boc] = await Promise.all([cargador.loadAsync(pocUrl), cargador.loadAsync(bocUrl)]);

  const renderer = new THREE.WebGLRenderer({ canvas, antialias: true });
  renderer.setPixelRatio(Math.min(devicePixelRatio, 2));
  renderer.toneMapping = THREE.NeutralToneMapping;
  renderer.toneMappingExposure = 0.85;

  const escena = new THREE.Scene();
  const pmrem = new THREE.PMREMGenerator(renderer);
  escena.environment = pmrem.fromScene(new RoomEnvironment(), 0.04).texture;
  escena.background = fondo();
  const camara = new THREE.PerspectiveCamera(30, 1, 1, 2000);

  const pipa = new THREE.Group();
  escena.add(pipa);

  const deBoc = piezas(boc.scene);
  const colorBoc = new Map(deBoc.map((p) => [p.nombre, p.mallas[0].color]));
  const viejas = piezas(poc.scene);
  const nuevas = deBoc.filter((p) => !COMPARTIDAS.test(p.nombre));
  for (const p of [...viejas, ...nuevas]) pipa.add(p.nodo);

  const geoHielo = new RoundedBoxGeometry(9, 9, 9, 3, 2);
  const matHielo = new THREE.MeshPhysicalMaterial({
    color: 0xdff1ff, roughness: 0.12, clearcoat: 1, transparent: true, opacity: 0.8,
  });
  const hielos = HIELOS.map(([x, y, z, giro]) => {
    const cubo = new THREE.Mesh(geoHielo, matHielo);
    cubo.position.set(x, y, z);
    cubo.rotation.set(giro, giro * 2, giro / 2);
    pipa.add(cubo);
    return { cubo, y, giro };
  });

  let progreso = 0;
  const poner = (p) => {
    progreso = p;
    const { separar, cambio, boca, hielo } = estadoEn(p);

    for (const pieza of [...viejas, ...nuevas]) {
      pieza.nodo.position.y = pieza.y + pieza.sube * separar;
      if (/Bulbo/.test(pieza.nombre)) pieza.nodo.position.z = pieza.z - 18 * separar;
    }
    for (const pieza of viejas) {
      if (COMPARTIDAS.test(pieza.nombre)) {
        const destino = colorBoc.get(pieza.nombre);
        if (destino) for (const { malla, color } of pieza.mallas) malla.material.color.lerpColors(color, destino, cambio);
      } else {
        opacar(pieza, 1 - limitar(cambio / 0.55));
      }
    }
    for (const pieza of nuevas) {
      const aparece = limitar((cambio - 0.45) / 0.55);
      const traslucir = /Camara_Superior/.test(pieza.nombre) ? 1 - 0.9 * boca : 1;
      opacar(pieza, aparece * traslucir);
    }
    hielos.forEach(({ cubo, y, giro }, i) => {
      const t = limitar(hielo * 1.8 - i * 0.2); // caen uno tras otro
      cubo.visible = t > 0;
      cubo.position.y = y + 75 * (1 - t * t);
      cubo.rotation.x = giro + 3 * (1 - t);
    });

    pipa.rotation.y = 0.35 - 0.8 * p;

    // Alto que entra en cuadro (mm): deja aire para el texto y la barra de abajo.
    const apertura = 1 - limitar(p / 0.15); // el título largo del comienzo ocupa más
    const alto = mezcla(mezcla(175, 350, separar), 200, boca) + 45 * apertura;
    const centro = mezcla(mezcla(47.5, 86, separar), 66, boca);
    const elevacion = mezcla(0.08, 0.6, boca);
    // En pantallas angostas también tiene que caber el ancho.
    const d = Math.max(alto, 70 / camara.aspect) / 2 / Math.tan(THREE.MathUtils.degToRad(camara.fov / 2));
    camara.position.set(0, centro + d * Math.sin(elevacion), d * Math.cos(elevacion));
    camara.lookAt(0, centro + alto * (0.05 + 0.08 * apertura), 0); // baja la pipa: el texto va arriba

    renderer.render(escena, camara);
  };

  const medir = new ResizeObserver(() => {
    const { clientWidth, clientHeight } = canvas;
    if (!clientWidth || !clientHeight) return;
    renderer.setSize(clientWidth, clientHeight, false);
    camara.aspect = clientWidth / clientHeight;
    camara.updateProjectionMatrix();
    poner(progreso);
  });
  medir.observe(canvas);

  return {
    poner,
    liberar() {
      medir.disconnect();
      escena.traverse((o) => {
        o.geometry?.dispose();
        o.material?.dispose();
      });
      escena.background.dispose();
      escena.environment.dispose();
      pmrem.dispose();
      renderer.dispose();
    },
  };
}
