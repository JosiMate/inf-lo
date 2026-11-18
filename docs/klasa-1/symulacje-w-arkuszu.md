# Symulacje komputerowe w arkuszu

!!! abstract "O tym temacie"

    **2 godziny lekcyjne** · Dział II. Arkusz kalkulacyjny
    · podstawa programowa **II.3.c**

    Tysiąc rzutów kostką zajęłoby ci godzinę. Arkusz wykona je w ułamku
    sekundy — i po naciśnięciu ++f9++ zrobi to jeszcze raz, od nowa. To jest
    **symulacja**: zamiast przeprowadzać doświadczenie naprawdę, opisujesz je
    regułami i pozwalasz komputerowi powtórzyć je setki razy. Tak samo
    sprawdza się, jak szybko rozchodzi się plotka albo choroba, ile kas
    otworzyć w sklepie i jak zachowa się samolot w burzy.

    Na pierwszej lekcji symulujesz rzuty kostką i monetą (ćwiczenia 1–3),
    na drugiej budujesz model rozchodzenia się plotki i zmieniasz jego
    parametr pokrętłem (ćwiczenia 4–5). Ćwiczenie 6 — liczba π metodą
    Monte Carlo — jest na ocenę 5.

    ??? abstract "Plan dwóch lekcji"

        1. **Los w arkuszu** — `LOS` i `LOS.ZAKR`, 1000 rzutów kostką, test
           symulacji, prawo wielkich liczb na rzutach monetą, suma oczek na
           dwóch kostkach (sekcje 1–4, ćwiczenia 1–3).
        2. **Model krok po kroku** — plotka w szkole: wzór na jeden dzień,
           30 dni, pokrętło i trzy warianty parametru, ograniczenia modelu;
           dla chętnych liczba π (sekcje 5–6, ćwiczenia 4–6).

??? rozgrzewka "Na rozgrzewkę — 3 minuty, bez zaglądania"

    Odpowiedz w zeszycie, zanim zaczniesz nowy temat. Odpowiedzi rozwiń
    dopiero wtedy, gdy wszyscy skończą — nie liczą się do oceny.

    1. **Z poprzedniej lekcji.** Dlaczego okres wahadła odczytuje się
       z pięciu wahnięć, a nie z jednego?
    2. **Sprzed kilku tygodni.** Co liczy formuła `=LICZ.JEŻELI(B5:B20;3)`?
    3. **Z matematyki.** Jakie jest prawdopodobieństwo wyrzucenia szóstki
       jedną kostką? A ile szóstek „powinno” wypaść w 600 rzutach?

    ??? success "Odpowiedzi"

        1. Błąd odczytu czasu jest ten sam, ale dzieli się przez 5 — wynik jest
           dokładniejszy.
        2. **Ile komórek** w zakresie `B5:B20` zawiera liczbę 3. Dziś policzysz
           nią, ile razy wypadło każde oczko.
        3. `1/6`. W 600 rzutach **około** 100 szóstek — ale prawie nigdy
           dokładnie 100. Dziś zobaczysz, o ile się różni.

!!! success "Kryteria sukcesu — sprawdź się na koniec tematu"

    Po tym temacie:

    1. Wyjaśnię, czym jest symulacja komputerowa i kiedy warto ją zrobić zamiast doświadczenia.
    2. Zasymuluję 1000 rzutów kostką funkcją `LOS.ZAKR`, policzę wyniki funkcją `LICZ.JEŻELI` i porównam je z prawdopodobieństwem.
    3. Przetestuję swoją symulację: czy liczy wszystkie rzuty i czy wyniki mieszczą się w zakresie.
    4. Pokażę na wykresie, że częstość orłów zbliża się do 1/2, gdy rzutów jest coraz więcej.
    5. Zaplanuję kroki modelu plotki, zbuduję go w arkuszu i porównam trzy warianty parametru zmienianego pokrętłem.
    6. Wskażę, w którym miejscu mój model przestaje opisywać rzeczywistość.
    7. Przybliżę liczbę π metodą Monte Carlo i wyjaśnię, dlaczego wynik jest tylko przybliżeniem.

