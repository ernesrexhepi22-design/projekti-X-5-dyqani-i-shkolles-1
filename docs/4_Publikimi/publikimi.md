# 1. Plani i publikimit

## Mjediset
- **Zhvillim:** Kompjuter lokal, VS Code dhe shfletues.
- **Testim:** Chrome/Edge, desktop dhe mobile.
- **Prodhim demonstrues:** GitHub Pages (faqe statike).

## Hapat
1. Kontrollo skedarët dhe hiq të dhënat personale/testuese.
2. Krijo repository publik në GitHub.
3. Ngarko `index.html`, `css/`, `js/`, `database/` dhe `docs/`.
4. Kontrollo README, LICENSE dhe `.gitignore`.
5. Aktivizo Settings → Pages → Deploy from a branch → `main` → root.
6. Hape URL-në e publikuar dhe kryej smoke testin.

## Komponentët e serverit
GitHub Pages shërben skedarët statikë; nuk ka backend, API apo server MySQL në këtë version. `localStorage` ruan të dhëna vetëm në shfletuesin e përdoruesit.

## Siguria
- Mos vendos fjalëkalime, çelësa API ose të dhëna reale personale në repository.
- Përdor validim të të dhënave në formular.
- Për version real, autentikimi dhe autorizimi duhet të bëhen në backend; fjalëkalimet ruhen vetëm si hash i sigurt.
- `localStorage` nuk është databazë e sigurt për të dhëna sensitive.

## Rollback
Nëse publikimi ka gabime, kthehu te commit-i i fundit që funksiononte (GitHub → Commits → Revert), ose rivendos versionin e mëparshëm të skedarëve dhe publiko përsëri.
