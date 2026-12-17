/* ==========================================================================
   Pelin pop-up (<dialog>).
   - Avautuu korttia klikkaamalla tai suoralla osoitteella sivu/#pelin-id.
   - Sulkeutuu ✕:stä, taustan klikkauksesta, Esc:stä ja selaimen takaisin-napista.
   - Fokus palaa korttiin, josta pop-up avattiin.
   - Sisältö (myös trailer-upotus) rakennetaan vasta avattaessa ja poistetaan suljettaessa.
   ========================================================================== */

(function () {
  "use strict";

  const { el, button, tags, tagGroup, media, colorVar, ui, games } = window.PF;
  const dialog = document.getElementById("game-modal");
  if (!dialog) return;

  const gamesById = new Map(games.map((g) => [g.id, g]));
  const SHOT_TINTS = ["tint-yellow", "tint-mint", "tint-pink"];
  let trigger = null;

  /* ---------- Ikonit (staattisia SVG-merkkijonoja) ---------- */

  function icon(svg) {
    const span = document.createElement("span");
    span.setAttribute("aria-hidden", "true");
    span.innerHTML = svg;
    return span.firstChild;
  }
  const ICON_CLOSE = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round"><path d="M6 6l12 12M18 6L6 18"/></svg>';
  const ICON_PLAY = '<svg viewBox="0 0 36 36" fill="none"><circle cx="18" cy="18" r="15.5" stroke="currentColor" stroke-width="3"/><path d="M14.5 11.5l10 6.5-10 6.5z" fill="currentColor"/></svg>';

  /* ---------- Sisällön rakentaminen ---------- */

  function trailer(t, game) {
    if (!t || !t.src) {
      return el("div", { class: "modal__trailer is-placeholder" },
        icon(ICON_PLAY), el("span", { text: ui.trailerPlaceholder }));
    }
    const title = `${game.title} – trailer`;
    let inner;
    if (t.type === "youtube") {
      inner = el("iframe", {
        src: `https://www.youtube-nocookie.com/embed/${encodeURIComponent(t.src)}`,
        title,
        loading: "lazy",
        allow: "accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; fullscreen",
        allowfullscreen: true,
        referrerpolicy: "strict-origin-when-cross-origin"
      });
    } else if (t.type === "video") {
      inner = el("video", { src: t.src, poster: t.poster || null, controls: true, preload: "metadata", playsinline: true, "aria-label": title });
    } else {
      inner = el("img", { src: t.src, alt: t.alt || title, loading: "lazy" });
    }
    return el("div", { class: "modal__trailer" }, inner);
  }

  /** Oikean reunan tietolaatikko: My role, Tools & tech ja faktat katkoviivan alla. */
  function detailsBox(game, facts) {
    const roles = tagGroup(game.roles, "tag--role");
    const tools = tagGroup(game.tools, "tag--chip-sm");
    const factList = facts && facts.length
      ? el("dl", { class: "facts__list" + (roles || tools ? " has-divider" : "") }, facts.map((f) =>
        [el("dt", { text: f.label }), el("dd", { text: f.value })]))
      : null;
    if (!roles && !tools && !factList) return null;
    return el("div", { class: "facts" },
      roles ? el("div", { class: "facts__group" }, el("h4", { class: "facts__label", text: ui.rolesLabel }), roles) : null,
      tools ? el("div", { class: "facts__group" }, el("h4", { class: "facts__label", text: ui.toolsHeading }), tools) : null,
      factList);
  }

  function build(game) {
    const d = game.detail || {};
    const m = d.media || {};
    const shots = m.screenshots || [];
    const actions = (d.actions || []).map((a) => button(a)).filter(Boolean);

    return el("div", { class: "modal__scroll" },
      el("header", { class: "modal__head" },
        tags(game, false),
        el("h2", { class: "modal__title", id: "game-modal-title", text: game.title }),
        el("button", {
          class: "modal__close",
          type: "button",
          "aria-label": ui.close || "Close",
          onclick: () => dialog.close()
        }, icon(ICON_CLOSE))),

      el("div", { class: "modal__body" },
        "trailer" in m ? trailer(m.trailer, game) : null,

        shots.length ? el("ul", { class: "modal__shots" }, shots.map((s, i) =>
          el("li", null, media(
            s && s.src,
            (s && s.alt) || `${game.title} ${ui.screenshotAlt || "screenshot"} ${i + 1}`,
            ui.screenshotPlaceholder,
            `modal__shot ${SHOT_TINTS[i % SHOT_TINTS.length]}`)))) : null,

        el("div", { class: "modal__cols" },
          el("div", { class: "modal__text" },
            d.about ? [el("h3", { text: ui.aboutHeading }), el("p", { text: d.about })] : null,
            d.built && d.built.length ? [
              el("h3", { text: ui.builtHeading }),
              el("ul", { class: "modal__built" }, d.built.map((b) => el("li", { text: b })))
            ] : null),
          detailsBox(game, d.facts)),

        actions.length ? el("div", { class: "modal__actions" }, actions) : null)
    );
  }

  /* ---------- Avaus ja sulku ---------- */

  function hashId() {
    try { return decodeURIComponent(location.hash.slice(1)); } catch (e) { return ""; }
  }

  function show(game, pushHistory) {
    dialog.style.setProperty("--c", colorVar(game.color, "yellow"));
    dialog.replaceChildren(build(game));
    if (!dialog.open) {
      dialog.showModal();
      document.documentElement.classList.add("modal-open");
    }
    dialog.querySelector(".modal__scroll").scrollTop = 0;
    if (pushHistory) history.pushState({ gameModal: game.id }, "", "#" + game.id);
  }

  // Kaikki sulkutavat (✕, tausta, Esc, takaisin-nappi) päätyvät tänne.
  dialog.addEventListener("close", () => {
    document.documentElement.classList.remove("modal-open");
    dialog.replaceChildren(); // pysäyttää mahdollisen videon
    if (trigger && document.contains(trigger)) trigger.focus();
    trigger = null;

    // Pidä osoiterivi ja historia linjassa.
    if (history.state && history.state.gameModal) {
      history.back();
    } else if (gamesById.has(hashId())) {
      history.replaceState(null, "", location.pathname + location.search);
    }
  });

  // Klikkaus taustalle (dialogin ulkopuolelle) sulkee.
  dialog.addEventListener("click", (e) => {
    if (e.target === dialog) dialog.close();
  });

  // Kortin painike avaa.
  document.addEventListener("click", (e) => {
    const opener = e.target.closest("[data-game]");
    if (!opener) return;
    const game = gamesById.get(opener.dataset.game);
    if (!game) return;
    trigger = opener;
    show(game, true);
  });

  // Selaimen takaisin/eteenpäin.
  window.addEventListener("popstate", () => {
    const game = gamesById.get(hashId());
    if (game) show(game, false);
    else if (dialog.open) dialog.close();
  });

  // Suora linkki peliin: sivu/#pelin-id
  const initial = gamesById.get(hashId());
  if (initial) show(initial, false);
})();
