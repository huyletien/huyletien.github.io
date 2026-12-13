// Mobile menu + footer year
const menuBtn = document.getElementById("menuBtn");
const navLinks = document.getElementById("navLinks");
if (menuBtn) menuBtn.addEventListener("click", () => navLinks.classList.toggle("open"));
const yearEl = document.getElementById("year");
if (yearEl) yearEl.textContent = new Date().getFullYear();

const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
const fmtDate = (d) => new Date(d).toLocaleDateString("vi-VN", { day: "2-digit", month: "2-digit", year: "numeric" });

// ---------- Profile: ảnh món ăn nổi bật ----------
const strip = document.getElementById("strip");
if (strip) {
  strip.innerHTML = FOODS.slice(0, 4)
    .map((f) => `<a href="foods.html" title="${esc(f.name)}"><img src="${f.img}" alt="${esc(f.name)}" loading="lazy"></a>`)
    .join("");
  const count = document.getElementById("statFoods");
  if (count) count.textContent = FOODS.length;
}

// ---------- Foods page ----------
const foodGrid = document.getElementById("foodGrid");
if (foodGrid) {
  const filtersEl = document.getElementById("filters");
  const searchEl = document.getElementById("search");
  const modal = document.getElementById("modal");
  const cats = ["Tất cả", ...new Set(FOODS.map((f) => f.category))];
  let activeCat = "Tất cả";

  filtersEl.innerHTML = cats
    .map((c) => `<button class="filter-btn${c === activeCat ? " active" : ""}" data-cat="${esc(c)}">${esc(c)}</button>`)
    .join("");

  function renderFoods() {
    const q = searchEl.value.trim().toLowerCase();
    const list = FOODS.filter(
      (f) =>
        (activeCat === "Tất cả" || f.category === activeCat) &&
        (!q || (f.name + " " + f.ingredients.join(" ")).toLowerCase().includes(q))
    );
    foodGrid.innerHTML = list.length
      ? list
          .map(
            (f) => `
      <article class="food-card" data-id="${f.id}" tabindex="0">
        <div class="thumb"><img src="${f.img}" alt="${esc(f.name)}" loading="lazy"></div>
        <div class="body">
          <div class="meta"><span class="tag">${esc(f.category)}</span><span>${f.kcal} kcal</span></div>
          <h3>${esc(f.name)}</h3>
          <p>${esc(f.desc)}</p>
        </div>
      </article>`
          )
          .join("")
      : `<p class="empty">Không tìm thấy món nào phù hợp 🥲</p>`;
  }

  function openModal(id) {
    const f = FOODS.find((x) => x.id === id);
    if (!f) return;
    document.getElementById("modalImg").src = f.img;
    document.getElementById("modalImg").alt = f.name;
    document.getElementById("modalCat").textContent = f.category + " · " + f.kcal + " kcal";
    document.getElementById("modalName").textContent = f.name;
    document.getElementById("modalDesc").textContent = f.desc;
    document.getElementById("modalIng").innerHTML = f.ingredients.map((i) => `<li>${esc(i)}</li>`).join("");
    modal.classList.add("open");
  }
  const closeModal = () => modal.classList.remove("open");

  filtersEl.addEventListener("click", (e) => {
    const btn = e.target.closest(".filter-btn");
    if (!btn) return;
    activeCat = btn.dataset.cat;
    filtersEl.querySelectorAll(".filter-btn").forEach((b) => b.classList.toggle("active", b === btn));
    renderFoods();
  });
  searchEl.addEventListener("input", renderFoods);
  foodGrid.addEventListener("click", (e) => {
    const card = e.target.closest(".food-card");
    if (card) openModal(Number(card.dataset.id));
  });
  foodGrid.addEventListener("keydown", (e) => {
    const card = e.target.closest(".food-card");
    if (card && e.key === "Enter") openModal(Number(card.dataset.id));
  });
  modal.addEventListener("click", (e) => {
    if (e.target === modal || e.target.classList.contains("modal-close")) closeModal();
  });
  document.addEventListener("keydown", (e) => e.key === "Escape" && closeModal());
  renderFoods();
}

// ---------- News page ----------
const newsGrid = document.getElementById("newsGrid");
if (newsGrid) {
  const filtersEl = document.getElementById("newsFilters");
  const featuredEl = document.getElementById("featured");
  const modal = document.getElementById("modal");
  const sorted = [...NEWS].sort((a, b) => b.date.localeCompare(a.date));
  const cats = ["Tất cả", ...new Set(NEWS.map((n) => n.category))];
  let activeCat = "Tất cả";

  filtersEl.innerHTML = cats
    .map((c) => `<button class="filter-btn${c === activeCat ? " active" : ""}" data-cat="${esc(c)}">${esc(c)}</button>`)
    .join("");

  const meta = (n) => `<div class="news-meta"><span class="tag">${esc(n.category)}</span><span>${fmtDate(n.date)}</span><span>· ${n.read} phút đọc</span></div>`;

  function renderNews() {
    const list = sorted.filter((n) => activeCat === "Tất cả" || n.category === activeCat);
    if (!list.length) {
      featuredEl.innerHTML = "";
      newsGrid.innerHTML = `<p class="empty">Chưa có tin nào trong mục này.</p>`;
      return;
    }
    const [first, ...rest] = list;
    featuredEl.innerHTML = `
      <article class="news-featured">
        <img src="${first.img}" alt="${esc(first.title)}">
        <div class="body">
          ${meta(first)}
          <h2>${esc(first.title)}</h2>
          <p>${esc(first.summary)}</p>
          <button class="btn" data-id="${first.id}" style="align-self:flex-start">Đọc tiếp</button>
        </div>
      </article>`;
    newsGrid.innerHTML = rest
      .map(
        (n) => `
      <article class="news-card">
        <img src="${n.img}" alt="${esc(n.title)}" loading="lazy">
        <div class="body">
          ${meta(n)}
          <h3>${esc(n.title)}</h3>
          <p>${esc(n.summary)}</p>
          <button class="read-more" data-id="${n.id}">Đọc tiếp →</button>
        </div>
      </article>`
      )
      .join("");
  }

  function openArticle(id) {
    const n = NEWS.find((x) => x.id === id);
    if (!n) return;
    document.getElementById("modalImg").src = n.img;
    document.getElementById("modalImg").alt = n.title;
    document.getElementById("modalCat").textContent = n.category + " · " + fmtDate(n.date);
    document.getElementById("modalName").textContent = n.title;
    document.getElementById("modalBody").innerHTML = n.body.map((p) => `<p>${esc(p)}</p>`).join("");
    modal.classList.add("open");
  }
  const closeModal = () => modal.classList.remove("open");

  filtersEl.addEventListener("click", (e) => {
    const btn = e.target.closest(".filter-btn");
    if (!btn) return;
    activeCat = btn.dataset.cat;
    filtersEl.querySelectorAll(".filter-btn").forEach((b) => b.classList.toggle("active", b === btn));
    renderNews();
  });
  document.addEventListener("click", (e) => {
    const b = e.target.closest("[data-id]");
    if (b && (featuredEl.contains(b) || newsGrid.contains(b))) openArticle(Number(b.dataset.id));
  });
  modal.addEventListener("click", (e) => {
    if (e.target === modal || e.target.classList.contains("modal-close")) closeModal();
  });
  document.addEventListener("keydown", (e) => e.key === "Escape" && closeModal());
  renderNews();
}
