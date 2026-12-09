(() => {
  const PREFIX = "critical-note-";

  function show(noteEl, key) {
    const overlay = document.createElement("div");
    overlay.className = "critical-overlay";
    overlay.innerHTML = `
      <div class="critical-modal" role="dialog" aria-modal="true">
        <button class="critical-close" aria-label="Cerrar">&times;</button>
        <div class="critical-body">${noteEl.innerHTML}</div>
        <label class="critical-remember">
          <input type="checkbox"> No volver a mostrar
        </label>
      </div>`;

    const close = () => {
      if (overlay.querySelector("input").checked) {
        localStorage.setItem(key, "dismissed");
      }
      overlay.remove();
    };

    overlay.querySelector(".critical-close").addEventListener("click", close);
    overlay.addEventListener("click", (e) => {
      if (e.target === overlay) close();
    });
    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape") close();
    });

    document.body.appendChild(overlay);
  }

  document.addEventListener("click", (e) => {
    const link = e.target.closest("a[data-critical]");
    if (!link) return;

    const name = link.dataset.critical;
    const key = PREFIX + name;
    if (localStorage.getItem(key) === "dismissed") return; // deja pasar el link

    const noteEl = document.getElementById("note-" + name);
    if (!noteEl) return;

    e.preventDefault();
    show(noteEl, key);
  });
})();
