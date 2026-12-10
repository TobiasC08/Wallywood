import { showFavoriteLinks } from "./favoriteView.js";
// Bygger genre-menuen til venstre (bruges på både plakatsiden og detaljesiden)
// activeId = id'et på den genre, der skal være orange (eller null, hvis ingen)
export const showGenreMenu = (genres, activeId) => {
  let genreLinks = "";

  for (const item of genres) {
    // Den valgte genre får klassen "active", så den bliver orange
    const activeClass = item.id === activeId ? "active" : "";

    genreLinks += `
      <li><a class="${activeClass}" href="#posters/${item.id}">${item.title}</a></li>
    `;
  }

  return `
    <aside class="poster-filters">
      <h2>Filtre</h2>
      <h3>Genre</h3>
      <ul>${genreLinks}</ul>
      <h3>Favoritter</h3>
      <ul id="favoriteList">${showFavoriteLinks()}</ul>
    </aside>
  `;
};