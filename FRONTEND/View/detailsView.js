import { showGenreMenu } from "./genreMenuView.js";
import { showHeartButton } from "./favoriteView.js";
import { showCartButton } from "./cartView.js";

// Bygger detaljesiden for én plakat
export const showPosterDetails = (genres, poster) => {
  // Laver prisen om til dansk format, fx "300" → "300,00"
  const price = Number(poster.price).toFixed(2).replace(".", ",");

  return `
    <section class="poster-page">
      <!-- null = ingen genre er markeret, fordi vi ikke kender plakatens genre -->
      ${showGenreMenu(genres, null)}

      <div class="poster-details">
        <div class="poster-details-text">
          <h2>${poster.name}</h2>
          <div>${poster.description}</div>
          <p>Størrelse: ${poster.width} x ${poster.height} cm</p>
          <p>Varenummer (SKU): ${poster.id}</p>
          <p class="poster-details-price">Pris: ${price} DKK</p>
          <!-- Knapperne gør ikke noget endnu -->
          ${showCartButton(poster.id, poster.name, poster.price)}
          ${showHeartButton(poster.id, poster.name)}
        </div>

        <img src="${poster.image}" alt="${poster.name}">
      </div>
    </section>
  `;
};