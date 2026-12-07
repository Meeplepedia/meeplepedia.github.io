// Trang chi tiết dạng "tủ game": cột trái là danh sách game, khung phải trưng bày game đang chọn.
// Bấm game ở cột trái thì đổi game mà không tải lại trang; link vẫn là <trang>?id=<id>.
// Cần nạp js/games.js và js/main.js trước file này.

// 5 nút tròn quanh ảnh hộp game, theo thứ tự:
// trên trái, trên phải, giữa trái, giữa phải, dưới giữa
// (Thành phần trong hộp nay nằm đầu mục Luật chơi, không còn nút riêng)
const PANELS = [
  {
    id: "gioi-thieu",
    label: "Giới thiệu",
    icon: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 6.5c-2.2-1.5-5.2-1.8-8-1.2v12.2c2.8-.6 5.8-.3 8 1.2m0-12.2c2.2-1.5 5.2-1.8 8-1.2v12.2c-2.8-.6-5.8-.3-8 1.2m0-12.2v12.2"/></svg>'
  },
  {
    id: "do-kho",
    label: "Độ khó",
    icon: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4.5 16.5a8 8 0 1 1 15 0"/><path d="M12 16.5l4-5.5"/><circle cx="12" cy="16.5" r="1.5" fill="currentColor" stroke="none"/></svg>'
  },
  {
    id: "luat-choi",
    label: "Luật chơi",
    icon: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M7 4h7l4 4v12H7a1.5 1.5 0 0 1-1.5-1.5v-13A1.5 1.5 0 0 1 7 4Z"/><path d="M14 4v4h4M9 12h6M9 15.5h4.5"/></svg>'
  },
  {
    id: "video",
    label: "Video",
    icon: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="8.5"/><polygon points="10,8.5 16,12 10,15.5" fill="currentColor" stroke="none"/></svg>'
  },
  {
    id: "tuong-tu",
    label: "Tương tự",
    icon: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="4" y="4" width="6.5" height="6.5" rx="1.4"/><rect x="13.5" y="4" width="6.5" height="6.5" rx="1.4"/><rect x="4" y="13.5" width="6.5" height="6.5" rx="1.4"/><rect x="13.5" y="13.5" width="6.5" height="6.5" rx="1.4"/></svg>'
  }
];

const DIFFICULTY_NOTES = {
  "Dễ": "Luật ngắn, giải thích trong 5–10 phút. Hợp với người mới và chơi cùng gia đình.",
  "Vừa": "Cần một ván làm quen, sau đó chơi trơn tru. Hợp với nhóm đã chơi vài game.",
  "Khó": "Nhiều luật và lựa chọn, ván đầu nên có người biết chơi hướng dẫn.",
  "Rất khó": "Luật dài, cần tính toán nhiều. Dành cho người đã quen board game.",
  "Chưa rõ": "Chưa có số liệu độ khó cho game này."
};

// Các mục trong game.rules; mục "turn" là các bước nên dùng danh sách có số
const RULE_SECTIONS = [
  { key: "setup",    title: "Chuẩn bị" },
  { key: "goal",     title: "Mục tiêu" },
  { key: "turn",     title: "Một lượt chơi", ordered: true },
  { key: "end",      title: "Kết thúc & tính điểm" },
  { key: "mistakes", title: "Lỗi luật hay gặp" },
  { key: "tips",     title: "Mẹo cho người mới" }
];

let currentGame = null;
let currentPanel = null;   // null = đang xem bảng thông số

// Giá trị có thể là một đoạn văn hoặc mảng gạch đầu dòng
function renderText(value, ordered) {
  if (Array.isArray(value)) {
    const tag = ordered ? "ol" : "ul";
    return `<${tag}>${value.map((item) => `<li>${escapeHtml(item)}</li>`).join("")}</${tag}>`;
  }
  return `<p>${escapeHtml(value)}</p>`;
}

function emptyNote(text) {
  return `<p class="empty-note">${text}</p>`;
}

// ===== Cột trái =====

function renderTile(game) {
  const level = difficultyLevel(game.weight);
  const selected = currentGame && currentGame.id === game.id;
  return `
    <li>
      <a class="tile" href="?id=${encodeURIComponent(game.id)}" data-game-id="${escapeHtml(game.id)}"
         style="--accent: ${mainCategory(game).color}" ${selected ? 'aria-current="page"' : ""}>
        <span class="badge badge-players" title="Số người chơi: ${formatRange(game.players)}">${formatRange(game.players)} người</span>
        <div class="tile-cover">
          ${renderCover(game)}
          <span class="badge badge-level" style="--level: ${level.color}" title="Độ khó: ${level.label} (${orDash(game.weight, "/5")})">${level.label}</span>
        </div>
        <span class="tile-name">${escapeHtml(game.nameVi || game.name)}</span>
        <span class="tile-meta">${formatTime(game.time)} · ${orDash(game.age, "+")}</span>
      </a>
    </li>`;
}

