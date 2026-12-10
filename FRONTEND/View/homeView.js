import { showHeartButton } from "./favoriteView.js";
// Bygger forsidens sektion med de 4 tilfældige plakater
export const showHomePosters = (posters) => {
  let cards = "";

  for (const poster of posters) {
    // Hvis beskrivelsen er længere end 100 tegn: klip den og tilføj "..."
    const shortText = poster.description.length > 100
      ? poster.description.slice(0, 100) + "..."
      : poster.description;

    // Samler alle plakatens genre-navne i en liste
    const genreNames = [];

    for (const relation of poster.genreRelations) {
      genreNames.push(relation.genre.title);
    }

    // Sætter navnene sammen med komma, fx ["Action", "SciFi"] → "Action, SciFi"
    // Hvis plakaten ingen genrer har, står der "Ukendt"
    const genreText = genreNames.length > 0 ? genreNames.join(", ") : "Ukendt";

    cards += `
      <article class="home-card">
        <img src="${poster.image}" alt="${poster.name}">
        <div class="home-card-info">
          <h3>${poster.name}</h3>
          <div>${shortText}</div>
          <p>Genre: ${genreText}</p>
          <!-- Linker til detaljesiden med plakatens id, fx #details/5 -->
          <a class="button" href="#details/${poster.id}">Læs mere</a>
          ${showHeartButton(poster.id, poster.name)}
        </div>
      </article>
    `;
  }

  return `
    <section class="home-posters">
      <h2>Fire tilfældige...</h2>
      ${cards}
    </section>
  `;
};