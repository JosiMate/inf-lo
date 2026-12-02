# Tabele przestawne

!!! abstract "O tym temacie"

    **1 godzina lekcyjna** · Dział II. Arkusz kalkulacyjny
    · podstawa programowa **II.3.c**

    Sklepik szkolny przez cztery tygodnie zapisywał każdy zakup: 235 wierszy.
    Kierowniczka pyta, co schodzi najlepiej, w które dni i na której
    przerwie. Funkcją `SUMA.JEŻELI` odpowiesz na każde z tych pytań, ale do
    każdego musisz napisać osobne formuły. **Tabela przestawna** układa takie
    zestawienie sama: przeciągasz nazwy kolumn myszą, a arkusz grupuje
    wiersze i liczy sumy. Jedno przeciągnięcie — i to samo zestawienie
    pokazuje dni tygodnia zamiast kategorii.

    Na lekcji porządkujesz dane (ćwiczenie 1) i budujesz pierwsze tabele
    przestawne (ćwiczenia 2–3). Ćwiczenie 4 — filtry — jest na ocenę 4,
    ćwiczenie 5 — fragmentator, wykres przestawny i krótki raport — na ocenę 5.

??? rozgrzewka "Na rozgrzewkę — 3 minuty, bez zaglądania"

    Odpowiedz w zeszycie, zanim zaczniesz nowy temat. Odpowiedzi rozwiń
    dopiero wtedy, gdy wszyscy skończą — nie liczą się do oceny.

    1. **Z poprzedniej lekcji.** Co się stanie z wynikami `=LOS.ZAKR(1;6)`
       w całym arkuszu, gdy naciśniesz ++f9++?
    2. **Sprzed kilku tygodni.** Co policzy formuła
       `=SUMA.JEŻELI(F5:F40;"Napoje";I5:I40)`, jeśli w kolumnie `F` są
       kategorie produktów, a w `I` — kwoty?
    3. **Z dawniejszych tematów.** W kolumnie kwot jedna liczba stoi przy
       lewej krawędzi komórki, a pozostałe przy prawej. Co to znaczy?

    ??? success "Odpowiedzi"

        1. Arkusz **wylosuje wszystkie liczby od nowa** — `LOS` i `LOS.ZAKR`
           przeliczają się przy każdej zmianie i po ++f9++.
        2. **Sumę kwot** ze wszystkich wierszy, w których kategoria to
           „Napoje”. Dziś tabela przestawna zrobi to samo dla wszystkich
           kategorii naraz.
        3. To **tekst**, który tylko wygląda jak liczba — arkusz go nie
           doda. Dziś takie komórki trzeba będzie znaleźć i poprawić.

!!! success "Kryteria sukcesu — sprawdź się na koniec tematu"

    Po tym temacie:

    1. Wskażę w tabeli danych błędy, przez które tabela przestawna liczy źle, i poprawię je.
    2. Utworzę tabelę przestawną i umieszczę pola w obszarach wierszy, kolumn, wartości i filtrów.
    3. Zmienię sposób podsumowania wartości: suma, liczba, średnia, procent sumy końcowej.
    4. Sprawdzę wynik tabeli przestawnej, porównując sumę końcową z sumą kolumny w danych.
    5. Odfiltruję dane źródłowe według warunków w dwóch kolumnach i filtrem zaawansowanym.
    6. Dodam fragmentator i wykres przestawny i opiszę w trzech zdaniach, co pokazują dane.

## 1. Pytania do danych

W skoroszycie z ćwiczeń, w zakładce *Sprzedaż*, jeden wiersz to jeden zakup
przy ladzie sklepiku:

| Data | Dzień tygodnia | Przerwa | Klasa | Produkt | Kategoria | Sztuk | Cena [zł] | Kwota [zł] |
| --- | --- | :---: | :---: | --- | --- | :---: | ---: | ---: |
| 07.09.2026 | poniedziałek | 1 | 3B | Woda | Napoje | 1 | 2,50 | 2,50 |
| 07.09.2026 | poniedziałek | 3 | 4B | Kanapka z szynką | Kanapki | 2 | 6,00 | 12,00 |
| … | … | … | … | … | … | … | … | … |

Takie dane to **surowe dane**: same zdarzenia, żadnych podsumowań. Pytania
kierowniczki brzmią inaczej — każde jest zestawieniem:

