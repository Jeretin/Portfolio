# Portfolio

Yhden sivun portfolio. Tehty tavallisella HTML:llä, CSS:llä ja JavaScriptillä. Build-vaihetta tai riippuvuuksia ei ole.

## Sivun ajaminen omalla koneella

Sivun voi avata kaksoisklikkaamalla `index.html`-tiedostoa. Suosittelen kuitenkin pientä paikallista palvelinta, jolloin kaikki toimii samoin kuin julkaistuna:

```powershell
python -m http.server 8000 --bind 127.0.0.1
```

Avaa sitten selaimessa <http://127.0.0.1:8000>.

## Mistä mitäkin muutetaan

| Mitä | Missä |
|---|---|
| Kaikki tekstit, linkit ja taidot | `content/site.js` |
| Pelit ja pelien pop-upit | `content/games.js` |
| Värit, fontit, koot, varjot, pyöristykset | `css/tokens.css` |
| Selaimen välilehden otsikko, kuvaus ja jakoesikatselu (Open Graph) | `index.html`:n `<head>` |
| CV ja kuvat | `assets/` |

Hakukoneiden ja jakoesikatselun tiedot ovat `index.html`:ssä eivätkä `site.js`:ssä, koska LinkedIn ja Discord eivät aja JavaScriptiä.

### Tekstit (`content/site.js`)

- Tekstiä muutetaan suoraan lainausmerkkien sisältä.
- Jos tekstissä on lainausmerkki `"`, kirjoita se muodossa `\"`.
- Otsikossa `[[näin]]` merkitty teksti saa korostuslaatikon. Laatikon värin voi vaihtaa kentällä `hero.highlightColor`.
- `{year}` korvautuu kuluvalla vuodella.

### Linkit

Jokainen linkki kirjoitetaan vain kerran `links`-objektiin:

```js
links: {
  cv: "assets/cv.pdf",
  email: "jere@example.com",          // mailto: lisätään automaattisesti
  itch: "https://jere.itch.io",
  github: "https://github.com/…",
  linkedin: "https://www.linkedin.com/in/…"
}
```

Painikkeet viittaavat linkkeihin nimellä (`href: "cv"`). CV:n vaihtaminen yhdestä kohdasta päivittää siis kaikki neljä Download CV -painiketta.

- **Tyhjä linkki** (`""`) piilottaa kaikki painikkeet, jotka käyttävät sitä.
- Painikkeen `href` voi olla myös ankkuri (`"#games"`) tai suora osoite.
- Ulkoiset linkit ja PDF:t aukeavat uuteen välilehteen.

Painikkeen kentät: `{ label, href, style, shadow }`.

- **`style`**: `dark`, `yellow`, `white`, `mint`, `pink` tai `blue`.
- **`shadow`** (valinnainen): varjon väri, esim. `"tomato"`.

### Värit

Värit annetaan niminä: `yellow`, `mint`, `pink`, `periwinkle`, `tomato`, `blue`, `white`.

Itse värisävyt ovat tiedostossa `css/tokens.css`. Jos muutat siellä esim. `--mint`-värin, muutos näkyy kaikkialla.

## Uuden pelin lisääminen

1. Tee kansio `assets/games/<pelin-id>/` ja lisää sinne kuvat. 16:9-kuvasuhde, esim. 1280×720, toimii parhaiten.
2. Kopioi `content/games.js`:ssä yksi peliobjekti `{ … },` ja liitä se listaan siihen kohtaan, jossa pelin halutaan näkyvän.
3. Vaihda `id` ja sisällöt.
   - **`id`**:
     - vain pieniä kirjaimia, numeroita ja väliviivoja (esim. `snow-siege`)
     - pop-up aukeaa suoraan osoitteella `…/#snow-siege`
     - ei saa olla `top`, `hero`, `games`, `about` tai `contact`.
   - **`color`**: jos jätät sen pois, peli saa seuraavan värin kierrosta keltainen → minttu → pinkki → periwinkle.
   - **`featured: true`** lisää "★ Featured" -tagin.
   - **`cover`**: kansikuvan polku. Tyhjä arvo näyttää värillisen placeholderin.
   - **`roles`**: roolisi projektissa, esim. `["Gameplay programmer", "Level designer"]`.
   - **`tools`**: työkalut ja tekniikat, esim. `["Unity", "C#", "Claude Code"]`.
   - Roolit ja työkalut kirjoitetaan vain kerran, ja ne näkyvät sekä kortissa (My role, Built with) että pop-upissa (My role, Tools & tech). Tyhjä lista piilottaa rivin.
