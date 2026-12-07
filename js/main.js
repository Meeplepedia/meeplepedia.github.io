// Các hàm dùng chung cho mọi trang: định dạng số liệu, ảnh bìa, thẻ game, header, menu.
// Cần nạp js/games.js trước file này.

// "3–4" hoặc "15" nếu hai số bằng nhau; chưa có số liệu thì "—"
function formatRange(range) {
  if (!range) return "—";
  return range[0] === range[1] ? `${range[0]}` : `${range[0]}–${range[1]}`;
}

// Thời gian chơi: "30–60′"; chưa có số liệu thì "—"
function formatTime(time) {
  return time ? `${formatRange(time)}′` : "—";
}

// Giá trị kèm đơn vị, ví dụ orDash(10, "+") → "10+"; chưa có số liệu thì "—"
function orDash(value, suffix = "") {
  return value === null || value === undefined || value === "" ? "—" : `${value}${suffix}`;
}

function getGame(id) {
  return GAMES.find((game) => game.id === id);
}

// Độ khó 1–5 → nhãn và màu, dùng cho huy hiệu và thanh độ khó
function difficultyLevel(weight) {
  if (!weight) return { label: "Chưa rõ", color: "#8a8178" };
  if (weight < 2) return { label: "Dễ", color: "#2e9d5b" };
  if (weight < 3) return { label: "Vừa", color: "#d9a514" };
  if (weight < 4) return { label: "Khó", color: "#e0662d" };
  return { label: "Rất khó", color: "#c0392b" };
}

// Bỏ dấu tiếng Việt để tìm kiếm: "Mèo Nổ" → "meo no"
function normalizeText(text) {
  return text
    .normalize("NFD")
    .replace(/[̀-ͯ]/g, "")
    .replace(/đ/g, "d")
    .replace(/Đ/g, "D")
    .toLowerCase();
}

// Màu và biểu tượng của thể loại đầu tiên quyết định ảnh tạm của game
function mainCategory(game) {
  return CATEGORIES[game.categories[0]];
}

// 6 biểu tượng SVG nét mảnh theo từng thể loại (dùng chung cho Trang chủ, Khám phá, Chi tiết, Popover/Modal)
const CATEGORY_ICONS = {
  "chien-thuat": '<svg class="cat-svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M6 4v4h12V4h-2.5v2h-2.5V4h-2v2H8.5V4H6Z"/><path d="M8 8l-1 9h10l-1-9"/><path d="M5 20h14M6 17h12"/></svg>',
  "party": '<svg class="cat-svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="4" y="4" width="16" height="16" rx="3"/><circle cx="8.5" cy="8.5" r="1.15" fill="currentColor" stroke="none"/><circle cx="15.5" cy="8.5" r="1.15" fill="currentColor" stroke="none"/><circle cx="12" cy="12" r="1.15" fill="currentColor" stroke="none"/><circle cx="8.5" cy="15.5" r="1.15" fill="currentColor" stroke="none"/><circle cx="15.5" cy="15.5" r="1.15" fill="currentColor" stroke="none"/></svg>',
  "gia-dinh": '<svg class="cat-svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3.5 11.5L12 4.5l8.5 7"/><path d="M6 10.5V19.5h12V10.5"/><path d="M10 19.5v-4.5a2 2 0 0 1 4 0v4.5"/></svg>',
  "hop-tac": '<svg class="cat-svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="9" cy="8.5" r="2.7"/><path d="M4 19.5a5 5 0 0 1 10 0"/><circle cx="16.2" cy="9.5" r="2.2"/><path d="M14.5 14.4a4.2 4.2 0 0 1 5.5 5.1"/></svg>',
  "the-bai": '<svg class="cat-svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="9" y="4.5" width="10" height="14.5" rx="1.8"/><path d="M9 7.2L6.2 8a1.5 1.5 0 0 0-1 1.8l2.2 8.2a1.5 1.5 0 0 0 1.8 1l1.8-.5"/><path d="M14 9.5l2 2.25-2 2.25-2-2.25 2-2.25Z"/></svg>',
  "suy-luan": '<svg class="cat-svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="10.5" cy="10.5" r="6"/><path d="M8 8.2a3.4 3.4 0 0 1 2.8-1"/><path d="M15 15l4.8 4.8"/></svg>'
};

