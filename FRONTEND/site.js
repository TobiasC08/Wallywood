import { initNavigation } from "./Controller/navigationController.js";
// Henter funktionen, der lytter efter klik på hjerterne
import { initFavorites } from "./Controller/favoriteController.js";

const app = document.querySelector("#app");

if (app === null) {
  throw new Error('Could not find the element with id "app".');
}

app.innerHTML = `
  <div class="top-bar">
    <div id="header"></div>
    <div id="navigation"></div>
  </div>
  <div id="pageContent"></div>
  <div id="footer"></div>
`;

initNavigation();
// Starter lytteren på hjerte-knapperne (kun én gang, når siden åbner)
initFavorites();