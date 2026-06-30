import { Events } from "../core/EventBus.js";
import { escapeHtml } from "../utils/dom.js";

const CATEGORY_LABELS = {
  minidepartamento: "Minidepartamento",
  evento: "Sala de eventos",
  comercial: "Local comercial",
};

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

/**
 * Vista de detalle completa del inmueble (modal pantalla completa).
 */
export class SpaceDetailModal {
  /** @param {HTMLElement} el @param {import('../services/SpaceRepository.js').SpaceRepository} repo @param {import('../services/Tour360Service.js').Tour360Service} tourService @param {import('../services/WhatsappService.js').WhatsappService} whatsapp @param {import('../core/EventBus.js').EventBus} bus */
  constructor(el, repo, tourService, whatsapp, bus) {
    this.el = el;
    this.repo = repo;
    this.tourService = tourService;
    this.whatsapp = whatsapp;
    this.bus = bus;
    this.activeTab = "tour";
    this.currentSpaceId = null;

    bus.on(Events.SPACE_DETAIL_OPEN, (payload) => this.open(payload.spaceId));

    el.querySelectorAll("[data-close]").forEach((node) => {
      node.addEventListener("click", () => this.close());
    });

    el.addEventListener("click", (e) => {
      const tab = /** @type {HTMLElement} */ (e.target.closest("[data-tab]"));
      if (!tab || !el.classList.contains("is-open")) return;
      this.#switchTab(tab.dataset.tab);
    });

    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape" && this.el.classList.contains("is-open")) this.close();
    });
  }

  /** @param {string} spaceId */
  open(spaceId) {
    const space = this.repo.getById(spaceId);
    if (!space) return;

    this.currentSpaceId = spaceId;
    this.el.dataset.spaceId = spaceId;
    this.activeTab = "tour";

    const body = this.el.querySelector(".detail__body");
    if (!body) return;

    body.innerHTML = this.#renderContent(space);

    this.el.querySelectorAll(".detail__tabs [data-tab]").forEach((btn) => {
      btn.classList.toggle("is-active", btn.dataset.tab === "tour");
    });

    this.#showPanel("tour");
    this.#loadTour(space);

    this.el.classList.add("is-open");
    this.el.setAttribute("aria-hidden", "false");
    document.body.classList.add("no-scroll");
  }

  /** @param {import('../data/spaces.data.js').Space} space */
  #renderContent(space) {
    return `
      <aside class="detail__sidebar">
        <span class="space-card__tier ${TIER_CLASSES[space.tier] ?? ""}">${escapeHtml(space.tier)}</span>
        <span class="detail__code">${escapeHtml(space.unitCode ?? "")}</span>
        <h2 class="detail__title">${escapeHtml(space.name)}</h2>
        <p class="detail__category">${CATEGORY_LABELS[space.category]} · Piso ${space.floor ?? "—"}</p>

        <div class="detail__prices">
          ${this.#priceRow("Por noche", space.priceNight)}
          ${this.#priceRow("Por mes", space.priceMonth)}
          ${this.#priceRow("Por evento", space.priceEvent)}
        </div>

        <div class="detail__meta-list">
          <div><strong>${space.size}</strong><span>Superficie</span></div>
          <div><strong>${escapeHtml(space.capacity)}</strong><span>Capacidad</span></div>
        </div>

        <div class="detail__sidebar-actions">
          <a href="${this.whatsapp.buildUrl("reservar", space)}" class="btn btn--whatsapp btn--block" target="_blank" rel="noopener">
            Cotizar / Reservar
          </a>
          <a href="${this.whatsapp.buildUrl("info", space)}" class="btn btn--outline btn--block" target="_blank" rel="noopener">
            Más información
          </a>
        </div>
      </aside>

      <div class="detail__main">
        <nav class="detail__tabs">
          <button class="detail__tab is-active" data-tab="tour">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="m16 13 5.223 3.482a.5.5 0 0 0 .777-.416V7.87a.5.5 0 0 0-.752-.432L16 10.5"/><rect x="2" y="6" width="14" height="12" rx="2"/></svg>
            Recorrido 360°
          </button>
          <button class="detail__tab" data-tab="info">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="10"/><path d="M12 16v-4M12 8h.01"/></svg>
            Información
          </button>
          <button class="detail__tab" data-tab="gallery">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="3" y="3" width="18" height="18" rx="2"/><circle cx="8.5" cy="8.5" r="1.5"/><path d="m21 15-5-5L5 21"/></svg>
            Fotos (${space.images.gallery.length})
          </button>
        </nav>

        <div class="detail__panel is-active" data-panel="tour">
          <div class="detail__tour-intro">
            <p>
              <strong>${escapeHtml(space.tour360.description ?? "Recorrido virtual del inmueble")}.</strong>
              Navega entre los 5 ambientes con los botones de arriba o las flechas dentro del visor 360°.
              ${space.tour360.sceneList?.length ? `Ambientes: ${space.tour360.sceneList.map((s) => s.title).join(" · ")}.` : ""}
            </p>
          </div>
          <div class="detail__tour-viewer tour-viewer"></div>
        </div>

        <div class="detail__panel" data-panel="info">
          <div class="detail__info">
            <h3>Sobre este espacio</h3>
            <p class="detail__description">${escapeHtml(space.description)}</p>

            ${space.highlights?.length ? `
              <h4>Destacados</h4>
              <ul class="detail__highlights">
                ${space.highlights.map((h) => `<li>${escapeHtml(h)}</li>`).join("")}
              </ul>
            ` : ""}

            <h4>Comodidades incluidas</h4>
            <ul class="detail__amenities">
              ${space.amenities.map((a) => `<li>${escapeHtml(a)}</li>`).join("")}
            </ul>
          </div>
        </div>

        <div class="detail__panel" data-panel="gallery">
          <div class="detail__gallery">
            ${space.images.gallery
              .map(
                (img) => `
              <figure class="detail__figure">
                <img src="${img.src}" alt="${escapeHtml(img.label)}" loading="lazy" />
                <figcaption>${escapeHtml(img.label)}</figcaption>
              </figure>
            `
              )
              .join("")}
          </div>
        </div>
      </div>
    `;
  }

  /** @param {string} label @param {number|null|undefined} value */
  #priceRow(label, value) {
    if (!value) return "";
    return `
      <div class="detail__price-row">
        <span>${label}</span>
        <strong>S/ ${value.toLocaleString("es-PE")}</strong>
      </div>`;
  }

  /** @param {import('../data/spaces.data.js').Space} space */
  #loadTour(space) {
    const viewer = this.el.querySelector(".detail__tour-viewer");
    if (viewer) this.tourService.render(viewer, space.tour360);
  }

  /** @param {string} tab */
  #switchTab(tab) {
    if (!tab) return;
    this.activeTab = tab;

    this.el.querySelectorAll("[data-tab]").forEach((btn) => {
      btn.classList.toggle("is-active", btn.dataset.tab === tab);
    });
    this.#showPanel(tab);

    if (tab === "tour" && this.currentSpaceId) {
      const space = this.repo.getById(this.currentSpaceId);
      if (space) this.#loadTour(space);
    } else {
      const viewer = this.el.querySelector(".detail__tour-viewer");
      this.tourService.destroy(viewer);
    }
  }

  /** @param {string} tab */
  #showPanel(tab) {
    this.el.querySelectorAll(".detail__panel").forEach((panel) => {
      panel.classList.toggle("is-active", panel.dataset.panel === tab);
    });
  }

  close() {
    const viewer = this.el.querySelector(".detail__tour-viewer");
    this.tourService.destroy(viewer);
    this.el.classList.remove("is-open");
    this.el.setAttribute("aria-hidden", "true");
    document.body.classList.remove("no-scroll");
    this.currentSpaceId = null;
  }
}
