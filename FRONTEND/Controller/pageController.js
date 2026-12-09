// Importerer funktioner, der viser header, footer og sidens indhold.
import { showHeader } from "../View/headerView.js";
import { showFooter } from "../View/footerView.js";
import { showPage } from "../View/pageView.js";
// Importerer funktionen, der henter plakater fra backend.
import { getPosters } from "../Model/posterModel.js";
import { showHomePosters } from "../View/homeView.js";
import { getRandomPosters, sortPosters } from "./posterController.js";
import { getGenres, getGenre } from "../Model/genreModel.js";
import { showPosterList, showPosterCards } from "../View/posterListView.js";
import { getPoster } from "../Model/posterModel.js";
import { showPosterDetails } from "../View/detailsView.js";

// Viser en side ud fra sidens information og den aktuelle adresse.
// async gør det muligt at vente på plakaterne fra backend.
export const renderPage = async (pageInfo, currentPage, id) => {
  // Finder de elementer, hvor headeren og sidens indhold skal vises.
  const header = document.querySelector("#header");
  const pageContent = document.querySelector("#pageContent");
  const footer = document.querySelector("#footer");

  // Stopper med en fejl, hvis sidens layout mangler et af elementerne.
  if (header === null || pageContent === null || footer === null) {
    throw new Error("Could not find the page layout elements.");
  }

  // Henter sidens titel, overskrift og tekst fra pageInfo.
  const { title, heading, text } = pageInfo;

  // Opdaterer browserens faneblad og viser sidens fælles dele.
  document.title = title;
  header.innerHTML = showHeader();
  pageContent.innerHTML = showPage(heading, text, currentPage, []);
  footer.innerHTML = showFooter();

  // Kontaktformularen kan ikke sende beskeder, før den kobles til en server.
  const contactForm = document.querySelector(".contact-form");

  if (contactForm) {
    contactForm.addEventListener("submit", (event) => {
      // Forhindrer formularen i at genindlæse siden.
      event.preventDefault();
      contactForm.querySelector(".contact-status").textContent =
        "Beskeden er ikke sendt endnu, fordi formularen ikke er koblet til en server.";
    });
  }

  // På forsiden: hent alle plakater, vælg 4 tilfældige og vis dem
  if (currentPage === "#home") {
    // Finder <main>, så kortene (eller fejlen) kommer ind i den hvide boks
    const main = pageContent.querySelector("main");

    try {
      const posters = await getPosters();
      const randomPosters = getRandomPosters(posters);

      // Lægger kortene ind i <main>, under banneret og overskriften
      main.innerHTML += showHomePosters(randomPosters);
    } catch (error) {
      console.error(error);
      main.innerHTML += "<p>Kunne ikke hente plakater. Kontrollér backend og CORS.</p>";
    }

    // Stopper her, så plakatsidens kode ikke også kører
    return;
  }

    // Detaljesiden: hent genrerne og den valgte plakat, og vis dem
  if (currentPage === "#details") {
    const main = pageContent.querySelector("main");

    try {
      const genres = await getGenres();
      // id kommer fra URL'en, fx #details/5 → "5"
      const poster = await getPoster(id);

      main.innerHTML += showPosterDetails(genres, poster);
    } catch (error) {
      console.error(error);
      main.innerHTML += "<p>Kunne ikke hente plakaten.</p>";
    }

    // Stopper her, så plakatsidens kode ikke også kører
    return;
  }

   // Plakatsiden: stop her, hvis vi er på en anden side
  if (currentPage !== "#posters") {
    return;
  }

  // Finder <main>, så indholdet kommer ind i den hvide boks
  const main = pageContent.querySelector("main");

  try {
    // Henter alle genrer til menuen
    const genres = await getGenres();

    // Er der et id i URL'en? Ellers bruges den første genre
    const genreId = id ? id : genres[0].id;

    // Henter den valgte genre med dens plakater
    const genre = await getGenre(genreId);

    // Laver en liste med kun plakaterne (uden koblingerne)
    const posters = [];

    for (const relation of genre.genreRelations) {
      posters.push(relation.poster);
    }

    main.innerHTML += showPosterList(genres, genre, posters);

    // Finder dropdown'en og plakat-gitteret, som lige er blevet bygget
    const sortSelect = document.querySelector("#sortSelect");
    const posterGrid = document.querySelector("#posterGrid");

    // Når brugeren vælger noget i dropdown'en: sortér og byg kortene igen
    sortSelect.addEventListener("change", () => {
      const sortedPosters = sortPosters(posters, sortSelect.value);
      posterGrid.innerHTML = showPosterCards(sortedPosters);
    });
  } catch (error) {
    console.error(error);
    main.innerHTML += "<p>Kunne ikke hente plakater. Kontrollér backend og CORS.</p>";
  }
};