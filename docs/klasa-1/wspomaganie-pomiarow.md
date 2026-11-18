# Komputerowe wspomaganie pomiarów

!!! abstract "O tym temacie"

    **1 godzina lekcyjna** · Dział II. Arkusz kalkulacyjny
    · podstawa programowa **II.3.c**

    Twój telefon ma w środku kilka czujników: mierzy przyspieszenie, obrót,
    natężenie dźwięku, ciśnienie. Darmowa aplikacja **phyphox** zamienia go
    w przyrząd pomiarowy, który robi 50 albo i 500 pomiarów na sekundę. Arkusz
    kalkulacyjny zamienia te tysiące liczb w wynik: wysokość odbicia piłki,
    okres wahadła, przyspieszenie ziemskie.

    Na lekcji opracowujesz w arkuszu gotowe dane z pomiarów (ćwiczenia 1–2)
    i robisz w parach pomiar telefonem. Własny pomiar (ćwiczenie 3) i analiza
    filmu z programu Tracker (ćwiczenie 4) są na oceny 4–5 — dokończysz je
    w domu razem z kartą pracy.

??? rozgrzewka "Na rozgrzewkę — 3 minuty, bez zaglądania"

    Odpowiedz w zeszycie, zanim zaczniesz nowy temat. Odpowiedzi rozwiń
    dopiero wtedy, gdy wszyscy skończą — nie liczą się do oceny.

    1. **Z poprzedniej lekcji.** Masz osiem pomiarów: długość przejazdu
       taksówką i kwotę. Jaki wykres wybierasz i czy łączysz punkty linią?
    2. **Sprzed kilku tygodni.** Co pokaże komórka z formułą `=ZAOKR(3,14159;2)`?
    3. **Z fizyki.** Co to jest okres drgań wahadła?

    ??? success "Odpowiedzi"

        1. **Punktowy z samymi znacznikami**, bez łączenia — każdy punkt to
           osobny pomiar. Zależność pokazuje linia trendu. Dziś też będą
           punkty z pomiarów, tylko z czujnika telefonu.
        2. **3,14** — zaokrąglenie do dwóch miejsc po przecinku.
        3. Czas **jednego pełnego wahnięcia** — tam i z powrotem, aż wahadło
           wróci do tego samego położenia, poruszając się w tę samą stronę.

!!! success "Kryteria sukcesu — sprawdź się na koniec tematu"

    Po tym temacie:

    1. Wymienię czujniki w telefonie i powiem, co mierzy każdy z nich.
    2. Policzę w arkuszu odstępy między uderzeniami piłki i wysokości jej odbić, z wynikiem zaokrąglonym do centymetra.
    3. Narysuję wykres przebiegu w czasie z danych z czujnika i odczytam z niego okres wahadła.
    4. Zrobię własny pomiar w aplikacji phyphox, wyeksportuję dane i opracuję je w arkuszu.
    5. Opracuję dane z analizy filmu w programie Tracker i wyznaczę z linii trendu przyspieszenie ziemskie.

## 1. Czujnik mierzy, arkusz liczy

**Komputerowe wspomaganie pomiarów** to pomiar, w którym liczby zbiera
czujnik, a nie człowiek z linijką i stoperem. Czujnik zamienia wielkość
fizyczną na sygnał elektryczny, a urządzenie zapisuje jej wartość wiele razy
na sekundę — powstaje tabela: **czas** i **zmierzona wartość**. Liczba
pomiarów na sekundę to **częstotliwość próbkowania**: 50 Hz znaczy 50 wierszy
na każdą sekundę pomiaru.

Czujniki, które zwykle są w telefonie:

| Czujnik | Co mierzy | Przykładowy pomiar |
| --- | --- | --- |
| akcelerometr | przyspieszenie w trzech kierunkach | podskok, jazda windą, drgania stołu |
| żyroskop | prędkość obrotu | wahadło, obracające się krzesło |
| mikrofon | natężenie i częstotliwość dźwięku | odbijająca się piłka, stoper akustyczny |
| magnetometr | pole magnetyczne | kompas, magnes przesuwany obok telefonu |
| czujnik zbliżeniowy, czujnik światła | czy coś jest blisko ekranu, jasność | stoper „przy zasłonięciu” |
| barometr | ciśnienie powietrza | wysokość piętra w budynku |

