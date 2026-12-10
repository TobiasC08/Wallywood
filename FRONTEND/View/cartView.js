import { getCartCount } from "../Model/cartModel.js";

// Bygger "Læg i kurv"-knappen til en plakat
// data-id, data-name og data-price gemmer plakatens info på knappen
export const showCartButton = (id, name, price) => {
  return `
    <button class="cart-button" data-id="${id}" data-name="${name}" data-price="${price}">Læg i kurv</button>
  `;
};

// Bygger kurv-ikonet til menuen med antallet af plakater, fx "🛒 3"
export const showCartIcon = () => {
  return `
    <span class="cart-icon">🛒 <span id="cartCount">${getCartCount()}</span></span>
  `;
};