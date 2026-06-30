/**
 * Catálogo de imágenes HD verificadas por tipo de inmueble.
 * Todas las URLs usan Unsplash con parámetros consistentes.
 */

const u = (id) =>
  `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&w=1400&q=85`;

export const IMAGE_SETS = {
  depto_basico: {
    cover: u("1502672260266-1c1ef2d93688"),
    gallery: [
      { label: "Vista general", src: u("1502672260266-1c1ef2d93688") },
      { label: "Dormitorio", src: u("1522771739844-6a9f6d5f14af") },
      { label: "Sala-comedor", src: u("1554995207-c18c203602cb") },
      { label: "Cocina", src: u("1556911220-bff31c812dba") },
      { label: "Baño", src: u("1552321554-5fefe8c9ef14") },
    ],
  },
  depto_clasico: {
    cover: u("1560448204-e02f11c3d0e2"),
    gallery: [
      { label: "Sala-comedor", src: u("1493809842364-78817add7ffb") },
      { label: "Dormitorio", src: u("1616594039964-40891a910a20") },
      { label: "Cocina", src: u("1556912173-46c336c7fd55") },
      { label: "Balcón", src: u("1560448204-e02f11c3d0e2") },
      { label: "Baño", src: u("1620626011761-996317b8d101") },
    ],
  },
  depto_premium: {
    cover: u("1522708323590-d24dbb6b0267"),
    gallery: [
      { label: "Living", src: u("1600210492486-724fe5c67fb0") },
      { label: "Dormitorio king", src: u("1631049307264-da0ec9d70304") },
      { label: "Cocina americana", src: u("1556909114-f6e7ad7d3136") },
      { label: "Detalle acabados", src: u("1522708323590-d24dbb6b0267") },
      { label: "Baño", src: u("1600566753190-17f0baa2a6c3") },
    ],
  },
  depto_familiar: {
    cover: u("1600585154340-be6161a56a0c"),
    gallery: [
      { label: "Sala familiar", src: u("1600585154340-be6161a56a0c") },
      { label: "Dormitorio principal", src: u("1617104425252-451f9039198") },
      { label: "Segundo dormitorio", src: u("1505693416388-ac5ce068fe85") },
      { label: "Cocina", src: u("1556909172-54557c7e4fb7") },
      { label: "Baño", src: u("1584622650111-993a426fbf0a") },
    ],
  },
  depto_ejecutivo: {
    cover: u("1497366216548-37526070297c"),
    gallery: [
      { label: "Área de trabajo", src: u("1497366216548-37526070297c") },
      { label: "Dormitorio", src: u("1615529328331-f8917597711f") },
      { label: "Estudio completo", src: u("1598928506311-c55ded91a29c") },
      { label: "Cocina", src: u("1556911220-e15b29be8c8f") },
      { label: "Baño", src: u("1604709177225-055f99402ea3") },
    ],
  },
  depto_duplex: {
    cover: u("1600607687939-ce8a6c25118c"),
    gallery: [
      { label: "Sala — Piso 1", src: u("1600607687939-ce8a6c25118c") },
      { label: "Comedor — Piso 1", src: u("1600585154340-be6161a56a0c") },
      { label: "Cocina — Piso 1", src: u("1556909114-44e3e70034e5") },
      { label: "Dormitorio — Piso 2", src: u("1616137466211-f939a420be84") },
      { label: "Baño — Piso 2", src: u("1600566753190-17f0baa2a6c3") },
    ],
  },
  sala_eventos: {
    cover: u("1540575467063-178a50c2df87"),
    gallery: [
      { label: "Vista general del salón", src: u("1540575467063-178a50c2df87") },
      { label: "Configuración auditorio", src: u("1475721027785-f74eccf877e2") },
      { label: "Montaje banquete", src: u("1511578314322-379afb476865") },
      { label: "Área cocktail", src: u("1464369490604-6922c96fd9c4") },
      { label: "Equipamiento", src: u("1505373877841-8d25f7c4667e") },
    ],
  },
  sala_garden: {
    cover: u("1511578314322-379afb476865"),
    gallery: [
      { label: "Salón principal", src: u("1511578314322-379afb476865") },
      { label: "Terraza", src: u("1519225421980-715cb0215aed") },
      { label: "Montaje mesas", src: u("1530103862676-de8c9debad1d") },
      { label: "Vista jardín", src: u("1464369490604-6922c96fd9c4") },
      { label: "Área de servicio", src: u("1555244166-4edc3c0a0f0b") },
    ],
  },
  local_comercial: {
    cover: u("1441986300917-64674bd600d8"),
    gallery: [
      { label: "Fachada y vitrina", src: u("1497366811353-6870744d04b2") },
      { label: "Interior diáfano", src: u("1497366754035-f200968a6e72") },
      { label: "Área de atención", src: u("1497215842964-222b430dc094") },
      { label: "Vista desde la calle", src: u("1441986300917-64674bd600d8") },
      { label: "Bodega", src: u("1586528116311-ad8dd3c8310d") },
    ],
  },
};