function renderCategoryIcon(id) {
  const svg = CATEGORY_ICONS[id];
  if (svg) return svg;
  const cat = CATEGORIES[id];
  return cat ? escapeHtml(cat.mark || "") : "";
}

// Game có rating cao nhất, dùng cho hero và mục "Tuyển chọn" ở trang chủ
function topRated(count) {
  return GAMES
    .filter((game) => game.rating && game.banner)
    .sort((a, b) => b.rating - a.rating)
    .slice(0, count);
}

// ===== Tủ game của tôi =====
// Danh sách id game người xem đã lưu, giữ trong localStorage của trình duyệt (không cần tài khoản).
const SHELF_KEY = "meeplepedia-shelf";

function getShelf() {
  try {
    return JSON.parse(localStorage.getItem(SHELF_KEY)) || [];
  } catch (e) {
    return [];
  }
}

function isSaved(id) {
  return getShelf().includes(id);
}

function syncCardSavedBadges(id, saved) {
  document.querySelectorAll(`.lux-card[data-game-id="${CSS.escape(id)}"] .card-front`).forEach((front) => {
    const existing = front.querySelector(".lux-card-saved");
    if (saved && !existing) {
      const badge = document.createElement("span");
      badge.className = "lux-card-saved";
      badge.title = "Có trong tủ game của bạn";
      badge.textContent = "Đã lưu";
      front.appendChild(badge);
    } else if (!saved && existing) {
      existing.remove();
    }
  });
}

// Lưu hoặc bỏ lưu một game; trả về true nếu game vừa được lưu
function toggleSaved(id) {
  const shelf = getShelf();
  const index = shelf.indexOf(id);
  if (index === -1) shelf.unshift(id);
  else shelf.splice(index, 1);
  try { localStorage.setItem(SHELF_KEY, JSON.stringify(shelf)); } catch (e) {}
  const saved = index === -1;
  syncCardSavedBadges(id, saved);
  window.dispatchEvent(new CustomEvent("meeplepedia:shelfchange", { detail: { id, saved } }));
  return saved;
}

// Game trong tủ, game lưu sau cùng đứng đầu
function shelfGames() {
  return getShelf().map(getGame).filter(Boolean);
}

// Ảnh bìa: dùng ảnh thật nếu có, không thì vẽ ảnh tạm bằng CSS
function renderCover(game) {
  const safeName = escapeHtml(game.name);
  if (game.image) {
    return `<img class="cover" src="${escapeHtml(game.image)}" alt="Ảnh bìa ${safeName}" loading="lazy">`;
  }
  const category = mainCategory(game);
  return `
    <div class="cover cover-placeholder" style="--accent: ${category.color}" role="img" aria-label="Ảnh tạm của ${safeName}">
      <span class="cover-icon">${renderCategoryIcon(game.categories[0])}</span>
      <span class="cover-name">${safeName}</span>
    </div>`;
}

