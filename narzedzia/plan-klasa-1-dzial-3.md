# Plan: klasa 1A, Dział III. Grafika wektorowa (6 h)

## Context
Dział III w `index.md` ma pięć tematów „w przygotowaniu”. Plan zapisuje się po zatwierdzeniu w `narzedzia/plan-klasa-1-dzial-3.md` (w trybie planowania wolno edytować tylko ten plik). Żadnych stron tematów, kart ani plików .svg na tym etapie.
Podstawa: `docs/klasa-1/wymagania-i-bhp.md`, blok „Dział III” (wiersze 390–447). Wszystkie tematy: II.3.a, logo i infografika także II.4. Wzorzec: `symulacje-w-arkuszu.md`. Karta: pole `zrzut`, `poziom` zgodny z wymaganiami (AGENTS.md §4–5). Na końcu każdego tematu karta `docs/assets/karty/<plik>.json`, rozgrzewka 4–6 pytań w `klasa-1.json`.
Stan środowiska: Inkscape nie jest zainstalowany na tej maszynie, więc nazw menu nie da się sprawdzić. Wszystko poniżej jest do weryfikacji u Ciebie.

## 1. Mapowanie wymagań na tematy
Skróty: T1 podstawy-grafiki-wektorowej (1 h), T2 praca-z-krzywymi (2 h), T3 przeksztalcanie-obiektow (1 h), T4 projektowanie-logo (1 h), T5 projektowanie-infografiki (1 h).

| Ocena | Wymaganie | Temat |
| --- | --- | --- |
| 2 | proste rysunki z operacjami na obiektach (z pomocą) | T1 |
| 2 | krzywe narzędziem Pióro (z pomocą) | T2 |
| 2 | kopia obiektu (z pomocą) | T1 (duplikat), T3 (klon) |
| 2 | narzędzie Tekst, obiekt tekstowy (z pomocą) | T1 |
| 2 | omawia funkcje infografiki | T5 |
| 3 | pojęcie grafiki wektorowej, wady i zalety | T1 |
| 3 | krzywe Béziera: czym są, kiedy się stosuje | T2 |
| 3 | klonuje obiekty | T3 |
| 3 | tekst na ścieżkę | T2 |
| 3 | historia infografiki i trendy | T5 |
| 4 | podstawowe operacje na obiektach | T1 |
| 4 | rodzaje węzłów, wygładzanie | T2 |
| 4 | zamiana obiektu w ścieżkę | T2 |
| 4 | układy klonów | T3 |
| 4 | budowa logo, logotyp | T4 |
| 4 | prosty logotyp | T4 |
| 4 | prosta infografika | T5 |
| 5 | kontur i wypełnienie | T1 |
| 5 | proste wzory z krzywych Béziera | T2 |
| 5 | deseń wzdłuż ścieżki | T2 |
| 5 | tryb Spiro | T2 |
| 5 | interpolacja | T3 |
| 5 | deformacja obwiedni | T3 |
| 5 | logo tekstowo-graficzne, wizytówka | T4 |
| 5 | infografika wg zasady czterech kroków | T5 |
| 5 | ocena infografiki własnej i cudzej | T5 |
| 6 | skomplikowane rysunki z różnych obiektów | zadania6 |
| 6 | skomplikowane wzory z krzywych Béziera | zadania6 |
| 6 | tutoriale w sieci | zadania6 |
| 6 | klonowanie w projektowaniu | zadania6 |
| 6 | różne wersje logo | zadania6 (T4 tylko wskazuje wersje jako kierunek) |
| 6 | własne zaawansowane projekty | zadania6 |

Oceny 6 nie realizuje temat, tylko blok działowy (`narzedzia/zadania6.json`, klucz `### Dział III. Grafika wektorowa`). Blok w `index.md` jest generowany, więc zmieniam JSON i uruchamiam `zadania6.py` tylko na Twoje polecenie.
Luki: wszystkie wymagania 2–5 mają temat. Wymaganie 2 „kopia obiektu” rozdzielone: duplikat w T1, klon w T3 (ocena 3).

