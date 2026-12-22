# 4. Entitetet, atributet dhe rregullat

| Tabela | Atributi | Tipi SQL | Rregulli |
|---|---|---|---|
| roles | id | INT | PK, AUTO_INCREMENT |
| roles | name | VARCHAR(30) | NOT NULL, UNIQUE |
| users | id | INT | PK, AUTO_INCREMENT |
| users | role_id | INT | FK → roles.id, NOT NULL |
| users | full_name | VARCHAR(100) | NOT NULL |
| users | email | VARCHAR(120) | NOT NULL, UNIQUE |
| users | password_hash | VARCHAR(255) | NOT NULL |
| categories | id | INT | PK, AUTO_INCREMENT |
| categories | name | VARCHAR(60) | NOT NULL, UNIQUE |
| products | id | INT | PK, AUTO_INCREMENT |
| products | category_id | INT | FK → categories.id |
| products | name | VARCHAR(120) | NOT NULL |
| products | price | DECIMAL(8,2) | NOT NULL, CHECK(price >= 0) |
| products | stock | INT | NOT NULL, DEFAULT 0, CHECK(stock >= 0) |
| orders | id | INT | PK, AUTO_INCREMENT |
| orders | user_id | INT | FK → users.id |
| orders | customer_name | VARCHAR(100) | NOT NULL |
| orders | class_name | VARCHAR(12) | NOT NULL |
| orders | phone | VARCHAR(20) | NOT NULL |
| orders | status | VARCHAR(20) | NOT NULL, DEFAULT 'Në pritje', CHECK |
| orders | total | DECIMAL(10,2) | NOT NULL, CHECK(total >= 0) |
| order_items | id | INT | PK, AUTO_INCREMENT |
| order_items | order_id | INT | FK → orders.id, NOT NULL |
| order_items | product_id | INT | FK → products.id, NOT NULL |
| order_items | quantity | INT | NOT NULL, CHECK(quantity > 0) |
| order_items | unit_price | DECIMAL(8,2) | NOT NULL, CHECK(unit_price >= 0) |

## Matrica CRUD

C = Create, R = Read, U = Update, D = Delete.

| Roli | Produkte | Shporta | Porosi | Përdorues |
|---|---|---|---|---|
| Vizitor/nxënës | R | C/R/U/D (lokalisht) | C/R (porosia e vet në prototip) | — |
| Administrator (rol i planifikuar) | C/R/U/D | R | R/U | C/R/U/D |

Shënim: tabela CRUD përshkruan të drejtat e synuara; prototipi aktual implementon katalogun dhe shportën në anën e klientit, jo panelin e administratorit.
