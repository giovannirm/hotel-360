import { Events } from "../core/EventBus.js";
import { SpaceCardFactory } from "./SpaceCard.js";

/**
 * Grilla de espacios — clic abre vista de detalle.
 */
export class SpaceGrid {
  /** @param {HTMLElement} el @param {import('../services/SpaceRepository.js').SpaceRepository} repo @param {import('../core/EventBus.js').EventBus} bus @param {SpaceCardFactory} cardFactory */
  constructor(el, repo, bus, cardFactory) {
    this.el = el;
    this.repo = repo;
    this.bus = bus;
    this.cardFactory = cardFactory;
    this.filter = "todos";

    bus.on(Events.FILTER_CHANGED, (category) => {
      this.filter = category;
      this.render();
    });

    this.el.addEventListener("click", (e) => {
      const card = /** @type {HTMLElement} */ (e.target.closest("[data-action='detail']"));
      if (!card?.dataset.id) return;
      this.bus.emit(Events.SPACE_DETAIL_OPEN, { spaceId: card.dataset.id });
    });

    this.el.addEventListener("keydown", (e) => {
      if (e.key !== "Enter" && e.key !== " ") return;
      const card = /** @type {HTMLElement} */ (e.target.closest("[data-action='detail']"));
      if (!card?.dataset.id) return;
      e.preventDefault();
      this.bus.emit(Events.SPACE_DETAIL_OPEN, { spaceId: card.dataset.id });
    });
  }

  render() {
    const spaces = this.repo.getByCategory(this.filter);

    if (!spaces.length) {
      this.el.innerHTML = `<div class="spaces-empty"><p>No hay espacios en esta categoría.</p></div>`;
      return;
    }

    this.el.innerHTML = spaces.map((s) => this.cardFactory.create(s)).join("");

    const countEl = document.querySelector("[data-count]");
    if (countEl) countEl.textContent = String(spaces.length);
  }
}
