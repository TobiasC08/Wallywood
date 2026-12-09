import { showHeader } from "../View/headerView.js";
import { showFooter } from "../View/footerView.js";
import { showPage } from "../View/pageView.js";
import { getPosters } from "../Model/posterModel.js";
import { showHomePosters } from "../View/homeView.js";
import { getRandomPosters } from "./posterController.js";

export const renderPage = async (pageInfo, currentPage) => {
  // Finder de elementer, hvor headeren og sidens indhold skal vises.
  const header = document.querySelector("#header");
  const pageContent = document.querySelector("#pageContent");
  const footer = document.querySelector("#footer");

  if (header === null || pageContent === null || footer === null) {
    throw new Error("Could not find the page layout elements.");
  }

  // Henter sidens titel, overskrift og tekst fra pageInfo.
  const { title, heading, text } = pageInfo;

  document.title = title;
  header.innerHTML = showHeader();
  pageContent.innerHTML = showPage(heading, text, currentPage, []);
  footer.innerHTML = showFooter();

    // På forsiden: hent alle plakater, vælg 4 tilfældige og vis dem
  if (currentPage === "#home") {
    try {
      const posters = await getPosters();
      const randomPosters = getRandomPosters(posters);

      // Lægger kortene ind i <main>, under banneret og overskriften
      const main = pageContent.querySelector("main");
      main.innerHTML += showHomePosters(randomPosters);
    } catch (error) {
      console.error(error);
      pageContent.innerHTML += "<p>Kunne ikke hente plakater. Kontrollér backend og CORS.</p>";
    }

    // Stopper her, så plakatsidens kode ikke også kører
    return;
  }

  // Plakater skal kun hentes, når plakatsiden vises.
  if (currentPage !== "#posters") {
    return;
  }

  try {
    const posters = await getPosters();

    // Viser kun svaret, hvis brugeren stadig er på plakatsiden.
    if (window.location.hash === "#posters") {
      pageContent.innerHTML = showPage(heading, text, currentPage, posters);
    }
  } catch (error) {
    console.error(error);

    if (window.location.hash === "#posters") {
      pageContent.innerHTML +=
        "<p>Kunne ikke hente plakater. Kontrollér backend og CORS.</p>";
    }
  }
};