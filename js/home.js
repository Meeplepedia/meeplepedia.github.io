// Trang chủ (index.html): Hero PA1 (tìm kiếm trực tiếp + thanh chọn 4 slide), Tủ game động trên cùng,
// Trạm chọn game 3 bước, Bộ sưu tập Bento 7/5, Tiêu điểm đọc luật 60/40, Dải cuộn ngang & Mục lục thể loại.
// Cần nạp js/games.js và js/main.js trước file này.

let heroAutoTimer = null;

function renderHero() {
  const slides = topRated(4);
  const slideBox = document.getElementById("hero-slides");
  const caption = document.getElementById("hero-caption");
  const dock = document.getElementById("hero-dock");
  if (!slideBox || !caption || !dock || slides.length === 0) return;

  slideBox.innerHTML = slides
    .map((game, index) => {
      const photo = game.banner || game.image;
      return photo ? `<img src="${escapeHtml(photo)}" alt="" class="${index === 0 ? "active" : ""}">` : "";
    })
    .join("");

  dock.innerHTML = slides
    .map((game, index) => `
      <button type="button" class="home-dock-btn" data-slide-index="${index}" aria-pressed="${index === 0}">
        <span class="home-dock-rating">${game.rating ? `${game.rating} / 10` : "Chưa có điểm"}</span>
        <span class="home-dock-name">${escapeHtml(game.nameVi || game.name)}</span>
      </button>`)
    .join("");

  let current = 0;
  const images = slideBox.querySelectorAll("img");
  const dockButtons = dock.querySelectorAll(".home-dock-btn");

  const showSlide = (nextIndex) => {
    images[current]?.classList.remove("active");
    dockButtons[current]?.setAttribute("aria-pressed", "false");
    current = (nextIndex + slides.length) % slides.length;
    images[current]?.classList.add("active");
    dockButtons[current]?.setAttribute("aria-pressed", "true");

    const game = slides[current];
    caption.href = `game.html?id=${encodeURIComponent(game.id)}`;
    caption.innerHTML = `<span>Đang trưng bày</span> ${escapeHtml(game.nameVi || game.name)} →`;
  };

  showSlide(0);

  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const startAuto = () => {
    clearInterval(heroAutoTimer);
    if (slides.length > 1 && !reduceMotion) {
      heroAutoTimer = setInterval(() => showSlide(current + 1), 7000);
    }
  };
  startAuto();

  dock.addEventListener("click", (event) => {
    const btn = event.target.closest("[data-slide-index]");
    if (!btn) return;
    showSlide(Number(btn.dataset.slideIndex));
    startAuto();
  });
}

