# 5. Normalizimi deri në 3NF

## Tabela e keqe (jo e normalizuar)
`Porosi(id, klienti, telefoni, produkt1, sasia1, produkt2, sasia2, emri_kategorise, cmimi_kategorise)`

Problemet:
- **Anomalia e futjes:** nuk mund të ruhet produkti pa krijuar një porosi.
- **Anomalia e ndryshimit:** nëse telefoni i klientit ndryshon, duhet përditësuar në shumë rreshta.
- **Anomalia e fshirjes:** fshirja e porosisë së vetme mund të humbë edhe informacionin e produktit.

## 1NF
Çdo fushë përmban një vlerë atomike; produktet e përsëritura ndahen në rreshta të veçantë në vend të kolonave produkt1/produkt2.

## 2NF
Atributet varen nga i gjithë çelësi primar. Të dhënat e produktit ndahen nga rreshti i porosisë; `order_items` ruan lidhjen porosi-produkt dhe sasinë.

## 3NF
Hiqen varësitë tranzitive: emri i kategorisë ruhet vetëm në `categories`, jo përsëritet në `products`; të dhënat e rolit ruhen në `roles`, ndërsa `users` mban vetëm `role_id`.

## Rezultati
Skema ndahet në `roles`, `users`, `categories`, `products`, `orders` dhe `order_items`. Çdo entitet ka PK dhe lidhjet realizohen me FK.