- ile zarobiła każda kategoria (kategorie w wierszach, suma kwot obok);
- w które dni sprzedaje się najwięcej (dni w wierszach);
- które słodycze schodzą w piątek (dni i kategorie naraz, w tabeli
  krzyżowej).

**Tabela przestawna** to zestawienie, które arkusz buduje z surowych danych:
**grupuje** wiersze o tej samej wartości (wszystkie „Napoje” razem) i dla
każdej grupy **liczy** sumę, liczbę albo średnią. „Przestawna” — bo pola
przestawiasz myszą, a zestawienie przebudowuje się od razu. Surowe dane się
przy tym nie zmieniają.

## 2. Dane gotowe do tabeli przestawnej

Tabela przestawna jest tak dobra, jak dane pod nią. Zanim ją wstawisz,
sprawdź siedem zasad:

| Zasada | Źle | Dobrze |
| --- | --- | --- |
| Jeden wiersz = jedno zdarzenie | jeden wiersz na cały dzień z sumą | każdy zakup w osobnym wierszu |
| Nagłówki w jednym wierszu, każda kolumna ma nazwę | pusta komórka nad kolumną kwot | `Kwota [zł]` |
| Bez pustych wierszy i kolumn w środku | odstęp „dla czytelności” | dane ciągiem |
| Bez sum i podsumowań wśród danych | wiersz `RAZEM` pod tabelą | sumę policzy tabela przestawna |
| Każdy wiersz jest kompletny | data wpisana tylko przy pierwszym zakupie dnia | data w każdym wierszu |
| Jedna rzecz — jeden zapis | `Drożdżówka`, `Drozdzowka`, `Napój`, `Napoje` | zawsze tak samo |
| Liczby są liczbami | `1 szt.`, `3,50 zł` wpisane jako tekst | `1`, `3,5` z formatem walutowym |

!!! example "Przewiduj"

    W danych kategoria napojów jest raz wpisana jako „Napoje”, a raz jako
    „Napój”. Wstawiasz tabelę przestawną z kategoriami w wierszach i sumą
    kwot. Ile wierszy z kategoriami zobaczysz, jeśli wszystkich kategorii
    jest naprawdę cztery?

    ??? success "Przewiduj, potem sprawdź wynik"

        **Pięć.** Tabela przestawna grupuje identyczne zapisy, a „Napój”
        i „Napoje” to dla niej dwie różne kategorie. Suma końcowa będzie
        poprawna, ale kwota za napoje rozdzieli się na dwa wiersze i żaden
        z nich nie pokaże prawdy. Tak samo zadziała spacja na końcu nazwy —
        „Drożdżówka ” z odstępem to osobny produkt, choć na ekranie go nie
        widać.

Najszybszy sposób, żeby znaleźć różne zapisy: włącz **autofiltr**
(sekcja 5) i rozwiń listę w nagłówku kolumny — każdy wariant zobaczysz
jako osobną pozycję.

## 3. Pierwsza tabela przestawna

**W Excelu:**

1. Kliknij dowolną komórkę z danymi (wystarczy jedna — Excel sam zaznaczy
   cały ciągły zakres razem z nagłówkami).
2. **Wstawianie → Tabela przestawna**. Sprawdź zakres w oknie (np.
   `Sprzedaż!$A$4:$I$239`), wybierz **Nowy arkusz** i kliknij **OK**.
3. Po prawej pojawi się panel **Pola tabeli przestawnej**: u góry lista
   nazw kolumn, na dole cztery obszary. Przeciągnij `Kategoria` do obszaru
   **Wiersze**, a `Kwota [zł]` — do **Wartości**.

**W LibreOffice Calc:** kliknij komórkę z danymi, **Wstaw → Tabela
przestawna** → *Bieżące zaznaczenie* → **OK**. W oknie układu przeciągnij
`Kategoria` do pól wierszy, a `Kwota [zł]` do pól danych i kliknij **OK** —
tabela powstanie w nowym arkuszu.

| Obszar | Co robi | Przykład |
| --- | --- | --- |
| **Wiersze** | każda różna wartość pola tworzy wiersz zestawienia | kategorie jedna pod drugą |
| **Kolumny** | każda różna wartość tworzy kolumnę | dni tygodnia obok siebie |
| **Wartości** | co i jak liczyć dla każdej grupy | suma kwot, liczba zakupów |
| **Filtry** | które wiersze danych w ogóle brać pod uwagę | tylko przerwa 3 |

