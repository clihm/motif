/* ==========================================================
   MOTIF — shared behavior
   ========================================================== */

function initNav() {
  const burger = document.getElementById("navBurger");
  const drawer = document.getElementById("navDrawer");
  if (burger && drawer) {
    burger.addEventListener("click", () => {
      const open = drawer.classList.toggle("hidden") === false;
      burger.setAttribute("aria-expanded", open);
    });
  }
}

function initReveal() {
  const els = document.querySelectorAll(".reveal");
  if (!("IntersectionObserver" in window)) {
    els.forEach(el => el.classList.add("is-visible"));
    return;
  }
  const obs = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add("is-visible");
        obs.unobserve(entry.target);
      }
    });
  }, { threshold: 0.1 });
  els.forEach(el => obs.observe(el));
}

/**
 * Renders a single wallpaper card for the masonry grid.
 * Aspect ratio is set inline from the source dimensions so the
 * column layout reflows naturally without layout shift.
 */
function wallpaperCardHTML(w) {
  return `
    <a href="wallpaper.html?id=${w.id}" class="group relative block overflow-hidden rounded-xl bg-[#1B181D] break-inside-avoid">
      <div style="aspect-ratio:${w.w}/${w.h};">
        <img src="${w.img}" alt="${w.title} — ${w.category.toLowerCase()} wallpaper by ${w.photographer}"
             loading="lazy"
             class="h-full w-full object-cover transition duration-500 ease-out group-hover:scale-105" />
      </div>
      <div class="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/75 via-black/0 to-black/0 opacity-0 transition duration-300 group-hover:opacity-100"></div>
      <div class="pointer-events-none absolute inset-x-0 bottom-0 translate-y-2 p-3 opacity-0 transition duration-300 group-hover:translate-y-0 group-hover:opacity-100">
        <p class="font-display text-[15px] text-[#F5F2EC]">${w.title}</p>
        <p class="font-mono text-[10px] uppercase tracking-wider text-[#C9C4BA]">${w.photographer}</p>
      </div>
      <span class="absolute right-2.5 top-2.5 rounded-full bg-black/50 px-2 py-1 font-mono text-[10px] uppercase tracking-wide text-[#F5F2EC] backdrop-blur-sm opacity-0 transition duration-300 group-hover:opacity-100">
        ${w.category}
      </span>
    </a>
  `;
}

document.addEventListener("DOMContentLoaded", () => {
  initNav();
  initReveal();
});
