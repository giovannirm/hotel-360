import { PANORAMAS } from "./panoramas.catalog.js";

/**
 * @typedef {Object} RoomDef
 * @property {string} id
 * @property {string} title
 * @property {string} panorama
 * @property {number} [pitch]
 * @property {number} [yaw]
 * @property {number} [exitPitch]
 * @property {number} [exitYaw]
 * @property {number} [backPitch]
 * @property {number} [backYaw]
 */

/**
 * Genera recorrido 360° navegable con hotspots entre ambientes.
 * @param {RoomDef[]} rooms
 * @param {{ bidirectional?: boolean }} [options]
 */
export function buildWalkthrough(rooms, options = {}) {
  const { bidirectional = false } = options;
  /** @type {Record<string, object>} */
  const scenes = {};

  rooms.forEach((room, index) => {
    const next = rooms[index + 1];
    const prev = rooms[index - 1];
    /** @type {object[]} */
    const hotSpots = [];

    if (bidirectional && prev) {
      hotSpots.push({
        pitch: room.backPitch ?? -8,
        yaw: room.backYaw ?? -150,
        type: "scene",
        text: `← ${prev.title}`,
        sceneId: prev.id,
      });
    }

    if (next) {
      hotSpots.push({
        pitch: room.exitPitch ?? -8,
        yaw: room.exitYaw ?? 0,
        type: "scene",
        text: `${next.title} →`,
        sceneId: next.id,
      });
    }

    scenes[room.id] = {
      title: room.title,
      type: "equirectangular",
      panorama: room.panorama,
      pitch: room.pitch ?? 0,
      yaw: room.yaw ?? 0,
      hfov: 100,
      hotSpots,
    };
  });

  return {
    provider: "walkthrough",
    firstScene: rooms[0].id,
    sceneList: rooms.map((r) => ({ id: r.id, title: r.title })),
    scenes,
    description: options.description ?? null,
  };
}

