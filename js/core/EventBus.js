/**
 * Pub/Sub — Observer pattern para comunicación desacoplada entre componentes.
 */
export class EventBus {
  /** @type {Map<string, Set<Function>>} */
  #listeners = new Map();

  /** @param {string} event @param {Function} callback */
  on(event, callback) {
    if (!this.#listeners.has(event)) this.#listeners.set(event, new Set());
    this.#listeners.get(event).add(callback);
    return () => this.off(event, callback);
  }

  /** @param {string} event @param {Function} callback */
  off(event, callback) {
    this.#listeners.get(event)?.delete(callback);
  }

  /** @param {string} event @param {unknown} [payload] */
  emit(event, payload) {
    this.#listeners.get(event)?.forEach((cb) => cb(payload));
  }
}

export const Events = {
  FILTER_CHANGED: "filter:changed",
  MODAL_OPEN: "modal:open",
  MODAL_CLOSE: "modal:close",
  TOUR_OPEN: "tour:open",
  TOUR_SCENE_CHANGE: "tour:scene:change",
  SPACE_DETAIL_OPEN: "space:detail:open",
};