function renderGameList(query) {
  const keyword = normalizeText(query.trim());
  const games = GAMES.filter((game) =>
    normalizeText(`${game.name} ${game.nameVi} ${game.id}`).includes(keyword));
  document.getElementById("game-list-items").innerHTML = games.map(renderTile).join("");
  document.getElementById("game-list-empty").hidden = games.length > 0;
}

// ===== Nội dung 6 nút tròn =====

const PANEL_CONTENT = {
  "gioi-thieu": (game) => {
    const tags = game.categories
      .map((id) => `<span class="tag" style="--accent: ${CATEGORIES[id].color}">${renderCategoryIcon(id)}${CATEGORIES[id].name}</span>`)
      .join("");
    const intro = game.intro ? `<p>${escapeHtml(game.intro)}</p>` : emptyNote("Giới thiệu đang được cập nhật.");
    return `${intro}<div class="tags">${tags}</div>`;
  },

  "do-kho": (game) => {
    const level = difficultyLevel(game.weight);
    const facts = [];
    if (game.time) facts.push(`Một ván khoảng <strong>${formatRange(game.time)} phút</strong>.`);
    if (game.age) facts.push(`Từ <strong>${game.age} tuổi</strong> trở lên.`);
    return `
      <p class="level-score" style="--level: ${level.color}">${level.label} <span>${orDash(game.weight, "/5")}</span></p>
      <div class="meter" style="--level: ${level.color}; --value: ${((game.weight || 0) / 5) * 100}%"
           role="img" aria-label="Độ khó ${orDash(game.weight, " trên 5")}"><span></span></div>
      <p>${DIFFICULTY_NOTES[level.label]}</p>
      ${facts.length ? `<p>${facts.join(" ")}</p>` : ""}`;
  },

  "luat-choi": (game) => {
    let html = "";
    if (game.rulesSummary) {
      html += `<h3>Luật trong 1 phút</h3>${renderText(game.rulesSummary)}`;
    }
    if (game.rules && game.rules.components) {
      const components = game.rules.components;
      // Chuỗi bắt đầu bằng thẻ HTML là nội dung đã chuyển sẵn từ rulebooks/*.md
      html += `<h3>Thành phần</h3>${typeof components === "string" && components.startsWith("<") ? components : renderText(components)}`;
    }
    if (game.rules) {
      html += RULE_SECTIONS
        .filter((section) => game.rules[section.key])
        .map((section) => `<h3>${section.title}</h3>${renderText(game.rules[section.key], section.ordered)}`)
        .join("");
      // Luật đầy đủ nhập từ rulebooks/*.md: các mục tự đặt tên, nội dung đã là HTML
      if (Array.isArray(game.rules.sections)) {
        html += game.rules.sections.map((section) => `<h3>${escapeHtml(section.title)}</h3>${section.html}`).join("");
      }
    }
    if (game.rulebook) {
      html += `<p class="rulebook-link"><a class="lux-btn lux-btn-gold" href="${escapeHtml(game.rulebook)}" target="_blank" rel="noopener">Xem sách luật gốc</a></p>`;
    }
    return html || emptyNote("Luật chơi đang được cập nhật.");
  },

  "video": (game) => {
    if (!game.videos || game.videos.length === 0) return emptyNote("Video hướng dẫn đang được cập nhật.");
    return game.videos.map((videoId) => {
      const safeId = encodeURIComponent(videoId);
      return `
      <div class="video-wrap">
        <iframe class="video-frame" src="https://www.youtube-nocookie.com/embed/${safeId}"
                title="Video hướng dẫn ${escapeHtml(game.name)}" loading="lazy"
                allow="accelerometer; encrypted-media; picture-in-picture" allowfullscreen></iframe>
        <p class="video-fallback"><a href="https://www.youtube.com/watch?v=${safeId}" target="_blank" rel="noopener">Mở video trên YouTube ↗</a></p>
      </div>`;
    }).join("");
  },

  "tuong-tu": (game) => {
    // Game tương tự: có chung ít nhất một thể loại
    const similar = GAMES
      .filter((other) => other.id !== game.id && other.categories.some((id) => game.categories.includes(id)))
      .slice(0, 6);
    if (similar.length === 0) return emptyNote("Chưa có game tương tự.");
    return `<ul class="game-tiles similar-tiles">${similar.map(renderTile).join("")}</ul>`;
  }
};

