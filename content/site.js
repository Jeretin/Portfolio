/* ==========================================================================
   SIVUN TEKSTIT JA LINKIT
   Kaikki sivulla näkyvä teksti pelejä lukuun ottamatta on tässä tiedostossa.
   Pelit ovat tiedostossa content/games.js. Ohjeet: README.md.

   Lyhyesti:
   - Painikkeen "href" voi olla links-objektin avain ("cv", "email", "github"…),
     ankkuri ("#games") tai suora osoite ("https://…").
   - Jos linkki on tyhjä (""), sitä käyttävät painikkeet piilotetaan.
   - Värit annetaan niminä: yellow, mint, pink, periwinkle, tomato, blue, white.
   - Otsikossa [[näin]] merkitty teksti saa korostuslaatikon.
   - {year} korvautuu kuluvalla vuodella.
   ========================================================================== */

window.SITE = {

  /* Linkit kirjoitetaan vain kerran: painikkeet viittaavat näihin nimellä. */
  links: {
    cv: "assets/cv.pdf",            // lisää CV tähän polkuun
    email: "pontynenjere@gmail.com",      // pelkkä osoite, mailto: lisätään automaattisesti
    itch: "https://jeretin.itch.io/",                      // esim. "https://jere.itch.io"
    github: "#",
    linkedin: "www.linkedin.com/in/jere-pontynen"
  },

  /* Pienet käyttöliittymätekstit */
  ui: {
    openDetails: "Open details →",
    featured: "★ Featured",
    coverPlaceholder: "Game screenshot",
    trailerPlaceholder: "[Trailer / gameplay GIF]",
    screenshotPlaceholder: "[Screenshot]",
    screenshotAlt: "screenshot",
    aboutHeading: "About the game",
    builtHeading: "What I built",
    rolesLabel: "My role",          // kortissa ja pop-upissa
    toolsLabel: "Built with",       // kortissa
    toolsHeading: "Tools & tech",   // pop-upissa
    close: "Close"
  },

  nav: {
    logo: "Jere Pöntynen",
    ariaLabel: "Main",
    items: [
      { label: "Games", target: "games" },
      { label: "About", target: "about" },
      { label: "Contact", target: "contact" }
    ],
    cta: { label: "Download CV", href: "cv", style: "yellow" }
  },

  hero: {
    pill: "Game developer · Unity",
    pillColor: "mint",
    headline: "I build games that are [[fun to play]] and clean under the hood.",
    highlightColor: "yellow",       // yellow, mint, pink tai periwinkle
    intro: "Hi, I'm Jere — a game enthusiast from Jyväskylä, Finland. I develop games focusing on programming, while studying game research in University",
    buttons: [
      { label: "See my games", href: "#games", style: "dark", shadow: "tomato" },
      { label: "Download CV (PDF)", href: "cv", style: "white" }
    ]
  },

  playerCard: {
    title: "Player card",
    badge: "P1",
    rows: [
      { label: "Class", value: "Game developer" },
      { label: "Main tool", value: "Unity + C# + Claude Code" },
      { label: "Specialty", value: "Gameplay programming" },
      { label: "Base", value: "Jyväskylä, Finland" },
      { label: "Quest", value: "Game Studies MA" }
    ]
  },

  games: {
    heading: "Selected games",
    hint: "Click a game to open the details."
  },

  about: {
    heading: "About me",
    paragraphs: [
      "I'm an indie developer working mostly in Unity and C#. I like simple, explicit systems, and I usually aim to create systems which ar eeasy to extend in the future.",
      "I'm currently studying Game Studies (MA) at the University of Jyväskylä, which keeps me thinking more deeply about games, not only the development side."
    ],
    button: { label: "Download CV (PDF)", href: "cv", style: "yellow" }
  },

  skills: {
    heading: "Skills & tools",
    items: [
      { label: "Unity", color: "yellow" },
      { label: "C#", color: "mint" },
      { label: "C++", color: "mint" },
      { label: "Gameplay systems", color: "pink" },
      { label: "Game AI & state machines", color: "pink" },
      { label: "Level design", color: "tomato" },
      { label: "Claude", color: "yellow" },
      { label: "Git", color: "yellow" },
      { label: "TDD & GDD" }
    ]
  },

  contact: {
    heading: "Let's make something together.",
    text: "Open to game industry roles, collaboration, game jams and maybe something else (try me).",
    buttons: [
      { label: "itch.io", href: "itch", style: "white" },
      { label: "GitHub", href: "github", style: "white" },
      { label: "LinkedIn", href: "linkedin", style: "white" },
      { label: "Download CV", href: "cv", style: "yellow" }
    ]
  },

  footer: {
    text: "© {year} Jere · Made in Jyväskylä"
  }
};