function setupHeroSearch() {
  const input = document.getElementById("hero-search");
  const dropdown = document.getElementById("hero-dropdown");
  const wrap = document.getElementById("hero-search-wrap");
  if (!input || !dropdown || !wrap) return;

  let timer = null;

  const renderResults = (raw) => {
    const q = normalizeText(raw.trim());
    if (!q) {
      dropdown.hidden = true;
      dropdown.innerHTML = "";
      return;
    }

    const matches = GAMES.filter((game) => {
      const hay = normalizeText(`${game.name} ${game.nameVi || ""} ${game.designer || ""}`);
      return hay.includes(q);
    }).sort((a, b) => {
      const aStarts = normalizeText(a.nameVi || a.name).startsWith(q) ? 1 : 0;
      const bStarts = normalizeText(b.nameVi || b.name).startsWith(q) ? 1 : 0;
      if (aStarts !== bStarts) return bStarts - aStarts;
      return (b.rating || 0) - (a.rating || 0);
    });

    if (matches.length === 0) {
      dropdown.innerHTML = `<p class="home-dropdown-empty">Không tìm thấy game khớp “${escapeHtml(raw.trim())}”.</p>`;
      dropdown.hidden = false;
      return;
    }

    const rows = matches.slice(0, 5).map((game) => {
      const title = escapeHtml(game.nameVi || game.name);
      const subTitle = game.nameVi ? ` <span>(${escapeHtml(game.name)})</span>` : "";
      const thumb = game.image
        ? `<img class="home-dropdown-thumb" src="${escapeHtml(game.image)}" alt="">`
        : `<span class="home-dropdown-thumb home-dropdown-thumb-fallback" aria-hidden="true">${renderCategoryIcon(game.categories[0])}</span>`;
      const ratingLabel = game.rating ? `${game.rating} / 10` : "Chưa có điểm";
      const tag = game.rules ? "Luật đầy đủ →" : game.rulesSummary?.length ? "Luật 1 phút →" : `${ratingLabel} →`;

      return `
        <a class="home-dropdown-item" role="option" href="game.html?id=${encodeURIComponent(game.id)}">
          ${thumb}
          <div class="home-dropdown-main">
            <div class="home-dropdown-title">${title}${subTitle}</div>
            <div class="home-dropdown-meta">${formatRange(game.players)} người · ${formatTime(game.time)} · ${difficultyLevel(game.weight).label}</div>
          </div>
          <span class="home-dropdown-tag">${tag}</span>
        </a>`;
    }).join("");

    const footer = `<a class="home-dropdown-footer" href="games.html?q=${encodeURIComponent(raw.trim())}">Xem tất cả ${matches.length} kết quả →</a>`;
    dropdown.innerHTML = rows + footer;
    dropdown.hidden = false;
  };

  input.addEventListener("input", () => {
    clearTimeout(timer);
    timer = setTimeout(() => renderResults(input.value), 100);
  });

  input.addEventListener("focus", () => {
    if (input.value.trim()) renderResults(input.value);
  });

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && !dropdown.hidden) {
      dropdown.hidden = true;
    }
  });

  document.addEventListener("click", (event) => {
    if (!dropdown.hidden && !wrap.contains(event.target)) {
      dropdown.hidden = true;
    }
  });
}

// Tủ game: nằm ngay dưới Hero và chỉ hiển thị khi đã lưu >= 1 game
function renderShelf() {
  const games = shelfGames();
  const section = document.getElementById("tu-game");
  const grid = document.getElementById("shelf-grid");
  const countEl = document.getElementById("shelf-count");
  const emptyStrip = document.getElementById("shelf-empty-strip");

  if (section) section.hidden = games.length === 0;
  if (countEl) countEl.textContent = `${games.length} game`;
  if (grid) grid.innerHTML = games.slice(0, 4).map(renderCard).join("");
  if (emptyStrip) emptyStrip.hidden = games.length > 0;
}

// ===== Chặng 2: Trạm chọn game 3 bước (đồng bộ tham số với js/explore.js) =====
const MATCHER_GROUPS = [
  {
    key: "players",
    elId: "matcher-players",
    options: [
      { value: "", label: "Bất kỳ" },
      { value: "2", label: "2 người" },
      { value: "4", label: "4 người" },
      { value: "6", label: "6–7 người" },
      { value: "8", label: "8+" }
    ]
  },
  {
    key: "time",
    elId: "matcher-time",
    options: [
      { value: "", label: "Bất kỳ" },
      { value: "30", label: "≤ 30′" },
      { value: "60", label: "30–60′" },
      { value: "120", label: "1–2 giờ" },
      { value: "dai", label: "> 2 giờ" }
    ]
  },
  {
    key: "level",
    elId: "matcher-level",
    options: [
      { value: "", label: "Mọi mức" },
      { value: "Dễ", label: "Dễ" },
      { value: "Vừa", label: "Vừa" },
      { value: "Khó", label: "Khó" },
      { value: "Rất khó", label: "Rất khó" }
    ]
  }
];

