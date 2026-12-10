// Henter kurven fra localStorage
// Hvis der ikke er gemt noget endnu, gives en tom liste
export const getCart = () => {
  const text = localStorage.getItem("wallywood-cart");
  return text ? JSON.parse(text) : [];
};

// Gemmer kurven i localStorage (som tekst)
export const saveCart = (cart) => {
  localStorage.setItem("wallywood-cart", JSON.stringify(cart));
};

// Lægger en plakat i kurven
// Er den der allerede, bliver antallet bare 1 større
export const addToCart = (id, name, price) => {
  const cart = getCart();
  let found = false;

  for (const item of cart) {
    if (item.id === id) {
      item.quantity = item.quantity + 1;
      found = true;
    }
  }

  // Var den ikke i kurven før? Så tilføjes den med antal 1
  if (!found) {
    cart.push({ id: id, name: name, price: price, quantity: 1 });
  }

  saveCart(cart);
};

// Tæller hvor mange plakater der er i kurven i alt
// Fx 2 × Ben Hur + 1 × Dirty Harry = 3
export const getCartCount = () => {
  const cart = getCart();
  let count = 0;

  for (const item of cart) {
    count = count + item.quantity;
  }

  return count;
};