## 2. Program: Inkscape
Wymagania nazywają: Pióro, tryb Spiro, klony, interpolację, obwiednię. W Inkscape to odpowiednio: narzędzie Pióro (Bézier), tryb Spiro, Edycja → Klonuj, Rozszerzenia → Generuj z ścieżki → Interpolacja, efekt ścieżki „Deformacja obwiedni”, „Wzór wzdłuż ścieżki”. Poniższe nazwy są z pamięci i NIE zostały sprawdzone.
Zasady dla stron:
- Wersja Inkscape do ustalenia (rozdz. „Do sprawdzenia”). Na stronie nazwy menu wpisuję dopiero z Twoich zrzutów albo podanych przez Ciebie.
- W każdym temacie miejsca na zrzuty: ramka `<!-- ZRZUT: … -->` z krótkim opisem, co ma być na ekranie (np. „panel Węzły z zaznaczonym węzłem gładkim”). Przyjmuję 3–5 zrzutów na temat, razem ok. 18, lista w tabeli na końcu planu po Twojej akceptacji.
- Plik źródłowy ćwiczeń: .svg z `docs/pliki/`, nazwa `grafika-<temat>-1a.svg`. Pobieranie jak w AGENTS.md (nazwa w `download=` zgodna z plikiem, inaczej `--strict` wywali build).
- Generator plików w `../_materialy-nauczycielskie/1A/generuj_pliki_svg.py` (jak istniejące generatory arkuszy). Rozwiązania i pliki wzorcowe tylko tam, nigdy w repo.

## 3. Plany tematów

### T1. Podstawy edycji grafiki wektorowej (1 h) — plik `grafika-podstawy-1a.svg`
- Plan: 10 min rozgrzewka i pojęcie wektor/raster · 20 min kształty, zaznaczanie, kolejność, grupowanie, duplikat, wypełnienie i kontur · 10 min narzędzie Tekst · 5 min zapis w SVG.
- Ćwiczenia: 1 (2): zbudować prosty rysunek (domek z prostokąta, trójkąta, okręgu) z gotowych kształtów w pliku startowym; 2 (3): powiększyć rysunek ×10 i porównać z rastrem (pytanie o wady i zalety); 3 (4): wyrównanie, grupowanie, kolejność, zamiana kolorów kolorem wypełnienia; 4 (5): kontur i wypełnienie (grubość, zakończenia, przerywana linia, gradient) na zestawie przycisków.
- Karta (typ „zrzut” na efekt): z1 zrzut rysunku + wybór; z2 tekst „wady i zalety grafiki wektorowej” (poziom 3); z3 tabela (liczba obiektów, grupy); z4 zrzut przycisków (poziom 5).
- Rozgrzewka (dział II): (1) poprzedni temat: dlaczego na wykresie z arkusza po powiększeniu linie są ostre/rozmyte? (2) tabele przestawne: w które pole przeciągniesz kwotę? (3) dane IMGW: jak zamieniono braki pomiarów (0 mm opadu)?, nawiązanie: dziś o obiektach, które „pamiętają” parametry, nie piksele.

### T2. Praca z krzywymi (2 h) — pliki `grafika-krzywe-1a.svg` (lekcja 1), `grafika-wzory-1a.svg` (lekcja 2)
- Lekcja 1 (45 min): Pióro i krzywe Béziera (węzły, uchwyty) · rodzaje węzłów (ostry, gładki, symetryczny) i wygładzanie · zamiana obiektu w ścieżkę · tekst na ścieżkę.
  Ćwiczenia: 1 (2): obrysować gotowy kontur Piórem (z podpowiedziami); 2 (3): dopasować łuk do kształtu serca, wyjaśnić „po co uchwyty”; 3 (4): zamienić gwiazdę/okrąg w ścieżkę i zmienić typ węzłów; 4 (3): wstawić napis na okrąg (odznaka).
- Lekcja 2 (45 min): tryb Spiro · deseń wzdłuż ścieżki · proste wzory z Béziera (ocena 5).
  Ćwiczenia: 5 (5): tryb Spiro, pętla kwiatu; 6 (5): deseń wzdłuż ścieżki (np. girlanda z listków); 7 (5): wzór z krzywych (fala, ornament).
- Karta: zrzut ścieżki z widocznymi węzłami; tabela rodzajów węzłów; zrzut napisu na ścieżce; zrzut Spiro; zrzut deseniu.
- Rozgrzewka: (1) T1: czym różni się wypełnienie od konturu? (2) arkusz wykresów funkcji: jak gładka krzywa wykresu rysuje się z punktów? (3) symulacje: co to losowość i dlaczego F9 zmienia liczby? (nawiązanie: Spiro dopasowuje krzywą do punktów, tak jak linia trendu).

