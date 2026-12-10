import { showGenreMenu } from "./genreMenuView.js";
import { showHeartButton } from "./favoriteView.js";
import { showCartButton } from "./cartView.js";

// Bygger kun plakatkortene (bruges igen, når der sorteres)
export const showPosterCards = (posters) => {
  let posterCards = "";

  for (const poster of posters) {
    // Laver prisen om til dansk format, fx "70" → "70,00"
    const price = Number(poster.price).toFixed(2).replace(".", ",");

    posterCards += `
      <article class="poster-card">
        <!-- Klik på billedet åbner plakatens detaljeside -->
        <a href="#details/${poster.id}">
          <img src="${poster.image}" alt="${poster.name}">
        </a>
        <h3>${poster.name}</h3>
        <p>Kr. ${price}</p>
        <!-- Knapperne gør ikke noget endnu -->
        ${showCartButton(poster.id, poster.name, poster.price)}
        ${showHeartButton(poster.id, poster.name)}
      </article>
    `;
  }

  return posterCards;
};

// Bygger plakatsiden: genre-menu til venstre og plakater til højre
export const showPosterList = (genres, genre, posters) => {
  return `
    <section class="poster-page">
      ${showGenreMenu(genres, genre.id)}

      <div class="poster-list">
        <div class="poster-list-top">
          <h2>${genre.title} - ${posters.length} plakater</h2>

          <!-- Dropdown til sortering -->
          <select id="sortSelect">
            <option value="">Sorter efter</option>
            <option value="name-asc">Navn (A-Å)</option>
            <option value="name-desc">Navn (Å-A)</option>
            <option value="price-asc">Pris (lav-høj)</option>
            <option value="price-desc">Pris (høj-lav)</option>
          </select>
        </div>

        <!-- id="posterGrid", så vi kan bygge kortene igen efter sortering -->
        <div id="posterGrid" class="poster-grid">${showPosterCards(posters)}</div>
      </div>
    </section>
  `;
};