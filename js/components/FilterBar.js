import { Events } from "../core/EventBus.js";

/**
 * Component — barra de filtros por categoría.
 */
export class FilterBar {
  /** @param {HTMLElement} el @param {import('../core/EventBus.js').EventBus} bus */
  constructor(el, bus) {
    this.el = el;
    this.bus = bus;

    el.addEventListener("click", (e) => {
      const btn = /** @type {HTMLElement} */ (e.target.closest(".filter-bar__btn"));
      if (!btn) return;

      el.querySelectorAll(".filter-bar__btn").forEach((b) => b.classList.remove("is-active"));
      btn.classList.add("is-active");
      this.bus.emit(Events.FILTER_CHANGED, btn.dataset.filter);
    });
  }
}