const MATCHER_TIME_TESTS = {
  "30": (time) => time[1] <= 30,
  "60": (time) => time[1] > 30 && time[1] <= 60,
  "120": (time) => time[1] > 60 && time[1] <= 120,
  "dai": (time) => time[1] > 120
};

function canPlayCount(game, count) {
  if (!game.players) return false;
  const [min, max] = game.players;
  if (count === 8) return max >= 8;
  if (count === 6) return min <= 7 && max >= 6;
  return min <= count && count <= max;
}

function setupMatcher() {
  const grid = document.getElementById("matcher-grid");
  const moreLink = document.getElementById("matcher-more");
  const rerollBtn = document.getElementById("matcher-reroll");
  const emptyEl = document.getElementById("matcher-empty");
  const resetBtn = document.getElementById("matcher-reset");
  if (!grid || !moreLink || !rerollBtn) return;

  const state = { players: "", time: "", level: "" };
  let rollOffset = 0;

  for (const group of MATCHER_GROUPS) {
    const container = document.getElementById(group.elId);
    if (!container) continue;
    container.innerHTML = group.options
      .map((opt) => `
        <button type="button" class="home-seg" data-key="${group.key}" data-val="${escapeHtml(opt.value)}" aria-pressed="${opt.value === ""}">
          ${escapeHtml(opt.label)}
        </button>`)
      .join("");
  }

  const updatePressedUI = () => {
    for (const group of MATCHER_GROUPS) {
      const container = document.getElementById(group.elId);
      if (!container) continue;
      container.querySelectorAll(".home-seg").forEach((btn) => {
        btn.setAttribute("aria-pressed", btn.dataset.val === state[group.key] ? "true" : "false");
      });
    }
  };

  const renderMatches = () => {
    const matched = GAMES.filter((game) => {
      if (state.players && !canPlayCount(game, Number(state.players))) return false;
      if (state.time) {
        const test = MATCHER_TIME_TESTS[state.time];
        if (!game.time || !test || !test(game.time)) return false;
      }
      if (state.level && difficultyLevel(game.weight).label !== state.level) return false;
      return true;
    }).sort((a, b) => {
      const aHasRule = a.rules ? 2 : a.rulesSummary?.length ? 1 : 0;
      const bHasRule = b.rules ? 2 : b.rulesSummary?.length ? 1 : 0;
      if (!state.players && !state.time && !state.level && aHasRule !== bHasRule) {
        return bHasRule - aHasRule;
      }
      return (b.rating || 0) - (a.rating || 0);
    });

    const params = new URLSearchParams();
    if (state.players) params.set("players", state.players);
    if (state.time) params.set("time", state.time);
    if (state.level) params.set("level", state.level);
    const qs = params.toString();
    moreLink.href = qs ? `games.html?${qs}` : "games.html";
    moreLink.textContent = `Xem tất cả ${matched.length} game khớp →`;

    if (emptyEl) emptyEl.hidden = matched.length > 0;
    rerollBtn.disabled = matched.length <= 3;

    if (matched.length === 0) {
      grid.innerHTML = "";
      return;
    }

    const pool = matched.slice(0, Math.min(matched.length, 15));
    const picks = [];
    const count = Math.min(3, pool.length);
    for (let i = 0; i < count; i++) {
      picks.push(pool[(rollOffset * 3 + i) % pool.length]);
    }

    grid.innerHTML = picks.map((game) => {
      const level = difficultyLevel(game.weight);
      const title = escapeHtml(game.nameVi || game.name);
      const cta = game.rules ? "Có luật đầy đủ →" : game.rulesSummary?.length ? "Có luật 1 phút →" : "Xem chi tiết →";
      return `
        <a class="home-match-card" href="game.html?id=${encodeURIComponent(game.id)}">
          <div class="home-match-thumb">
            ${renderCover(game)}
            ${game.rating ? `<span class="home-match-rating">${game.rating} / 10</span>` : ""}
          </div>
          <div class="home-match-body">
            <h3 class="home-match-title">${title}</h3>
            <p class="home-match-meta">${formatRange(game.players)} người · ${formatTime(game.time)} · ${level.label}</p>
            <span class="home-match-cta">${cta}</span>
          </div>
        </a>`;
    }).join("");
  };

  document.getElementById("home-matcher")?.addEventListener("click", (event) => {
    const seg = event.target.closest(".home-seg");
    if (!seg) return;
    state[seg.dataset.key] = seg.dataset.val;
    rollOffset = 0;
    updatePressedUI();
    renderMatches();
  });

  rerollBtn.addEventListener("click", () => {
    rollOffset += 1;
    renderMatches();
  });

  resetBtn?.addEventListener("click", () => {
    state.players = "";
    state.time = "";
    state.level = "";
    rollOffset = 0;
    updatePressedUI();
    renderMatches();
  });

  renderMatches();
}

