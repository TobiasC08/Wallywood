import { showHeader } from "../View/headerView.js";
import { showFooter } from "../View/footerView.js";
import { showPage } from "../View/pageView.js";
import { getPosters } from "../Model/posterModel.js";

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