### T3. Przekształcanie obiektów (1 h) — plik `grafika-przeksztalcanie-1a.svg`
- Plan: 5 min rozgrzewka · 15 min klony i układ klonów (kafelkowanie) · 15 min interpolacja (przejście między dwoma kształtami) · 10 min deformacja obwiedni · 5 min zapis.
- Ćwiczenia: 1 (3): sklonować płatek i zmienić wypełnienie oryginału (klony się zmieniają), porównać z duplikatem; 2 (4): układ klonów 6 × 6 w siatce z obrotem; 3 (5): interpolacja między okręgiem a gwiazdą, kroki 5/10; 4 (5): deformacja obwiedni napisu na łuk.
- Karta: tabela duplikat vs klon (zmiana oryginału: czy kopia się zmienia?); zrzut układu klonów; zrzut interpolacji; zrzut deformacji; pole „co zmienisz jednym ruchem”.
- Rozgrzewka: (1) T2: czym różni się węzeł ostry od gładkiego? (2) tabele przestawne: czym tabela przestawna różni się od przepisanych formuł (jedna zmiana odświeża wszystko)? To odpowiada klonowi. (3) wspomaganie pomiarów: co to krok pomiaru? (interpolacja = kroki pośrednie).

### T4. Projektowanie logo (1 h) — plik `grafika-logo-1a.svg` (siatka konstrukcyjna, szkic znaku)
- Marka fikcyjna: **„Klub Bezpiecznej Sieci” (KBS) w szkole**, logotyp i znak własny, bez prawdziwych nazw i bez loga szkoły (herb szkoły to prawdziwy znak, nie ruszam). Alternatywa do wyboru: „Klub Szachowy PCEiKZ” (do akceptacji).
- Plan: 10 min budowa logo (znak, logotyp, układ, kolory) i analiza 4 wymyślonych przykładów (dostarczone w SVG, fikcyjne) · 15 min prosty logotyp (litery KBS jako kształt) · 20 min logo tekstowo-graficzne i wizytówka (układ 90×50 mm).
- Ćwiczenia: 1 (4): rozpoznać elementy na 4 fikcyjnych logach (pola karty); 2 (4): prosty logotyp z liter, tekst zamieniony w ścieżkę; 3 (5): logo tekstowo-graficzne, 2 kolory; 4 (5): wizytówka klubu z logo i danymi (dane fikcyjne, bez prawdziwego numeru telefonu).
- Karta: tabela elementów logo; zrzut logotypu; zrzut wizytówki; pole „dlaczego te kolory i krój?”.
- Rozgrzewka: (1) T3: co się stanie z klonami, gdy zmienisz oryginał? (2) tabele przestawne: jak ustawisz wartości, żeby zobaczyć sumę? (3) bezpieczna praca: co robi dobra fraza hasłowa? (kojarzy marką klubu).
- Wersje logo (jasna, ciemna, jednokolorowa) = tylko kierunek na zadania6, nie wymóg tematu.

### T5. Projektowanie infografiki (1 h) — plik `grafika-infografika-1a.svg` (szkielet: nagłówek, siatka, ikony, wykres słupkowy z prostokątów)
Dane z wcześniejszych tematów, liczby przeliczone w repozytorium albo przeliczę z plików (nie wymyślone):
- **Sklepik** (`tabele-przestawne.md`): 235 zakupów, suma 1150,50 zł; piątek 300,50 zł (57 zakupów); wtorek średnio 5,56 zł na zakup.
- **Tarnów 2025** (`gromadzenie-danych.md`): najcieplejszy lipiec 19,7 °C (sierpień 19,3, czerwiec 19,2); najwięcej opadu maj 97,9 mm, lipiec 94,6 mm; najmniej grudzień 2,4 mm; suma opadu 604,2 mm; 359 dni z pomiarem temperatury.
- Do przeliczenia przed użyciem (z `docs/pliki/arkusz-przestawne-1a.xlsx` i `arkusz-pogoda-1a.xlsx` albo z `../_materialy-nauczycielskie/1A/generuj_arkusze_*.py`): utarg 4 kategorii, liczba dni upalnych i przymrozków, wszystkie 12 średnich miesięcznych. Wartości kategorii wpisuję do stron dopiero po wyliczeniu w skrypcie.
- Plan: 10 min funkcje, historia, trendy (osie czasu: tabliczki, piktogramy, wykresy, infografika interaktywna; daty tylko ze źródeł) · 10 min zasada czterech kroków (nazwy kroków: do sprawdzenia w AGENTS.md/źródle, nie zgaduję) · 25 min budowa prostej infografiki z danych · 5 min ocena cudza.
- Ćwiczenia: 1 (2): wskazać funkcje infografiki w 3 dostarczonych próbkach; 2 (3): krótka oś czasu rozwoju infografiki (źródła do podania); 3 (4): prosta infografika „Sklepik w liczbach” z 4 liczb; 4 (5): infografika „Rok 2025 w Tarnowie” wg czterech kroków; 5 (5): ocena infografiki koleżanki/kolegi wg listy kryteriów.
- Karta: tabela danych (liczby uczeń przepisuje z arkusza, test sprawdzający: 1150,50 zł, 604,2 mm); zrzut infografiki; tekst ocena cudzej; pole „który krok był najtrudniejszy”.
- Rozgrzewka: (1) T4: z jakich dwóch części składa się logo tekstowo-graficzne? (2) tabele przestawne: który dzień przyniósł największy utarg? (piątek, 300,50 zł) (3) gromadzenie danych: który miesiąc był najcieplejszy? (lipiec, 19,7 °C).

