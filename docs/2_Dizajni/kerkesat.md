# 1. Palët e interesit dhe kërkesat

## Palët e interesit
- Nxënësi/klienti: shikon produktet dhe krijon porosi.
- Administratori i dyqanit: menaxhon katalogun dhe shqyrton porositë (rol i modeluar në databazë; paneli nuk është aktiv në prototip).
- Shkolla: përfiton nga një proces i organizuar demonstrues.
- Zhvilluesi: ndërton, teston dhe mirëmban aplikacionin.

## 6 kërkesa funksionale
- **KF01:** Sistemi duhet të shfaqë katalogun me emrin, kategorinë dhe çmimin.
- **KF02:** Përdoruesi duhet të kërkojë produkte sipas emrit.
- **KF03:** Përdoruesi duhet të filtrojë produktet sipas kategorisë.
- **KF04:** Përdoruesi duhet të shtojë, rrisë, zvogëlojë dhe largojë produkte nga shporta.
- **KF05:** Sistemi duhet të llogarisë automatikisht totalin e shportës.
- **KF06:** Përdoruesi duhet të plotësojë formularin dhe të regjistrojë porosinë lokalisht.

## 3 kërkesa jofunksionale
- **KJF01 – Përdorshmëria:** Ndërfaqja duhet të jetë e kuptueshme dhe në gjuhën shqipe.
- **KJF02 – Përshtatshmëria:** Faqja duhet të përshtatet në ekrane mobile dhe desktop.
- **KJF03 – Performanca:** Katalogu me 40 produkte duhet të shfaqet pa vonesa të dukshme në shfletues modern.

## Rishkrimi i dy kërkesave të paqarta
- E paqartë: “Faqja duhet të jetë e shpejtë.” E qartë: “Në pajisje të zakonshme dhe me 40 produkte, katalogu duhet të shfaqet brenda 2 sekondave pas hapjes lokale.”
- E paqartë: “Formulari duhet të punojë mirë.” E qartë: “Formulari nuk regjistron porosi nëse mungon emri, mbiemri, klasa, telefoni, telefoni nuk përputhet me formatin e lejuar ose shporta është bosh.”
