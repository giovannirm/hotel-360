/**
 * Component — navegación responsive.
 */
export class Navigation {
  /** @param {HTMLElement} navEl */
  constructor(navEl) {
    const toggle = navEl.querySelector(".nav__toggle");
    const links = navEl.querySelector(".nav__links");

    toggle?.addEventListener("click", () => {
      links?.classList.toggle("is-open");
      toggle.classList.toggle("is-active");
    });

    links?.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", () => {
        links.classList.remove("is-open");
        toggle?.classList.remove("is-active");
      });
    });

    window.addEventListener("scroll", () => {
      navEl.classList.toggle("is-scrolled", window.scrollY > 40);
    });
  }
}
