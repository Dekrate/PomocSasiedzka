# Manualny Plan Testów E2E — PomocSąsiedzka

> **Wersja:** 1.0  
> **Data:** 2026-05-25  
> **Aplikacja:** PomocSąsiedzka — prototyp mobilny (SPA HTML/CSS/JS)  
> **Typ testów:** Ręczne, eksploracyjne, weryfikacyjne  

---

## Wymagania

| Wymaganie | Opis |
|-----------|------|
| Przeglądarka | Chrome (Android) lub Chromium z DevTools (widok mobilny 390×844) |
| Serwer HTTP | `npx serve .` lub Live Server w VS Code w katalogu głównym projektu |
| Rozdzielczość | 390×844 px (iPhone 14 Pro) — użyj trybu responsive w DevTools |
| System | Android / iOS / Desktop — aplikacja jest responsywna |

### Uruchomienie serwera

```bash
# Opcja 1: Node.js serve
npx serve .

# Opcja 2: Python
python -m http.server 3000

# Opcja 3: VS Code Live Server
# Kliknij PPM na index.html → "Open with Live Server"
```

Następnie otwórz `http://localhost:3000` (lub inny port) w przeglądarce.

---

## Przypadek 1: Ścieżka Seniora (PL)

**Cel:** Przejście pełnej ścieżki seniora od ekranu powitalnego do oceny ochotnika.  
**Dane testowe:** Brak — aplikacja nie wymaga logowania.  
**Język:** Polski.

| Lp. | Akcja | Oczekiwany rezultat | Status |
|-----|-------|---------------------|--------|
| 1 | Otwórz aplikację | Ekran powitalny z animacją logo 🤝, nazwą "PomocSąsiedzka" i przyciskiem "Rozpocznij" | ☐ |
| 2 | Kliknij "Rozpocznij" | Ekran wyboru języka z dwoma kartami: "Polski" i "Angielski" | ☐ |
| 3 | Kliknij kartę "Polski" | Karta "Polski" jest podświetlona (ramka zielona, znacznik ✓) | ☐ |
| 4 | Kliknij "Kontynuuj" | Ekran wyboru roli z dwoma kartami: "Senior" i "Ochotnik" | ☐ |
| 5 | Kliknij kartę "Senior / Potrzebuję pomocy" | Ekran główny seniora z powitaniem "Dzień dobry, Zofio!", dwoma dużymi przyciskami i kartą informacyjną | ☐ |
| 6 | Kliknij "Potrzebuję pomocy" | Ekran wyboru zadania z 6 kafelkami (📺📱🛒🔧📄☕) | ☐ |
| 7 | Kliknij kafelek "Telewizor" (📺) | Kafelek zostaje podświetlony, przycisk zmienia tekst na "Wybrano ✓" | ☐ |
| 8 | Kliknij "Wybrano ✓" (potwierdź) | Ekran potwierdzenia z informacją o ochotniku Mateuszu, szczegółami zadania, licznikiem czasu i przyciskami | ☐ |
| 9 | Odczekaj 3-5 sekund | Licznik czasu na ekranie potwierdzenia powinien wskazywać upływające sekundy | ☐ |
| 10 | Kliknij "Jestem w domu, czekam ✅" | Ekran zmienia się: pokazuje "🧑 Ochotnik jest w drodze..." i przycisk "Ochotnik dotarł" | ☐ |
| 11 | Kliknij "Ochotnik dotarł" | Ekran podsumowania z napisem "Dziękujemy!", profilem ochotnika, oceną w gwiazdkach | ☐ |
| 12 | Kliknij 3. gwiazdkę | 3 gwiazdki podświetlone na żółto | ☐ |
| 13 | Kliknij "Tak, wszystko działa" | Przycisk zmienia wygląd (zaznaczony) | ☐ |
| 14 | Kliknij "Wyślij ocenę" | Pojawia się alert: "Dziękujemy za ocenę!...", po jego zamknięciu wracamy do ekranu głównego seniora | ☐ |
| 15 | Kliknij "Nagła sytuacja" | Ekran alarmowy z pulsującą ikoną 🆘 i 3 opcjami: "Wezwij pogotowie", "Powiadom rodzinę", "Alert do ochotników" | ☐ |
| 16 | Kliknij "Wezwij pogotowie (112)" | Ekran potwierdzenia alarmu z napisem "WEZWANO POMOC!", informacją o powiadomieniu służb i przyciskiem "ROZUMIEM" | ☐ |
| 17 | Kliknij "ROZUMIEM" | Powrót do ekranu głównego seniora | ☐ |

