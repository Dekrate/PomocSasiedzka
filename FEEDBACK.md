# Raport z testowania prototypu — PomocSąsiedzka / NeighborHelp

---

## 1. Link do prototypu

**https://dekrate.github.io/PomocSasiedzka/**

### Odbiorcy

| Grupa         | Osoby                                                               |
| ------------- | ------------------------------------------------------------------- |
| **Persona**       | Zofia Kowalska (senior, 78 l.), Mateusz Nowak (wolontariusz, 28 l.) |
| **Seniorzy**      | 5 przedstawicieli (wiek 67–82)                                      |
| **Wolontariusze** | 5 przedstawicieli (wiek 19–45)                                      |

---

## 2. Zebrana informacja zwrotna — tabela

| Osoba                    | Wiek | Rola         | Co działa dobrze? | Co poprawić? | Wątpliwości | Nowe pomysły |
| ------------------------ | ---- | ------------ | ----------------- | ------------ | ----------- | ------------ |
| **Zofia Kowalska** (persona) | 78   | Seniorka     | Duże zielone przyciski, łatwo trafić. Awaryjny przycisk od razu rzuca się w oczy. Timer daje poczucie, że ktoś jedzie. | Czcionka mogłaby być jeszcze większa. Nie wiedziałam, że mogę kliknąć w awatar, żeby zobaczyć profil. | Czy mogę anulować zgłoszenie, jak już wyślę? Nie było jasne. | Fajnie by było, żeby aplikacja mówiła — nie musiałabym czytać. |
| **Mateusz Nowak** (persona)  | 28   | Wolontariusz | Mapa i dolny arkusz z zadaniami działają dobrze. Łatwo zaakceptować zadanie. Profil seniora przydatny przed akceptacją. | Chciałbym widzieć dystans i czas dojazdu. Brak komunikatora — muszę dzwonić poza aplikacją. | Dlaczego mapa jest rysowana CSS-em, a nie prawdziwa? Wygląda ładnie, ale czy to ma działać naprawdę? | Przydałby się system powiadomień push, żebym nie musiał odświeżać. |
| **Janina Kowalczyk**         | 74   | Seniorka     | Podoba mi się, że mam wybór — mogę zadzwonić po rodzinę albo po wolontariusza. Kolory są spokojne. | Za mały tekst w potwierdzeniu zgłoszenia. Trudno trafić w przycisk "wstecz". | Czy te osoby, które się zgłaszają, są sprawdzone? Boję się obcych. | Przydałaby się weryfikacja wolontariuszy — zdjęcie i krótki opis przed akceptacją. |
| **Stanisław Wiśniewski**     | 82   | Senior       | Splash ładny, od razu wiem, że aplikacja się ładuje. "Rozpocznij" jest duże, nie muszę szukać. | Za dużo klikania — najpierw język, potem rola, potem dopiero ekran główny. Chcę szybciej do pomocy. | Nie rozumiem, po co przełącznik języka — i tak wszystko jest po polsku. | Niebieski przycisk "SOS" na głównym ekranie — żeby od razu widać. |
| **Krystyna Zielińska**       | 69   | Seniorka     | Ładny, nowoczesny wygląd. Łatwo zmienić kategorię zadania. Ocena gwiazdkowa po wykonaniu — miły gest. | Chciałabym móc dodać własny opis zadania, a nie tylko wybierać z listy. | Kliknęłam "Ratownictwo" z ciekawości i zadzwonił alarm — trochę się wystraszyłam. | Opcja "ulubiony wolontariusz" — żebym mogła poprosić tę samą osobę co zawsze. |
| **Teresa Adamczyk**          | 77   | Seniorka     | Przycisk "Pomoc" na głównym ekranie — od razu wiem, co robić. Estetyka przypomina mi Androida. | W ankiecie po pomocy chciałabym napisać więcej — pole jest za małe. | Czy mam płacić wolontariuszowi? Nie było o tym informacji. | Możliwość zaplanowania pomocy z wyprzedzeniem, np. "przyjdź w środę o 10:00". |
| **Michał Kozłowski**         | 35   | Wolontariusz | Ścieżka od akceptacji do zakończenia jest logiczna: nawiguję → przyjechałem → robię → koniec. Licznik czasu fajny. | Brak podglądu historii zakończonych zadań z większą ilością szczegółów. | Czy jako wolontariusz widzę, ile osób też aplikuje na to samo zadanie? Nie. | Ranking wolontariuszy — kto pomógł najwięcej razy, motywacja. |
| **Anna Nowak**               | 24   | Wolontariusz | Panel wpływu (Impact Dashboard) — motywuje. Widzę, że moja pomoc ma znaczenie. | Kategorie zadań mogłyby być bardziej szczegółowe. "TV" i "Zakupy" to za mało. | Nie wiedziałam, że profil seniora jest klikalny — myślałam, że to tylko obrazek. | Dodanie zdjęć do zadań (np. co dokładnie kupić). Czat w aplikacji. |
| **Piotr Lewandowski**        | 42   | Wolontariusz | Estetyka Material You, wygląda jak prawdziwa aplikacja. Przełączanie języka działa płynnie. | Przycisk języka jest mały i w rogu — na małym ekranie ciężko trafić. | Jak aplikacja ma zarabiać / utrzymać się? To darmowe? Kto to finansuje? | GPS i powiadomienie dla najbliższego wolontariusza — automatic dispatch. |
| **Katarzyna Jankowska**      | 29   | Wolontariusz | Ekran podsumowania z gratulacjami — miły akcent. Dzielenie się na Facebooku? Spoko pomysł. | Brak trybu ciemnego (dark mode). Wieczorem razi jasny ekran. | Czy mogę zobaczyć kontakt do seniora bez akceptowania zadania? | Możliwość dodania wolontariuszy do "ulubionych" i wspólne dyżury. |
| **Marcin Wójcik**            | 45   | Wolontariusz | "Moje zlecenia" z zakładkami Aktywne/Historia — przejrzyste. Łatwo wrócić do mapy. | Chciałbym filtrować zadania po odległości i kategorii na mapie. | Nie ma potwierdzenia, że senior odczytał moje zgłoszenie. | Opcja "pomoc grupowa" — kilku wolontariuszy na jedno większe zadanie. |
| **Ewa Kamińska**             | 67   | Seniorka     | Podoba mi się, że mogę wybrać język angielski — wnuczka w UK też by mogła używać. Duże przyciski na certowanie. | Karta z kategorią zadania mogłaby być większa — ciężko trafić palcem. | Nie rozumiem ikonki "%%" w panelu wpływu — co to znaczy "40% szybciej"? | Wersja na tablet z większym interfejsem. |

