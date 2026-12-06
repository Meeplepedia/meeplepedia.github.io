// Trang chủ (index.html): hero ảnh nền đổi dần, bộ sưu tập, game rating cao, tủ game.
// Cần nạp js/games.js và js/main.js trước file này.

function renderHero() {
  const slides = topRated(4);
  const slideBox = document.getElementById("hero-slides");
  const caption = document.getElementById("hero-caption");
  slideBox.innerHTML = slides
    .map((game, index) => `<img src="${game.banner}" alt="" class="${index === 0 ? "active" : ""}">`)
    .join("");

  let current = 0;
  const showCaption = () => {
    const game = slides[current];
    caption.href = `game.html?id=${encodeURIComponent(game.id)}`;
    caption.innerHTML = `<span>Đang trưng bày</span> ${escapeHtml(game.name)}`;
  };
  showCaption();

  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (slides.length > 1 && !reduceMotion) {
    const images = slideBox.querySelectorAll("img");
    setInterval(() => {
      images[current].classList.remove("active");
      current = (current + 1) % slides.length;
      images[current].classList.add("active");
      showCaption();
    }, 6000);
  }
}

function renderLuxCollections() {
  document.getElementById("lux-collections").innerHTML = COLLECTIONS.map((collection) => {
    const games = GAMES.filter((game) => game.collections.includes(collection.id));
    const cover = games.find((game) => game.banner);
    return `
      <a class="lux-collection" href="games.html?col=${encodeURIComponent(collection.id)}">
        ${cover ? `<img src="${escapeHtml(cover.banner)}" alt="" loading="lazy">` : ""}
        <div class="lux-collection-text">
          <h3>${escapeHtml(collection.title)}</h3>
          <p>${escapeHtml(collection.desc)}</p>
        </div>
      </a>`;
  }).join("");
}

// Tủ game: 4 game lưu gần nhất; tủ trống thì hướng dẫn cách lưu
function renderShelf() {
  const games = shelfGames();
  document.getElementById("shelf-grid").innerHTML = games.slice(0, 4).map(renderCard).join("");
  document.getElementById("shelf-empty").hidden = games.length > 0;
  document.getElementById("shelf-more").hidden = games.length === 0;
}

document.addEventListener("DOMContentLoaded", () => {
  renderHero();
  renderShelf();
  renderLuxCollections();
  document.getElementById("lux-featured").innerHTML = topRated(8).map(renderCard).join("");
  window.addEventListener("meeplepedia:shelfchange", renderShelf);
});
