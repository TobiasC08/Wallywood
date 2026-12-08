export const showPage = (heading, text, currentPage, posters) => {
  let posterCards = "";

  for (const poster of posters) {
    posterCards += `
      <article>
        <img src="${poster.image}" alt="${poster.name}" width="150">
        <h2>${poster.name}</h2>
        <p>${poster.description}</p>
        <p>${poster.price} kr.</p>
        <a href="#details">Se detaljer</a>
      </article>
    `;
  }

  return `
    <main>
      <h1>${heading}</h1>
      <p>${text}</p>
      ${posterCards}
    </main>
  `;
};