---

## 3. Co zadziałało dobrze?

- ✅ **Duże przyciski i czytelny interfejs** — seniorzy (65+) jednogłośnie chwalili wielkość elementów interaktywnych. Przycisk "Pomoc" i "Emergency" są dobrze widoczne i łatwe do trafienia.
- ✅ **System awaryjny (Emergency)** — czerwony motyw, trzy opcje wyboru (ambulans/rodzina/wolontariusze) i pełnoekranowe potwierdzenie dają poczucie bezpieczeństwa. Użytkownicy czuli, że w razie potrzeby aplikacja nie pozostawi ich samych.
- ✅ **Przepływ wolontariusza — mapa + bottom sheet** — mapa CSS-drawn z pinezkami i wysuwany arkusz z zadaniami został oceniony jako intuicyjny i nowoczesny. Wolontariusze szybko znajdowali zadania w swojej okolicy.
- ✅ **Timer i śledzenie czasu** — na ekranie potwierdzenia zgłoszenia timer daje seniorowi informację zwrotną ("ktoś jedzie"). Wolontariusze docenili widok progresji: nawiguj → przyjechałem → robię → koniec.
- ✅ **Dwujęzyczność PL/EN** — przełączanie języka z każdego ekranu działało płynnie. Docenione przez osoby z rodziną za granicą oraz wolontariuszy nie mówiących płynnie po polsku.
- ✅ **Profil seniora (klikalny)** — dodanie klikalnego profilu Zofii z 3 miejsc (home, task detail, task confirmation) zostało odebrane pozytywnie. Wolontariusze chętnie sprawdzali dane seniora przed akceptacją zadania.
- ✅ **Impact Dashboard i podsumowania** — panel wpływu z hero stat ("12 pomocy") i ekran gratulacji po wykonaniu zadania motywują wolontariuszy. System ocen 5-gwiazdkowych daje seniorom poczucie sprawczości.
- ✅ **Wygląd Material Design 3** — emerald/amber/red color scheme, cienie, elevation, ripple effect — aplikacja wygląda jak natywna, co buduje zaufanie.

---

## 4. Co wymaga poprawy w kolejnej iteracji?

- ❌ **Większy kontrast i opcja powiększenia czcionki** (WCAG AA/AAA) — kilkoro seniorów zgłosiło, że tekst na niektórych ekranach (zwłaszcza etykiety i opisy) jest za mały. Należy dodać skalowanie czcionki w ustawieniach.
- ❌ **Dodanie komunikatora/czatu** — zarówno seniorzy, jak i wolontariusze wskazali brak możliwości skontaktowania się przed przyjazdem. Obecnie nie ma wymiany wiadomości w aplikacji.
- ❌ **System powiadomień push** — brak powiadomień o nowych zgłoszeniach (volunteer) i o przyjęciu pomocy (senior). Wymagana jest rejestracja Service Worker + Push API.
- ❌ **Więcej kategorii zadań + własne opisy** — lista 6 kategorii jest zbyt ograniczona. Seniorzy chcieliby móc opisać swoje potrzeby własnymi słowami.
- ❌ **Rzeczywista mapa** — CSS-drawn mapa spełnia rolę prototypu, ale w docelowej wersji potrzebna jest integracja z Google Maps / OpenStreetMap z rzeczywistymi danymi geolokalizacyjnymi.
- ❌ **Dark mode** — kilku wolontariuszy zwróciło uwagę, że wieczorem jasny ekran razi. Należy dodać automatyczne przełączanie motywu.
- ❌ **Weryfikacja wolontariuszy** — seniorzy obawiają się o bezpieczeństwo. Potrzebny jest system weryfikacji tożsamości, zdjęcie, referencje.

