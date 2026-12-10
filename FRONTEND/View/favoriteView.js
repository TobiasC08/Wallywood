import { getFavorites, isFavorite } from "../Model/favoriteModel.js";

// Bygger hjerte-knappen til en plakat
// data-id og data-name gemmer plakatens id og navn på knappen,
// så vi kan læse dem igen, når der bliver klikket
export const showHeartButton = (id, name) => {
  const liked = isFavorite(id);

  // Liket: fyldt hjerte + klassen "liked" (orange). Ellers: tomt hjerte
  const likedClass = liked ? "liked" : "";
  const heart = liked ? "♥" : "♡";

  return `
    <button class="heart-button ${likedClass}" data-id="${id}" data-name="${name}">${heart}</button>
  `;
};

// Bygger listen med favoritter til menuen (navne, der linker til detaljesiden)
export const showFavoriteLinks = () => {
  const favorites = getFavorites();

  if (favorites.length === 0) {
    return "<li>Ingen favoritter endnu</li>";
  }

  let links = "";

  for (const favorite of favorites) {
    links += `<li><a href="#details/${favorite.id}">${favorite.name}</a></li>`;
  }

  return links;
};