// NAV
window.addEventListener("scroll", () => {
  document.getElementById("navbar").classList.toggle("solid", scrollY > 100);
});

// REVEAL
const obs = new IntersectionObserver(
  (entries) => {
    entries.forEach((e) => {
      if (e.isIntersecting) e.target.classList.add("in");
    });
  },
  { threshold: 0.08 },
);
document.querySelectorAll(".reveal").forEach((el) => obs.observe(el));

// SEARCH TAB
function switchTab(btn, label) {
  document
    .querySelectorAll(".stab")
    .forEach((b) => b.classList.remove("active"));
  btn.classList.add("active");
  showToast("Mode : " + label);
}

// SEARCH
function handleSearch() {
  const loc = document.getElementById("locInput").value || "toute zone";
  showToast(`🔍 Recherche en cours — ${loc}…`);
}

// FILTER CHIPS
function toggleFilter(el) {
  el.classList.toggle("on");
}

// VIEW TOGGLE
function setView(mode, btn) {
  document.querySelectorAll(".vt-btn").forEach((b) => b.classList.remove("on"));
  btn.classList.add("on");
  const grid = document.getElementById("propsGrid");
  if (mode === "list") grid.classList.add("list-view");
  else grid.classList.remove("list-view");
}

// FAV
function toggleFav(e, btn) {
  e.stopPropagation();
  btn.classList.toggle("liked");
  btn.textContent = btn.classList.contains("liked") ? "♥" : "♡";
  showToast(
    btn.classList.contains("liked")
      ? "♥ Ajouté à vos favoris"
      : "Retiré des favoris",
  );
}

// MAP HIGHLIGHT
function highlightCard(idx) {
  document
    .querySelectorAll(".map-list-card")
    .forEach((c, i) => c.classList.toggle("active", i === idx));
}

// PROP MODAL — open in new context
function openPropModal(card) {
  const title = card.querySelector(".prop-title").textContent;
  const price = card.querySelector(".prop-price").textContent.trim();
  const addr = card.querySelector(".prop-addr").textContent.trim();
  showToast(`📋 Fiche détaillée : ${title}`);
}

// CONTACT FORM
function submitContact(e) {
  e.preventDefault();
  showToast("✅ Demande envoyée ! Réponse sous 24h.");
  e.target.reset();
}

// TOAST
function showToast(msg) {
  const t = document.getElementById("toast");
  t.textContent = msg;
  t.classList.add("show");
  setTimeout(() => t.classList.remove("show"), 4000);
}

// PAGINATION click feedback
document.querySelectorAll(".pag-btn").forEach((b) => {
  b.addEventListener("click", () => {
    if (b.textContent === "‹" || b.textContent === "›" || b.textContent === "…")
      return;
    document
      .querySelectorAll(".pag-btn")
      .forEach((x) => x.classList.remove("active"));
    b.classList.add("active");
  });
});
