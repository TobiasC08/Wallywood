// Henter favoritterne fra localStorage
// Hvis der ikke er gemt noget endnu, gives en tom liste
export const getFavorites = () => {
  const text = localStorage.getItem("wallywood-favorites");
  return text ? JSON.parse(text) : [];
};

// Gemmer favoritterne i localStorage (som tekst)
export const saveFavorites = (favorites) => {
  localStorage.setItem("wallywood-favorites", JSON.stringify(favorites));
};

// Tjekker om en plakat er liket (true eller false)
export const isFavorite = (id) => {
  const favorites = getFavorites();

  for (const favorite of favorites) {
    if (favorite.id === id) {
      return true;
    }
  }

  return false;
};

// Liker en plakat, eller fjerner den, hvis den allerede er liket
export const toggleFavorite = (id, name) => {
  const favorites = getFavorites();
  const newFavorites = [];
  let found = false;

  // Kopierer alle favoritter undtagen den, der er klikket på
  for (const favorite of favorites) {
    if (favorite.id === id) {
      found = true;
    } else {
      newFavorites.push(favorite);
    }
  }

  // Var den ikke liket før? Så tilføjes den
  if (!found) {
    newFavorites.push({ id: id, name: name });
  }

  saveFavorites(newFavorites);
};