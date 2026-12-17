# Game Developer Portfolio

A one-page portfolio site for a Unity game developer. It shows a hero section, a grid of game cards with detail pop-ups, an about section with skills, and a contact section.

Built with plain HTML, CSS and JavaScript. There is no build step, framework or dependency: every piece of text and every game lives in two plain data files, so updating the site means editing those files and nothing else.

## Features

- **Data-driven content:** all text, links and games come from `content/site.js` and `content/games.js`.
- **Game detail pop-ups:** a native `<dialog>` with a trailer, screenshots, description, role, tools and project facts.
- **Deep links:** every game has its own URL (`/#game-id`), and the browser back button closes the pop-up.
- **Responsive:** layouts for desktop, tablet and mobile.
- **Accessible:** keyboard and focus handling, a skip link, and respect for `prefers-reduced-motion`.
- **Works anywhere:** runs from any static host, or by opening `index.html` directly.

## Running locally

Opening `index.html` in a browser works. A local server behaves exactly like the published site, though:

```bash
python -m http.server 8000 --bind 127.0.0.1
```

Then open <http://127.0.0.1:8000>. Refresh the page after saving a change.

## Where things live

| What | Where |
|---|---|
| All text, links and skills | `content/site.js` |
| Games and their pop-ups | `content/games.js` |
| Colours, fonts, sizes, shadows, radii | `css/tokens.css` |
| Browser tab title, description and link preview (Open Graph) | `<head>` of `index.html` |
| CV and images | `assets/` |

SEO and link-preview metadata live in `index.html` rather than `site.js`, because link-preview crawlers such as LinkedIn and Discord do not run JavaScript.

## Editing content

### Text (`content/site.js`)

- Edit text directly between the quotes.
- To use a double quote inside a text, write it as `\"`.
- In the hero headline, text marked `[[like this]]` gets the highlight box. Its colour is set with `hero.highlightColor`.
- `{year}` is replaced with the current year.
- Small UI labels such as "Open details →", "★ Featured", "My role" and "Built with" are in the `ui` object.

### Links

Each link is written once, in the `links` object:

```js
links: {
  cv: "assets/cv.pdf",
  email: "you@example.com",            // mailto: is added automatically
  itch: "https://you.itch.io",
  github: "https://github.com/…",
  linkedin: "https://www.linkedin.com/in/…"
}
```

Buttons refer to links by key (`href: "cv"`), so changing the CV path in one place updates every "Download CV" button.

- An **empty link** (`""`) hides every button that uses it.
- A button's `href` can also be an anchor (`"#games"`) or a full URL.
- External links and PDFs open in a new tab.

Button fields: `{ label, href, style, shadow }`.

- **`style`**: `dark`, `yellow`, `white`, `mint`, `pink` or `blue`.
- **`shadow`** (optional): the shadow colour, e.g. `"tomato"`.

### Colours

Colours are given by name: `yellow`, `mint`, `pink`, `periwinkle`, `tomato`, `blue`, `white`.

The actual values are in `css/tokens.css`. Changing `--mint` there, for example, changes it everywhere on the site.

## Adding a game

1. Create a folder `assets/games/<game-id>/` and put the images there. A 16:9 aspect ratio (e.g. 1280×720) works best.
2. In `content/games.js`, copy one game object `{ … },` and paste it into the list where the game should appear.
3. Change the `id` and the content:
   - **`id`**:
     - lowercase letters, numbers and hyphens only (e.g. `snow-siege`)
     - the pop-up opens directly at `…/#snow-siege`
     - must not be `top`, `hero`, `games`, `about` or `contact`.
   - **`color`**: if omitted, the game gets the next colour in the cycle yellow → mint → pink → periwinkle.
   - **`featured: true`** adds a "★ Featured" tag to the card.
   - **`cover`**: path to the cover image. An empty value shows a coloured placeholder.
   - **`roles`**: your roles on the project, e.g. `["Gameplay programmer", "Level designer"]`.
   - **`tools`**: tools and tech, e.g. `["Unity", "C#", "Claude Code"]`.
   - Roles and tools are written once and appear both on the card ("My role", "Built with") and in the pop-up ("My role", "Tools & tech"). An empty list hides the row.
4. The pop-up (`detail`):
   - **`trailer`**: `{ type: "youtube", src: "VIDEO_ID" }` (the `v=` part of the YouTube URL), `{ type: "video", src: "….mp4" }` or `{ type: "gif", src: "….gif" }`.
     - An empty `src` shows a placeholder.
     - If there is no trailer, **remove the whole `trailer` line**.
   - **`screenshots`**: a list of images with `src` and `alt`. An empty `src` shows a placeholder.
   - **`about`**: a paragraph about the game. **`built`**: a list of bullet points.
   - **`facts`**: a free list of `{ label, value }` pairs (e.g. Team, Time, Year). They appear in the details box below the roles and tools, after a dashed divider. Add or remove rows freely.
   - **`actions`**: buttons. An empty `href` hides the button.

To remove a game, delete its object. To reorder games, move the objects.

## Adding a section

Using a "Game jams" section as an example:

1. **Data**: add e.g. `jams: { heading: "Game jams", items: [...] }` to `content/site.js`.
2. **Container**: add `<section id="jams" class="jams" aria-labelledby="jams-title"></section>` inside `<main>` in `index.html`, where the section should appear.
3. **Rendering**: write a `renderJams()` function in `js/render.js`, following the other render functions, and call it at the end of the file.
   - Use the helpers `el()`, `button()`, `tags()` and `media()`.
   - Give the heading `id="jams-title"`.
4. **Styles**: add them to `css/sections.css`. Ready-made components include `.btn`, `.card`, `.chip`, `.tag`, `.pill` and `.section-title`.
5. **Navigation** (optional): add `{ label: "Jams", target: "jams" }` to `nav.items`.

## Troubleshooting

- **The page is blank or a section is missing:** usually a syntax error in a content file, such as a missing comma after a field or a missing quote. Open the browser console (F12 → Console); it shows the file and line number.
- **An image does not show:** check that the path is relative to `index.html` (e.g. `assets/games/my-game/cover.jpg`) and that the file name matches exactly, including upper and lower case.

## Project structure

```
index.html          page skeleton and <head>
content/site.js     text and links
content/games.js    games
css/tokens.css      design tokens
css/base.css        reset, typography, layout
css/components.css  buttons, tags, chips, cards
css/sections.css    section styles, pop-up, responsive rules
js/render.js        builds the sections from the data
js/modal.js         game pop-up
assets/             CV and images
```

## Deployment (GitHub Pages)

1. Push this repository to GitHub.
2. In the repository, go to **Settings → Pages**, set **Source** to **Deploy from a branch** and choose `main` / `(root)`.
3. After about a minute the site is live at `https://<username>.github.io/<repository>/`.

Any other static host works too, as does itch.io: zip the folder and upload it as an HTML project.