function renderStats(game) {
  const level = difficultyLevel(game.weight);
  return `
    <h2 class="panel-title" id="info-panel-title"><span class="panel-title-text">Thông số board game</span></h2>
    <table class="stat-table">
      <tbody>
        <tr><th scope="row">Số người chơi</th><td>${formatRange(game.players)}</td></tr>
        <tr><th scope="row">Thời gian</th><td>${formatTime(game.time)}</td></tr>
        <tr><th scope="row">Độ tuổi</th><td>${orDash(game.age, "+")}</td></tr>
        <tr><th scope="row">Độ khó</th><td>${game.weight ? `${game.weight}/5 · ${level.label}` : "—"}</td></tr>
        <tr><th scope="row">Năm phát hành</th><td>${orDash(game.year)}</td></tr>
        <tr><th scope="row">Rating</th><td>${game.rating ? `${game.rating}/10` : "—"}</td></tr>
        <tr class="wide"><th scope="row">Tác giả</th><td>${escapeHtml(orDash(game.designer))}</td></tr>
        <tr class="wide"><th scope="row">Nhà phát hành</th><td>${escapeHtml(orDash(game.publisher))}</td></tr>
      </tbody>
    </table>`;
}

function renderPanel(game, panelId) {
  const panel = PANELS.find((item) => item.id === panelId);
  return `
    <div class="panel-head">
      <h2 class="panel-title" id="info-panel-title"><span class="panel-title-icon" aria-hidden="true">${panel.icon}</span><span class="panel-title-text">${panel.label}</span></h2>
      <button type="button" class="panel-close" data-close-panel>Đóng</button>
    </div>
    <div class="panel-body">${PANEL_CONTENT[panelId](game)}</div>`;
}

// Bấm nút đang mở thì đóng lại, về bảng thông số
function openPanel(panelId) {
  currentPanel = currentPanel === panelId ? null : panelId;
  const panelEl = document.getElementById("info-panel");
  panelEl.innerHTML = currentPanel
    ? renderPanel(currentGame, currentPanel)
    : renderStats(currentGame);
  document.querySelectorAll(".node").forEach((node) => {
    node.setAttribute("aria-pressed", node.dataset.panel === currentPanel);
  });
  if (currentPanel && window.matchMedia("(max-width: 900px)").matches) {
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    panelEl.scrollIntoView({ behavior: reduced ? "auto" : "smooth", block: "start" });
  }
}

// Nút lưu game vào "Tủ game của tôi" (hàm lưu nằm trong main.js)
function renderShelfButton(game) {
  const saved = isSaved(game.id);
  return `
    <button type="button" class="shelf-btn" id="shelf-btn" aria-pressed="${saved}">
      ${saved ? "Đã lưu vào tủ game" : "Lưu vào tủ game"}
    </button>`;
}

// ===== Khung trưng bày =====

function renderShowcase(container, game) {
  const category = mainCategory(game);
  const level = difficultyLevel(game.weight);
  const categoryIcons = game.categories
    .map((id) => `<span>${renderCategoryIcon(id)}${CATEGORIES[id].name}</span>`)
    .join(" · ");
  const photo = game.banner || game.image;
  const background = photo
    ? `<img class="showcase-photo" src="${escapeHtml(photo)}" alt="">`
    : `<span class="showcase-icon">${renderCategoryIcon(game.categories[0])}</span>`;
  const nodes = PANELS.map((panel, index) => `
    <button type="button" class="node node-${index + 1}" data-panel="${panel.id}"
            aria-pressed="false" aria-controls="info-panel">
      <span class="node-icon" aria-hidden="true">${panel.icon}</span>
      <span class="node-label">${panel.label}</span>
    </button>`).join("");

  container.style.setProperty("--accent", category.color);
  container.innerHTML = `
    <div class="showcase-bg" aria-hidden="true">${background}</div>
    <div class="showcase-content">
      <header class="showcase-head">
        <h1 class="showcase-title${game.name.length > 22 ? " is-long" : ""}">${escapeHtml(game.name)}</h1>
        <p class="showcase-sub">${escapeHtml([game.nameVi, game.year].filter(Boolean).join(" · "))}</p>
        <ul class="quick-bar" aria-label="Thông tin nhanh">
          <li title="Số người chơi">${formatRange(game.players)} người</li>
          <li title="Thời gian">${formatTime(game.time)}</li>
          <li title="Độ tuổi">${orDash(game.age, "+ tuổi")}</li>
          <li class="quick-level" style="--level: ${level.color}" title="Độ khó ${orDash(game.weight, "/5")}">${level.label}</li>
          <li title="Thể loại">${categoryIcons}</li>
        </ul>
        ${renderShelfButton(game)}
      </header>

      <section class="info-panel" id="info-panel" aria-labelledby="info-panel-title">
        ${renderStats(game)}
      </section>

      <nav class="node-ring" aria-label="Nội dung của ${escapeHtml(game.name)}">
        ${nodes}
        <div class="node-center">
          ${renderCover(game)}
          <span class="node-label">${orDash(game.year)}</span>
        </div>
      </nav>
    </div>`;
}