!!! example "Przewiduj"

    W zakładce *Sprzedaż* są 235 zakupy z czterech kategorii. Ile wierszy
    będzie miała tabela przestawna z kategoriami w wierszach i sumą kwot
    w wartościach — i jaką liczbę zobaczysz w ostatnim wierszu?

    ??? success "Przewiduj, potem sprawdź wynik"

        **Pięć wierszy:** cztery kategorie i **Suma końcowa**
        **1150,50 zł**. Ta sama liczba musi wyjść z `=SUMA(I5:I239)`
        w zakładce *Sprzedaż*. To twój **test** tabeli przestawnej: jeśli
        sumy się nie zgadzają, część danych nie trafiła do zakresu albo
        któraś kwota jest tekstem.

Liczby w tabeli przestawnej nie są formułami, które sam wpisałeś — to wynik
grupowania. Gdy poprawisz coś w danych, tabela **nie zmieni się sama**: kliknij
w nią i wybierz **Odśwież** (w Excelu ++alt+f5++, w Calcu **Dane → Tabela
przestawna → Odśwież**).

## 4. Suma, liczba, średnia, procent

Pole w obszarze **Wartości** można liczyć na kilka sposobów. W Excelu
kliknij je w panelu → **Ustawienia pola wartości**, w Calcu kliknij
dwukrotnie pole danych w oknie układu.

| Podsumowanie | Odpowiada na pytanie | W Excelu tabela nazwie kolumnę |
| --- | --- | --- |
| suma | ile pieniędzy przyniosła grupa | *Suma z Kwota [zł]* |
| liczba | ile było zakupów w grupie | *Licznik z Kwota [zł]* |
| średnia | ile średnio wydaje jeden kupujący | *Średnia z Kwota [zł]* |
| procent sumy końcowej | jaką częścią całego utargu jest grupa | w Excelu: **Pokaż wartości jako → % sumy końcowej** |

To samo pole możesz przeciągnąć do **Wartości** dwa razy i raz liczyć sumę,
a raz liczbę — obok siebie.

!!! example "Przewiduj"

    Dni tygodnia są w wierszach. Najpierw liczysz **sumę** kwot, potem
    zmieniasz podsumowanie na **średnią**. Czy dzień z największą sumą musi
    mieć też największą średnią?

    ??? success "Przewiduj, potem sprawdź wynik"

        **Nie.** Najwięcej pieniędzy przynosi piątek — **300,50 zł**, bo
        w piątki było najwięcej zakupów (57). Najwyższa średnia jest we
        wtorek — **5,56 zł** na zakup. Suma odpowiada na pytanie „ile
        razem”, średnia — „ile za jednym razem”. Zanim wyciągniesz wniosek,
        sprawdź, którą z nich liczy tabela.

## 5. Filtry: w tabeli przestawnej i w danych

**Filtr w tabeli przestawnej.** Przeciągnij `Przerwa` do obszaru **Filtry**
i wybierz `3` — zestawienie policzy się tylko z zakupów na trzeciej
przerwie. Ten sam efekt daje strzałka przy etykietach wierszy, gdy chcesz
ukryć niektóre kategorie.

**Autofiltr w danych.** W zakładce *Sprzedaż* kliknij komórkę z danymi
i włącz filtr: w Excelu **Dane → Filtruj**, w Calcu **Dane → Autofiltr**
(w obu ++ctrl+shift+l++). W nagłówkach pojawią się strzałki:

- w kolumnie tekstowej zaznaczasz wartości, które mają zostać;
- w kolumnie liczbowej wybierasz warunek: w Excelu **Filtry liczb →
  Większe niż lub równe**, w Calcu **Filtr standardowy**;
- filtry w kilku kolumnach działają **jednocześnie** — zostają wiersze,
  które spełniają **wszystkie** warunki (jak `ORAZ`).

**Filtr zaawansowany** — *na ocenę 4*. Gdy potrzebujesz warunku „to **albo**
tamto”, wpisujesz kryteria do osobnego obszaru arkusza: nagłówki skopiowane
z danych, pod nimi warunki. Warunki **w jednym wierszu** łączy `ORAZ`,
warunki **w różnych wierszach** — `LUB`:

