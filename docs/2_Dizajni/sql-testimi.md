# 6. Ekzekutimi dhe testimi i SQL

1. Hap phpMyAdmin.
2. Zgjidh skedën **Import** dhe importo `database/schema.sql` (ose kopjoje te SQL).
3. Pastaj ekzekuto `database/seed.sql`.
4. Kontrollo tabelat dhe rreshtat me `SELECT * FROM products;` etj.

## Dy futje të gabuara për demonstrim

Ekzekuto veçmas pas seed-it:

```sql
-- Gabim FK: category_id 999 nuk ekziston.
INSERT INTO products(category_id,name,price,stock)
VALUES (999,'Produkt i pavlefshëm',1.00,5);

-- Gabim CHECK: çmimi nuk mund të jetë negativ.
INSERT INTO products(category_id,name,price,stock)
VALUES (1,'Produkt me çmim negativ',-5.00,5);
```

**Rezultati i pritur:** MySQL refuzon futjen e parë për shkak të FOREIGN KEY constraint dhe të dytën për shkak të CHECK constraint. Shëno mesazhin real që shfaq versioni yt i MySQL/phpMyAdmin; mos e paraqit si rezultat të ekzekutuar nëse nuk e ke provuar vetë.
