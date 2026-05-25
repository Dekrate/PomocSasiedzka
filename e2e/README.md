# PomocSąsiedzka — Testy E2E

Automatyczne testy end-to-end dla prototypu aplikacji mobilnej **PomocSąsiedzka / NeighborHelp**.

---

## Wymagania

- **Node.js 18+**
- **npm** (lub **bun**)
- System operacyjny: Windows, macOS lub Linux

## Instalacja

```bash
cd e2e
npm install
```

To zainstaluje Playwright wraz z domyślną przeglądarką Chromium.

## Uruchamianie testów

### Wersja headless (bez interfejsu graficznego)

```bash
npm test
```

### Wersja z widoczną przeglądarką

```bash
npm run test:headed
```

### Tylko serwer (do ręcznego testowania)

```bash
npm run test:serve
# Serwer dostępny na http://localhost:3456
```

## Co testują testy?

Testy automatycznie przechodzą przez wszystkie główne ścieżki użytkownika:

### 1. Ścieżka Seniora (kroki 1-11)
- Ekran powitalny → wybór języka → wybór roli → ekran główny seniora
- Wybór zadania → potwierdzenie → oczekiwanie na ochotnika → ocena
- Ścieżka alarmowa (nagła sytuacja)

### 2. Ścieżka Ochotnika (kroki 12-20)
- Ekran powitalny (EN) → wybór języka angielskiego → wybór roli ochotnika
- Mapa z zadaniami → szczegóły zadania → akceptacja → dotarcie → wykonanie
- Panel wpływu (Impact Dashboard) → lista zadań

### 3. Przełączanie języka (kroki 21-22)
- Zmiana języka na widoku mapy
- Weryfikacja tłumaczenia tekstów

## Struktura plików

```
e2e/
├── package.json          # Konfiguracja npm
├── server.js             # Serwer HTTP do serwowania aplikacji
├── test.js               # Główny skrypt testowy Playwright
├── README.md             # Ten plik
├── screenshots/          # Zrzuty ekranu z testów
│   ├── 01-splash.png
│   ├── 02-language-pl.png
│   ├── ...
│   └── 22-lang-toggle.png
└── test-report.json      # Raport z wynikami (generowany automatycznie)
```

## Interpretacja wyników

Po zakończeniu testów w konsoli wyświetlone jest podsumowanie:

```
📊 RESULTS: 45 passed, 0 failed out of 45 tests
```

Plik `test-report.json` zawiera szczegółowe informacje:

```json
{
  "date": "2026-05-25T12:00:00.000Z",
  "passed": 45,
  "failed": 0,
  "total": 45,
  "screenshots": ["01-splash.png", "02-language-pl.png", ...],
  "failures": [],
  "success": true
}
```

- `success: true` — wszystkie testy przeszły
- `success: false` — niektóre testy nie przeszły (lista w `failures`)

## Zrzuty ekranu

Testy automatycznie wykonują zrzuty ekranu w każdym kluczowym momencie. Znajdziesz je w katalogu `e2e/screenshots/`.

### Lista zrzutów

| Plik | Ekran |
|------|-------|
| `01-splash.png` | Ekran powitalny |
| `02-language-pl.png` | Wybór języka (PL) |
| `03-role-senior.png` | Wybór roli (Senior) |
| `04-senior-home.png` | Strona główna seniora |
| `05-tasks.png` | Wybór zadania |
| `06-confirmation.png` | Potwierdzenie zgłoszenia |
| `07-waiting.png` | Oczekiwanie na ochotnika |
| `08-senior-summary.png` | Podsumowanie i ocena |
| `09-after-rating.png` | Po wysłaniu oceny |
| `10-emergency.png` | Alarm — nagła sytuacja |
| `11-back-home.png` | Powrót do strony głównej |
| `12-volunteer-map.png` | Mapa ochotnika |
| `13-map-detail.png` | Widok mapy z zadaniami |
| `14-task-detail.png` | Szczegóły zadania |
| `15-task-accepted.png` | Zadanie zaakceptowane |
| `16-arrived.png` | Ochotnik na miejscu |
| `17-volunteer-summary.png` | Podsumowanie ochotnika |
| `18-impact-dashboard.png` | Panel wpływu |
| `19-tasks-list.png` | Lista zadań |
| `20-tasks-history.png` | Historia zadań |
| `21-back-to-map.png` | Powrót do mapy |
| `22-lang-toggle.png` | Przełączenie języka |

## Rozwiązywanie problemów

### Testy nie mogą połączyć się z serwerem

Upewnij się, że port 3456 nie jest zajęty:
```bash
netstat -ano | findstr :3456
```

### Brakuje Playwright

Jeśli testy zgłaszają brak Playwright:
```bash
cd e2e
npm install
npx playwright install chromium
```

### Testy padają z błędem timeout

Zwiększ timeout w `test.js` zmieniając stałą `TIMEOUT` (domyślnie 15000ms).

---
