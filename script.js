document.addEventListener("DOMContentLoaded", () => {
  const carousel = document.querySelector('#textoRaro');
  if (carousel) {
    new bootstrap.Carousel(carousel, {
      interval: 2000,
      ride: 'carousel'
    });
  }
});
document.addEventListener("DOMContentLoaded", () => {
  const buttonOpciones = document.getElementById("btnOpciones");
  const mainContainer = document.getElementById("main-container");

  if (buttonOpciones && mainContainer) {
    buttonOpciones.addEventListener("click", (e) => {
      e.preventDefault();

      const existing = document.getElementById("mobile-options");

      if (!existing) {
        const lista = document.createElement("div");
        lista.id = "mobile-options";
        lista.className = "list-group m-3";

        lista.innerHTML = `
          <a href="#" class="list-group-item list-group-item-action">Opción 1</a>
          <a href="#" class="list-group-item list-group-item-action">Opción 2</a>
          <a href="#" class="list-group-item list-group-item-action">Opción 3</a>
          <a href="#" class="list-group-item list-group-item-action">Opción 4</a>
        `;
        mainContainer.prepend(lista);
      } else {
        existing.remove();
      }
    });
  }
});