function selectGame(id, push) {
  const showcase = document.getElementById("game-detail");
  currentGame = getGame(id);
  currentPanel = null;

  document.querySelectorAll("#game-list-items .tile").forEach((tile) => {
    if (currentGame && tile.dataset.gameId === currentGame.id) tile.setAttribute("aria-current", "page");
    else tile.removeAttribute("aria-current");
  });

  if (!currentGame) {
    showcase.style.removeProperty("--accent");
    showcase.innerHTML = `
      <section class="not-found">
        <h1>Không tìm thấy game</h1>
        <p>Game này chưa có trên wiki. Chọn một game ở danh sách bên trái nhé.</p>
      </section>`;
    return;
  }

  if (push) history.pushState({ id }, "", `?id=${encodeURIComponent(id)}`);
  document.title = `${currentGame.name} – Luật chơi & giới thiệu | MeeplePedia`;
  renderShowcase(showcase, currentGame);
}

function idFromUrl() {
  return new URLSearchParams(window.location.search).get("id") || GAMES[0].id;
}

document.addEventListener("DOMContentLoaded", () => {
  selectGame(idFromUrl(), false);
  renderGameList("");

  document.getElementById("game-search").addEventListener("input", (event) => {
    renderGameList(event.target.value);
  });

  const listToggle = document.getElementById("list-toggle");
  listToggle.addEventListener("click", () => {
    const collapsed = document.getElementById("detail-layout").classList.toggle("list-collapsed");
    listToggle.setAttribute("aria-expanded", !collapsed);
    listToggle.textContent = collapsed ? "Mở" : "Thu nhỏ";
    listToggle.setAttribute("aria-label", collapsed ? "Mở danh sách game" : "Thu nhỏ danh sách game");
    listToggle.title = collapsed ? "Mở danh sách game" : "Thu nhỏ danh sách game";
  });

  // Bấm vào game (ở danh sách hoặc mục Tương tự): đổi game tại chỗ, giữ Ctrl/giữa chuột thì mở tab mới như thường
  document.addEventListener("click", (event) => {
    const link = event.target.closest("a[data-game-id]");
    if (!link || event.button !== 0 || event.ctrlKey || event.metaKey || event.shiftKey) return;
    event.preventDefault();
    selectGame(link.dataset.gameId, true);
    if (window.innerWidth <= 900) {
      document.getElementById("game-detail").scrollIntoView({ behavior: "smooth", block: "start" });
    }
  });

  document.getElementById("game-detail").addEventListener("click", (event) => {
    const node = event.target.closest("[data-panel]");
    if (node) openPanel(node.dataset.panel);
    if (event.target.closest("[data-close-panel]")) openPanel(currentPanel);
    const shelfBtn = event.target.closest("#shelf-btn");
    if (shelfBtn) {
      const saved = toggleSaved(currentGame.id);
      shelfBtn.setAttribute("aria-pressed", saved);
      shelfBtn.textContent = saved ? "Đã lưu vào tủ game" : "Lưu vào tủ game";
    }
  });

  // Esc: đóng nội dung đang mở, đưa con trỏ về nút tròn vừa bấm
  document.addEventListener("keydown", (event) => {
    if (event.key !== "Escape" || !currentPanel) return;
    const panelId = currentPanel;
    openPanel(panelId);
    document.querySelector(`.node[data-panel="${panelId}"]`).focus();
  });

  window.addEventListener("popstate", () => selectGame(idFromUrl(), false));
});
