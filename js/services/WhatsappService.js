import { APP_CONFIG } from "../config/app.config.js";
import { formatPrice } from "../utils/dom.js";

/**
 * Strategy — distintas plantillas de mensaje según intención del usuario.
 */
const MESSAGE_STRATEGIES = {
  info: (space) => [
    `Hola ${APP_CONFIG.contact.advisorName},`,
    "",
    `Quiero más información sobre: *${space.name}*`,
    "",
    ...buildPriceLines(space),
    "",
    "¿Podrían confirmarme disponibilidad y condiciones?",
  ],

  reservar: (space) => [
    `Hola ${APP_CONFIG.contact.advisorName},`,
    "",
    `Quiero reservar: *${space.name}*`,
    "",
    ...buildPriceLines(space),
    "",
    "¿Tienen disponibilidad? Me gustaría proceder con la reserva.",
  ],

  tour: (space) => [
    `Hola ${APP_CONFIG.contact.advisorName},`,
    "",
    `Vi el recorrido 360° de *${space.name}* y me interesa conocer más.`,
    "",
    "¿Podrían coordinar una visita presencial o enviarme más detalles?",
  ],

  general: () => [
    `Hola ${APP_CONFIG.contact.advisorName},`,
    "",
    `Me interesa conocer los espacios disponibles en ${APP_CONFIG.brand.name}.`,
    "¿Podrían asesorarme?",
  ],
};

/** @param {import('../data/spaces.data.js').Space} space */
function buildPriceLines(space) {
  const lines = [];
  if (space.priceNight) lines.push(`• Precio por noche: ${formatPrice(space.priceNight)}`);
  if (space.priceMonth) lines.push(`• Precio por mes: ${formatPrice(space.priceMonth)}`);
  if (space.priceEvent) lines.push(`• Precio por evento: ${formatPrice(space.priceEvent)}`);
  return lines;
}

export class WhatsappService {
  /** @param {'info'|'reservar'|'tour'|'general'} intent @param {import('../data/spaces.data.js').Space} [space] */
  buildUrl(intent, space) {
    const strategy = MESSAGE_STRATEGIES[intent] ?? MESSAGE_STRATEGIES.general;
    const lines = space ? strategy(space) : MESSAGE_STRATEGIES.general();
    const text = encodeURIComponent(lines.join("\n"));
    return `https://wa.me/${APP_CONFIG.contact.whatsapp}?text=${text}`;
  }
}