4. Pop-up (`detail`):
   - **`trailer`**: `{ type: "youtube", src: "VIDEON_ID" }` (ID on YouTube-osoitteen `v=`-osa), `{ type: "video", src: "….mp4" }` tai `{ type: "gif", src: "….gif" }`.
     - Tyhjä `src` näyttää placeholderin.
     - Jos traileria ei ole, **poista koko `trailer`-rivi**.
   - **`screenshots`**: lista kuvia, joissa on `src` ja `alt`. Tyhjä `src` näyttää placeholderin.
   - **`about`**: kappale pelistä. **`built`**: lista bulletteja.
   - **`facts`**: vapaa lista `{ label, value }`-pareja (esim. Team, Time, Year). Ne näkyvät tietolaatikossa roolien ja työkalujen alla katkoviivan jälkeen. Rivejä voi lisätä tai poistaa.
   - **`actions`**: painikkeet. Tyhjä `href` piilottaa painikkeen.

Pelin voi poistaa poistamalla sen objektin. Järjestystä vaihdetaan siirtämällä objekteja.

## Uuden osion lisääminen

Esimerkkinä "Game jams" -osio:

1. **Data**: lisää `content/site.js`:ään esim. `jams: { heading: "Game jams", items: [...] }`.
2. **Säiliö**: lisää `index.html`:ään `<main>`-elementin sisälle haluamaasi kohtaan
   `<section id="jams" class="jams" aria-labelledby="jams-title"></section>`.
3. **Renderöinti**: kirjoita `js/render.js`:ään funktio `renderJams()` muiden render-funktioiden malliin ja kutsu sitä tiedoston lopussa.
   - Käytä apufunktioita `el()`, `button()`, `tags()` ja `media()`.
   - Anna otsikolle `id="jams-title"`.
4. **Tyylit**: lisää `css/sections.css`:ään. Valmiita komponentteja ovat `.btn`, `.card`, `.chip`, `.tag`, `.pill` ja `.section-title`.
5. **Navigaatio** (valinnainen): lisää `nav.items`-listaan `{ label: "Jams", target: "jams" }`.

## Tiedostorakenne

```
index.html          runko ja <head>
content/site.js     tekstit ja linkit
content/games.js    pelit
css/tokens.css      design tokenit
css/base.css        reset, typografia, layout
css/components.css  painikkeet, tagit, chipit, kortit
css/sections.css    osioiden tyylit, pop-up, responsiivisuus
js/render.js        rakentaa osiot datasta
js/modal.js         pelin pop-up
assets/             CV ja kuvat
```

## Julkaisu (GitHub Pages)

1. Luo GitHubiin repo ja pushaa tämä kansio sinne.
2. Valitse repon asetuksista **Settings → Pages → Source: Deploy from a branch** ja haaraksi `main` / `(root)`.
3. Sivu tulee näkyviin osoitteeseen `https://<käyttäjä>.github.io/<repo>/` noin minuutin kuluttua.

Sivun voi julkaista myös itch.io:ssa: pakkaa kansio zipiksi ja lataa se HTML-projektina.

## Täytettävät placeholderit

- [ ] CV: `assets/cv.pdf`
- [ ] Sähköposti, itch.io-, GitHub- ja LinkedIn-linkit (`site.js` → `links`)
- [ ] Pelien nimet, tagit, kuvaukset ja kansikuvat (`games.js`)
- [ ] Roolit kaikille neljälle pelille ja `[Tool]`-tagit peleille 2–4 (`games.js`)
- [ ] Varmista, kuuluuko Claude Code featured-pelin työkaluihin
- [ ] Pop-upien trailerit, kuvakaappaukset, tekstit, tiedot ja linkit (`games.js`)
- [ ] Jakoesikatselun kuva: `og:image` `index.html`:ssä
