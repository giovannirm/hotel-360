import { APP_CONFIG } from "../config/app.config.js";
import { SPACES } from "../data/spaces.data.js";

/**
 * Repository — patrón Repository para acceso a datos de espacios.
 */
export class SpaceRepository {
  /** @returns {import('../data/spaces.data.js').Space[]} */
  getAll() {
    return SPACES;
  }

  /** @param {string} id */
  getById(id) {
    return SPACES.find((s) => s.id === id) ?? null;
  }

  /** @param {string} category */
  getByCategory(category) {
    if (category === "todos") return this.getAll();
    return SPACES.filter((s) => s.category === category);
  }

  getStats() {
    return APP_CONFIG.stats;
  }
}