function renderLuxCollections() {
  const usedBanners = new Set();
  document.getElementById("lux-collections").innerHTML = COLLECTIONS.map((collection) => {
    const games = GAMES
      .filter((game) => game.collections.includes(collection.id))
      .sort((a, b) => (b.rating || 0) - (a.rating || 0));
    const uniqueBanners = games.filter((game) => game.banner && !usedBanners.has(game.banner));
    const candidates = uniqueBanners.length > 0 ? uniqueBanners : games.filter((game) => game.banner);
    const cover = candidates.length > 0
      ? candidates[Math.floor(Math.random() * candidates.length)]
      : null;
    if (cover) usedBanners.add(cover.banner);
    const samples = games.slice(0, 3).map((game) => escapeHtml(game.nameVi || game.name)).join(" · ");
    return `
      <a class="lux-collection" href="games.html?col=${encodeURIComponent(collection.id)}">
        ${cover ? `<img src="${escapeHtml(cover.banner)}" alt="" loading="lazy">` : ""}
        <div class="lux-collection-text">
          <h3>${escapeHtml(collection.title)}</h3>
          <p>${escapeHtml(collection.desc)}</p>
          ${samples ? `<p class="home-col-samples">${samples}</p>` : ""}
        </div>
      </a>`;
  }).join("");
}

// ===== Chặng 3: Tiêu điểm đọc luật 1 phút 60/40 & Dải cuộn ngang Tuyển chọn =====
function pickSpotlightQueue() {
  const fullRules = GAMES
    .filter((game) => game.rules && Array.isArray(game.rulesSummary) && game.rulesSummary.length > 0)
    .sort((a, b) => (b.rating || 0) - (a.rating || 0));

  // Khi dữ liệu luật đầy đủ đạt từ 12 game trở lên sẽ tự chọn ngẫu nhiên 6 game mỗi lần tải trang
  if (fullRules.length >= 12) {
    const shuffled = [...fullRules];
    for (let i = shuffled.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
    }
    return shuffled.slice(0, 6);
  }

  const summaryOnly = GAMES
    .filter((game) => !game.rules && Array.isArray(game.rulesSummary) && game.rulesSummary.length > 0)
    .sort((a, b) => (b.rating || 0) - (a.rating || 0));

  return [...fullRules, ...summaryOnly].slice(0, 6);
}