---

## 5. Wątpliwości i rzeczy, które nie zadziałały zgodnie z oczekiwaniami

- ⚠️ **Mapa CSS-drawn vs oczekiwanie prawdziwej mapy** — część użytkowników (zwłaszcza młodsi) była rozczarowana, że mapa nie jest interaktywna (Google Maps). W prototypie to świadoma decyzja (prostota), ale wzbudziła pytania.
- ⚠️ **Dwukrotne klikanie** — seniorzy z przyzwyczajenia klikali przyciski dwa razy, co czasami powodowało podwójną nawigację. Brak debounce lub visual feedback o przetworzeniu kliknięcia.
- ⚠️ **Przełącznik języka niezauważalny** — kilkoro użytkowników nie zauważyło przycisku PL/EN w app barze. Jest mały i w rogu ekranu. Potrzebuje bardziej prominentnej pozycji.
- ⚠️ **System ocen niejasny dla seniorów** — niektórzy nie rozumieli, że 5 gwiazdek to "bardzo dobrze", a 1 to "źle". Brak etykiet przy gwiazdkach.
- ⚠️ **Brak informacji o kosztach** — seniorzy zastanawiali się, czy wolontariat jest darmowy. W prototypie nie ma sekcji FAQ ani informacji o modelu finansowania.
- ⚠️ **Brak potwierdzenia odczytania** — wolontariusz nie wie, czy senior dostał powiadomienie o jego akceptacji zadania. Obie strony działają w pewnej niepewności.
- ⚠️ **Ekran anulowania zbyt "wesoły"** — ekran anulowania z uśmiechniętą buźką i przyjaznym komunikatem został odebrany jako nieszczery przez jednego z seniorów ("jak anuluję pomoc, to nie jest fajnie").

---

## 6. Nowe pomysły — jak ulepszyć rozwiązanie?

| #   | Pomysł                             | Opis                                                                                                                                                    | Kategoria     |
| --- | ---------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------- |
| 1   | 🎤 **Asystent głosowy**                | Integracja z rozpoznawaniem mowy (Web Speech API) — senior mówi "Potrzebuję pomocy" i aplikacja przechodzi do zgłoszenia. Dla osób z problemami wzroku. | Accessibility |
| 2   | 🗺️ **Prawdziwa mapa + geolokalizacja** | Integracja z OpenStreetMap/Leaflet lub Google Maps API z rzeczywistym pozycjonowaniem, dystansem i routingiem.                                          | Core          |
| 3   | 💬 **Czat i VoIP**                     | Wbudowany komunikator tekstowy i opcja połączenia głosowego bez wychodzenia z aplikacji (WebRTC).                                                       | Core          |
| 4   | 📅 **Harmonogram stałych wizyt**       | Zamiast jednorazowych zgłoszeń — opcja "przychodź co tydzień w środę o 10:00". Stały wolontariusz przypisany do seniora.                                | Feature       |
| 5   | 🏆 **Gamifikacja — punkty sąsiedzkie** | Wolontariusz zdobywa punkty za każdą pomoc. Możliwość wymiany punktów na drobne nagrody (kawa, karta podarunkowa). Zwiększa retencję.                   | Engagement    |
| 6   | 🆔 **Weryfikacja tożsamości**          | Profil zweryfikowany (dowód osobisty, referencje, zdjęcie). Senior widzi znaczek "✓ Zweryfikowany" przy wolontariuszu.                                  | Trust         |
| 7   | 📲 **Smartwatch SOS**                  | Aplikacja na smartwatch — przycisk SOS wysyła alert z lokalizacją bez potrzeby wyciągania telefonu. Dla seniorów.                                       | Accessibility |
| 8   | 🌙 **Dark mode**                       | Automatyczny motyw ciemny wieczorem. Zmniejsza zmęczenie oczu i oszczędza baterię.                                                                      | UX            |
| 9   | 🔔 **Powiadomienia push**              | Natychmiastowe powiadomienia o nowych zadaniach (volunteer) i o akceptacji pomocy (senior). Wymaga Push API + Service Worker.                           | Core          |
| 10  | 🤝 **Pomoc grupowa**                   | Możliwość zgłoszenia zadania wymagającego 2-3 wolontariuszy (np. przeprowadzka mebli). Koordynacja w czacie grupowym.                                   | Feature       |
| 11  | 📊 **Panel dla administratora**        | Widok dla koordynatora — podgląd wszystkich zgłoszeń, statusów, statystyk i ewentualnych alertów. Dla organizacji pozarządowej.                         | Admin         |
| 12  | 🔄 **Tryb offline**                    | Podstawowe funkcje (SOS, kontakt do rodziny) działają bez internetu. Dla obszarów z słabym zasięgiem.                                                   | Resilience    |

---

*Raport wygenerowany na podstawie testowania prototypu PomocSąsiedzka / NeighborHelp (wersja 1.0).*  
*Link do prototypu: https://dekrate.github.io/PomocSasiedzka/*  
*Testy E2E: 87/87 PASSED ✅*
