# Call Center Operator Panel

Aplikacja do zarządzania zgłoszeniami zbudowana w oparciu o **Vue 3 (Composition API)**.

## Technologie
- **Vue 3** (Framework, Composition API)
- **Vue Router 4** (Nawigacja)
- **Pinia** (state, actions, getters, plugins)
- **Sass** (BEM, Zmienne, mixiny, @use)
- **Vite** (Build tool)
- **Vitest** (Unit testing)

## Funkcje
- Dynamiczne filtrowanie zgłoszeń
- System aktualizacji statusów w czasie rzeczywistym (Pinia)
- Pełna responsywność (Mobile-first)
- Symulacja asynchronicznego API
- Wyszukiwanie zgłoszeń 
- Obsługa błędu 404
- Automatyczna synchronizacja stanu aplikacji z LocalStorage
- System powiadomien Toasty

## Architektura
- **src/components** - Komponenty UI (ikony svg, przyciski, inputy, powiadomienia, etykiety)
- **src/views** - Widoki
- **src/stores** - Logika biznesowa (Pinia)
- **src/router** - Definicje tras (Vue Router)
- **src/composables** - Reużywalne funkcje (np. useTickets)
- **src/services** - Logika komunikacji z API (Klasa TicketService działająca jako Singleton)
- **src/utils** - Narzędzia i funkcje pomocnicze (np. symulacja API)
- **src/plugins** - Dodatkowe funkcjonalności (np. synchronizacja z LocalStorage)
- **src/tests** - Testy jednostkowe (Vitest)
- **src/assets** - Zasoby statyczne (obrazy, ikony)
- **src/styles** - Globalne style (Sass)


## Testy jednostkowe
 - Komponenty (wybrane)
 - Logika biznesowa (Pinia, uzycie Fake Timers)
 - Funkcje pomocnicze (formatowanie daty, etykiety)


## Uruchamianie projektu

### Sklonuj repozytorium: 
```bash
git clone [url]
```
### Zainstaluj zależności:
```bash
npm install
```
### Uruchom aplikację w trybie deweloperskim:
```bash
npm run dev 
```
### Uruchom testy jednostkowe:
```bash
npm run test
```