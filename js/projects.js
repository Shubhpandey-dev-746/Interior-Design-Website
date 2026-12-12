document.addEventListener("DOMContentLoaded", () => {
  const filterTabs = document.querySelectorAll(".filter-tab");
  const workItems = document.querySelectorAll(".work-item");

  filterTabs.forEach((tab) => {
    tab.addEventListener("click", () => {

      filterTabs.forEach((t) => t.classList.remove("active"));
      tab.classList.add("active");

      const selectedCategory = tab.dataset.filter;

      workItems.forEach((item) => {
        const isMatch =
          selectedCategory === "all" ||
          item.dataset.category === selectedCategory;

        if (isMatch) {
          item.classList.remove("is-hidden");
          item.style.opacity = "0";
          item.style.transform = "translateY(10px)";

          requestAnimationFrame(() => {
            item.style.transition = "opacity 0.35s ease, transform 0.35s ease";
            item.style.opacity = "1";
            item.style.transform = "translateY(0)";
          });
        } else {
          item.classList.add("is-hidden");
        }
      });
    });
  });


  workItems.forEach((item) => {
    const media = item.querySelector(".work-media");
    if (!media) return;

    media.style.cursor = "zoom-in";
    media.addEventListener("click", () => {
      const img = item.querySelector("img");
      const title = item.querySelector("h2")?.textContent || "";
      const spec = item.querySelector(".work-spec")?.textContent || "";

      openLightbox(img.src, title, spec);
    });
  });

  function openLightbox(src, title, spec) {
    const overlay = document.createElement("div");
    overlay.style.cssText = `
      position: fixed; inset: 0; z-index: 9999;
      background: rgba(14, 14, 13, 0.88);
      backdrop-filter: blur(6px);
      display: flex; flex-direction: column;
      align-items: center; justify-content: center;
      padding: 1.5rem; cursor: zoom-out;
    `;

    overlay.innerHTML = `
      <div style="max-width: 900px; width: 100%; text-align: center; cursor: default;" onclick="event.stopPropagation()">
        <img src="${src}" alt="${title}" style="width: 100%; max-height: 72vh; object-fit: cover; border-radius: 6px; margin-bottom: 1rem;" />
        <h3 style="color: #faf8f5; font-family: 'Playfair Display', Georgia, serif; font-size: 1.4rem; font-weight: 400; margin-bottom: 0.3rem;">${title}</h3>
        <p style="color: rgba(250, 248, 245, 0.72); font-size: 0.85rem;">${spec}</p>
        <button id="closeLightboxBtn" style="margin-top: 1.1rem; background: none; border: 1px solid rgba(255,255,255,0.35); color: #faf8f5; padding: 0.4rem 1.2rem; font-size: 0.75rem; letter-spacing: 0.14em; text-transform: uppercase; cursor: pointer;">Close (Esc)</button>
      </div>
    `;

    document.body.appendChild(overlay);

    const close = () => {
      overlay.remove();
      document.removeEventListener("keydown", onEsc);
    };

    const onEsc = (e) => {
      if (e.key === "Escape") close();
    };

    overlay.addEventListener("click", close);
    overlay.querySelector("#closeLightboxBtn").addEventListener("click", close);
    document.addEventListener("keydown", onEsc);
  }
});