function escapeHtml(text) {
  return String(text ?? "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

// Câu hiện lên khi rê chuột vào thẻ: lấy phần giới thiệu, game chưa có giới thiệu thì ghép từ thể loại và tác giả
function cardTeaser(game) {
  if (game.intro) return game.intro;
  const categories = game.categories.map((id) => CATEGORIES[id].name.toLowerCase()).join(", ");
  return game.designer ? `Thể loại ${categories} · Tác giả ${game.designer}` : `Thể loại ${categories}`;
}

// Thẻ game ở trang chủ và trang Khám phá.
// Hover: ảnh phóng chậm, phía dưới trượt lên câu giới thiệu (CSS ở style.css, mục "Lưới thẻ game").
// Giữ cấu trúc .card > .card-inner > .card-front / .card-back.
function renderCard(game) {
  const level = difficultyLevel(game.weight);
  const displayName = escapeHtml(game.nameVi || game.name);
  return `
    <article class="card lux-card" data-game-id="${escapeHtml(game.id)}">
      <a class="lux-card-link" href="game.html?id=${encodeURIComponent(game.id)}">
        <div class="card-inner">
          <div class="card-front">
            ${renderCover(game)}
            ${isSaved(game.id) ? '<span class="lux-card-saved" title="Có trong tủ game của bạn">Đã lưu</span>' : ""}
            <div class="lux-card-body">
              <p class="lux-card-rating">${game.rating ? `${game.rating} / 10` : "Chưa có điểm"}</p>
              <h3 class="lux-card-title">${displayName}</h3>
              <p class="lux-card-meta">${formatRange(game.players)} người · ${formatTime(game.time)} · ${level.label}</p>
              <div class="lux-card-more"><div>
                <p>${escapeHtml(cardTeaser(game))}</p>
                <span>Xem chi tiết</span>
              </div></div>
            </div>
          </div>
          <div class="card-back" aria-hidden="true"></div>
        </div>
      </a>
    </article>`;
}

// ===== Xem trước 2 tầng: Tầng 1 (Hover Popover) + Tầng 2 (Quick-View Modal) =====

const PREVIEW_DIFFICULTY_NOTES = {
  "Dễ": "Luật ngắn, giải thích trong 5–10 phút. Hợp với người mới và chơi cùng gia đình.",
  "Vừa": "Cần một ván làm quen, sau đó chơi trơn tru. Hợp với nhóm đã chơi vài game.",
  "Khó": "Nhiều luật và lựa chọn, ván đầu nên có người biết chơi hướng dẫn.",
  "Rất khó": "Luật dài, cần tính toán nhiều. Dành cho người đã quen board game.",
  "Chưa rõ": "Chưa có số liệu độ khó cho game này."
};

function getPreviewSummary(game) {
  if (game.intro) return game.intro;
  if (Array.isArray(game.rulesSummary) && game.rulesSummary.length > 0) {
    return game.rulesSummary.slice(0, 2).join(" ");
  }
  const level = difficultyLevel(game.weight);
  return `${cardTeaser(game)}. ${PREVIEW_DIFFICULTY_NOTES[level.label]}`;
}

function getPrimaryVideo(game) {
  if (game.previewVideo) return { type: "mp4", src: game.previewVideo };
  if (Array.isArray(game.videos) && game.videos.length > 0) {
    return { type: "youtube", id: game.videos[0] };
  }
  return null;
}

function renderPreviewMediaFallback(game, photoClass) {
  const photo = game.banner || game.image;
  if (photo) {
    return `<img class="${photoClass}" src="${escapeHtml(photo)}" alt="">`;
  }
  const category = mainCategory(game);
  return `
    <div class="cover-placeholder ${photoClass}" style="--accent: ${category.color}" aria-hidden="true">
      <span class="cover-icon">${renderCategoryIcon(game.categories[0])}</span>
    </div>`;
}

function setupGamePreview() {
  if (typeof GAMES === "undefined" || !document.querySelector(".lux-grid")) return;

  const popover = document.createElement("div");
  popover.id = "game-popover";
  popover.className = "gp-popover";
  popover.setAttribute("role", "region");
  popover.setAttribute("aria-label", "Xem trước game");
  popover.hidden = true;
  document.body.appendChild(popover);

  const modal = document.createElement("div");
  modal.id = "game-modal";
  modal.className = "gm-backdrop";
  modal.setAttribute("role", "dialog");
  modal.setAttribute("aria-modal", "true");
  modal.setAttribute("aria-labelledby", "gm-title");
  modal.hidden = true;
  document.body.appendChild(modal);

  let activeCard = null;
  let activePopoverId = null;
  let openTimer = null;
  let closeTimer = null;
  let videoTimer = null;
  let activeModalId = null;
  let lastFocusedEl = null;

  const OPEN_DELAY = 360;
  const CLOSE_DELAY = 180;
  const VIDEO_DELAY = 450;

  function renderPopoverHtml(game) {
    const level = difficultyLevel(game.weight);
    const saved = isSaved(game.id);
    const video = getPrimaryVideo(game);
    const title = escapeHtml(game.nameVi || game.name);
    const originalTitle = game.nameVi ? `<p class="gp-sub">${escapeHtml(game.name)}</p>` : "";
    const cats = game.categories.slice(0, 3)
      .map((id) => `<span class="gp-cat" style="--accent: ${CATEGORIES[id].color}">${renderCategoryIcon(id)}${CATEGORIES[id].name}</span>`)
      .join("");

    return `
      <div class="gp-media">
        ${renderPreviewMediaFallback(game, "gp-media-img")}
        <div class="gp-media-video"></div>
        <div class="gp-badges">
          <span class="gp-badge gp-badge-rating">${orDash(game.rating, " / 10")}</span>
          ${game.year ? `<span class="gp-badge">${game.year}</span>` : ""}
          ${video ? '<span class="gp-badge gp-badge-video">Video</span>' : ""}
        </div>
      </div>
      <div class="gp-body">
        <h3 class="gp-title">${title}</h3>
        ${originalTitle}
        <div class="gp-cats">${cats}</div>
        <div class="gp-meta">
          <span>${formatRange(game.players)} người</span>
          <span>${formatTime(game.time)}</span>
          <span>${orDash(game.age, "+ tuổi")}</span>
          <span class="gp-level" style="--level: ${level.color}">${level.label}</span>
        </div>
        <p class="gp-summary">${escapeHtml(getPreviewSummary(game))}</p>
        <div class="gp-actions">
          <button type="button" class="gp-btn gp-btn-primary" data-action="expand">Xem nhanh</button>
          <button type="button" class="gp-btn gp-btn-save" data-action="save"
                  aria-pressed="${saved}" title="${saved ? "Bỏ khỏi tủ game" : "Lưu vào tủ game"}">${saved ? "Đã lưu" : "Lưu"}</button>
          <a class="gp-btn gp-btn-link" href="game.html?id=${encodeURIComponent(game.id)}">Chi tiết</a>
        </div>
      </div>`;
  }

  function mountPopoverVideo(game) {
    const video = getPrimaryVideo(game);
    const slot = popover.querySelector(".gp-media-video");
    if (!video || !slot || activePopoverId !== game.id || popover.hidden) return;
    if (video.type === "mp4") {
      slot.innerHTML = `<video class="gp-video" src="${escapeHtml(video.src)}" autoplay muted loop playsinline></video>`;
    } else {
      const safeId = encodeURIComponent(video.id);
      slot.innerHTML = `<iframe class="gp-video" src="https://www.youtube-nocookie.com/embed/${safeId}?autoplay=1&mute=1&controls=0&rel=0&playsinline=1&modestbranding=1" title="Xem trước ${escapeHtml(game.name)}" allow="autoplay; encrypted-media" tabindex="-1"></iframe>`;
    }
  }

  function showPopover(card) {
    if (activeModalId) return;
    const game = getGame(card.dataset.gameId);
    if (!game) return;

    clearTimeout(videoTimer);
    activeCard = card;
    activePopoverId = game.id;

    popover.classList.remove("is-open");
    popover.innerHTML = renderPopoverHtml(game);
    popover.hidden = false;

    const margin = 16;
    const headerOffset = 84;
    const cardRect = card.getBoundingClientRect();
    const popW = popover.offsetWidth;
    const popH = popover.offsetHeight;
    const maxLeft = Math.max(margin, window.innerWidth - popW - margin);
    const maxTop = Math.max(headerOffset, window.innerHeight - popH - margin);
    const desiredLeft = cardRect.left + (cardRect.width - popW) / 2;
    const desiredTop = cardRect.top - 16;
    const left = Math.min(Math.max(margin, desiredLeft), maxLeft);
    const top = Math.min(Math.max(headerOffset, desiredTop), maxTop);
    const originX = Math.max(0, Math.min(popW, cardRect.left + cardRect.width / 2 - left));
    const originY = Math.max(0, Math.min(popH, cardRect.top + cardRect.height / 2 - top));

    popover.style.left = `${Math.round(left)}px`;
    popover.style.top = `${Math.round(top)}px`;
    popover.style.transformOrigin = `${Math.round(originX)}px ${Math.round(originY)}px`;

    void popover.offsetWidth;
    requestAnimationFrame(() => {
      if (activePopoverId === game.id && !popover.hidden) {
        popover.classList.add("is-open");
      }
    });

    if (getPrimaryVideo(game)) {
      videoTimer = setTimeout(() => mountPopoverVideo(game), VIDEO_DELAY);
    }
  }

  function hidePopover() {
    clearTimeout(openTimer);
    clearTimeout(closeTimer);
    clearTimeout(videoTimer);
    popover.classList.remove("is-open");
    popover.hidden = true;
    popover.innerHTML = "";
    activeCard = null;
    activePopoverId = null;
  }

  function renderModalHtml(game) {
    const level = difficultyLevel(game.weight);
    const saved = isSaved(game.id);
    const video = getPrimaryVideo(game);
    const title = escapeHtml(game.nameVi || game.name);
    const subtitle = [game.nameVi ? game.name : "", game.year].filter(Boolean).map(escapeHtml).join(" · ");
    const cats = game.categories
      .map((id) => `<span class="gm-tag" style="--accent: ${CATEGORIES[id].color}">${renderCategoryIcon(id)}${CATEGORIES[id].name}</span>`)
      .join("");
    const introText = game.intro
      ? `<p>${escapeHtml(game.intro)}</p>`
      : `<p class="gm-muted">${escapeHtml(cardTeaser(game))}. ${PREVIEW_DIFFICULTY_NOTES[level.label]}</p>`;
    const rulesHtml = Array.isArray(game.rulesSummary) && game.rulesSummary.length > 0
      ? `<ul class="gm-rules-list">${game.rulesSummary.map((item) => `<li>${escapeHtml(item)}</li>`).join("")}</ul>`
      : `<p class="gm-note">Luật tóm tắt 1 phút và video hướng dẫn cho game này đang được nhóm cập nhật.</p>`;
    const weightPct = Math.min(100, Math.max(0, ((game.weight || 0) / 5) * 100));

    return `
      <div class="gm-dialog">
        <button type="button" class="gm-close" data-modal-close aria-label="Đóng">✕</button>
        <div class="gm-scroll">
          <div class="gm-hero">
            ${renderPreviewMediaFallback(game, "gm-hero-img")}
            <div class="gm-hero-video"></div>
            <div class="gm-hero-overlay">
              <div class="gm-hero-top">
                <span class="gp-badge gp-badge-rating">${game.rating ? `${game.rating} / 10` : "Chưa có điểm"}</span>
                ${video ? '<button type="button" class="gm-play-btn" data-modal-play>Xem video hướng dẫn</button>' : ""}
              </div>
              <div class="gm-hero-text">
                <h2 class="gm-title" id="gm-title">${title}</h2>
                ${subtitle ? `<p class="gm-sub">${subtitle}</p>` : ""}
              </div>
            </div>
          </div>

          <div class="gm-body">
            <div class="gm-tags">${cats}</div>

            <dl class="gm-specs">
              <div class="gm-spec">
                <dt>Số người chơi</dt>
                <dd>${formatRange(game.players)} người</dd>
              </div>
              <div class="gm-spec">
                <dt>Thời gian</dt>
                <dd>${formatTime(game.time)}</dd>
              </div>
              <div class="gm-spec">
                <dt>Độ tuổi</dt>
                <dd>${orDash(game.age, "+")}</dd>
              </div>
              <div class="gm-spec">
                <dt>Độ khó</dt>
                <dd>
                  <span class="gm-level" style="--level: ${level.color}">${level.label} ${game.weight ? `(${game.weight}/5)` : ""}</span>
                  <span class="gm-meter" style="--level: ${level.color}; --value: ${weightPct}%"><span></span></span>
                </dd>
              </div>
              <div class="gm-spec">
                <dt>Tác giả</dt>
                <dd>${escapeHtml(orDash(game.designer))}</dd>
              </div>
              <div class="gm-spec">
                <dt>Nhà phát hành</dt>
                <dd>${escapeHtml(orDash(game.publisher))}</dd>
              </div>
            </dl>

            <section class="gm-section">
              <h3 class="gm-section-title">Giới thiệu</h3>
              ${introText}
            </section>

            <section class="gm-section">
              <h3 class="gm-section-title">Luật trong 1 phút</h3>
              ${rulesHtml}
            </section>
          </div>
        </div>

        <footer class="gm-footer">
          <button type="button" class="lux-btn lux-btn-outline gm-save-btn" data-modal-save aria-pressed="${saved}">
            ${saved ? "Đã lưu vào tủ game" : "Lưu vào tủ game"}
          </button>
          <a class="lux-btn lux-btn-gold" href="game.html?id=${encodeURIComponent(game.id)}">Mở trang chi tiết</a>
        </footer>
      </div>`;
  }

  function openModal(id) {
    const game = getGame(id);
    if (!game) return;
    hidePopover();
    lastFocusedEl = document.activeElement;
    activeModalId = id;

    modal.classList.remove("is-open");
    modal.innerHTML = renderModalHtml(game);
    modal.hidden = false;
    document.body.classList.add("gm-open");

    void modal.offsetWidth;
    requestAnimationFrame(() => {
      modal.classList.add("is-open");
      modal.querySelector(".gm-close")?.focus();
    });
  }

  function closeModal() {
    modal.classList.remove("is-open");
    modal.hidden = true;
    modal.innerHTML = "";
    document.body.classList.remove("gm-open");
    activeModalId = null;
    if (lastFocusedEl && document.contains(lastFocusedEl)) {
      lastFocusedEl.focus();
    }
    lastFocusedEl = null;
  }

  function mountModalVideo() {
    const game = getGame(activeModalId);
    const video = game ? getPrimaryVideo(game) : null;
    const hero = modal.querySelector(".gm-hero");
    const slot = modal.querySelector(".gm-hero-video");
    if (!game || !video || !hero || !slot) return;
    hero.classList.add("is-playing");
    if (video.type === "mp4") {
      slot.innerHTML = `<video class="gm-video" src="${escapeHtml(video.src)}" controls autoplay playsinline></video>`;
    } else {
      const safeId = encodeURIComponent(video.id);
      slot.innerHTML = `<iframe class="gm-video" src="https://www.youtube-nocookie.com/embed/${safeId}?autoplay=1&rel=0" title="Video hướng dẫn ${escapeHtml(game.name)}" allow="accelerometer; autoplay; encrypted-media; picture-in-picture" allowfullscreen></iframe>`;
    }
  }

  // Hover Tầng 1 (chỉ dùng cho chuột)
  document.addEventListener("pointerover", (event) => {
    if (event.pointerType !== "mouse" || activeModalId) return;
    const card = event.target.closest(".lux-card[data-game-id]");
    if (!card) return;
    clearTimeout(closeTimer);
    if (card === activeCard && !popover.hidden) return;
    clearTimeout(openTimer);
    openTimer = setTimeout(() => showPopover(card), popover.hidden ? OPEN_DELAY : 160);
  });

  document.addEventListener("pointerout", (event) => {
    if (event.pointerType !== "mouse") return;
    const card = event.target.closest(".lux-card[data-game-id]");
    if (!card) return;
    const to = event.relatedTarget;
    if (to && (card.contains(to) || popover.contains(to))) return;
    clearTimeout(openTimer);
    clearTimeout(closeTimer);
    closeTimer = setTimeout(hidePopover, CLOSE_DELAY);
  });

  popover.addEventListener("pointerenter", () => clearTimeout(closeTimer));
  popover.addEventListener("pointerleave", (event) => {
    const to = event.relatedTarget;
    if (to && activeCard && activeCard.contains(to)) return;
    clearTimeout(closeTimer);
    closeTimer = setTimeout(hidePopover, CLOSE_DELAY);
  });

  popover.addEventListener("click", (event) => {
    const actionEl = event.target.closest("[data-action]");
    if (!actionEl || !activePopoverId) return;
    const action = actionEl.dataset.action;
    if (action === "expand") {
      openModal(activePopoverId);
    } else if (action === "save") {
      const saved = toggleSaved(activePopoverId);
      actionEl.setAttribute("aria-pressed", saved);
      actionEl.title = saved ? "Bỏ khỏi tủ game" : "Lưu vào tủ game";
      actionEl.textContent = saved ? "Đã lưu" : "Lưu";
    }
  });

  // Sự kiện trong Modal Tầng 2
  modal.addEventListener("click", (event) => {
    if (event.target === modal || event.target.closest("[data-modal-close]")) {
      closeModal();
      return;
    }
    const saveBtn = event.target.closest("[data-modal-save]");
    if (saveBtn && activeModalId) {
      const saved = toggleSaved(activeModalId);
      saveBtn.setAttribute("aria-pressed", saved);
      saveBtn.textContent = saved ? "Đã lưu vào tủ game" : "Lưu vào tủ game";
      return;
    }
    if (event.target.closest("[data-modal-play]")) {
      mountModalVideo();
    }
  });

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape") {
      if (activeModalId) closeModal();
      else if (!popover.hidden) hidePopover();
      return;
    }
    if (event.key === "Tab" && activeModalId) {
      const dialog = modal.querySelector(".gm-dialog");
      if (!dialog) return;
      const focusables = [...dialog.querySelectorAll('a[href], button:not([disabled]), input:not([disabled]), select:not([disabled]), textarea:not([disabled]), iframe, [tabindex]:not([tabindex="-1"])')]
        .filter((el) => el.offsetParent !== null || el === document.activeElement);
      if (focusables.length === 0) return;
      const first = focusables[0];
      const last = focusables[focusables.length - 1];
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    }
  });

  window.addEventListener("scroll", hidePopover, { passive: true });
  window.addEventListener("resize", hidePopover, { passive: true });
}

