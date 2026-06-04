# Changelog

All notable changes to this project will be documented in this file.

The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.0.0/),
and this project adheres to [Semantic Versioning](https://semver.org/spec/v2.0.0.html).

## [Unreleased]

### Added
- Dodano element podsumowujący **"Całkowitą wagę gotowego ciasta"**, który dynamicznie oblicza sumę wszystkich składników dla wybranych ilości w aktualnym kalkulatorze i wyświetla ją w formie wyraźnej, zielonej etykiety nad listą składników.
- Dodano główny składnik **"Proszek Index"** do surowców w zakładce **"Chleb z Indeksem"** w celu pełnego odwzorowania profesjonalnej receptury piekarniczej.

### Changed
- **Korekta proporcji "Chleb z Indeksem"**: Przypisano właściwe proporcje dla poszczególnych surowców (dla pojedynczej sztuki chleba):
  - Proszek "Index": 117.5g
  - Mąka pszenna: 39.0g
  - Mąka żytnia: 39.0g
  - Sól: 4.0g
  - Drożdże: 8.0g
  - Woda: 147.0ml
- **Rozmieszczenie i kolejność surowców**: Proszek "Index" znajduje się teraz na pierwszym miejscu zestawienia składników, a tuż za nim mąki i pozostałe dodatki.
- Uproszczono zakładkę **"Chleb z Indeksem"** poprzez usunięcie tabeli referencyjnej. Teraz działa ona identycznie jak **"Chleb Razowy FIT"** – użytkownik wpisuje po prostu oczekiwaną liczbę sztuk chleba, a aplikacja automatycznie, proporcjonalnie i dynamicznie wylicza wszystkie potrzebne składniki.
- Zaktualizowano mapowanie ikon w celu wizualizacji nowo dodanego surowca **"Proszek Index"** z pasującą ikoną.

## [1.1.0] - 2025-05-29

### Added
- Nowa zakładka **"Chleb z Indeksem"** pasująca do asortymentu Brzeźno.
- Możliwość edycji ilości sztuk z proporcjonalnym dynamicznym wyliczaniem składników według wzoru:
  - Mąka pszenna: 117.5g
  - Mąka żytnia: 39g
  - Sól: 4g
  - Drożdże: 8g
  - Woda: 147ml

### Changed
- Initial project setup with bakery calculator functionalities for:
    - Bułki (Rolls)
    - Rogale (Croissants/Sweet Rolls)
    - Chleb Razowy FIT (Rye FIT Bread)
    - Bułka Ciabatta (Ciabatta Roll)
    - Bułka Wiejska (Country Roll)
- Basic PWA capabilities (manifest.json, service-worker.js).
- User interface for selecting different calculator types (Bułki, Rogale, etc.).
- Input fields for specifying quantities of different product types within each calculator.
- Dynamic calculation of required ingredients based on selected product types and quantities.
- Display of calculated ingredients with appropriate units (g/ml converted to kg/L).
- Ingredient-specific icons for better visual identification.
- Responsive design for usability on different screen sizes.
- Styling with Tailwind CSS.
- `changelog.md` file to track project changes.
- Footer with copyright information.

### Changed
- Updated the "Oblicz Składniki" button: increased size by approximately 20% and changed color to blue.
