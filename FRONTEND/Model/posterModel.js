// Henter alle plakater fra API'et
export const getPosters = async () => {
  const response = await fetch("http://localhost:3000/posters");

  if (!response.ok) {
    throw new Error("Kunne ikke hente plakater");
  }

  const posters = await response.json();
  return posters;
};

// Henter én plakat ud fra dens id
export const getPoster = async (id) => {
  const response = await fetch("http://localhost:3000/posters/" + id);

  // Stopper, hvis API'et svarer med en fejl (fx 404)
  if (!response.ok) {
    throw new Error("Kunne ikke hente plakaten");
  }

  const poster = await response.json();
  return poster;
};