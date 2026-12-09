// Vælger 4 tilfældige plakater fra listen (uden dubletter)
export const getRandomPosters = (posters) => {
  // Tom liste til de valgte plakater
  const randomPosters = [];

  // Bliver ved, indtil vi har 4 plakater
  while (randomPosters.length < 4) {
    // Finder et tilfældigt index fra 0 til sidste plakat
    const index = Math.floor(Math.random() * posters.length);
    const poster = posters[index];

    // Tilføjer kun plakaten, hvis den ikke allerede er valgt
    if (!randomPosters.includes(poster)) {
      randomPosters.push(poster);
    }
  }

  return randomPosters;
};

// Sorterer plakaterne ud fra det valg, der er lavet i dropdown'en
export const sortPosters = (posters, sortBy) => {
  if (sortBy === "name-asc") {
    // Navn A → Å
    posters.sort((a, b) => a.name.localeCompare(b.name));
  }

  if (sortBy === "name-desc") {
    // Navn Å → A
    posters.sort((a, b) => b.name.localeCompare(a.name));
  }

  if (sortBy === "price-asc") {
    // Pris lav → høj
    posters.sort((a, b) => Number(a.price) - Number(b.price));
  }

  if (sortBy === "price-desc") {
    // Pris høj → lav
    posters.sort((a, b) => Number(b.price) - Number(a.price));
  }

  return posters;
};