---

## Przypadek 2: Ścieżka Ochotnika (EN)

**Cel:** Przejście pełnej ścieżki ochotnika w języku angielskim.  
**Dane testowe:** Brak.  
**Język:** Angielski.

| Lp. | Akcja | Oczekiwany rezultat | Status |
|-----|-------|---------------------|--------|
| 1 | Otwórz aplikację (lub odśwież) | Ekran powitalny z przyciskiem "Get Started" | ☐ |
| 2 | Kliknij "Get Started" | Ekran wyboru języka | ☐ |
| 3 | Kliknij kartę "English" | Karta "English" podświetlona, przycisk zmienia tekst na "Continue" | ☐ |
| 4 | Kliknij "Continue" | Ekran wyboru roli w języku angielskim | ☐ |
| 5 | Kliknij "Volunteer / I want to help" | Widok mapy z pineskami, dolnym arkuszem z 3 zadaniami i nawigacją dolną | ☐ |
| 6 | Przewiń arkusz z zadaniami w górę | Wyświetlone 3 karty zadań: "Change TV channel", "Bring groceries", "Fix door handle" | ☐ |
| 7 | Kliknij pierwszą kartę zadania (Change TV channel) | Ekran szczegółów zadania z emoji 📺, opisem, danymi seniora, przyciskami "Not now" i "I'll help!" | ☐ |
| 8 | Kliknij "I'll help!" | Ekran "Task accepted!" z podsumowaniem, mini-mapą, przyciskami "Start navigation" i "I've arrived!" | ☐ |
| 9 | Kliknij "I've arrived!" | Przycisk znika, pojawia się "Start task" | ☐ |
| 10 | Kliknij "Start task" | Przycisk zmienia się na "Task completed!" | ☐ |
| 11 | Kliknij "Task completed!" | Ekran podsumowania "Task completed!" ze statystykami (czas, uratowany czas seniora, zadowolenie) i przyciskami | ☐ |
| 12 | Kliknij "See your impact" | Panel wpływu z liczbą "7" (pomoc osobom), siatką statystyk (14h, 23, 4.9, 5) i listą zadań | ☐ |
| 13 | Kliknij "Tasks" w nawigacji dolnej | Lista zadań z zakładkami "Active" i "History" | ☐ |
| 14 | Kliknij zakładkę "History" | Wyświetlone zakończone zadania | ☐ |
| 15 | Kliknij "Map" w nawigacji dolnej | Powrót do widoku mapy | ☐ |

---

## Przypadek 3: Przełączanie języka

**Cel:** Weryfikacja przełączania języka w trakcie użytkowania.  
**Warunek wstępny:** Jesteś na widoku mapy (ścieżka ochotnika).

| Lp. | Akcja | Oczekiwany rezultat | Status |
|-----|-------|---------------------|--------|
| 1 | Kliknij ikonę 🌐 w górnym pasku | Teksty zmieniają się na polskie: "Zadania w pobliżu", "Pomogę!", "Nie teraz" | ☐ |
| 2 | Kliknij 🌐 ponownie | Teksty wracają do angielskich | ☐ |
| 3 | Kliknij ikonę 🌐 na ekranie szczegółów zadania | Teksty szczegółów przełączają się na polski/angielski | ☐ |
| 4 | Kliknij 🌐 na ekranie profilu/impact | Dashboard wpływu przełącza się na polski | ☐ |