| | K | L | M |
| ---: | :---: | :---: | :---: |
| **4** | Dzień tygodnia | Kategoria | Kwota [zł] |
| **5** | piątek | Słodycze | |
| **6** | | | `>=12` |

Takie kryteria wybiorą zakupy słodyczy w piątek **albo** zakupy za co
najmniej 12 zł. W Excelu: **Dane → Zaawansowane**, *Zakres listy* —
dane z nagłówkami, *Zakres kryteriów* — `K4:M6`. W Calcu podobnie działa
**Dane → Więcej filtrów → Filtr standardowy** z operatorem *LUB* między
warunkami.

!!! example "Przewiduj"

    Włączasz autofiltr: w kolumnie `Przerwa` zostawiasz tylko `3`, a w
    kolumnie `Kwota [zł]` ustawiasz „większe niż lub równe 10”. Będzie
    więcej wierszy niż przy samym warunku „kwota co najmniej 10 zł”, czy
    mniej?

    ??? success "Przewiduj, potem sprawdź wynik"

        **Mniej albo tyle samo** — każdy dodatkowy filtr może tylko odjąć
        wiersze. Zakupów za co najmniej 10 zł jest **21**, a z nich na
        trzeciej przerwie — **17**. Liczbę widocznych wierszy arkusz
        pokazuje na pasku stanu, na dole okna.

## 6. Fragmentator i wykres przestawny

*Na ocenę 5.* **Fragmentator** to panel z przyciskami — każdy przycisk to
jedna wartość pola, np. klasa. Kliknięcie `4B` przelicza tabelę tylko dla
tej klasy, a z ++ctrl++ możesz zaznaczyć kilka klas naraz. Działa jak filtr,
ale od razu widać, co jest wybrane — przydaje się, gdy zestawienie ogląda
ktoś inny. W Excelu: kliknij w tabelę przestawną → karta **Analiza tabeli
przestawnej → Wstaw fragmentator** → zaznacz `Klasa`. W Calcu tę samą rolę
pełni pole w obszarze filtrów.

**Wykres przestawny** rysuje to, co widać w tabeli przestawnej, i zmienia się
razem z nią — także po kliknięciu fragmentatora. W Excelu: **Analiza tabeli
przestawnej → Wykres przestawny**. W Calcu kliknij w tabelę przestawną
i wstaw wykres (**Wstaw → Wykres**).

Z tabeli, fragmentatora i wykresu powstaje **raport**: krótkie zdania
z liczbami, które odpowiadają na pytanie zamawiającego, np. „Kanapki dają
prawie połowę utargu (49,9%), najwięcej na trzeciej przerwie”. Dobry raport
mówi też, **czego dane nie pokazują**: zapis z czterech tygodni września nie
powie, jak sklepik sprzedaje zimą.

!!! warning "Najczęstsze błędy przy tabelach przestawnych"

    | Objaw | Przyczyna | Co zrobić |
    | --- | --- | --- |
    | Arkusz nie chce utworzyć tabeli: „nazwa pola jest nieprawidłowa” | kolumna bez nagłówka | wpisz nazwę nad każdą kolumną |
    | Suma końcowa mniejsza niż `SUMA` kolumny | pusty wiersz w danych — zakres skończył się przed nim | usuń pusty wiersz i ustaw zakres od nowa |
    | Suma końcowa dwa razy za duża | w danych został wiersz `RAZEM` | usuń wiersze z podsumowaniami |
    | Ten sam produkt w dwóch wierszach | różne zapisy albo spacja na końcu nazwy | popraw zapisy w danych, odśwież tabelę |
    | Część zakupów w wierszu „(puste)” | brak daty lub kategorii w części wierszy | uzupełnij każdy wiersz |
    | W wartościach „Licznik” zamiast „Suma” | w kolumnie kwot jest tekst (np. `3,50 zł`) | zamień tekst na liczbę, zmień podsumowanie na sumę |
    | Poprawiłeś dane, a tabela pokazuje stare liczby | tabela nie przelicza się sama | **Odśwież** |
    | Dni tygodnia ułożone alfabetycznie | arkusz sortuje etykiety jak tekst | przeciągnij etykiety w dobrej kolejności albo dodaj kolumnę z numerem dnia |