function setupSpotlight() {
  const stage = document.getElementById("spot-stage");
  const counter = document.getElementById("spot-counter");
  const prevBtn = document.getElementById("spot-prev");
  const nextBtn = document.getElementById("spot-next");
  if (!stage || !counter || !prevBtn || !nextBtn) return;

  const queue = pickSpotlightQueue();
  if (queue.length === 0) return;
  let index = 0;

  const renderSpotlight = () => {
    const game = queue[index];
    const title = escapeHtml(game.nameVi || game.name);
    const subTitle = game.nameVi ? ` (${escapeHtml(game.name)})` : "";
    const level = difficultyLevel(game.weight);
    const steps = (game.rulesSummary || []).slice(0, 3);
    const photo = game.banner || game.image;
    const modeLabel = game.rules ? "Luật đầy đủ" : "Luật 1 phút";

    counter.textContent = `${index + 1} / ${queue.length}`;
    stage.innerHTML = `
      <article class="home-spotlight-media">
        ${photo ? `<img src="${escapeHtml(photo)}" alt="">` : ""}
        <div class="home-spot-top">
          <div class="home-spot-badges">
            <span class="home-spot-pill">${game.rating ? `${game.rating} / 10` : "Chưa có điểm"}</span>
            <span class="home-spot-pill">${modeLabel}</span>
          </div>
          <span class="home-spot-meta">${formatRange(game.players)} người · ${formatTime(game.time)} · ${level.label}</span>
        </div>
        <div>
          <h3 class="home-spot-title">${title}${subTitle}</h3>
          <p class="home-spot-desc">${escapeHtml(cardTeaser(game))}</p>
        </div>
      </article>
      <div class="home-spotlight-body">
        <div>
          <h4 class="home-spot-body-title">Luật chơi trong 1 phút</h4>
          <ol class="home-spot-steps">
            ${steps.map((step) => `<li>${escapeHtml(step)}</li>`).join("")}
          </ol>
        </div>
        <div class="home-spot-cta-wrap">
          <a class="lux-btn lux-btn-gold" href="game.html?id=${encodeURIComponent(game.id)}">Đọc trọn bộ luật →</a>
        </div>
      </div>`;
  };

  prevBtn.addEventListener("click", () => {
    index = (index - 1 + queue.length) % queue.length;
    renderSpotlight();
  });

  nextBtn.addEventListener("click", () => {
    index = (index + 1) % queue.length;
    renderSpotlight();
  });

  renderSpotlight();
}

function setupRail() {
  const rail = document.getElementById("lux-featured");
  const prevBtn = document.getElementById("rail-prev");
  const nextBtn = document.getElementById("rail-next");
  const tabBtns = document.querySelectorAll("[data-rail-tab]");
  if (!rail || tabBtns.length === 0) return;

  let activeTab = "top";

  const renderRail = () => {
    const games = activeTab === "top"
      ? topRated(8)
      : GAMES
          .filter((game) => Array.isArray(game.rulesSummary) && game.rulesSummary.length > 0 || game.rules)
          .sort((a, b) => (b.rating || 0) - (a.rating || 0))
          .slice(0, 10);

    rail.innerHTML = games.map((game, idx) => {
      const badge = activeTab === "top"
        ? `<span class="home-rank" aria-hidden="true">#${idx + 1}</span>`
        : `<span class="home-rule-pill" aria-hidden="true">${game.rules ? "Luật đầy đủ" : "Luật 1 phút"}</span>`;
      return `<div class="home-rail-item">${badge}${renderCard(game)}</div>`;
    }).join("");

    rail.scrollLeft = 0;
  };

  tabBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      activeTab = btn.dataset.railTab;
      tabBtns.forEach((b) => b.setAttribute("aria-pressed", b === btn ? "true" : "false"));
      renderRail();
    });
  });

  const stepAmount = () => Math.max(260, Math.round(rail.clientWidth * 0.72));
  prevBtn?.addEventListener("click", () => rail.scrollBy({ left: -stepAmount(), behavior: "smooth" }));
  nextBtn?.addEventListener("click", () => rail.scrollBy({ left: stepAmount(), behavior: "smooth" }));

  renderRail();
}

