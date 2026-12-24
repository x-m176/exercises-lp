/* =========================================
   CAFÉ MORI — script.js
   ========================================= */

const nav = document.getElementById("nav");
const navToggle = document.getElementById("navToggle");

/* ---------- ハンバーガーメニューの開閉 ---------- */
function setMenuOpen(open) {
  nav.classList.toggle("is-open", open);
  navToggle.setAttribute("aria-expanded", String(open));
  navToggle.setAttribute("aria-label", open ? "メニューを閉じる" : "メニューを開く");
  document.body.style.overflow = open ? "hidden" : "";
}

navToggle.addEventListener("click", () => {
  setMenuOpen(!nav.classList.contains("is-open"));
});

document.addEventListener("keydown", (e) => {
  if (e.key === "Escape") setMenuOpen(false);
});

/* ---------- スムーススクロール ---------- */
// 固定ナビの高さを差し引いて、見出しがナビに隠れないようにする
document.querySelectorAll("a[data-scroll]").forEach((link) => {
  link.addEventListener("click", (e) => {
    const id = link.getAttribute("href");
    const target = document.querySelector(id);
    if (!target) return;

    e.preventDefault();
    setMenuOpen(false);

    const top = id === "#top"
      ? 0
      : target.getBoundingClientRect().top + window.scrollY - nav.offsetHeight;

    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    window.scrollTo({ top, behavior: reduceMotion ? "auto" : "smooth" });
    history.replaceState(null, "", id);
  });
});

/* ---------- スクロールでナビに背景を付ける ---------- */
function updateNav() {
  nav.classList.toggle("is-scrolled", window.scrollY > 40);
}
window.addEventListener("scroll", updateNav, { passive: true });
updateNav();

/* ---------- 今いるセクションのリンクに印を付ける ---------- */
const sections = ["top", "menu", "access"].map((id) => document.getElementById(id));
const navLinks = document.querySelectorAll(".nav__menu a");

const sectionObserver = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (!entry.isIntersecting) return;
    navLinks.forEach((a) => {
      a.classList.toggle("is-active", a.getAttribute("href") === `#${entry.target.id}`);
    });
  });
}, { rootMargin: "-45% 0px -50% 0px" });

sections.forEach((s) => s && sectionObserver.observe(s));

/* ---------- 画面に入った要素をふわっと表示 ---------- */
const revealObserver = new IntersectionObserver((entries, observer) => {
  entries.forEach((entry) => {
    if (!entry.isIntersecting) return;
    entry.target.classList.add("is-visible");
    observer.unobserve(entry.target);
  });
}, { threshold: 0.15 });

document.querySelectorAll(".reveal").forEach((el, i) => {
  // 同じ並びのカードは少しずつ遅らせて表示する
  el.style.transitionDelay = `${(i % 3) * 0.12}s`;
  revealObserver.observe(el);
});