## Ćwiczenia

Pobierz skoroszyt — dane są przykładowe, wymyślone na potrzeby lekcji.

Ćwiczenia 1 i 2 robi każdy — to wymagania na oceny 2–3. Ćwiczenie 3 jest na
ocenę 3, ćwiczenie 4 — na ocenę 4, ćwiczenie 5 — na ocenę 5.

[:material-file-excel: Skoroszyt do ćwiczeń (.xlsx)](../pliki/arkusz-przestawne-1a.xlsx){ .md-button .md-button--primary download="arkusz-przestawne-1a.xlsx" }

!!! note "Ćwiczenie 1. Dane do poprawy — zakładka *Do poprawy*"

    Ktoś prowadził zestawienie sprzedaży z jednego tygodnia „po swojemu”.
    W tabeli jest **sześć rodzajów błędów** z tabeli w sekcji 2.

    1. Znajdź je i popraw: tabela ma mieć nagłówek nad każdą kolumną,
       25 wierszy zakupów, żadnych pustych wierszy ani sum, w każdym wierszu
       datę i dzień tygodnia, jeden zapis każdego produktu i kategorii,
       a w kolumnach `Sztuk` i `Kwota [zł]` — same liczby.
    2. Test: pod tabelą policz `=SUMA()` kolumny kwot — ma wyjść
       **105,00 zł** — i `=ILE.LICZB()` kolumny `Sztuk` — ma wyjść **25**.
    3. Wstaw tabelę przestawną z kategoriami w wierszach i sumą kwot. Muszą
       być **cztery** kategorie, a napoje mają dać **35,50 zł**.

    ??? tip "Podpowiedź 1"

        Włącz autofiltr i po kolei rozwijaj listy w nagłówkach. Każdy
        dziwny wpis (`(puste)`, `RAZEM`, dwa zapisy tej samej nazwy) widać
        od razu.

    ??? tip "Podpowiedź 2"

        Liczba wpisana jako tekst stoi przy lewej krawędzi komórki. Datę
        i dzień tygodnia skopiuj z pierwszego wiersza danego dnia w dół —
        uchwytem albo ++ctrl+d++ na zaznaczonym fragmencie.

    ??? tip "Podpowiedź 3"

        Do poprawy: nagłówek `Kwota [zł]` w `I4`, puste komórki w kolumnach
        `A` i `B`, pusty wiersz wśród zakupów ze środy, zapisy `Drozdzowka` i `Napój`,
        komórki `1 szt.` i `3,50 zł`, wiersz `RAZEM` na końcu.

!!! note "Ćwiczenie 2. Pierwsza tabela przestawna — zakładka *Sprzedaż*"

    1. Wstaw tabelę przestawną w nowym arkuszu: `Kategoria` w wierszach,
       suma `Kwota [zł]` w wartościach.
    2. Test: suma końcowa tabeli i `=SUMA(I5:I239)` w zakładce *Sprzedaż*
       muszą być równe.
    3. Posortuj kategorie od największej sumy (strzałka przy etykietach
       wierszy albo prawy przycisk myszy na liczbie → **Sortuj**).
    4. Zapisz w karcie, która kategoria przynosi najwięcej, a która
       najmniej.

!!! note "Ćwiczenie 3. Dni tygodnia — zakładka *Sprzedaż*"

    *Na ocenę 3.*

    1. W nowej tabeli przestawnej umieść `Dzień tygodnia` w wierszach,
       `Kategoria` w kolumnach i sumę kwot w wartościach.
    2. Dodaj do wartości drugi raz pole `Kwota [zł]` i zmień jego
       podsumowanie na **liczbę** — to liczba zakupów. Usuń z kolumn
       kategorie, żeby zestawienie było czytelne.
    3. Zmień podsumowanie drugiego pola na **średnią** i ustaw dwa miejsca
       po przecinku. Zapisz w karcie dzień z największą sumą, dzień
       z największą liczbą zakupów i dzień z najwyższą średnią.

    ??? tip "Podpowiedź 1"

        Jedno pole może stać w **Wartościach** dwa razy — przeciągnij je
        z listy pól jeszcze raz.

    ??? tip "Podpowiedź 2"

        Sposób liczenia zmienisz w Excelu w **Ustawieniach pola wartości**
        (kliknij pole w obszarze **Wartości**), w Calcu — dwuklikiem na
        polu danych w oknie układu.

    ??? tip "Podpowiedź 3"

        Wynik testu: suma końcowa 1150,50 zł i 235 zakupów. Jeśli liczba
        zakupów w piątek wychodzi 57, zestawienie jest dobrze zbudowane.