---

## Przypadek 4: Nawigacja wstecz

**Cel:** Weryfikacja przycisku "Wstecz" i historii nawigacji.  
**Warunek wstępny:** Przejdź do ekranu wyboru zadania seniora.

| Lp. | Akcja | Oczekiwany rezultat | Status |
|-----|-------|---------------------|--------|
| 1 | Kliknij przycisk "‹" (Wstecz) w górnym pasku | Powrót do ekranu głównego seniora | ☐ |
| 2 | Kliknij "Potrzebuję pomocy", a potem "Wstecz" | Powrót do ekranu głównego | ☐ |
| 3 | Na ekranie głównym kliknij "Nagła sytuacja" | Ekran alarmowy | ☐ |
| 4 | Kliknij "Wróć" na dole ekranu | Powrót do ekranu głównego | ☐ |
| 5 | Na ekranie głównym ochotnika kliknij "Wstecz" w szczegółach zadania | Powrót do widoku mapy | ☐ |

---

## Przypadek 5: Anulowanie zgłoszenia

**Cel:** Weryfikacja anulowania zgłoszenia pomocy przez seniora.  
**Warunek wstępny:** Senior po potwierdzeniu zadania (ekran potwierdzenia).

| Lp. | Akcja | Oczekiwany rezultat | Status |
|-----|-------|---------------------|--------|
| 1 | Na ekranie potwierdzenia kliknij "Anuluj zgłoszenie" | Ekran anulowania z emotikoną 😔, komunikatem i przyciskami | ☐ |
| 2 | Kliknij "Spróbuj ponownie" | Powrót do ekranu wyboru zadania | ☐ |
| 3 | Kliknij "Wstecz" → ekran główny → "Potrzebuję pomocy" → wybierz zadanie → potwierdź | Zgłoszenie działa ponownie | ☐ |
| 4 | Ponownie kliknij "Anuluj zgłoszenie" | Ekran anulowania | ☐ |
| 5 | Kliknij "Wróć do strony głównej" | Powrót do ekranu głównego | ☐ |

---

## Przypadek 6: Obsługa błędów i brzegowe

**Cel:** Weryfikacja odporności aplikacji na nietypowe sytuacje.

| Lp. | Akcja | Oczekiwany rezultat | Status |
|-----|-------|---------------------|--------|
| 1 | Otwórz aplikację w bardzo małym oknie (320×568 — iPhone SE) | Aplikacja dostosowuje się, nie wychodzi poza ekran | ☐ |
| 2 | Otwórz w bardzo dużym oknie (1024×768 — tablet) | Aplikacja wyśrodkowana z max-width: 480px, zaokrąglone rogi | ☐ |
| 3 | Szybkie wielokrotne klikanie przycisków | Aplikacja ignoruje nadmiarowe kliknięcia (transitionInProgress) | ☐ |
| 4 | Kliknij "Wyślij ocenę" bez wyboru gwiazdek | Przycisk jest disabled (nie reaguje) | ☐ |
| 5 | Przełącz język na środku licznika czasu | Licznik kontynuuje odliczanie, teksty się zmieniają | ☐ |
| 6 | Odśwież stronę podczas zgłoszenia | Aplikacja wraca do stanu początkowego (localStorage czyszczony dopiero po wyborze języka/roli) | ☐ |
| 7 | Użyj przycisku Wstecz przeglądarki | Aplikacja obsługuje popstate i nawiguje wstecz | ☐ |

---

## Przypadek 7: Spójność wizualna

**Cel:** Weryfikacja zgodności z filozofią wizualną (Material 3, emoji, gradienty).

