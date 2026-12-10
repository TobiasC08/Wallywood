export const showPage = (heading, text, currentPage, posters) => {
  let posterCards = "";
  let pageContent = `<p>${text}</p>`;
  let homeBanner = "";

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

//   HOME PAGE
if (currentPage === "#home") {
    homeBanner = `
      <img
        class="home-banner"
        src="assets/img/700215820f4281bb96ff3bf39fb0eae573e60297.png"
        alt="Røde teatergardiner"
      >
    `;
    // Forsiden skal ikke vise teksten "Find plakater til dit hjem." (ikke i designet)
    pageContent = "";
  }

  if (currentPage === "#posters" || currentPage === "#details") {
    // Plakatsiden skal ikke vise teksten under overskriften (ikke i designet)
    pageContent = "";
  }



//   ABOUT US PAGE
  if (currentPage === "#about") {
    pageContent = `
      <section class="about-content">
        <div class="about-text">
          <p>Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.</p>
          <p>Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur. Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum.</p>
          <p>Lorem ipsum dolor sit amet, consectetur adipiscing elit. Integer nec odio. Praesent libero. Sed cursus ante dapibus diam. Sed nisi. Nulla quis sem at nibh elementum imperdiet.</p>
          <p>Duis sagittis ipsum. Praesent mauris. Fusce nec tellus sed augue semper porta. Mauris massa. Vestibulum lacinia arcu eget nulla. Class aptent taciti sociosqu ad litora torquent per conubia nostra.</p>
          <p>Curabitur sodales ligula in libero. Sed dignissim lacinia nunc. Curabitur tortor. Pellentesque nibh. Aenean quam. In scelerisque sem at dolor. Maecenas mattis.</p>
          <p>Sed convallis tristique sem. Proin ut ligula vel nunc egestas porttitor. Morbi lectus risus, iaculis vel, suscipit quis, luctus non, massa. Fusce ac turpis quis ligula lacinia aliquet.</p>
          <p>Mauris ipsum. Nulla metus metus, ullamcorper vel, tincidunt sed, euismod in, nibh. Quisque volutpat condimentum velit. Class aptent taciti sociosqu ad litora torquent per conubia nostra.</p>
          <p>Fusce nec tellus sed augue semper porta. Mauris massa. Vestibulum lacinia arcu eget nulla. Class aptent taciti sociosqu ad litora torquent per conubia nostra, per inceptos himenaeos.</p>
          <p>Nam nec ante. Sed lacinia, urna non tincidunt mattis, tortor neque adipiscing diam, a cursus ipsum ante quis turpis. Nulla facilisi. Ut fringilla.</p>
          <p>Donec posuere vulputate arcu. Phasellus accumsan cursus velit. Vestibulum ante ipsum primis in faucibus orci luctus et ultrices posuere cubilia curae.</p>
        </div>
        <img src="assets/img/57faac94274259226e3724d2a74262754d8fee2e.png" alt="Personer ved havet under solnedgangen">
      </section>
    `;
  }


//   KONTAKT PAGE
  if (currentPage === "#contact") {
    pageContent = `
      <form class="contact-form">
        <label for="contact-name">Dit navn: <span>*</span></label>
        <input id="contact-name" name="name" type="text" placeholder="Indtast dit navn" required>

        <label for="contact-email">Din email: <span>*</span></label>
        <input id="contact-email" name="email" type="email" placeholder="Indtast din email" required>

        <label for="contact-message">Din besked: <span>*</span></label>
        <textarea id="contact-message" name="message" placeholder="Indtast en besked" required></textarea>

        <div class="contact-buttons">
          <button type="submit">Send</button>
          <button type="reset">Annuller</button>
        </div>
        <p class="contact-status" aria-live="polite"></p>
      </form>
    `;
  }


//   LOGIN PAGE
  if (currentPage === "#login") {
    pageContent = `
      <form class="login-form">
        <label for="login-email">Din email: <span>*</span></label>
        <input
          id="login-email"
          name="email"
          type="email"
          placeholder="Indtast din email"
          required
        >

        <label for="login-password">Din adgangskode: <span>*</span></label>
        <input
          id="login-password"
          name="password"
          type="password"
          placeholder="Indtast din adgangskode"
          required
        >

        <div class="login-buttons">
          <button type="submit">Login</button>
          <button type="reset">Annuller</button>
        </div>

        <div class="login-links">
          <a href="#login">Glemt adgangskode?</a>
          <a href="#login">Opret profil</a>
        </div>
      </form>
    `;
  }
  // Forsiden har ingen <h1> i designet – alle andre sider viser deres overskrift
  const pageHeading = currentPage === "#home" ? "" : `<h1>${heading}</h1>`;

  return `
    <main>
      ${homeBanner}
      ${pageHeading}
      ${pageContent}
      ${posterCards}
    </main>
  `;
};
  