## 1. Czym jest symulacja

**Symulacja komputerowa** to naśladowanie zjawiska przez program według
ustalonych reguł — **modelu**. Model mówi, od czego zależy wynik
(**parametry**) i jak z jednego stanu przejść do następnego (**krok**).
Komputer powtarza krok tyle razy, ile trzeba, a ty patrzysz, co wyjdzie.

Symulację robi się, gdy prawdziwe doświadczenie jest:

- **za długie** — tysiąc rzutów kostką, sto lat oszczędzania;
- **za drogie albo niebezpieczne** — zderzenie samochodów, awaria
  elektrowni, lądowanie samolotu w burzy;
- **niemożliwe do powtórzenia** — epidemia, pogoda, zmiany klimatu.

Arkusz nadaje się do symulacji, bo **każdy wiersz może być jednym
powtórzeniem albo jednym krokiem**, a formułę piszesz raz i kopiujesz w dół.

## 2. Los w arkuszu

| Funkcja | Co daje | Przykład |
| --- | --- | --- |
| `=LOS()` | liczbę ułamkową od 0 do 1 (bez 1) | `0,4371…` |
| `=LOS.ZAKR(a;b)` | liczbę całkowitą od `a` do `b` włącznie | `=LOS.ZAKR(1;6)` — rzut kostką |

Obie funkcje **losują od nowa przy każdej zmianie w arkuszu** — wpisujesz
cokolwiek gdziekolwiek i wszystkie wyniki są inne. Klawisz ++f9++ wymusza
nowe losowanie bez wpisywania. Jeśli chcesz zatrzymać jeden wynik, skopiuj
komórki i wklej je jako **wartości**: w Excelu **Wklej specjalnie →
Wartości**, w Calcu ++ctrl+shift+v++ → *Wklej tylko wartości*.

!!! example "Przewiduj"

    W `B5` wpisujesz `=LOS.ZAKR(1;6)` i wychodzi 4. Potem w zupełnie innej
    komórce wpisujesz swoje imię i naciskasz ++enter++. Co będzie w `B5`?

    ??? success "Przewiduj, potem sprawdź wynik"

        **Nie wiadomo** — arkusz przeliczył wszystko i wylosował nową liczbę
        od 1 do 6. Może znów 4, ale najpewniej coś innego. Dlatego wyniki
        w twojej karcie pracy będą trochę inne niż u kolegi — i to jest
        w porządku.

## 3. Tysiąc rzutów kostką

W zakładce *Kostka* każdy wiersz to jeden rzut. Formułę `=LOS.ZAKR(1;6)`
wpisujesz w `B5` i kopiujesz do `B1004` — najszybciej **dwuklikiem w uchwyt**
w prawym dolnym rogu komórki: arkusz skopiuje ją tak daleko, jak sięgają
liczby w kolumnie `A`.

Potem liczysz, ile razy wypadło każde oczko:

```text
E5:  =LICZ.JEŻELI($B$5:$B$1004;D5)        częstość:  F5:  =E5/1000
```

Zakres z dolarami — dla każdego oczka liczysz w tych samych 1000 rzutach,
a kryterium `D5` ma się zmieniać na `D6`, `D7`…

!!! example "Przewiduj"

    Czy w 1000 rzutach każda liczba oczek wypadnie dokładnie około 167 razy?
    Jaka może być największa różnica między najczęstszym a najrzadszym
    oczkiem?

    ??? success "Przewiduj, potem sprawdź wynik"

        **Nie dokładnie.** Zwykle wyniki są w przedziale mniej więcej 140–195,
        a różnica między najczęstszym a najrzadszym oczkiem to zwykle 20–40
        rzutów. Naciśnij ++f9++ kilka razy: za każdym razem „wygrywa” inne
        oczko. Kostka nie jest oszukana — tak wygląda los przy tysiącu rzutów.