| Lp. | Element | Kryterium | Status |
|-----|---------|-----------|--------|
| 1 | Kolorystyka | Zielony (#059669) jako primary, czerwony (#DC2626) dla alarmów | ☐ |
| 2 | Typografia | Systemowe czcionki iOS/Android, brak fontów zewnętrznych | ☐ |
| 3 | Przyciski | Duże, zaokrąglone (border-radius: 100px), efekt ripple | ☐ |
| 4 | Karty | Cień, zaokrąglone rogi (16-24px), efekt naciśnięcia | ☐ |
| 5 | Animacje | Płynne przejścia slajdów, fadeInUp dla elementów splash, pulse dla alarmów | ☐ |
| 6 | Obszar bezpieczny | Safe area insets respektowane (notch, zaokrąglone rogi) | ☐ |
| 7 | Nawigacja dolna | Aktywna zakładka z zielonym znacznikiem u góry | ☐ |

---

## Przypadek 8: Profil Seniora

**Cel:** Weryfikacja widoku profilu seniora oraz nawigacji do niego z różnych ekranów.  
**Warunek wstępny:** Senior Zofia Kowalska jest zalogowana (ekran główny seniora).

| Lp. | Akcja | Oczekiwany rezultat | Status |
|-----|-------|---------------------|--------|
| 1 | Na ekranie głównym seniora kliknij przycisk z inicjałami "ZK" obok przycisku języka 🌐 | Otwiera się ekran "Mój Profil" z awatarem Zofii | ☐ |
| 2 | Sprawdź dane profilu: imię i nazwisko "Zofia Kowalska", wiek "78 lat", lokalizacja | Wszystkie dane są widoczne | ☐ |
| 3 | Sprawdź ocenę: ★★★★☆ 4.8 | Ocena widoczna w zielonej karcie | ☐ |
| 4 | Sprawdź sekcję "Bio" z opisem Zofii | Opis jest widoczny i czytelny | ☐ |
| 5 | Sprawdź siatkę statystyk: "Pomoc otrzymana: 12 razy", "Czas zaoszczędzony: 8h" | Dwie karty statystyk widoczne | ☐ |
| 6 | Sprawdź sekcję badgy: "⭐ Ulubieniec sąsiadów", "☕ Zawsze uśmiechnięta" | Dwie odznaki w stylu pill widoczne | ☐ |
| 7 | Kliknij przycisk "‹" (Wstecz) | Powrót do ekranu głównego seniora | ☐ |
| 8 | Przejdź do ekranu szczegółów zadania jako ochotnik (kliknij kartę zadania na mapie) | Ekran szczegółów zadania | ☐ |
| 9 | Kliknij kartę seniora (awatar + imię) w szczegółach zadania | Otwiera się profil Zofii Kowalskiej | ☐ |
| 10 | Kliknij "Wstecz" | Powrót do szczegółów zadania | ☐ |
| 11 | Na ekranie potwierdzenia zadania (senior) kliknij kartę seniora z inicjałami ZK | Otwiera się profil Zofii Kowalskiej | ☐ |
| 12 | Kliknij "Wstecz" | Powrót do potwierdzenia | ☐ |

---

## Przypadek 9: Dostępność (podstawowa)

| Lp. | Kryterium | Status |
|-----|-----------|--------|
| 1 | Kontrast tekstu — minimalny współczynnik 4.5:1 dla tekstu podstawowego | ☐ |
| 2 | Obsługa gestów dotykowych — targety min. 48×48px | ☐ |
| 3 | Płynne przewijanie — -webkit-overflow-scrolling: touch | ☐ |
| 4 | Zapobieganie zoomowi — user-scalable=no, touch-action: manipulation | ☐ |

---

## Zgłaszanie błędów

W przypadku znalezienia błędu, zapisz:
1. Numer przypadku i kroku
2. Rzeczywisty rezultat (co się stało)
3. Oczekiwany rezultat (co powinno się stać)
4. Zrzut ekranu
5. Środowisko (przeglądarka, system, rozdzielczość)

---

## Historia zmian

| Data | Autor | Zmiana |
|------|-------|--------|
| 2026-05-25 | Zespół QA | Utworzenie dokumentu |
