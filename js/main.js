import { EventBus } from "./core/EventBus.js";
import { SpaceRepository } from "./services/SpaceRepository.js";
import { WhatsappService } from "./services/WhatsappService.js";
import { Tour360Service } from "./services/Tour360Service.js";
import { SpaceCardFactory } from "./components/SpaceCard.js";
import { SpaceGrid } from "./components/SpaceGrid.js";
import { FilterBar } from "./components/FilterBar.js";
import { SpaceDetailModal } from "./components/SpaceDetailModal.js";
import { Navigation } from "./components/Navigation.js";

class App {
  constructor() {
    this.bus = new EventBus();
    this.repo = new SpaceRepository();
    this.whatsapp = new WhatsappService();
    this.tourService = new Tour360Service();
    this.cardFactory = new SpaceCardFactory();
  }

  init() {
    new Navigation(document.querySelector(".nav"));
    new FilterBar(document.querySelector(".filter-bar"), this.bus);
    new SpaceGrid(document.getElementById("spacesGrid"), this.repo, this.bus, this.cardFactory).render();
    new SpaceDetailModal(
      document.getElementById("detailModal"),
      this.repo,
      this.tourService,
      this.whatsapp,
      this.bus
    );

    this.#bindWhatsappLinks();
    this.#bindStats();
  }

  #bindWhatsappLinks() {
    const url = this.whatsapp.buildUrl("general");
    document.querySelectorAll("[data-whatsapp]").forEach((el) => {
      el.setAttribute("href", url);
    });
  }

  #bindStats() {
    const stats = this.repo.getStats();
    const map = {
      "[data-stat-apartments]": stats.apartments,
      "[data-stat-events]": stats.eventRooms,
      "[data-stat-commercial]": stats.commercial,
    };
    Object.entries(map).forEach(([sel, val]) => {
      const el = document.querySelector(sel);
      if (el) el.textContent = String(val);
    });
  }
}

document.addEventListener("DOMContentLoaded", () => {
  try {
    new App().init();
  } catch (err) {
    console.error("[Hotel 360] Error al iniciar:", err);
    const grid = document.getElementById("spacesGrid");
    if (grid) {
      grid.innerHTML = `
        <div class="spaces-empty spaces-empty--error">
          <p>Error al cargar los espacios.</p>
          <small>${err instanceof Error ? err.message : String(err)}</small>
        </div>`;
    }
  }
});
