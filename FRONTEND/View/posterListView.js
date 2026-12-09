import { showGenreMenu } from "./genreMenuView.js";

// Bygger plakatsiden: genre-menu til venstre og plakater til højre
export const showPosterList = (genres, genre) => {
  let posterCards = "";

  // Hver kobling i genreRelations har en plakat inde i sig
  for (const relation of genre.genreRelations) {
    const poster = relation.poster;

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
        <button class="cart-button">Læg i kurv</button>
        <button class="heart-button">♡</button>
      </article>
    `;
  }

  return `
    <section class="poster-page">
      ${showGenreMenu(genres, genre.id)}

      <div class="poster-list">
        <h2>${genre.title} - ${genre.genreRelations.length} plakater</h2>
        <div class="poster-grid">${posterCards}</div>
      </div>
    </section>
  `;
};