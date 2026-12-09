// Bygger plakatsiden: genre-menu til venstre og plakater til højre
export const showPosterList = (genres, genre) => {
  // ---------- Genre-menuen ----------
  let genreLinks = "";

  for (const item of genres) {
    // Den valgte genre får klassen "active", så den bliver orange
    const activeClass = item.id === genre.id ? "active" : "";

    genreLinks += `
      <li><a class="${activeClass}" href="#posters/${item.id}">${item.title}</a></li>
    `;
  }

  // ---------- Plakatkortene ----------
  let posterCards = "";

  // Hver kobling i genreRelations har en plakat inde i sig
  for (const relation of genre.genreRelations) {
    const poster = relation.poster;

    // Laver prisen om til dansk format, fx "70" → "70,00"
    const price = Number(poster.price).toFixed(2).replace(".", ",");

    posterCards += `
      <article class="poster-card">
        <img src="${poster.image}" alt="${poster.name}">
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
      <aside class="poster-filters">
        <h2>Filtre</h2>
        <h3>Genre</h3>
        <ul>${genreLinks}</ul>
        <h3>Favoritter</h3>
      </aside>

      <div class="poster-list">
        <h2>${genre.title} - ${genre.genreRelations.length} plakater</h2>
        <div class="poster-grid">${posterCards}</div>
      </div>
    </section>
  `;
};