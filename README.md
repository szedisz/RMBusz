# RMBUSZ — RM, Rehák Miklós (Miki)

Miki személyszállítási szolgáltatásai. Angular 20 + Angular Material 20 alapú, magyar nyelvű, mobilbarát bemutatkozó oldal.

## Fejlesztés

- Node.js 20.19+ vagy 22.12+
- `npm install`
- `npm start`
- `npm run build`

A fejlesztői oldal alapértelmezett címe: http://localhost:4200. A production kimenet a `dist/rmbusz/browser` könyvtárban jön létre.

## ATW feltöltés

A `dist/rmbusz/browser` könyvtár tartalmát kell a tárhely webes gyökérkönyvtárába feltölteni (tipikusan `public_html`). A mellékelt `.htaccess` kezeli az Angular útvonalakat Apache-on. A tárhelynek statikus fájlok kiszolgálására alkalmasnak kell lennie.

## GitHub Pages

Az oldal a `https://szedisz.github.io/RMBusz/` címen publikálható. A repó **Settings → Pages → Build and deployment → Source** beállításánál válaszd a **GitHub Actions** lehetőséget. Ezután a `main` ágra feltöltött módosításokat a `.github/workflows/pages.yml` automatikusan buildeli és publikálja.

## Ideiglenes tartalom

Az „RMBUSZ” márkanév, szövegek, e-mail cím, külső buszfotók és illusztratív flottaleírás helyőrző. A bemutató után cserélendő a végleges cégnévre, elérhetőségre, járműadatokra, szolgáltatási területre és saját fotókra.