Nie każdy telefon ma wszystkie — barometru brakuje w wielu tańszych modelach.

!!! example "Przewiduj"

    Piłka spada z wysokości 1 m w niecałe pół sekundy. Mierzysz ten czas
    zwykłym stoperem w telefonie: naciskasz, gdy puszczasz piłkę, i gdy
    uderzy w podłogę. Czy taki pomiar ma sens?

    ??? success "Przewiduj, potem sprawdź wynik"

        **Raczej nie.** Czas reakcji człowieka to około 0,2 s — przy dwóch
        naciśnięciach błąd może być porównywalny z całym mierzonym czasem.
        Mikrofon „słyszy” uderzenie z dokładnością do tysięcznych sekundy
        i nie męczy się po dziesięciu powtórzeniach. Po to jest komputerowe
        wspomaganie pomiarów.

## 2. Aplikacja phyphox

**phyphox** to darmowa aplikacja na Androida i iOS przygotowana na
uniwersytecie RWTH w Akwizgranie. Ma gotowe eksperymenty (wybierasz,
naciskasz ▶, aplikacja mierzy i od razu liczy) oraz dostęp do surowych danych
z każdego czujnika. Na lekcji przydadzą się:

- ***Inelastic Collision*** — zderzenie niesprężyste: mikrofon wychwytuje
  kolejne uderzenia odbijającej się piłki, a aplikacja liczy wysokości odbić;
- ***Acoustic Stopwatch*** — stoper akustyczny: startuje na pierwszy głośny
  dźwięk i zatrzymuje się na drugi (np. dwa klaśnięcia);
- ***Pendulum*** — wahadło: żyroskop mierzy kołysanie zawieszonego telefonu;
- surowe dane z **akcelerometru** i **żyroskopu**.

W polskiej wersji aplikacji nazwy mogą być przetłumaczone — szukaj po ikonach
i opisach.

**Eksport danych:** po pomiarze otwórz menu aplikacji (trzy kropki w rogu)
i wybierz eksport danych. Do arkusza najwygodniej wybrać format **Excel** —
plik otworzysz od razu, bez kłopotu z przecinkami (sekcja 3). Plik wyślij
sobie na komputer albo zapisz na dysku w chmurze.

Phyphox ma też **zdalny dostęp**: gdy telefon i komputer są w tej samej sieci
Wi-Fi, aplikacja podaje adres, pod którym w przeglądarce na komputerze widać
wykresy na żywo i można sterować pomiarem. W sieci szkolnej to może nie
działać — wtedy zostaje eksport pliku.

!!! warning "Bezpieczeństwo pomiarów"

    Odbija się **piłka**, nie telefon — telefon leży obok na podłodze albo na
    stole. Pomiar wahadła z zawieszonym telefonem robi nauczyciel na pokazie:
    telefon musi być mocno przywiązany, a nikt nie stoi na torze wahadła.

## 3. Dane z czujnika w arkuszu

### Najpierw porządek z liczbami

Eksport do Excela daje gotowe liczby. Przy eksporcie do pliku **CSV** uważaj:
w wielu ustawieniach aplikacja zapisuje liczby z **kropką** (`1.512`),
a polski Excel i Calc oczekują przecinka (`1,512`).

!!! example "Przewiduj"

    Otwierasz dwuklikiem plik CSV z kolumną czasów `0.98`, `1.05`, `1.512`
    w Excelu z polskimi ustawieniami. Co zobaczysz w komórkach?

    ??? success "Przewiduj, potem sprawdź wynik"

        **Bałagan.** `1.05` Excel może uznać za datę (1 maja), a `1.512` —
        za tekst, bo nie ma 512. miesiąca. Wzory na takich danych dają błędy
        albo bzdury. Dlatego wybieraj eksport do Excela. Jeśli masz tylko
        CSV, w Calcu przy otwieraniu ustaw w oknie importu **Język: angielski
        (USA)**, a w Excelu otwórz plik przez **Dane → Z tekstu/CSV**
        i zmień typ kolumn z ustawieniami regionalnymi *angielski (Stany
        Zjednoczone)*.

### Odbijająca się piłka: z czasu wysokość

Mikrofon zapisuje chwile, w których usłyszał uderzenie. Między dwoma
uderzeniami piłka połowę czasu leci w górę, a połowę spada. Spadek z wysokości
`h` trwa `t = Δt / 2`, a droga w spadku swobodnym to `h = g·t² / 2`, więc:

```text
h = g · Δt² / 8        g = 9,81 m/s²
```

W arkuszu (zakładka *Piłka*) to trzy kolumny formuł:

| | B | C | D | E |
| ---: | :---: | :---: | :---: | :---: |
| **4** | Czas [s] | Odstęp Δt [s] | Wysokość h [m] | Wysokość [cm] |
| **5** | 1,511 | — | — | — |
| **6** | 2,279 | `=B6-B5` | `=9,81*C6^2/8` | `=ZAOKR(D6*100;0)` |

Wynik w metrach z sześcioma miejscami po przecinku wygląda „dokładnie”, ale
mikrofon mierzy czas z dokładnością do tysięcznych sekundy — wysokość podajesz
z dokładnością do **centymetra**. `ZAOKR` zmienia wartość, a nie tylko wygląd
komórki, więc dalsze obliczenia biorą liczbę zaokrągloną.

!!! example "Przewiduj"

    Piłka po pierwszym odbiciu wzniosła się na 72 cm, po drugim na 52 cm.
    Na jaką wysokość — mniej więcej — wzniesie się po trzecim?

    ??? success "Przewiduj, potem sprawdź wynik"

        **Około 37–38 cm.** Piłka za każdym razem zachowuje podobną **część**
        wysokości, a nie traci tylu samo centymetrów: 52 / 72 ≈ 0,72, więc
        0,72 · 52 ≈ 37,5. W danych z zakładki *Piłka* wychodzi 38 cm.
        Ile procent wysokości zostaje — policzysz w kolumnie F.

## 4. Wykres przebiegu w czasie

Dane z czujnika rysujesz na **wykresie punktowym**: czas na osi X, zmierzona
wartość na osi Y. Przy 600 punktach wybierz wersję *z liniami* bez
znaczników — punkty leżą tak gęsto, że linia między nimi nic nie przekłamuje.

Zakładka *Wahadło* to 12 sekund pomiaru żyroskopu: 50 pomiarów na sekundę,
600 wierszy. Wykres przypomina falę — każde wahnięcie tam i z powrotem to
jeden „grzbiet” i jedna „dolina”. **Okres** to czas między dwoma kolejnymi
maksimami.

!!! example "Przewiduj"

    Z wykresu odczytujesz czasy maksimów z dokładnością do 0,02 s. Lepiej
    zmierzyć czas między 1. a 2. maksimum, czy między 1. a 6. i podzielić
    przez 5?

    ??? success "Przewiduj, potem sprawdź wynik"

        **Między 1. a 6., podzielone przez 5.** Błąd odczytu jest ten sam —
        dwie setne sekundy — ale dzielisz go przez 5. Tak samo na fizyce mierzy
        się okres stoperem: czas dziesięciu wahnięć podzielony przez 10.

Maksimum odczytasz z wykresu, a dokładną wartość — z tabeli: znajdź wiersz,
w którym prędkość przestaje rosnąć i zaczyna maleć. Największą i najmniejszą
wartość w całym pomiarze podadzą `MAX` i `MIN`.

*Na ocenę 4.* Z okresu policzysz długość wahadła:

```text
L = g · T² / (4π²)        w arkuszu: =ZAOKR(9,81*G10^2/(4*PI()^2);2)
```

## 5. Analiza filmu w programie Tracker

*Na ocenę 5.* **Tracker** to darmowy program do analizy filmów z ruchem
(Open Source Physics, na Windows, macOS i Linuxa). Nagrywasz telefonem rzut
piłką, wczytujesz film, ustawiasz **taśmę kalibracyjną** na przedmiocie
o znanej długości i na kolejnych klatkach zaznaczasz środek piłki. Program
zapisuje tabelę: czas `t` i położenie `x`, `y` w metrach — dane eksportujesz
do pliku tekstowego albo kopiujesz do schowka i wklejasz do arkusza.

W zakładce *Tracker* są gotowe dane z takiej analizy (28 klatek, 30 klatek na
sekundę). Wysokość piłki w rzucie zmienia się jak **funkcja kwadratowa**
czasu:

```text
y = a·t² + b·t + c,     gdzie  a = −g / 2,  czyli  g = −2a
```