### Test symulacji

Zanim uwierzysz wynikom, **sprawdź narzędzie**. Prosty test w trzech
komórkach:

- `=SUMA(E5:E10)` — ma wyjść **1000**: każdy rzut policzony raz;
- `=MIN(B5:B1004)` i `=MAX(B5:B1004)` — mają wyjść **1** i **6**.

Jeśli suma wyjdzie 998, gdzieś zabrakło formuły; jeśli maksimum wyjdzie 7 —
w `LOS.ZAKR` jest zły zakres. Tak samo testuje się każdy program: na
przypadkach, w których znasz wynik.

## 4. Prawo wielkich liczb

Moneta wypada orłem z prawdopodobieństwem 1/2. Po 10 rzutach orłów może być
trzy albo osiem. Po 500 — będzie ich blisko połowa. To **prawo wielkich
liczb**: im więcej powtórzeń, tym bliżej częstość jest prawdopodobieństwa.

W zakładce *Moneta* (1 = orzeł, 0 = reszka):

```text
B5:  =LOS.ZAKR(0;1)
C5:  =SUMA($B$5:B5)        orłów do tej pory — zakres rośnie z każdym wierszem
D5:  =C5/A5                częstość orłów po A5 rzutach
```

W `C5` tylko **początek** zakresu ma dolary. Po skopiowaniu w dół w `C6` jest
`=SUMA($B$5:B6)`, w `C7` — `=SUMA($B$5:B7)`: suma od pierwszego rzutu do
bieżącego. Wykres punktowy `D` względem `A` pokazuje, jak częstość na
początku skacze, a potem uspokaja się wokół 0,5.

!!! example "Przewiduj"

    Rzucasz dwiema kostkami i dodajesz oczka. Która suma wypada najczęściej —
    każda od 2 do 12 tak samo często, czy któraś częściej?

    ??? success "Przewiduj, potem sprawdź wynik"

        **Siódemka.** Daje ją sześć układów: 1+6, 2+5, 3+4, 4+3, 5+2, 6+1 —
        z 36 możliwych. Dwójkę daje tylko 1+1, dwunastkę tylko 6+6. Na
        wykresie wyników z zakładki *Dwie kostki* zobaczysz „dach” z wierzchołkiem
        przy 7.

## 5. Model krok po kroku: plotka w szkole

*Na ocenę 4.* Losowanie to jeden rodzaj symulacji. Drugi to **model krokowy**:
stan jutro liczysz ze stanu dzisiaj. Przykład — jak szybko plotka obiega
szkołę.

**Planujemy model.** Zanim cokolwiek wpiszesz, ustal reguły:

1. W szkole jest `N` uczniów (komórka `E3`), na początku plotkę zna jedna
   osoba (`E5`).
2. Każdego dnia każdy, kto zna plotkę, opowiada ją `k` osobom (`E4`).
3. Nie wszyscy słuchacze są nowi: część już plotkę słyszała. Nowych jest
   tylu, jaki ułamek szkoły jeszcze nie wie:

```text
nowi tego dnia = k · (zna) · (jeszcze nie zna) / N       — zaokrąglone do całości
jutro zna = dziś zna + nowi                               — najwyżej N
```

W zakładce *Plotka* każdy wiersz to jeden dzień:

| | A | B | C | D |
| ---: | :---: | :---: | :---: | :---: |
| **7** | Dzień | Zna plotkę | Jeszcze nie zna | Nowi tego dnia |
| **8** | 0 | `=$E$5` | `=$E$3-B8` | `=ZAOKR($E$4*B8*C8/$E$3;0)` |
| **9** | 1 | `=MIN($E$3;B8+D8)` | kopiuj w dół | kopiuj w dół |

Na wykresie punktowym liczby osób znających plotkę w kolejnych dniach widać
kształt litery S: najpierw powoli, potem lawina, na koniec wszyscy już wiedzą
i nie ma komu mówić.

