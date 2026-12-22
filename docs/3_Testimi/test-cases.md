# 3. Dhjetë test cases

| ID | Parakushtet | Hapat | Të dhënat | Rezultati i pritur |
|---|---|---|---|---|
| TC01 | Faqja hapet | Hap katalogun | — | Shfaqen 40 produkte |
| TC02 | Katalogu i hapur | Kërko produkt | “Laps HB” | Shfaqet produkti përkatës |
| TC03 | Katalogu i hapur | Kërko produkt që mungon | “Laptop” | Shfaqet mesazhi pa rezultate |
| TC04 | Katalogu i hapur | Filtro kategori | “Art” | Shfaqen vetëm produktet e artit |
| TC05 | Shporta bosh | Shto një produkt | Laps HB, 0.30 € | Shporta tregon 1 dhe 0.30 € |
| TC06 | Produkt në shportë | Rrit sasinë | Sasia 2 | Totali bëhet 0.60 € |
| TC07 | Shporta bosh | Dërgo formular bosh | Fusha bosh | Shfaqet gabimi dhe porosia nuk regjistrohet |
| TC08 | Shporta me produkt | Plotëso formularin | Telefon “abc” | Shfaqet gabim për telefonin |
| TC09 | Shporta me produkt | Plotëso të gjitha fushat saktë | Emër, mbiemër, X-5, 044123456 | Porosia regjistrohet dhe shporta zbrazet |
| TC10 | Shporta me produkt | Rifresko faqen | — | Shporta ruhet në localStorage |

## Klasat e ekuivalencës dhe vlerat kufitare – fusha telefon
- Klasë e vlefshme: 6–20 karaktere me numra dhe shenjat `+ ( ) -` ose hapësirë.
- Klasë e pavlefshme: më pak se 6 karaktere, më shumë se 20 karaktere ose shkronja.
- Kufijtë: 5 karaktere (refuzohet), 6 (pranohet nëse formati është i saktë), 20 (pranohet), 21 (refuzohet nga kufiri i fushës/validimi).
