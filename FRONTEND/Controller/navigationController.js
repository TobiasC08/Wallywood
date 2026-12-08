import { showNavigation } from "../View/navigationView.js";
import { renderPage } from "./pageController.js";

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
    text: "",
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

const showCurrentPage = () => {
  let currentPage = window.location.hash;

  if (currentPage === "") {
    currentPage = "#home";
  }

  let pageInfo = pages[currentPage];

  if (pageInfo === undefined) {
    currentPage = "#home";
    pageInfo = pages["#home"];
  }

  const navigation = document.querySelector("#navigation");

  if (navigation === null) {
    throw new Error('Could not find the element with id "navigation".');
  }

  navigation.innerHTML = showNavigation(currentPage);
  renderPage(pageInfo, currentPage);
};

export const initNavigation = () => {
  window.addEventListener("hashchange", showCurrentPage);
  showCurrentPage();
};
