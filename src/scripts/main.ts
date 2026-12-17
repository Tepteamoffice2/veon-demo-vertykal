// Homepage behaviour: mobile menu, preselecting a complex in the form, axis fill on the index board.
// Everything works without this script; it only adds state. Respects prefers-reduced-motion.
const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

/* ---- Mobile menu ---- */
const burger = document.querySelector<HTMLButtonElement>(".site-header__burger");
const panel = document.getElementById("mobile-menu");
function setMenu(open: boolean, returnFocus = false): void {
  if (!burger || !panel) return;
  burger.setAttribute("aria-expanded", String(open));
  burger.setAttribute("aria-label", open ? "Закрити меню" : "Відкрити меню");
  panel.classList.toggle("is-open", open);
  document.documentElement.classList.toggle("menu-open", open);
  if (open) panel.querySelector<HTMLElement>("a, [tabindex='0']")?.focus();
  else if (returnFocus) burger.focus();
}
burger?.addEventListener("click", () => setMenu(burger.getAttribute("aria-expanded") !== "true"));
panel?.querySelectorAll("[data-close-menu]").forEach((a) => a.addEventListener("click", () => setMenu(false)));
document.addEventListener("keydown", (e) => {
  if (e.key === "Escape" && burger?.getAttribute("aria-expanded") === "true") setMenu(false, true);
});
window.matchMedia("(min-width: 1200px)").addEventListener("change", (e) => { if (e.matches) setMenu(false); });

/* ---- Preselect a complex in the consultation form ---- */
const select = document.querySelector<HTMLSelectElement>("#f-zhk");
const status = document.querySelector<HTMLElement>("#f-zhk-status");
const selectWrap = document.querySelector<HTMLElement>("#f-zhk-wrap");
document.querySelectorAll<HTMLAnchorElement>("a[data-zhk]").forEach((a) => {
  a.addEventListener("click", () => {
    const name = a.dataset.zhk ?? "";
    if (!select) return;
    select.value = name;
    if (status) status.textContent = `Обрано: ЖК ${name}`;
    if (!reduce && selectWrap) {
      selectWrap.classList.remove("is-flash");
      window.setTimeout(() => selectWrap.classList.add("is-flash"), reduce ? 0 : 450);
      window.setTimeout(() => selectWrap.classList.remove("is-flash"), 1200);
    }
  });
});
select?.addEventListener("change", () => {
  if (status) status.textContent = select.value ? `Обрано: ЖК ${select.value}` : "";
});
// The demo form never sends: the submit button is disabled; guard against any implicit submit.
document.querySelector<HTMLFormElement>("#consult-form")?.addEventListener("submit", (e) => e.preventDefault());

/* ---- Axis fill on the index board ---- */
const board = document.querySelector<HTMLElement>("#kompleksy");
const wrap = board?.querySelector<HTMLElement>(".wrap");
const fill = board?.querySelector<HTMLElement>(".axis__fill");
const rows = Array.from(document.querySelectorAll<HTMLElement>("[data-zhk-row]"));
if (board && wrap && fill && rows.length && !reduce && "IntersectionObserver" in window) {
  board.classList.add("is-tracking");
  let current = -1;
  const apply = (): void => {
    rows.forEach((r, i) => {
      r.classList.toggle("is-current", i === current);
      r.classList.toggle("is-passed", i < current);
    });
    const h = wrap.offsetHeight || 1;
    let to = 0;
    if (current >= 0) {
      const marker = rows[current].querySelector<HTMLElement>(".zhk__marker");
      const r = rows[current];
      to = r.offsetTop + (marker ? marker.offsetTop + marker.offsetHeight : r.offsetHeight / 2);
      // rows are positioned inside the list; add the list offset inside the wrap
      const list = r.offsetParent as HTMLElement | null;
      if (list && list !== wrap) to += list.offsetTop;
    }
    fill.style.setProperty("--fill", String(Math.min(1, to / h)));
  };
  const io = new IntersectionObserver(
    (entries) => {
      for (const e of entries) {
        if (e.isIntersecting) current = rows.indexOf(e.target as HTMLElement);
      }
      apply();
    },
    { rootMargin: "-45% 0px -50% 0px", threshold: 0 },
  );
  rows.forEach((r) => io.observe(r));
  // After the last row, the axis is fully yellow.
  const end = new IntersectionObserver((entries) => {
    for (const e of entries) {
      if (!e.isIntersecting && e.boundingClientRect.top < 0) fill.style.setProperty("--fill", "1");
    }
  });
  end.observe(rows[rows.length - 1]);
  fill.style.setProperty("--fill", "0");
  window.addEventListener("resize", apply, { passive: true });
}
