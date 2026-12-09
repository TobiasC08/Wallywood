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