!!! note "Ćwiczenie 4. Filtry — zakładka *Sprzedaż*"

    *Na ocenę 4.*

    1. W tabeli z ćwiczenia 2 pokaż wartości jako **% sumy końcowej** —
       jaką część utargu dają kanapki?
    2. Przeciągnij `Przerwa` do obszaru **Filtry** i wybierz `3`. Zapisz
       sumę dla kanapek na trzeciej przerwie.
    3. W danych włącz autofiltr: przerwa `3` i kwota co najmniej 10 zł.
       Zapisz liczbę widocznych wierszy.
    4. Wyłącz autofiltr i ustaw **filtr zaawansowany** z sekcji 5: słodycze
       w piątek albo kwota co najmniej 12 zł. Zapisz liczbę wierszy i zrób
       zrzut ekranu z obszarem kryteriów.

    ??? tip "Podpowiedź 1"

        Procent sumy końcowej to nie nowe pole, tylko inny sposób pokazania
        tej samej sumy — szukaj w ustawieniach pola wartości.

    ??? tip "Podpowiedź 2"

        Obszar kryteriów musi mieć nagłówki **dokładnie** takie jak w danych —
        najlepiej je skopiuj. Warunek liczbowy wpisz jako tekst `>=12`.

    ??? tip "Podpowiedź 3"

        Wiersze kryteriów: `piątek | Słodycze | (puste)` i
        `(puste) | (puste) | >=12`. Pusta komórka w kryteriach znaczy „bez
        warunku”. Jeśli nie został żaden wiersz, warunek `>=12` stoi
        w tym samym wierszu co „piątek” i „Słodycze” — wtedy działa `ORAZ`.

!!! note "Ćwiczenie 5. Raport dla kierowniczki sklepiku"

    *Na ocenę 5.*

    1. Zbuduj tabelę przestawną: `Dzień tygodnia` w wierszach, `Kategoria`
       w kolumnach, suma kwot w wartościach.
    2. Dodaj fragmentator `Klasa` (w Calcu — pole `Klasa` w filtrach) i wykres
       przestawny kolumnowy. Sprawdź, czy wykres zmienia się po wybraniu
       jednej klasy.
    3. Znajdź klasę, która wydała najwięcej, i najlepiej sprzedający się
       produkt (suma pola `Sztuk`).
    4. Napisz w karcie raport w trzech–czterech zdaniach: co, kiedy i na
       której przerwie sklepik sprzedaje najlepiej, co by doradzić
       kierowniczce i czego te dane nie mówią.

## Sprawdź się

