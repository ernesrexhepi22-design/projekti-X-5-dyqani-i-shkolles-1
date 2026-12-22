# 4. Flowchart dhe pseudokod

## Flowchart – regjistrimi i porosisë

```mermaid
flowchart TD
 A([Fillimi]) --> B[Lexo të dhënat e formularit]
 B --> C{A janë plotësuar fushat?}
 C -- Jo --> D[Shfaq mesazh gabimi]
 D --> Z([Fundi])
 C -- Po --> E{A ka produkte në shportë?}
 E -- Jo --> F[Shfaq: shporta është bosh]
 F --> Z
 E -- Po --> G[Vendos totalin = 0]
 G --> H[Për çdo produkt në shportë]
 H --> I[Total = total + çmimi × sasia]
 I --> J{Ka produkt tjetër?}
 J -- Po --> H
 J -- Jo --> K[Regjistro porosinë në localStorage]
 K --> L[Shfaq konfirmimin]
 L --> Z
```

## Pseudokodi

```text
FUNKSIONO regjistroPorosine(teDhenat, shporta)
  NËSE teDhenat janë të paplota
    SHFAQ "Plotëso fushat"
    KTHEHU
  FUND NËSE

  NËSE shporta është bosh
    SHFAQ "Shporta është e zbrazët"
    KTHEHU
  FUND NËSE

  total ← 0
  PËR ÇDO produkt NË shporta
    total ← total + produkt.çmimi * produkt.sasia
  FUND PËR

  RUAJ porosinë dhe totalin
  SHFAQ "Porosia u regjistrua"
FUND FUNKSIONI
```

Funksioni përmban dy kushte dhe një cikël.