Na wykres punktowy `y(t)` nakładasz **linię trendu wielomianową stopnia 2**
z równaniem na wykresie (prawy przycisk na serii → *Dodaj linię trendu*,
w Calcu *Wstaw linię trendu*). Liczba przy `x²` w równaniu to `a`.

!!! example "Przewiduj"

    Wykres `x(t)` — położenia poziomego piłki — będzie parabolą jak `y(t)`,
    czy czymś innym?

    ??? success "Przewiduj, potem sprawdź wynik"

        **Prostą.** W poziomie nic piłki nie przyspiesza (opór powietrza przy
        tak krótkim rzucie pomijamy), więc przesuwa się o tyle samo w każdej
        klatce. Linia trendu **liniowa** poda prędkość poziomą — to liczba
        przy `x` w równaniu, około 1,35 m/s.

!!! warning "Najczęstsze błędy przy danych z czujników"

    | Objaw | Przyczyna | Co zrobić |
    | --- | --- | --- |
    | Część liczb to daty albo tekst wyrównany do lewej | CSV z kropką dziesiętną otwarty w polskim arkuszu | eksport do Excela albo import z ustawieniami *angielski (USA)* (sekcja 3) |
    | Wysokości odbić są dziesięć razy za duże | w formule `/8` zamiast `^2/8` albo kwadrat bez nawiasu | `=9,81*C6^2/8` |
    | Aplikacja liczy kilka uderzeń zamiast jednego | echo albo dzwonienie piłki — próg za niski | podnieś próg i odstęp minimalny w ustawieniach eksperymentu |
    | Aplikacja nie słyszy uderzeń | próg za wysoki, cicha piłka albo miękkie podłoże | niższy próg, twardsza podłoga, telefon bliżej |
    | Wykres z czujnika jest poszarpany i nieczytelny | wykres liniowy albo znaczniki na 600 punktach | punktowy *z liniami*, bez znaczników |
    | Okres wahadła wychodzi dwa razy za mały | czas od maksimum do minimum zamiast do następnego maksimum | okres: od grzbietu do grzbietu |
    | Przyspieszenie z Trackera wychodzi np. 4,9 | wpisana liczba przy `x²`, a nie `−2` razy ta liczba | `g = −2a` |

## Ćwiczenia

Pobierz skoroszyt — dane są już wpisane, ty dodajesz formuły i wykresy. Żółte
komórki są do wypełnienia, niebieskie liczby to dane z pomiarów.

Ćwiczenia 1 i 2 robi każdy — to wymagania na oceny 2–3. Ćwiczenie 3 jest na
ocenę 4, ćwiczenie 4 — na ocenę 5.

[:material-file-excel: Skoroszyt do ćwiczeń (.xlsx)](../pliki/arkusz-pomiary-1a.xlsx){ .md-button .md-button--primary download="arkusz-pomiary-1a.xlsx" }

!!! note "Ćwiczenie 1. Odbijająca się piłka — zakładka *Piłka*"

    1. W `C6` policz odstęp czasu od poprzedniego uderzenia, w `D6` wysokość
       ze wzoru `h = g·Δt²/8`, a w `E6` — wysokość w centymetrach zaokrągloną
       do całości. Skopiuj formuły w dół do wiersza 13.
    2. Pierwsza wysokość ma wyjść **72 cm**.
    3. W `F7:F13` policz, jaka część poprzedniej wysokości zostaje po
       odbiciu (`=E7/E6`), a w `K8` — średnią z tych liczb.
    4. Wstaw wykres kolumnowy wysokości po kolejnych odbiciach.

    ??? tip "Podpowiedź 1"

        Odstęp to różnica czasów: późniejszy minus wcześniejszy, czyli
        `B6` minus `B5`. Wysokość potrzebuje odstępu do kwadratu: `C6^2`.

    ??? tip "Podpowiedź 2"

        `D6`: `=9,81*C6^2/8`. Centymetry to metry razy 100, a zaokrąglenie
        do całości to `ZAOKR(…;0)`.

    ??? tip "Podpowiedź 3"

        `E6`: `=ZAOKR(D6*100;0)`, `F7`: `=E7/E6` z formatem procentowym,
        `K8`: `=ŚREDNIA(F7:F13)`.