/** Recorridos predefinidos por tipo de inmueble */
export const TOUR_TEMPLATES = {
  depto_basico: () =>
    buildWalkthrough([
      { id: "entrada", title: "Entrada", panorama: PANORAMAS.depto_entrada, exitYaw: 90, exitPitch: -10 },
      { id: "sala", title: "Sala-comedor", panorama: PANORAMAS.depto_sala, exitYaw: 180, exitPitch: -8 },
      { id: "dormitorio", title: "Dormitorio", panorama: PANORAMAS.depto_dormitorio, exitYaw: -90, exitPitch: -8 },
      { id: "cocina", title: "Cocina", panorama: PANORAMAS.depto_cocina, exitYaw: 0, exitPitch: -10 },
      { id: "bano", title: "Baño", panorama: PANORAMAS.depto_bano, pitch: -5, yaw: 0 },
    ]),

  depto_clasico: () =>
    buildWalkthrough([
      { id: "entrada", title: "Entrada", panorama: PANORAMAS.depto_entrada, exitYaw: 45 },
      { id: "sala", title: "Sala-comedor", panorama: PANORAMAS.depto_sala, exitYaw: 120 },
      { id: "dormitorio", title: "Dormitorio", panorama: PANORAMAS.depto_dormitorio, exitYaw: -60 },
      { id: "cocina", title: "Cocina", panorama: PANORAMAS.depto_cocina, exitYaw: 200 },
      { id: "balcon", title: "Balcón", panorama: PANORAMAS.depto_balcon, pitch: -15, yaw: 30 },
    ]),

  depto_premium: () =>
    buildWalkthrough([
      { id: "living", title: "Living", panorama: PANORAMAS.depto_sala, exitYaw: 90 },
      { id: "dormitorio", title: "Dormitorio king", panorama: PANORAMAS.depto_dormitorio, exitYaw: -45 },
      { id: "cocina", title: "Cocina americana", panorama: PANORAMAS.depto_cocina, exitYaw: 160 },
      { id: "bano", title: "Baño premium", panorama: PANORAMAS.depto_bano, pitch: -5 },
    ]),

  depto_familiar: () =>
    buildWalkthrough([
      { id: "sala", title: "Sala familiar", panorama: PANORAMAS.depto_sala, exitYaw: 0 },
      { id: "dorm1", title: "Dormitorio principal", panorama: PANORAMAS.depto_dormitorio, exitYaw: 90 },
      { id: "dorm2", title: "Segundo dormitorio", panorama: PANORAMAS.depto_dormitorio, exitYaw: -90, pitch: 5 },
      { id: "cocina", title: "Cocina", panorama: PANORAMAS.depto_cocina, exitYaw: 180 },
      { id: "bano", title: "Baño", panorama: PANORAMAS.depto_bano },
    ]),

  depto_ejecutivo: () =>
    buildWalkthrough([
      { id: "oficina", title: "Área de trabajo", panorama: PANORAMAS.depto_oficina, exitYaw: 120 },
      { id: "dormitorio", title: "Dormitorio", panorama: PANORAMAS.depto_dormitorio, exitYaw: -90 },
      { id: "cocina", title: "Cocina", panorama: PANORAMAS.depto_cocina, exitYaw: 45 },
      { id: "bano", title: "Baño", panorama: PANORAMAS.depto_bano },
    ]),

  depto_duplex: () =>
    buildWalkthrough([
      { id: "sala_n1", title: "Sala — Nivel 1", panorama: PANORAMAS.depto_sala, exitYaw: 60 },
      { id: "cocina", title: "Cocina gourmet", panorama: PANORAMAS.depto_cocina, exitYaw: 200 },
      { id: "dorm_n2", title: "Dormitorio — Nivel 2", panorama: PANORAMAS.depto_dormitorio, exitYaw: -30 },
      { id: "terraza", title: "Terraza privada", panorama: PANORAMAS.depto_terraza, pitch: -20, yaw: 0 },
    ]),

  /** Casa 2 pisos — 5 ambientes: sala, comedor, cocina, dormitorio y baño */
  casa_2pisos: () =>
    buildWalkthrough(
      [
        {
          id: "sala",
          title: "Sala — Piso 1",
          panorama: PANORAMAS.casa_sala,
          pitch: -5,
          yaw: 30,
          exitYaw: 80,
          exitPitch: -10,
        },
        {
          id: "comedor",
          title: "Comedor — Piso 1",
          panorama: PANORAMAS.casa_comedor,
          pitch: -3,
          yaw: 0,
          exitYaw: 140,
          backYaw: -100,
        },
        {
          id: "cocina",
          title: "Cocina — Piso 1",
          panorama: PANORAMAS.casa_cocina,
          pitch: -5,
          yaw: 45,
          exitYaw: -60,
          backYaw: 120,
        },
        {
          id: "dormitorio",
          title: "Dormitorio — Piso 2",
          panorama: PANORAMAS.casa_dormitorio,
          pitch: 0,
          yaw: 90,
          exitYaw: 30,
          backYaw: -140,
        },
        {
          id: "bano",
          title: "Baño — Piso 2",
          panorama: PANORAMAS.casa_bano,
          pitch: -8,
          yaw: 180,
          backYaw: -90,
        },
      ],
      {
        bidirectional: true,
        description: "Casa de 2 pisos · 5 ambientes",
      }
    ),

  sala_eventos: () =>
    buildWalkthrough([
      { id: "salon", title: "Salón principal", panorama: PANORAMAS.evento_salon, exitYaw: 45 },
      { id: "auditorio", title: "Vista auditorio", panorama: PANORAMAS.evento_auditorio, exitYaw: -60 },
      { id: "cocktail", title: "Área cocktail", panorama: PANORAMAS.depto_sala, exitYaw: 120 },
    ]),

  sala_garden: () =>
    buildWalkthrough([
      { id: "salon", title: "Salón", panorama: PANORAMAS.evento_salon, exitYaw: 90 },
      { id: "terraza", title: "Terraza", panorama: PANORAMAS.evento_terraza, pitch: -15, exitYaw: -45 },
      { id: "servicio", title: "Área de servicio", panorama: PANORAMAS.evento_servicio },
    ]),

  local_comercial: () =>
    buildWalkthrough([
      { id: "fachada", title: "Fachada", panorama: PANORAMAS.comercial_fachada, exitYaw: 180 },
      { id: "interior", title: "Interior", panorama: PANORAMAS.comercial_interior, exitYaw: -90 },
      { id: "bodega", title: "Bodega", panorama: PANORAMAS.comercial_bodega },
    ]),

  edificio: () =>
    buildWalkthrough([
      { id: "lobby", title: "Lobby", panorama: PANORAMAS.edificio_lobby, exitYaw: 90 },
      { id: "pasillo", title: "Pasillo", panorama: PANORAMAS.edificio_pasillo, exitYaw: 0 },
      { id: "escalera", title: "Escaleras", panorama: PANORAMAS.edificio_escalera },
    ]),
};
