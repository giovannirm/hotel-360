import { escapeHtml } from "../utils/dom.js";

const TIER_CLASSES = {
  Básico: "tier--basic",
  Clásico: "tier--classic",
  Premium: "tier--premium",
  Familiar: "tier--family",
  Ejecutivo: "tier--exec",
  Duplex: "tier--duplex",
  Eventos: "tier--event",
  Comercial: "tier--commercial",
};

const CATEGORY_LABELS = {
  minidepartamento: "Minidepartamento",
  evento: "Sala de eventos",
  comercial: "Local comercial",
};

/**
 * Tarjetas compactas — el detalle completo se abre al hacer clic.
 */
export class SpaceCardFactory {
  /** @param {import('../data/spaces.data.js').Space} space */
  create(space) {
    const fromPrice = this.#getFromPrice(space);

    return `
      <article class="space-card" data-id="${space.id}" data-action="detail" role="button" tabindex="0" aria-label="Ver detalle de ${escapeHtml(space.name)}">
        <div class="space-card__media">
          <img src="${space.images.cover}" alt="${escapeHtml(space.name)}" loading="lazy" />
          <div class="space-card__overlay">
            <span class="space-card__cta">Ver inmueble →</span>
          </div>
          <div class="space-card__badges">
            <span class="space-card__tier ${TIER_CLASSES[space.tier] ?? ""}">${escapeHtml(space.tier)}</span>
            <span class="space-card__tour-badge">
              <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="10"/><path d="M12 2a14.5 14.5 0 0 0 0 20"/></svg>
              Tour 360°
            </span>
          </div>
        </div>
        <div class="space-card__body">
          <span class="space-card__category">${CATEGORY_LABELS[space.category]}${space.unitCode ? ` · ${escapeHtml(space.unitCode)}` : ""}</span>
          <h3 class="space-card__title">${escapeHtml(space.name)}</h3>
          <p class="space-card__short">${escapeHtml(space.shortDesc ?? space.description.slice(0, 60) + "…")}</p>
          <div class="space-card__footer">
            <div class="space-card__meta">
              <span>${space.size}</span>
              <span>${space.capacity}</span>
            </div>
            ${fromPrice ? `<div class="space-card__from">${fromPrice}</div>` : ""}
          </div>
        </div>
      </article>
    `;
  }

  /** @param {import('../data/spaces.data.js').Space} space */
  #getFromPrice(space) {
    if (space.priceNight) return `Desde <strong>S/ ${space.priceNight}</strong>/noche`;
    if (space.priceMonth) return `Desde <strong>S/ ${space.priceMonth.toLocaleString("es-PE")}</strong>/mes`;
    if (space.priceEvent) return `Desde <strong>S/ ${space.priceEvent}</strong>/evento`;
    return null;
  }
}
