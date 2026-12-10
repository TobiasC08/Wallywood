import { addToCart, getCartCount } from "../Model/cartModel.js";

// Lytter efter klik på ALLE "Læg i kurv"-knapper på hele siden
export const initCart = () => {
  document.addEventListener("click", (event) => {
    const button = event.target;

    // Stopper, hvis det ikke er en kurv-knap, der er klikket på
    if (!button.classList.contains("cart-button")) {
      return;
    }

    // Læser plakatens info fra knappens data-id, data-name og data-price
    const id = Number(button.dataset.id);
    const name = button.dataset.name;
    const price = Number(button.dataset.price);

    // Lægger plakaten i kurven
    addToCart(id, name, price);

    // Opdaterer tallet ved kurv-ikonet i menuen
    const cartCount = document.querySelector("#cartCount");

    if (cartCount) {
      cartCount.textContent = getCartCount();
    }

    // Viser kort "Lagt i kurv ✓" på knappen, og skifter tilbage efter 1 sekund
    button.textContent = "Lagt i kurv ✓";

    setTimeout(() => {
      button.textContent = "Læg i kurv";
    }, 1000);
  });
};