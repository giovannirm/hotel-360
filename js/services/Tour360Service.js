/**
 * Motor de recorridos 360° propios — navegación entre ambientes con hotspots.
 * Inspirado en experiencias tipo Matterport, generado con Pannellum.
 */
export class Tour360Service {
  /** @type {WeakMap<HTMLElement, { viewer: object, sceneNav: HTMLElement }>} */
  #instances = new WeakMap();

  /**
   * @param {HTMLElement} container
   * @param {import('../data/spaces.data.js').Tour360} tour
   * @param {string} [sceneId]
   */
  render(container, tour, sceneId) {
    if (!container) return;

    if (tour?.provider !== "walkthrough" || !tour.scenes) {
      container.innerHTML = `<p class="tour-viewer__empty">Recorrido 360° no disponible.</p>`;
      return;
    }

    this.destroy(container);

    const viewerId = `tour-${Date.now()}`;
    const wrapper = document.createElement("div");
    wrapper.className = "tour-viewer__wrap";

    const nav = document.createElement("div");
    nav.className = "tour-scenes";

    const viewerEl = document.createElement("div");
    viewerEl.id = viewerId;
    viewerEl.className = "tour-viewer__pannellum";

    wrapper.appendChild(nav);
    wrapper.appendChild(viewerEl);
    container.innerHTML = "";
    container.appendChild(wrapper);

    const firstScene = sceneId ?? tour.firstScene;

    // @ts-ignore
    if (typeof pannellum === "undefined") {
      viewerEl.innerHTML = `<p class="tour-viewer__empty">No se pudo cargar el visor 360°.</p>`;
      return;
    }

    tour.sceneList.forEach((scene, i) => {
      const btn = document.createElement("button");
      btn.className = `tour-scenes__btn${scene.id === firstScene || (i === 0 && !sceneId) ? " is-active" : ""}`;
      btn.dataset.scene = scene.id;
      btn.textContent = scene.title;
      btn.type = "button";
      nav.appendChild(btn);
    });

    // @ts-ignore
    const viewer = pannellum.viewer(viewerId, {
      default: {
        firstScene,
        sceneFadeDuration: 600,
        autoLoad: true,
      },
      scenes: tour.scenes,
      showControls: true,
      compass: true,
      autoRotate: -1.2,
    });

    nav.querySelectorAll(".tour-scenes__btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        viewer.loadScene(btn.dataset.scene);
        nav.querySelectorAll(".tour-scenes__btn").forEach((b) => {
          b.classList.toggle("is-active", b === btn);
        });
      });
    });

    viewer.on("scenechange", (id) => {
      nav.querySelectorAll(".tour-scenes__btn").forEach((btn) => {
        btn.classList.toggle("is-active", btn.dataset.scene === id);
      });
    });

    this.#instances.set(container, { viewer, sceneNav: nav });
  }

  /**
   * @param {HTMLElement} container
   * @param {import('../data/spaces.data.js').Tour360} tour
   * @param {string} sceneId
   */
  loadScene(container, tour, sceneId) {
    const instance = this.#instances.get(container);
    if (instance?.viewer) {
      instance.viewer.loadScene(sceneId);
      instance.sceneNav?.querySelectorAll(".tour-scenes__btn").forEach((btn) => {
        btn.classList.toggle("is-active", btn.dataset.scene === sceneId);
      });
    } else {
      this.render(container, tour, sceneId);
    }
  }

  /** @param {HTMLElement} [container] */
  destroy(container) {
    if (!container) return;
    const instance = this.#instances.get(container);
    if (instance?.viewer?.destroy) {
      try {
        instance.viewer.destroy();
      } catch {
        /* noop */
      }
    }
    this.#instances.delete(container);
    container.innerHTML = "";
  }
}
