import { toggleFavorite, isFavorite } from "../Model/favoriteModel.js";
import { showFavoriteLinks } from "../View/favoriteView.js";

// Lytter efter klik på ALLE hjerte-knapper på hele siden
export const initFavorites = () => {
  document.addEventListener("click", (event) => {
    const button = event.target;

    // Stopper, hvis det ikke er et hjerte, der er klikket på
    if (!button.classList.contains("heart-button")) {
      return;
    }

    // Læser plakatens id og navn fra knappens data-id og data-name
    const id = Number(button.dataset.id);
    const name = button.dataset.name;

    // Liker eller fjerner plakaten
    toggleFavorite(id, name);

    // Opdaterer knappen, så den viser det nye valg
    if (isFavorite(id)) {
      button.textContent = "♥";
      button.classList.add("liked");
    } else {
      button.textContent = "♡";
      button.classList.remove("liked");
    }

    // Opdaterer favoritlisten i menuen (hvis menuen er på siden)
    const favoriteList = document.querySelector("#favoriteList");

    if (favoriteList) {
      favoriteList.innerHTML = showFavoriteLinks();
    }
  });
};