<div class="quiz" markdown="0">
<script type="application/json">
[
  {
    "pytanie": "Czym jest tabela przestawna?",
    "opcje": ["Tabelą, w której zamieniono wiersze z kolumnami", "Zestawieniem, które grupuje wiersze danych i liczy dla grup sumy, liczby lub średnie", "Kopią danych posortowaną według jednej kolumny", "Wykresem zbudowanym z tabeli"],
    "poprawna": 1,
    "wyjasnienie": "Tabela przestawna grupuje identyczne wartości (np. wszystkie zakupy napojów) i liczy dla każdej grupy podsumowanie. Zamiana wierszy z kolumnami to transpozycja — co innego."
  },
  {
    "pytanie": "W danych są wpisy „Napoje” i „Napój”. Co pokaże tabela przestawna z kategoriami w wierszach?",
    "opcje": ["Jedną kategorię — arkusz sam rozpozna, że to to samo", "Dwie osobne kategorie, każda z częścią sumy", "Błąd i żadnej tabeli", "Tylko pierwszy zapis"],
    "poprawna": 1,
    "wyjasnienie": "Tabela przestawna grupuje identyczne zapisy. Różne zapisy tej samej rzeczy tworzą osobne wiersze i dzielą sumę między siebie."
  },
  {
    "pytanie": "Pod danymi został wiersz RAZEM z sumą wszystkich kwot i trafił do zakresu tabeli przestawnej. Co stanie się z sumą końcową?",
    "opcje": ["Nic", "Będzie dwa razy za duża", "Będzie równa zero", "Zmniejszy się o kwotę z wiersza RAZEM"],
    "poprawna": 1,
    "wyjasnienie": "Tabela przestawna doda wiersz RAZEM jak każdy inny zakup — do sumy wszystkich kwot dojdzie ta sama suma drugi raz."
  },
  {
    "pytanie": "Który obszar tabeli przestawnej wybierzesz dla pola Kwota [zł], żeby zobaczyć utarg każdej kategorii?",
    "opcje": ["Wiersze", "Kolumny", "Wartości", "Filtry"],
    "poprawna": 2,
    "wyjasnienie": "W Wartościach stoi to, co liczysz (suma kwot). W Wierszach — według czego grupujesz (kategorie)."
  },
  {
    "pytanie": "Poprawiłeś kwotę w danych, a tabela przestawna dalej pokazuje starą sumę. Co trzeba zrobić?",
    "opcje": ["Utworzyć tabelę od nowa", "Odświeżyć tabelę przestawną", "Nacisnąć F9", "Nic — to błąd arkusza"],
    "poprawna": 1,
    "wyjasnienie": "Tabela przestawna nie przelicza się sama po zmianie danych. Trzeba ją odświeżyć (w Excelu Alt+F5). F9 przelicza formuły, nie tabele przestawne."
  },
  {
    "pytanie": "W piątek suma kwot jest największa, a we wtorek najwyższa jest średnia kwota zakupu. Jak to możliwe?",
    "opcje": ["Tabela liczy źle", "W piątek było więcej zakupów, ale każdy średnio tańszy", "Średnia zawsze jest większa od sumy", "Wtorek ma więcej sztuk w każdym zakupie, więc też większą sumę"],
    "poprawna": 1,
    "wyjasnienie": "Suma = liczba zakupów × średnia. Piątek wygrywa liczbą zakupów (57), wtorek — wartością jednego zakupu (5,56 zł)."
  },
  {
    "pytanie": "W filtrze zaawansowanym warunek „Słodycze” stoi w wierszu 5, a warunek „>=12” — w wierszu 6. Jakie wiersze danych zostaną?",
    "opcje": ["Tylko słodycze za co najmniej 12 zł", "Słodycze albo zakupy za co najmniej 12 zł", "Żadne — warunki się wykluczają", "Wszystkie"],
    "poprawna": 1,
    "wyjasnienie": "Warunki w różnych wierszach obszaru kryteriów łączy LUB. Gdyby stały w jednym wierszu, zadziałałoby ORAZ — wtedy zostałyby tylko słodycze za co najmniej 12 zł."
  },
  {
    "pytanie": "Jak nazywa się panel z przyciskami, który filtruje tabelę przestawną jednym kliknięciem i od razu pokazuje, co jest wybrane? Wpisz nazwę.",
    "odpowiedz": ["fragmentator", "fragmentatory"],
    "wyjasnienie": "Fragmentator — przyciski z wartościami pola, np. klas. Działa jak filtr, ale wybór widać na pierwszy rzut oka."
  }
]
</script>
</div>

## Karta pracy

Wypełnij kartę na tej stronie, a potem pobierz gotowy dokument Worda i oddaj
go przez **Zadania domowe w dzienniku VULCAN**. Do zrzutów ekranu wystarczy
klawisz ++print-screen++ albo ++win+shift+s++.

<div class="kp-podsumowanie" data-karta="tabele-przestawne"></div>

<span id="karta" class="kp-kotwica"></span>

???+ karta "Rozwiń kartę pracy"

    <div class="karta-pracy" data-karta="tabele-przestawne"></div>

---

*Nazwy poleceń podane są w polskiej wersji Excela (Microsoft 365)
i LibreOffice Calc. Dane w skoroszycie są przykładowe — nie pochodzą
z prawdziwego sklepiku. Wszystkie liczby podane na stronie policzono
na danych ze skoroszytu. Stan sprawdzony 2 grudnia 2026 r.*

Poprzedni temat: [Symulacje komputerowe w arkuszu](symulacje-w-arkuszu.md).
