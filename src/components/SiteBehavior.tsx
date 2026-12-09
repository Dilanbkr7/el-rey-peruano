"use client";

import { useEffect } from "react";

/**
 * Reemplaza el JavaScript de Hostinger Builder con lo mínimo que el sitio necesita:
 *  - animaciones de entrada ("slide") al hacer scroll,
 *  - menú hamburguesa en móvil,
 *  - formulario "Accede a nuestras promociones" (igual que el original: lleva a /ceviches),
 *  - botón del carrito (lleva a "Cómo ordenar").
 */
export default function SiteBehavior() {
  useEffect(() => {
    const limpiar: Array<() => void> = [];

    // 1) Animaciones de entrada
    const animables = Array.from(document.querySelectorAll<HTMLElement>('[data-animation-state="idle"]'));
    const reducir = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reducir || !("IntersectionObserver" in window)) {
      animables.forEach((el) => (el.dataset.animationState = "active"));
    } else {
      const io = new IntersectionObserver(
        (entradas) => {
          for (const e of entradas) {
            if (e.isIntersecting) {
              (e.target as HTMLElement).dataset.animationState = "active";
              io.unobserve(e.target);
            }
          }
        },
        { rootMargin: "0px", threshold: 0 }
      );
      animables.forEach((el) => io.observe(el));
      limpiar.push(() => io.disconnect());
    }
    // Las imágenes animadas necesitan la clase "loaded" (como en el original)
    document.querySelectorAll<HTMLElement>('[data-animation-role="image"]').forEach((caja) => {
      const img = caja.querySelector("img");
      const marcar = () => caja.classList.add("loaded");
      if (!img || (img.complete && img.naturalWidth > 0)) marcar();
      else {
        img.addEventListener("load", marcar, { once: true });
        img.addEventListener("error", marcar, { once: true });
      }
    });

    // 2) Menú hamburguesa (móvil)
    document.querySelectorAll<HTMLButtonElement>(".block-header__hamburger-menu").forEach((boton) => {
      const header = boton.closest("header");
      const menu = header?.querySelector<HTMLElement>(".block-header-layout-mobile__dropdown");
      if (!menu) return;
      boton.setAttribute("aria-expanded", "false");
      const alternar = (abrir?: boolean) => {
        const abierto = abrir ?? !boton.classList.contains("burger--open");
        boton.classList.toggle("burger--open", abierto);
        menu.classList.toggle("block-header-layout-mobile__dropdown--open", abierto);
        boton.setAttribute("aria-expanded", String(abierto));
      };
      const onClick = () => alternar();
      const onLink = (e: Event) => {
        if ((e.target as HTMLElement).closest("a")) alternar(false);
      };
      boton.addEventListener("click", onClick);
      menu.addEventListener("click", onLink);
      limpiar.push(() => {
        boton.removeEventListener("click", onClick);
        menu.removeEventListener("click", onLink);
      });
    });

    // 3) Formulario de promociones del pie de página
    document.querySelectorAll<HTMLFormElement>("form.form__control").forEach((form) => {
      const input = form.querySelector<HTMLInputElement>("input");
      if (input) input.required = true;
      const onSubmit = (e: Event) => {
        e.preventDefault();
        if (input && !input.value.trim()) {
          input.setCustomValidity("Nombre es obligatorio");
          input.reportValidity();
          input.setCustomValidity("");
          return;
        }
        window.location.href = "/ceviches";
      };
      form.addEventListener("submit", onSubmit);
      limpiar.push(() => form.removeEventListener("submit", onSubmit));
    });

    // 4) Carrito (la tienda de Hostinger no se migra): lleva a "Cómo ordenar"
    document.querySelectorAll<HTMLButtonElement>(".block-header-cart__button").forEach((b) => {
      const ir = () => (window.location.href = "/como-ordenar");
      b.addEventListener("click", ir);
      limpiar.push(() => b.removeEventListener("click", ir));
    });

    return () => limpiar.forEach((f) => f());
  }, []);

  return null;
}