## 4. Widżet „Sprawdź swój plik SVG”
Pomysł: uczeń wybiera plik, skrypt w przeglądarce (FileReader + DOMParser) liczy elementy: `<use>` (klony), `<textPath>`, `<path>` z segmentami krzywych (`C`, `S`, `Q`), `inkscape:path-effect` (Spiro, wzór wzdłuż ścieżki, obwiednia), grupy, węzły. Wynik: lista „znalazłem / nie znalazłem” względem poleceń. Pliki nie opuszczają przeglądarki (jest wzorzec odczytu lokalnych plików w `karta.js` / `zalaczniki.js`).

Koszt: ok. 150–250 wierszy JS (nowy `svg-sprawdz.js` + wpis w `mkdocs.yml`), CSS, test na kilkunastu plikach z różnych wersji Inkscape; praca przy każdej zmianie formatu wtyczek; ostrożnie z bezpieczeństwem (parsowanie SVG tylko jako dane, nic do DOM strony, żadnych skryptów z pliku). Utrzymanie: nazwy efektów ścieżki zależą od wersji.
Zysk: natychmiastowa informacja zwrotna (uczeń wie, że „ma klony”, bo `<use>` jest w pliku), mniej pytań „czy dobrze”, dowód wykonania do karty bez zrzutu (liczba `<use>` w polu). Granica: sprawdza obecność, nie jakość; łatwo oszukać (wystarczy wkleić `<use>`), więc nie do oceny, tylko do samokontroli.
Rekomendacja: zrobić po T1–T3, w wersji minimalnej (klony, tekst na ścieżce, liczba ścieżek z krzywymi, efekty ścieżki), jako dodatek, który nie blokuje tematów. Decyzja Twoja; do tego czasu strony zawierają zwykłe zrzuty.

## 5. Kolejność pracy i pliki do zmiany
Kolejność: T1 → T2 → T3 → T4 → T5 (każdy temat osobna sesja, `/clear` po skończeniu). Dla każdego: `docs/klasa-1/<plik>.md`, `docs/assets/karty/<plik>.json`, `docs/assets/rozgrzewki/klasa-1.json` (+ `kolejnosc`, `tytuly`), `docs/klasa-1/index.md` (wiersz, tekst tytułu bez zmian), `docs/klasa-1/.nav.yml`, `docs/karty/index.md`, licznik w `docs/index.md`, plik(i) .svg w `docs/pliki/`, scenariusz tylko na polecenie.
Weryfikacja po każdym temacie: `mkdocs build --strict -q`, `python narzedzia/sprawdz_rozgrzewki.py`, JSON przez `python -m json.tool`.

## Do sprawdzenia (nie zgaduję)
1. Wersja Inkscape w pracowni (0.92, 1.x?). Od niej zależą nazwy menu, panele i obecność efektów ścieżki.
2. Dokładne nazwy po polsku: Pióro/Narzędzie Béziera, tryb Spiro, Edycja → Klonuj, Rozszerzenia → …Interpolacja, efekt „Deformacja obwiedni”, „Wzór wzdłuż ścieżki”, panel Węzły, polecenie „Obiekt w ścieżkę”, „Tekst → Umieść na ścieżce”, polskie skróty klawiszowe.
3. Czy pracownia pozwala zainstalować Inkscape (zasada: wersja przenośna?), pliki zapisujemy jako „Inkscape SVG” czy „zwykły SVG”.
4. „Zasada czterech kroków” w infografice: nazwy kroków i źródło; w `wymagania-i-bhp.md` ich nie ma.
5. Daty i fakty do osi czasu historii infografiki oraz „najnowszych trendów” (źródła, bez zmyślania).
6. Utargi kategorii, dni upalne, przymrozki, wszystkie średnie miesięczne: do przeliczenia z plików przed użyciem w T5.
7. Marka do T4: „Klub Bezpiecznej Sieci” czy inna; czy użyć herbu/nazwy szkoły (zalecam: nie).
8. Rozjazd wymagań: wymagania „kopia obiektu” (2) i „klonuje” (3) rozdzielam duplikat/klon; wymaganie 6 „różne wersje logo” leży w zadaniach działowych. Wymagań nie zmieniam.
9. Czy karty maja 4–5 zadań wzorem `wyszukiwanie-wzorca.json` (nie otwierałem go w całości).