// Ô số liệu: <strong data-stat="games"></strong> → số game
const STATS = {
  games: () => GAMES.length,
  categories: () => Object.keys(CATEGORIES).length,
  collections: () => COLLECTIONS.length,
  rules: () => GAMES.filter((game) => game.rulesSummary || game.rules).length
};

// Header trong suốt khi ở đầu trang, có nền khi cuộn xuống
function setupHeader() {
  const header = document.getElementById("lux-header");
  if (!header) return;
  const update = () => header.classList.toggle("scrolled", window.scrollY > 40);
  update();
  window.addEventListener("scroll", update, { passive: true });
}

// Nút tròn ở góc phải dưới: hiện khi đã cuộn xuống, bấm để về đầu trang
function setupBackToTop() {
  const button = document.createElement("button");
  button.type = "button";
  button.className = "to-top";
  button.setAttribute("aria-label", "Lên đầu trang");
  button.title = "Lên đầu trang";
  button.innerHTML = '<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 19V5M6 11l6-6 6 6"/></svg>';
  document.body.appendChild(button);

  const update = () => button.classList.toggle("visible", window.scrollY > 400);
  update();
  window.addEventListener("scroll", update, { passive: true });

  button.addEventListener("click", () => {
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    window.scrollTo({ top: 0, behavior: reduced ? "auto" : "smooth" });
  });
}

