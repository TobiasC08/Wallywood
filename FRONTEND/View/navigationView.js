// NYT: henter kurv-ikonet
import { showCartIcon } from "./cartView.js";

export const showNavigation = (currentPage) => {
  const homeClass = currentPage === "#home" ? "active" : "";
  const postersClass =
    currentPage === "#posters" || currentPage === "#details" ? "active" : "";
  const aboutClass = currentPage === "#about" ? "active" : "";
  const contactClass = currentPage === "#contact" ? "active" : "";
  const loginClass = currentPage === "#login" ? "active" : "";

  return `
    <nav>
      <a class="${homeClass}" href="#home">Forside</a>
      <a class="${postersClass}" href="#posters">Plakater</a>
      <a class="${aboutClass}" href="#about">Om os</a>
      <a class="${contactClass}" href="#contact">Kontakt os</a>
      <a class="${loginClass}" href="#login">Login</a>
      ${showCartIcon()}
    </nav>
  `;
};