import { initNavigation } from "./Controller/navigationController.js";
// Henter funktionen, der lytter efter klik på hjerterne
import { initFavorites } from "./Controller/favoriteController.js";
// Henter funktionen, der lytter efter klik på "Læg i kurv"
import { initCart } from "./Controller/cartController.js";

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
initFavorites();
initCart();