!!! note "Ćwiczenie 2. Okres wahadła — zakładka *Wahadło*"

    1. Wstaw wykres punktowy *z liniami* z kolumn `A` i `B` (czas na osi X).
       Nadaj tytuł i opisz osie z jednostkami.
    2. W `G5` i `G6` policz największą i najmniejszą prędkość kątową.
    3. Odczytaj z wykresu i z tabeli czas 1. i 6. maksimum i wpisz do `G8`
       i `G9`. W `G10` policz okres `T` (sekcja 4), zaokrąglony do setnych.
    4. *Na ocenę 4:* w `G12` policz długość wahadła `L` i porównaj ją
       z opisem pomiaru w wierszu 2.

    ??? tip "Podpowiedź 1"

        Pierwsze maksimum jest blisko początku pomiaru, przed 0,5 s. Kolejne
        grzbiety są co około półtorej sekundy.

    ??? tip "Podpowiedź 2"

        Na wykresie znajdziesz maksimum mniej więcej, a w tabeli — dokładnie:
        przewiń do tego czasu i szukaj wiersza z największą liczbą w okolicy.

    ??? tip "Podpowiedź 3"

        Pięć okresów mieści się między 1. a 6. maksimum:
        `=ZAOKR((G9-G8)/5;2)`. Okres powinien wyjść nieco ponad 1,5 s.

!!! note "Ćwiczenie 3. Mój pomiar w phyphox — zakładka *Mój pomiar*"

    *Na ocenę 4.* W parze wykonaj jeden pomiar telefonem:

    - **odbijająca się piłka** (*Inelastic Collision*) — piłkę puść
      z wysokości około 1 m; ten sam opracowujesz jak w ćwiczeniu 1;
    - albo **stoper akustyczny** — zmierz pięć razy czas spadku piłki z tej
      samej wysokości (start: klaśnięcie przy puszczeniu, stop: uderzenie)
      i policz średnią;
    - albo inny pomiar z phyphox, uzgodniony z nauczycielem.

    Wyeksportuj dane do Excela, wklej je do zakładki *Mój pomiar* i opracuj:
    formuły, zaokrąglenie, wykres z tytułem i jednostkami. W karcie napisz,
    co mierzyłeś, jak (ustawienia, wysokość) i co wyszło.

!!! note "Ćwiczenie 4. Rzut piłką z programu Tracker — zakładka *Tracker*"

    *Na ocenę 5.*

    1. Wstaw wykres punktowy *z samymi znacznikami* `y(t)` (kolumny `A` i `C`)
       i dodaj linię trendu **wielomianową stopnia 2** z równaniem.
    2. Współczynnik przy `x²` wpisz do `I5`, w `I6` policz `g = −2a`
       zaokrąglone do setnych, a w `I7` — błąd względny wobec 9,81 m/s²
       w procentach.
    3. Wstaw drugi wykres: `x(t)` z linią trendu liniową; prędkość poziomą
       wpisz do `I9`.

    W karcie napisz, skąd mogła się wziąć różnica między twoim `g`
    a 9,81 m/s².

    ??? tip "Podpowiedź 1"

        Linię trendu dodasz prawym przyciskiem na punktach wykresu. W oknie
        wybierz *Wielomianowa*, stopień 2, i zaznacz pokazywanie równania.

    ??? tip "Podpowiedź 2"

        Arkusz zapisze równanie jako `y = −4,91x² + 4,21x + 1,10` — tu `x` to
        czas. Liczba przy `x²` to `a`, ujemna, bo piłka zwalnia w górę
        i przyspiesza w dół.

    ??? tip "Podpowiedź 3"

        `I6`: `=ZAOKR(-2*I5;2)`, `I7`: `=MODUŁ.LICZBY(I6-9,81)/9,81`
        z formatem procentowym. Różnicę dają m.in. niedokładne zaznaczanie
        środka piłki na klatkach, kalibracja skali i opór powietrza.

## Sprawdź się

