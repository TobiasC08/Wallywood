// Henter alle genrer fra API'et
export const getGenres = async () => {
  const response = await fetch("http://localhost:3000/genres");

  // Stopper, hvis API'et svarer med en fejl
  if (!response.ok) {
    throw new Error("Kunne ikke hente genrer");
  }

  const genres = await response.json();
  return genres;
};

// Henter én genre (med dens plakater) ud fra genrens id
export const getGenre = async (id) => {
  const response = await fetch("http://localhost:3000/genres/" + id);

  // Stopper, hvis API'et svarer med en fejl (fx 404)
  if (!response.ok) {
    throw new Error("Kunne ikke hente genren");
  }

  const genre = await response.json();
  return genre;
};