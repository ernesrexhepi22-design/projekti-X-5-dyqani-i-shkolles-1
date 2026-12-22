# 2. Arkitektura

```mermaid
flowchart LR
 A[Përdoruesi / Shfletuesi] --> B[Frontend: HTML + CSS + JavaScript]
 B --> C[localStorage: shporta dhe porositë]
 B -. Modeli i ardhshëm .-> D[Backend API]
 D -. Modeli i ardhshëm .-> E[MySQL Database]
```

**Frontend:** HTML ndërton faqen, CSS stilizon ndërfaqen, JavaScript menaxhon katalogun, shportën dhe validimin.  
**Ruajtja aktuale:** `localStorage` ruan shportën dhe porositë në shfletuesin lokal.  
**Backend dhe databaza:** Nuk janë implementuar në versionin aktual; `database/schema.sql` dokumenton modelin e propozuar relacional për zgjerim të ardhshëm. Nuk duhet të paraqitet si server aktiv.
