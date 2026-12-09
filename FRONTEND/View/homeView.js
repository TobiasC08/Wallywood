// Bygger forsidens sektion med de 4 tilfældige plakater
export const showHomePosters = (posters) => {
  let cards = "";

  for (const poster of posters) {
    // Hvis beskrivelsen er længere end 100 tegn: klip den og tilføj "..."
    const shortText = poster.description.length > 100
      ? poster.description.slice(0, 100) + "..."
      : poster.description;

    cards += `
      <article class="home-card">
        <img src="${poster.image}" alt="${poster.name}">
        <div class="home-card-info">
          <h3>${poster.name}</h3>
          <div>${shortText}</div>
          <!-- Midlertidig tekst, indtil API'et sender genrer med -->
          <p>Genre: Ukendt</p>
          <!-- Linker til detaljesiden med plakatens id, fx #details/5 -->
          <a class="button" href="#details/${poster.id}">Læs mere</a>
          <!-- Hjerte-knap: gør ikke noget endnu -->
          <button class="heart-button">♡</button>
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