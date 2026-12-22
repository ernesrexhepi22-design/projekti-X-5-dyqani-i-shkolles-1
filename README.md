# Dyqani Shkollor – Gjin Gazulli

Projekt shkollor X-5 për menaxhimin demonstrues të produkteve dhe porosive shkollore.

## Funksionet
- Katalog me 40 produkte dhe kategori.
- Kërkim, filtrim dhe renditje sipas çmimit/emrit.
- Shtim në shportë, ndryshim sasie dhe largim produktesh.
- Llogaritje automatike e totalit.
- Formular porosie me validim.
- Ruajtje e shportës dhe porosive në `localStorage`.
- Dizajn responsive për kompjuter dhe telefon.

## Teknologjitë
HTML5, CSS3, JavaScript (ES6), localStorage. Skedarët SQL paraqesin modelin relacional të databazës për fazën e projektimit; versioni demonstrues i faqes punon pa backend dhe pa lidhje aktive me MySQL.

## Si hapet
1. Shkarko ose klono repository-n.
2. Hape `index.html` në shfletues, ose përdor VS Code me Live Server.
3. Shto produkte në shportë dhe provo formularin e porosisë.
4. Të dhënat ruhen në shfletuesin ku përdoret aplikacioni.

## Struktura
- `index.html` – struktura semantike.
- `css/style.css` – pamja dhe përshtatja mobile.
- `js/script.js` – produktet, shporta, validimi dhe localStorage.
- `database/` – schema dhe të dhëna testuese SQL.
- `docs/` – dokumentacioni i pesë moduleve.

## Publikimi
Për GitHub Pages: Settings → Pages → Deploy from a branch → `main` → `/ (root)`. Pas publikimit kontrollo lidhjen dhe kryej smoke testin në `docs/4_Publikimi/smoke-test.md`.

## IA dhe autori
IA u përdor si ndihmë për strukturimin e dokumentacionit, shembujt e kodit dhe test cases. Autori: Nxënësi i klasës X-5 (plotëso emrin tënd para dorëzimit).

## Licenca
MIT. Shih skedarin `LICENSE`. Fonti DM Sans dhe Manrope shpërndahen nën SIL Open Font License 1.1. Ikonat në katalog janë emoji Unicode të sistemit. Nuk përdoren fotografi të jashtme në versionin bazë.