**Pokrętło.** Parametr `k` zmieniaj pokrętłem jak w temacie
[Wykresy funkcji](wykresy-funkcji.md#5-pokreto-zamiast-przepisywania):
łącze komórki `H4`, zakres 0–10, a w `E4` formuła `=H4/2` — wtedy `k`
zmienia się od 0 do 5 co 0,5. Po ilu dniach plotkę zna 90% szkoły, policzysz
bez przewijania tabeli:

```text
L7:  =LICZ.JEŻELI(E8:E38;"<0,9")       liczba dni, w których wiedziało mniej niż 90%
```

Wiersze idą od dnia 0, więc liczba dni „poniżej 90%” to numer pierwszego dnia
z co najmniej 90%.

!!! example "Przewiduj"

    Ustawiasz `k = 0,5`: każdy plotkarz mówi średnio pół osobie dziennie.
    Plotka rozejdzie się wolniej niż przy `k = 1`, czy stanie się coś innego?

    ??? success "Przewiduj, potem sprawdź wynik"

        **Nie rozejdzie się wcale.** Pierwszego dnia nowych wychodzi
        0,5 · 1 · 499 / 500 ≈ 0,499 — po zaokrągleniu **0**. Jutro zna dalej
        jedna osoba i tak przez 30 dni. To nie jest prawda o plotkach, tylko
        **granica modelu**: ludzie są całi, a połówki osoby nie da się
        poinformować. Prawdziwa plotka przy rzadkich rozmowach też by się
        rozeszła — tylko wolniej i nie co do dnia.

### Gdzie model przestaje działać

Każdy model upraszcza. Przy plotce:

- każdy rozmawia codziennie z taką samą liczbą osób i każdy chce plotkę powtórzyć;
- nikt nie zapomina i nikt nie przestaje plotkować;
- w szkole są przerwy, weekendy i ferie — model ich nie zna;
- uczniowie spotykają się głównie we własnej klasie, a nie losowo z całą
  szkołą.

Wynik symulacji jest tak dobry, jak jej założenia. Dlatego przy każdej
symulacji piszesz, **co pominąłeś** i dla jakich wartości parametrów
wyniki mają sens.

## 6. Liczba π metodą Monte Carlo

*Na ocenę 5.* Losowanie potrafi też liczyć. Wylosuj 1000 punktów w kwadracie
o boku 1: `x = LOS()`, `y = LOS()`. Ćwiartka koła o promieniu 1 zajmuje
`π/4` pola kwadratu, więc mniej więcej taka część punktów trafi do koła:

```text
C5:  =JEŻELI(A5^2+B5^2<=1;1;0)       punkt w kole?
H6:  =4*ŚREDNIA(C5:C1004)             przybliżenie π
```

To **metoda Monte Carlo**: odpowiedź liczy się z tego, jak często zdarza się
losowe zdarzenie. Przy 1000 punktach wynik zwykle różni się od π
o kilka setnych; żeby zyskać jedną cyfrę dokładności, potrzeba mniej więcej
stu razy więcej punktów.

!!! warning "Najczęstsze błędy w symulacjach"

    | Objaw | Przyczyna | Co zrobić |
    | --- | --- | --- |
    | Wyniki zmieniają się same przy każdej edycji | `LOS` i `LOS.ZAKR` losują od nowa — tak ma być | do karty zapisz jeden wynik albo skopiuj dane i wklej jako wartości |
    | Suma w teście nie wychodzi 1000 | formuła losująca nie skopiowana do końca albo zakres w `LICZ.JEŻELI` za krótki | sprawdź `B1004` i zakres `$B$5:$B$1004` |
    | Każde oczko „wypadło” 0 razy albo 1000 razy | zakres w `LICZ.JEŻELI` bez dolarów — przesuwa się przy kopiowaniu | `$B$5:$B$1004` — klawisz ++f4++ |
    | Częstość orłów wynosi tyle co wynik ostatniego rzutu | `=SUMA(B5:B5)` bez dolara na początku — zakres nie rośnie | `=SUMA($B$5:B5)` |
    | W modelu plotki liczba znających przekracza N | brak `MIN($E$3;…)` | jutro zna najwyżej tyle, ilu jest uczniów |
    | Plotka stoi w miejscu przy małym `k` | zaokrąglenie do całości daje 0 nowych osób | to granica modelu — opisz ją (sekcja 5) |
    | Pokrętło nie zmienia wykresu | pokrętło połączone z inną komórką niż ta, z której liczy `E4` | łącze komórki `$H$4`, a w `E4` `=H4/2` |

## Ćwiczenia

Pobierz skoroszyt — żółte komórki są do wypełnienia, niebieskie liczby to dane
i parametry, które wolno zmieniać.

Ćwiczenia 1 i 2 robi każdy — to wymagania na oceny 2–3. Ćwiczenia 3–5 są na
ocenę 4, ćwiczenie 6 — na ocenę 5.

[:material-file-excel: Skoroszyt do ćwiczeń (.xlsx)](../pliki/arkusz-symulacje-1a.xlsx){ .md-button .md-button--primary download="arkusz-symulacje-1a.xlsx" }

!!! note "Ćwiczenie 1. Tysiąc rzutów kostką — zakładka *Kostka*"

    1. W `B5` wpisz formułę rzutu kostką i skopiuj ją do `B1004`.
    2. W `E5:E10` policz, ile razy wypadło każde oczko, a w `F5:F10` —
       częstość w procentach.
    3. Wypełnij test symulacji w `G13:G15`: suma, najmniejszy i największy
       wynik.
    4. Wstaw wykres kolumnowy częstości. Naciśnij ++f9++ trzy razy i zapisz,
       jak zmieniało się najczęstsze oczko.

    ??? tip "Podpowiedź 1"

        Rzut kostką to liczba całkowita od 1 do 6: `LOS.ZAKR` z dwoma
        argumentami. Kopiowanie w dół — dwuklik w uchwyt komórki.

    ??? tip "Podpowiedź 2"

        `LICZ.JEŻELI` ma dwa argumenty: gdzie liczyć (wszystkie rzuty)
        i czego szukać (liczba oczek z kolumny `D`). Zakres rzutów musi być
        z dolarami.

    ??? tip "Podpowiedź 3"

        `B5`: `=LOS.ZAKR(1;6)`, `E5`: `=LICZ.JEŻELI($B$5:$B$1004;D5)`,
        `F5`: `=E5/1000` z formatem procentowym, `G13`: `=SUMA(E5:E10)`.

!!! note "Ćwiczenie 2. Prawo wielkich liczb — zakładka *Moneta*"

    1. W `B5:B504` wylosuj rzuty monetą (1 = orzeł), w `C5:C504` policz
       orły do tej pory, a w `D5:D504` — częstość orłów.
    2. Wstaw wykres punktowy z liniami: liczba rzutów na osi X, częstość na
       osi Y, oś Y od 0 do 1.
    3. Zapisz częstość po 10, po 100 i po 500 rzutach. Naciśnij ++f9++
       i porównaj.

!!! note "Ćwiczenie 3. Dwie kostki — zakładka *Dwie kostki*"

    *Na ocenę 4.* Zanim zaczniesz, zapisz w karcie, która suma oczek
    według ciebie wypadnie najczęściej. Potem w `B5:C1004` wylosuj dwie
    kostki, w `D` policz sumę, w `G5:G15` — ile razy wypadła każda suma,
    w `H5:H15` — częstość. Wstaw wykres kolumnowy i porównaj częstości
    z kolumną *Teoretycznie*.

!!! note "Ćwiczenie 4. Model plotki — zakładka *Plotka*"

    *Na ocenę 4.*

    1. Wpisz formuły modelu do wiersza 8 i 9 (sekcja 5) i skopiuj je do
       dnia 30 (wiersz 38). Kolumna `E` — procent szkoły.
    2. Test: dnia 0 plotkę zna 1 osoba, a przy `k = 2` dnia 1 — **3** osoby.
    3. Wstaw wykres punktowy: dzień i liczba osób, które znają plotkę.
    4. W `L7` policz, po ilu dniach zna ją co najmniej 90% szkoły. Przy
       `k = 2` ma wyjść **6**.

    ??? tip "Podpowiedź 1"

        Dzień 0 bierze liczbę z `E5`. Każdy następny dzień: wczoraj znało
        `B8`, doszło `D8` nowych.

    ??? tip "Podpowiedź 2"

        Wszystkie parametry (`E3`, `E4`, `E5`) z dolarami — formuły kopiujesz
        w dół, a parametry są te same dla każdego dnia.

    ??? tip "Podpowiedź 3"

        `B9`: `=MIN($E$3;B8+D8)`, `C8`: `=$E$3-B8`,
        `D8`: `=ZAOKR($E$4*B8*C8/$E$3;0)`, `E8`: `=B8/$E$3`.

!!! note "Ćwiczenie 5. Pokrętło i trzy warianty — zakładka *Plotka*"

    *Na ocenę 4.* Wstaw pokrętło połączone z `H4` (zakres 0–10, krok 1),
    a w `E4` wpisz `=H4/2`. Sprawdź warianty `k = 1`, `k = 2`, `k = 3`
    i zapisz w karcie, po ilu dniach plotkę zna 90% szkoły. Potem ustaw
    `k = 0,5` i wyjaśnij, co się stało. Na koniec wypisz co najmniej dwa
    uproszczenia modelu, przez które wynik nie zgadza się z prawdziwą
    szkołą.

!!! note "Ćwiczenie 6. Liczba π metodą Monte Carlo — zakładka *Pi*"

    *Na ocenę 5.* W `A5:B1004` wylosuj współrzędne punktów (`LOS()`),
    w `C` sprawdź, czy punkt leży w ćwiartce koła, a w `H5:H7` policz część
    punktów w kole, przybliżenie π i błąd. Wstaw wykres punktowy z samymi
    znacznikami. Naciśnij ++f9++ pięć razy i zapisz najmniejszy i największy
    wynik. Wyjaśnij, dlaczego wynik się zmienia i jak go poprawić.

## Sprawdź się

<div class="quiz" markdown="0">
<script type="application/json">
[
  {
    "pytanie": "Którą formułą zasymulujesz rzut kostką do gry?",
    "opcje": ["=LOS()*6", "=LOS.ZAKR(1;6)", "=LOS.ZAKR(0;6)", "=ZAOKR(LOS();6)"],
    "poprawna": 1,
    "wyjasnienie": "LOS.ZAKR(1;6) daje liczbę całkowitą od 1 do 6 włącznie. LOS()*6 daje ułamki od 0 do 6, a LOS.ZAKR(0;6) — także zero."
  },
  {
    "pytanie": "W arkuszu jest 1000 rzutów kostką. Wpisujesz coś w zupełnie innej komórce. Co się stanie z wynikami rzutów?",
    "opcje": ["Nic się nie zmieni", "Zmienią się tylko puste komórki", "Arkusz wylosuje wszystkie rzuty od nowa", "Rzuty zamienią się na wartości"],
    "poprawna": 2,
    "wyjasnienie": "LOS i LOS.ZAKR przeliczają się przy każdej zmianie w arkuszu (i po F9). Żeby zatrzymać wynik, wklej go jako wartości."
  },
  {
    "pytanie": "Po 1000 rzutach kostką szóstka wypadła 181 razy, a jedynka 147 razy. Co z tego wynika?",
    "opcje": ["Kostka jest oszukana", "Tak wygląda los przy 1000 rzutach — częstości są blisko 1/6, ale nie równe", "Formuła jest błędna", "Szóstka ma większe prawdopodobieństwo"],
    "poprawna": 1,
    "wyjasnienie": "18,1% i 14,7% są blisko 16,7%. Takie różnice przy tysiącu rzutów są normalne — po F9 wygra inne oczko."
  },
  {
    "pytanie": "Test symulacji: =SUMA(E5:E10) wyszła 1000, =MIN(B5:B1004) wyszło 1, a =MAX(B5:B1004) wyszło 7. Co jest źle?",
    "opcje": ["Nic, wszystko w porządku", "Za mało rzutów", "Zły zakres w LOS.ZAKR — kostka nie ma siódemki", "Brakuje dolarów w LICZ.JEŻELI"],
    "poprawna": 2,
    "wyjasnienie": "Rzut kostką nie może dać 7, więc formuła losująca ma zły górny koniec — np. LOS.ZAKR(1;7). Taki błąd wychwytuje właśnie test."
  },
  {
    "pytanie": "W C5 jest =SUMA($B$5:B5). Jak będzie wyglądać ta formuła w C9 po skopiowaniu w dół?",
    "opcje": ["=SUMA($B$5:B9)", "=SUMA($B$9:B9)", "=SUMA($B$5:B5)", "=SUMA(B9:B9)"],
    "poprawna": 0,
    "wyjasnienie": "Początek zakresu jest z dolarami i zostaje na miejscu, koniec przesuwa się — suma od pierwszego rzutu do bieżącego."
  },
  {
    "pytanie": "Która suma oczek na dwóch kostkach wypada najczęściej? Wpisz liczbę.",
    "odpowiedz": ["7"],
    "wyjasnienie": "Siódemkę daje sześć z 36 układów (1+6, 2+5, 3+4, 4+3, 5+2, 6+1) — więcej niż jakąkolwiek inną sumę."
  },
  {
    "pytanie": "W modelu plotki przy k = 0,5 nikt nowy się nie dowiaduje, choć w życiu plotka i tak by się rozeszła. Dlaczego?",
    "opcje": ["Arkusz źle liczy mnożenie", "Zaokrąglenie do całości daje 0 nowych osób — to granica modelu", "Przy k mniejszym od 1 plotki nie istnieją", "Pokrętło nie działa dla ułamków"],
    "poprawna": 1,
    "wyjasnienie": "0,5 · 1 · 499 / 500 ≈ 0,5, a po zaokrągleniu 0. Model liczy całe osoby co do dnia — przy rzadkich rozmowach przestaje opisywać rzeczywistość."
  },
  {
    "pytanie": "Metodą Monte Carlo przy 1000 punktach wyszło π ≈ 3,18. Jak najprościej poprawić dokładność?",
    "opcje": ["Zaokrąglić wynik do 3,14", "Użyć funkcji LOS.ZAKR zamiast LOS", "Zmniejszyć liczbę punktów", "Wylosować dużo więcej punktów"],
    "poprawna": 3,
    "wyjasnienie": "Im więcej punktów, tym bliżej częstość jest prawdopodobieństwa (π/4) — to samo prawo wielkich liczb co przy monecie. Zaokrąglenie do znanej wartości to nie wynik symulacji."
  }
]
</script>
</div>

## Karta pracy

Wypełnij kartę na tej stronie, a potem pobierz gotowy dokument Worda i oddaj
go przez **Zadania domowe w dzienniku VULCAN**. Wyniki losowań będą u ciebie
inne niż u kolegów — wpisz te, które widzisz na swoim zrzucie ekranu.

<div class="kp-podsumowanie" data-karta="symulacje-w-arkuszu"></div>

<span id="karta" class="kp-kotwica"></span>

???+ karta "Rozwiń kartę pracy"

    <div class="karta-pracy" data-karta="symulacje-w-arkuszu"></div>

---

*Nazwy funkcji i poleceń podane są w polskiej wersji Excela i LibreOffice
Calc. Wyniki modelu plotki podane w ćwiczeniach (3 osoby po pierwszym dniu,
6 dni do 90% przy k = 2) policzono w skoroszycie z lekcji. Stan sprawdzony
18 listopada 2026 r.*

Poprzedni temat: [Komputerowe wspomaganie pomiarów](wspomaganie-pomiarow.md).
