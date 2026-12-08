import { showHeader } from "../View/headerView.js";
import { showNavigation } from "../View/navigationView.js";
import { showPage } from "../View/pageView.js";
import { getPosters } from "../Model/posterModel.js";

const app = document.querySelector("#app");

if (app === null) {
  throw new Error('Could not find the element with id "app".');
}

const pages = {
  "#home": {
    title: "Forside | Wallywood",
    heading: "Velkommen til Wallywood",
    text: "Find plakater til dit hjem.",
  },
  "#posters": {
    title: "Plakater | Wallywood",
    heading: "Plakater",
    text: "Her kan du udforske vores plakater.",
  },
  "#details": {
    title: "Plakatdetaljer | Wallywood",
    heading: "Plakatdetaljer",
    text: "Vælg en plakat for at se dens detaljer.",
  },
  "#about": {
    title: "Om os | Wallywood",
    heading: "Om os",
    text: "Læs mere om Wallywood.",
  },
  "#contact": {
    title: "Kontakt os | Wallywood",
    heading: "Kontakt os",
    text: "Vi hører gerne fra dig.",
  },
  "#login": {
    title: "Login | Wallywood",
    heading: "Login",
    text: "Log ind på din konto.",
  },
};

const showCurrentPage = async () => {
  let currentPage = window.location.hash;

  if (currentPage === "") {
    currentPage = "#home";
  }

  let pageInfo = pages[currentPage];

  if (pageInfo === undefined) {
    currentPage = "#home";
    pageInfo = pages["#home"];
  }
  const { title, heading, text } = pageInfo;

  document.title = title;
  app.innerHTML =
    showHeader() +
    showNavigation(currentPage) +
    showPage(heading, text, currentPage, []);

  if (currentPage === "#posters") {
    try {
      const posters = await getPosters();

      if (window.location.hash === "#posters") {
        app.innerHTML =
          showHeader() +
          showNavigation(currentPage) +
          showPage(heading, text, currentPage, posters);
      }
    } catch (error) {
      console.error(error);

      if (window.location.hash === "#posters") {
        app.innerHTML += "<p>Kunne ikke hente plakater. Kontrollér backend og CORS.</p>";
      }
    }
  }
};

export const initNavigation = () => {
  window.addEventListener("hashchange", showCurrentPage);
  showCurrentPage();
};