// ===== Nền sáng / tối =====

const THEME_ICONS = {
  sun: '<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" aria-hidden="true"><circle cx="12" cy="12" r="4.2"/><path d="M12 2.5v2.2M12 19.3v2.2M2.5 12h2.2M19.3 12h2.2M5.3 5.3l1.6 1.6M17.1 17.1l1.6 1.6M5.3 18.7l1.6-1.6M17.1 6.9l1.6-1.6"/></svg>',
  moon: '<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linejoin="round" aria-hidden="true"><path d="M20 14.6A8.2 8.2 0 0 1 9.4 4a8.2 8.2 0 1 0 10.6 10.6Z"/></svg>'
};

function updateThemeButton() {
  const dark = document.documentElement.dataset.theme === "dark";
  const button = document.getElementById("theme-toggle");
  // Biểu tượng mặt trời / mặt trăng nét mảnh, màu theo chữ của nút
  button.innerHTML = dark ? THEME_ICONS.sun : THEME_ICONS.moon;
  button.setAttribute("aria-label", dark ? "Chuyển sang nền sáng" : "Chuyển sang nền tối");
}

function setupTheme() {
  if (!document.getElementById("theme-toggle")) return;
  updateThemeButton();
  document.getElementById("theme-toggle").addEventListener("click", () => {
    const theme = document.documentElement.dataset.theme === "dark" ? "light" : "dark";
    document.documentElement.dataset.theme = theme;
    try { localStorage.setItem("theme", theme); } catch (e) {}
    updateThemeButton();
  });
}

// Nút menu trên điện thoại
function setupMenu() {
  const button = document.querySelector(".menu-toggle");
  const nav = document.querySelector(".site-nav");
  if (!button || !nav) return;

  const setMenuState = (open) => {
    nav.classList.toggle("open", open);
    button.setAttribute("aria-expanded", open);
    button.setAttribute("aria-label", open ? "Đóng menu" : "Mở menu");
  };

  button.addEventListener("click", () => {
    setMenuState(!nav.classList.contains("open"));
  });

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && nav.classList.contains("open")) {
      setMenuState(false);
      button.focus();
    }
  });

  document.addEventListener("click", (event) => {
    if (nav.classList.contains("open") && !nav.contains(event.target) && !button.contains(event.target)) {
      setMenuState(false);
    }
  });
}

document.addEventListener("DOMContentLoaded", () => {
  setupMenu();
  setupHeader();
  setupBackToTop();
  setupTheme();
  setupGamePreview();

  document.querySelectorAll("[data-stat]").forEach((el) => {
    el.textContent = STATS[el.dataset.stat]();
  });

  const year = document.getElementById("year");
  if (year) year.textContent = new Date().getFullYear();
});
