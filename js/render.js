/* ==========================================================================
   Rakentaa sivun osiot content/site.js- ja content/games.js-tiedostojen datasta.
   Jokaisella osiolla on oma render-funktio. Yhteiset palat (button, tags, media…)
   ovat apufunktioita, ja ne jaetaan modal.js:lle window.PF-objektin kautta.
   ========================================================================== */

(function () {
  "use strict";

  const SITE = window.SITE;
  const GAMES = window.GAMES || [];
  const UI = SITE.ui || {};

  const COLORS = ["yellow", "mint", "pink", "periwinkle", "tomato", "blue", "white", "ink", "paper"];
  const CARD_CYCLE = ["yellow", "mint", "pink", "periwinkle"];
  const VARS = { year: String(new Date().getFullYear()) };

  /* ---------- Apufunktiot ---------- */

  /** Korvaa {muuttujat} tekstissä, esim. {year}. */
  function fill(text) {
    return String(text).replace(/\{(\w+)\}/g, (m, key) => (key in VARS ? VARS[key] : m));
  }

  /** Lisää lapset solmuun. Ohittaa null/undefined/false/""-arvot. */
  function append(node, children) {
    for (const child of [children].flat(Infinity)) {
      if (child == null || child === false || child === "") continue;
      node.append(child instanceof Node ? child : fill(child));
    }
    return node;
  }

  /**
   * Luo elementin. props: class, text, style ({ "--muuttuja": arvo }),
   * on<tapahtuma> (funktio) tai mikä tahansa attribuutti.
   */
  function el(tag, props, ...children) {
    const node = document.createElement(tag);
    for (const [key, value] of Object.entries(props || {})) {
      if (value == null || value === false) continue;
      if (key === "class") node.className = value;
      else if (key === "text") node.textContent = fill(value);
      else if (key === "style") {
        for (const [prop, v] of Object.entries(value)) node.style.setProperty(prop, v);
      } else if (key.startsWith("on") && typeof value === "function") {
        node.addEventListener(key.slice(2), value);
      } else node.setAttribute(key, value === true ? "" : value);
    }
    return append(node, children);
  }

  /** Värin nimi → CSS-muuttuja. Tuntematon nimi → fallback. */
  function colorVar(name, fallback = "white") {
    return `var(--${COLORS.includes(name) ? name : fallback})`;
  }

  /**
   * Linkin ratkaisu: links-objektin avain ("cv", "email"…), ankkuri tai URL.
   * Palauttaa null, jos linkki on tyhjä → elementti piilotetaan.
   */
  function resolveHref(href) {
    if (!href) return null;
    const links = SITE.links || {};
    if (Object.prototype.hasOwnProperty.call(links, href)) {
      const value = links[href];
      if (!value) return null;
      if (href === "email" && value !== "#" && !/^mailto:/i.test(value)) return "mailto:" + value;
      return value;
    }
    return href;
  }

  function opensInNewTab(url) {
    return /^https?:\/\//i.test(url) || /\.pdf(?:[?#]|$)/i.test(url);
  }

  /** Painike datasta: { label, href, style, shadow }. */
  function button(spec, extraClass) {
    if (!spec || !spec.label) return null;
    const href = resolveHref(spec.href);
    if (!href) return null;
    const a = el("a", {
      class: ["btn", `btn--${spec.style || "white"}`, extraClass].filter(Boolean).join(" "),
      href,
      text: spec.label
    });
    if (opensInNewTab(href)) {
      a.target = "_blank";
      a.rel = "noopener";
    }
    if (spec.shadow) a.style.setProperty("--shadow-color", colorVar(spec.shadow, "ink"));
    return a;
  }

  /** Teksti, jossa [[korostus]] muuttuu korostuslaatikoksi. */
  function richText(text) {
    return String(text || "")
      .split(/\[\[(.+?)\]\]/)
      .map((part, i) => (i % 2 ? el("span", { class: "hl", text: part }) : part));
  }

  /** Pelin tagit; featured lisää "★ Featured" -tagin alkuun. */
  function tags(game, withFeatured) {
    const items = [];
    if (withFeatured && game.featured) items.push(el("li", { class: "tag tag--featured", text: UI.featured }));
    for (const t of game.tags || []) items.push(el("li", { class: "tag", text: t }));
    return items.length ? el("ul", { class: "tags" }, items) : null;
  }

  /** Lista tageja tietyllä tyylillä (esim. roolit, työkalut). Tyhjä → null. */
  function tagGroup(items, variant) {
    if (!items || !items.length) return null;
    return el("ul", { class: "tags" }, items.map((t) => el("li", { class: `tag ${variant}`, text: t })));
  }

  /** Kortin My role- ja Built with -rivit. */
  function metaRows(game) {
    const rows = [];
    const roles = tagGroup(game.roles, "tag--role");
    const tools = tagGroup(game.tools, "tag--tool");
    if (roles) rows.push(el("dt", { text: UI.rolesLabel }), el("dd", null, roles));
    if (tools) rows.push(el("dt", { text: UI.toolsLabel }), el("dd", null, tools));
    return rows.length ? el("dl", { class: "game-meta" }, rows) : null;
  }

  /** Kuva tai placeholder-laatikko. */
  function media(src, alt, placeholder, className) {
    if (src) {
      return el("div", { class: `media ${className}` },
        el("img", { src, alt: alt || "", loading: "lazy", decoding: "async" }));
    }
    return el("div", { class: `media is-placeholder ${className}` },
      el("span", { text: placeholder || "" }));
  }

  function byId(id) { return document.getElementById(id); }

  /* ---------- Osiot ---------- */

  function renderNav() {
    const nav = SITE.nav;
    if (!nav) return;
    append(byId("top"), el("div", { class: "container nav__inner" },
      el("a", { class: "logo", href: "#top" },
        el("span", { class: "logo__mark", "aria-hidden": "true" }),
        el("span", { text: nav.logo })),
      el("nav", { class: "nav__links", "aria-label": nav.ariaLabel || "Main" },
        el("ul", null, (nav.items || []).map((item) =>
          el("li", null, el("a", { href: "#" + item.target, text: item.label })))),
        button(nav.cta, "btn--sm btn--pill nav__cta"))
    ));
  }

  function renderPlayerCard() {
    const p = SITE.playerCard;
    if (!p) return null;
    return el("div", { class: "player" },
      el("span", { class: "player__circle", "aria-hidden": "true" }),
      el("span", { class: "player__square", "aria-hidden": "true" }),
      el("article", { class: "player__card", "aria-label": p.title },
        el("div", { class: "player__head" },
          el("p", { class: "player__title", text: p.title }),
          p.badge ? el("span", { class: "player__badge", text: p.badge }) : null),
        el("dl", { class: "player__rows" }, (p.rows || []).map((row) =>
          [el("dt", { text: row.label }), el("dd", { text: row.value })])))
    );
  }

  function renderHero() {
    const h = SITE.hero;
    if (!h) return;
    const root = byId("hero");
    if (h.highlightColor) root.style.setProperty("--hl", colorVar(h.highlightColor, "yellow"));
    append(root, el("div", { class: "container hero__inner" },
      el("div", { class: "hero__text" },
        h.pill ? el("span", { class: "pill", style: { "--c": colorVar(h.pillColor, "mint") }, text: h.pill }) : null,
        el("h1", { class: "hero__title", id: "hero-title" }, richText(h.headline)),
        h.intro ? el("p", { class: "hero__intro", text: h.intro }) : null,
        el("div", { class: "btn-row" }, (h.buttons || []).map((b) => button(b)))),
      renderPlayerCard()
    ));
  }

  function gameCard(game) {
    const openLabel = String(UI.openDetails || "Open details").replace(/[→>]/g, "").trim();
    return el("article", { class: "game-card lift", style: { "--c": colorVar(game.color, "yellow") } },
      media(game.cover, game.coverAlt || game.title, UI.coverPlaceholder, "game-card__cover"),
      el("div", { class: "game-card__body" },
        tags(game, true),
        el("h3", { class: "game-card__title", text: game.title }),
        game.pitch ? el("p", { class: "game-card__pitch", text: game.pitch }) : null,
        metaRows(game),
        el("button", {
          class: "btn btn--dark btn--sm btn--flat game-card__open",
          type: "button",
          "data-game": game.id,
          "aria-haspopup": "dialog",
          "aria-label": `${openLabel}: ${game.title}`,
          text: UI.openDetails
        }))
    );
  }

  function renderGames() {
    const s = SITE.games || {};
    append(byId("games"), el("div", { class: "container" },
      el("div", { class: "section-head" },
        el("h2", { class: "section-title", id: "games-title", text: s.heading }),
        s.hint ? el("p", { class: "section-head__hint", text: s.hint }) : null),
      el("ul", { class: "games-grid" }, PF.games.map((g) => el("li", null, gameCard(g))))
    ));
  }

  function renderAbout() {
    const a = SITE.about;
    const s = SITE.skills;
    if (!a && !s) return;
    append(byId("about"), el("div", { class: "container about__inner" },
      a ? el("div", { class: "about__text" },
        el("h2", { class: "section-title", id: "about-title", text: a.heading }),
        (a.paragraphs || []).map((p) => el("p", { text: p })),
        button(a.button)) : null,
      s ? el("aside", { class: "card skills", "aria-labelledby": "skills-title" },
        el("h3", { class: "skills__title", id: "skills-title", text: s.heading }),
        el("ul", { class: "chips" }, (s.items || []).map((item) =>
          el("li", { class: "chip", style: { "--c": colorVar(item.color, "white") }, text: item.label })))) : null
    ));
  }

  function renderContact() {
    const c = SITE.contact;
    if (!c) return;
    const emailHref = resolveHref("email");
    append(byId("contact"), el("div", { class: "contact__panel" },
      el("div", { class: "contact__text" },
        el("h2", { class: "section-title contact__title", id: "contact-title", text: c.heading }),
        c.text ? el("p", { class: "contact__lead", text: c.text }) : null,
        emailHref ? el("a", { class: "contact__email", href: emailHref, text: c.emailLabel || SITE.links.email }) : null),
      el("div", { class: "btn-row contact__buttons" }, (c.buttons || []).map((b) => button(b, "btn--sm")))
    ));
  }

  function renderFooter() {
    if (!SITE.footer) return;
    append(byId("site-footer"), el("div", { class: "container" },
      el("p", { text: SITE.footer.text })));
  }

  /* ---------- Käynnistys ---------- */

  // Pelit saavat värin kierrosta, jos sitä ei ole annettu.
  const PF = window.PF = {
    el, append, fill, button, tags, tagGroup, media, colorVar, resolveHref,
    ui: UI,
    games: GAMES.map((g, i) => Object.assign({}, g, { color: g.color || CARD_CYCLE[i % CARD_CYCLE.length] }))
  };

  renderNav();
  renderHero();
  renderGames();
  renderAbout();
  renderContact();
  renderFooter();
})();