<div class="quiz" markdown="0">
<script type="application/json">
[
  {
    "pytanie": "Telefon mierzy przyspieszenie z częstotliwością próbkowania 100 Hz przez 5 sekund. Ile wierszy danych otrzymasz?",
    "opcje": ["100", "20", "500", "5000"],
    "poprawna": 2,
    "wyjasnienie": "100 Hz to 100 pomiarów na sekundę; przez 5 sekund — 500 wierszy (czas i wartość)."
  },
  {
    "pytanie": "Który czujnik telefonu wykorzystasz do pomiaru czasów uderzeń odbijającej się piłki?",
    "opcje": ["Magnetometr", "Mikrofon", "Barometr", "GPS"],
    "poprawna": 1,
    "wyjasnienie": "Każde uderzenie to krótki, głośny dźwięk. Mikrofon wychwytuje go z dokładnością do tysięcznych sekundy — dużo lepiej niż człowiek ze stoperem."
  },
  {
    "pytanie": "Plik CSV z liczbami zapisanymi z kropką (1.05) otwierasz w polskim Excelu. Co może się stać?",
    "opcje": ["Nic, Excel sam zamieni kropki na przecinki", "Liczby zaokrąglą się do całości", "Plik się nie otworzy", "Część liczb zamieni się w daty albo tekst"],
    "poprawna": 3,
    "wyjasnienie": "Polskie ustawienia oczekują przecinka dziesiętnego. 1.05 może zostać datą (1 maja), a 1.512 tekstem. Dlatego wybieraj eksport do Excela albo import z ustawieniami regionalnymi angielskimi."
  },
  {
    "pytanie": "Odstęp między dwoma uderzeniami piłki wynosi 0,8 s. Jak wysoko wzniosła się piłka? (h = g·Δt²/8, g ≈ 9,81 m/s²)",
    "opcje": ["około 78 cm", "około 98 cm", "około 39 cm", "około 3,9 m"],
    "poprawna": 0,
    "wyjasnienie": "9,81 · 0,8² / 8 = 9,81 · 0,64 / 8 ≈ 0,785 m, czyli około 78 cm."
  },
  {
    "pytanie": "Jakim wykresem pokażesz 600 pomiarów prędkości kątowej wahadła w czasie?",
    "opcje": ["Kołowym", "Punktowym z liniami, z czasem na osi X", "Kolumnowym", "Liniowym z podpisami 1, 2, 3… na osi X"],
    "poprawna": 1,
    "wyjasnienie": "Wykres przebiegu w czasie to wykres punktowy: czas na osi X. Przy tak gęstych pomiarach wygodna jest wersja z liniami bez znaczników."
  },
  {
    "pytanie": "1. maksimum na wykresie wahadła jest w chwili 0,30 s, a 6. maksimum w chwili 8,06 s. Ile wynosi okres? Podaj w sekundach z dokładnością do setnych.",
    "odpowiedz": ["1,55", "1.55"],
    "wyjasnienie": "Między 1. a 6. maksimum mieści się 5 okresów: (8,06 − 0,30) / 5 = 1,552 ≈ 1,55 s."
  },
  {
    "pytanie": "Linia trendu wielomianowa dla wysokości piłki w czasie ma równanie y = −4,91x² + 4,21x + 1,10. Ile wynosi przyspieszenie ziemskie z tego pomiaru?",
    "opcje": ["4,91 m/s²", "4,21 m/s²", "1,10 m/s²", "9,82 m/s²"],
    "poprawna": 3,
    "wyjasnienie": "Współczynnik przy kwadracie czasu to a = −g/2, więc g = −2 · (−4,91) = 9,82 m/s²."
  }
]
</script>
</div>

## Karta pracy

Wypełnij kartę na tej stronie, a potem pobierz gotowy dokument Worda i oddaj
go przez **Zadania domowe w dzienniku VULCAN**. Do zrzutów ekranu wystarczy
klawisz ++print-screen++ albo ++win+shift+s++.

<div class="kp-podsumowanie" data-karta="wspomaganie-pomiarow"></div>

<span id="karta" class="kp-kotwica"></span>

???+ karta "Rozwiń kartę pracy"

    <div class="karta-pracy" data-karta="wspomaganie-pomiarow"></div>

---

*Dane w skoroszycie są przykładowe: przygotowano je na potrzeby lekcji
z modeli fizycznych (spadek z odbiciami, wahadło, rzut) z niewielkim szumem
pomiarowym, w układzie takim jak eksport z aplikacji. Wyniki podane
w ćwiczeniach policzono na tych danych. Nazwy funkcji i poleceń podane są
w polskiej wersji Excela i LibreOffice Calc. Stan sprawdzony 18 listopada
2026 r.*

Poprzedni temat: [Wykresy funkcji w arkuszu](wykresy-funkcji.md).
Następny temat: [Symulacje komputerowe w arkuszu](symulacje-w-arkuszu.md).
