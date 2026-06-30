/**
 * Store — patrón State centralizado (flux simplificado).
 */
export class Store {
  /** @param {Record<string, unknown>} initial */
  constructor(initial = {}) {
    /** @type {Record<string, unknown>} */
    this.state = { ...initial };
    /** @type {Set<Function>} */
    this.#subscribers = new Set();
  }

  /** @type {Set<Function>} */
  #subscribers;

  /** @param {Record<string, unknown>} partial */
  setState(partial) {
    this.state = { ...this.state, ...partial };
    this.#notify();
  }

  subscribe(fn) {
    this.#subscribers.add(fn);
    return () => this.#subscribers.delete(fn);
  }

  #notify() {
    this.#subscribers.forEach((fn) => fn(this.state));
  }
}