// ===== Chặng 4: Mục lục 6 Thể loại kèm huy hiệu kim loại & khung preview =====
function renderLuxCategories() {
  const list = document.getElementById("lux-categories");
  const preview = document.getElementById("home-cat-preview");
  if (!list) return;

  const items = Object.entries(CATEGORIES).map(([id, category]) => {
    const games = GAMES
      .filter((game) => game.categories.includes(id))
      .sort((a, b) => (b.rating || 0) - (a.rating || 0));
    const cover = games.find((game) => game.banner);
    const samples = games.slice(0, 3).map((game) => game.nameVi || game.name).join(" · ");
    return { id, category, count: games.length, cover, samples };
  });

  list.innerHTML = items.map((item, idx) => `
    <li>
      <a class="home-cat-row${idx === 0 ? " is-active" : ""}" href="games.html?cat=${encodeURIComponent(item.id)}" data-cat-idx="${idx}" style="--accent: ${item.category.color}">
        <span class="home-cat-row-left">
          <span class="lux-medal home-cat-medal" aria-hidden="true">${renderCategoryIcon(item.id)}</span>
          <span class="home-cat-name">${escapeHtml(item.category.name)}</span>
        </span>
        <span class="home-cat-count">${item.count} game →</span>
      </a>
    </li>`).join("");

  const renderPreview = (idx) => {
    if (!preview || !items[idx]) return;
    const item = items[idx];
    const bannerSrc = item.cover ? item.cover.banner : "";
    preview.innerHTML = `
      ${bannerSrc ? `<img src="${escapeHtml(bannerSrc)}" alt="">` : ""}
      <div class="home-cat-preview-top">
        <span class="lux-medal home-cat-preview-medal" aria-hidden="true">${renderCategoryIcon(item.id)}</span>
        <span class="home-spot-pill">${item.count} tựa game</span>
      </div>
      <div>
        <h3 class="home-cat-preview-title">${escapeHtml(item.category.name)}</h3>
        <p class="home-cat-preview-samples">Tiêu biểu: ${escapeHtml(item.samples)}</p>
        <a class="home-cat-preview-link" href="games.html?cat=${encodeURIComponent(item.id)}">Khám phá thể loại →</a>
      </div>`;

    list.querySelectorAll(".home-cat-row").forEach((row) => {
      row.classList.toggle("is-active", Number(row.dataset.catIdx) === idx);
    });
  };

  renderPreview(0);

  list.addEventListener("pointerenter", (event) => {
    const row = event.target.closest(".home-cat-row");
    if (row) renderPreview(Number(row.dataset.catIdx));
  }, true);

  list.addEventListener("focusin", (event) => {
    const row = event.target.closest(".home-cat-row");
    if (row) renderPreview(Number(row.dataset.catIdx));
  });
}

// 3 thẻ vàng ở Hero: nghiêng 3D và đổi vị trí ánh sáng theo con trỏ
function setupGoldCards() {
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  document.querySelectorAll(".gold-card").forEach((card) => {
    card.addEventListener("pointermove", (event) => {
      const box = card.getBoundingClientRect();
      const x = (event.clientX - box.left) / box.width;
      const y = (event.clientY - box.top) / box.height;
      card.classList.add("is-active");
      card.style.setProperty("--mx", `${(x * 100).toFixed(1)}%`);
      card.style.setProperty("--my", `${(y * 100).toFixed(1)}%`);
      card.style.setProperty("--ry", `${((x - 0.5) * 18).toFixed(2)}deg`);
      card.style.setProperty("--rx", `${((0.5 - y) * 14).toFixed(2)}deg`);
      card.style.setProperty("--glare", "1");
    });
    card.addEventListener("pointerleave", () => {
      card.classList.remove("is-active");
      ["--mx", "--my", "--rx", "--ry", "--glare"].forEach((name) => card.style.removeProperty(name));
    });
  });
}

document.addEventListener("DOMContentLoaded", () => {
  renderHero();
  setupGoldCards();
  setupHeroSearch();
  renderShelf();
  setupMatcher();
  renderLuxCollections();
  setupSpotlight();
  setupRail();
  renderLuxCategories();
  window.addEventListener("meeplepedia:shelfchange", renderShelf);
});
