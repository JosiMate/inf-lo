# Gromadzenie i przetwarzanie danych

!!! abstract "O tym temacie"

    **2 godziny lekcyjne** · Dział II. Arkusz kalkulacyjny
    · podstawa programowa **II.3.c**

    Jaki był rok 2025 w Tarnowie — ile było upałów, ile przymrozków, który
    miesiąc był najbardziej deszczowy? Nie musisz zgadywać ani mierzyć
    samemu. Instytut Meteorologii i Gospodarki Wodnej udostępnia za darmo,
    bez zakładania konta, pomiary ze swoich stacji — dzień po dniu, od lat.
    To **otwarte dane**: każdy może je pobrać i opracować.

    Tyle że plik z serwisu nie jest gotowym zestawieniem. To 365 wierszy
    liczb oddzielonych przecinkami, bez nagłówków, z lukami w pomiarach.
    Na pierwszej lekcji pobierasz plik i poprawnie wczytujesz go do arkusza
    (ćwiczenia 1–2). Na drugiej przygotowujesz dane do analizy, liczysz
    statystyki roku i rysujesz wykresy (ćwiczenia 3–5). Ćwiczenie 6 —
    raport — jest na ocenę 5.

    ??? abstract "Plan dwóch lekcji"

        | Lekcja | Sekcje | Ćwiczenia |
        | :---: | --- | --- |
        | 1 | 1–3: skąd brać dane, pobranie pliku i zajrzenie do środka, import do arkusza | 1–2 |
        | 2 | 4–6: braki w danych, statystyki i miesiące, wykres przebiegu w czasie, raport | 3–6 |

??? rozgrzewka "Na rozgrzewkę — 3 minuty, bez zaglądania"

    Odpowiedz w zeszycie, zanim zaczniesz nowy temat. Odpowiedzi rozwiń
    dopiero wtedy, gdy wszyscy skończą — nie liczą się do oceny.

    1. **Z poprzedniej lekcji.** Poprawiłeś liczbę w danych, a tabela
       przestawna dalej pokazuje stary wynik. Co trzeba zrobić?
    2. **Sprzed kilku tygodni.** Otwierasz w polskim arkuszu plik CSV,
       w którym liczby zapisano z kropką: `5.9`, `12.3`. Co może się stać
       z tymi liczbami?
    3. **Z dawniejszych tematów.** W komórkach `A1:A4` są: `2`, pusta
       komórka, `4` i tekst `brak`. Ile wyjdzie z `=ŚREDNIA(A1:A4)`?

    ??? success "Odpowiedzi"

        1. **Odświeżyć** tabelę przestawną — sama się nie przelicza.
        2. Część może stać się **datami** (`5.9` → 5 września), a część
           **tekstem**. Polski arkusz oczekuje przecinka. Dziś dane z kropką
           wczytasz poprawnie.
        3. **3** — `ŚREDNIA` pomija puste komórki i tekst, liczy (2 + 4) / 2.
           Dziś zobaczysz, dlaczego to ważne, gdy w danych brakuje pomiarów.

!!! success "Kryteria sukcesu — sprawdź się na koniec tematu"

    Po tym temacie:

    1. Wyjaśnię, czym są otwarte dane, i znajdę plik z pomiarami w serwisie IMGW-PIB.
    2. Rozpoznam w pliku CSV separator, kodowanie znaków i brak nagłówka i wczytam go do arkusza tak, żeby liczby były liczbami.
    3. Odczytam z opisu pliku znaczenie kolumn i statusów i wybiorę tylko potrzebne dane.
    4. Przygotuję dane do analizy: zbuduję datę, opuszczę braki pomiarów, a brak opadu zamienię na zero.
    5. Policzę statystyki roku i miesięcy funkcjami `MAX`, `MIN`, `ŚREDNIA`, `LICZ.JEŻELI`, `ŚREDNIA.JEŻELI` i `SUMA.JEŻELI`.
    6. Narysuję wykres przebiegu w czasie i opiszę w raporcie, co pokazują dane, czego nie mówią i skąd pochodzą.

## 1. Skąd brać dane

Dane do analizy zdobywa się na trzy sposoby:

| Sposób | Przykład | Na co uważać |
| --- | --- | --- |
| **pomiar** | czujnik telefonu (temat [o pomiarach](wspomaganie-pomiarow.md)) | dokładność przyrządu, warunki pomiaru |
| **ankieta** | formularz w sieci wysłany do klasy | kto odpowiedział, jak brzmiało pytanie |
| **gotowe dane** | serwisy instytucji publicznych | co dokładnie mierzono, czy są braki |

**Otwarte dane** to dane udostępnione tak, że każdy może je pobrać, zwykle
bez logowania i bez opłat, w pliku, który da się wczytać do programu —
najczęściej **CSV**. Udostępniają je m.in. Główny Urząd Statystyczny,
portal [dane.gov.pl](https://dane.gov.pl) i Instytut Meteorologii
i Gospodarki Wodnej – Państwowy Instytut Badawczy (**IMGW-PIB**), z którego
skorzystasz dziś.

Otwarte nie znaczy „bez zasad”. Regulamin serwisu IMGW-PIB wymaga, żeby
przy każdym wykorzystaniu danych podać zdanie: *„Źródłem pochodzenia danych
jest Instytut Meteorologii i Gospodarki Wodnej – Państwowy Instytut
Badawczy”*, a gdy dane przetworzysz — także informację, że zostały
przetworzone. Ten obowiązek obejmuje też twoje zestawienia i raport.

Wyniki ankiety internetowej pobiera się tak samo jak dane z IMGW: jako
plik CSV albo arkusz. Wszystko, co dziś zrobisz z plikiem pogodowym —
kodowanie, separator, nagłówki, braki — przyda się przy każdej ankiecie.

## 2. Pobranie pliku i zajrzenie do środka

Po wejściu na [danepubliczne.imgw.pl](https://danepubliczne.imgw.pl)
serwis pokazuje regulamin — przeczytaj, co obiecujesz, i kliknij
**Akceptuję**. Potem w menu **Dane plikowe** wybierz **Dane historyczne**
i link do danych pomiarowo-obserwacyjnych. Dalej to zwykłe katalogi
z plikami — otwieraj po kolei:

```text
dane_pomiarowo_obserwacyjne → dane_meteorologiczne → dobowe → synop
→ 2025 → 2025_575_s.zip
```

Liczba `575` to numer stacji w Tarnowie — pliki nazywają się numerami,
nie nazwami miast. Nazwę stacji zobaczysz dopiero w środku pliku. W katalogu
`synop` leżą też dwa pliki opisu: `s_d_format.txt` (co znaczą kolumny)
i `s_d_nagłówek.csv` (wiersz z kodami kolumn).

Plik `.zip` to archiwum — rozpakuj je (w Windows: prawy przycisk →
**Wyodrębnij wszystkie**). W środku jest `s_d_575_2025.csv`. Zanim go
otworzysz w arkuszu, zajrzyj do niego w **Notatniku** (prawy przycisk →
**Otwórz za pomocą → Notatnik**). Pierwszy wiersz wygląda tak:

```text
"350200575",TARNÓW,"2025","01","01",5.9,,0.2,,2.4,,-2.3,,,"9",,,"8",…
```

Co z niego wynika:

- **Brak nagłówka.** Pierwszy wiersz to już dane z 1 stycznia. Nazwy kolumn
  są w osobnym pliku.
- **Separator — przecinek.** Każdy przecinek zaczyna nową kolumnę; dwa
  przecinki obok siebie to pusta kolumna. W wierszu jest 65 kolumn.
- **Kropka dziesiętna.** `5.9` to 5,9 °C.
- **Cudzysłowy** otaczają niektóre pola, np. kod stacji. Nie są częścią
  wartości.
- **Kodowanie Windows-1250.** Polskie litery zapisano w starszym standardzie.
  Jeśli przy imporcie wybierzesz inny zestaw znaków, zamiast `Ó` w nazwie
  stacji zobaczysz dziwny znak.

!!! example "Przewiduj"

    Według opisu kolumn szósta kolumna to `TMAX` — najwyższa temperatura
    dnia, a siódma — `WTMAX`, jej status. W pierwszym wierszu szósta kolumna
    to `5.9`, a siódma jest pusta. Kolumna opadu `SMDB` jest pusta, ale jej
    status to `"9"`. Co znaczą puste miejsca w tych dwóch przypadkach?

    ??? success "Przewiduj, potem sprawdź wynik"

        Opis pliku podaje dwa statusy: **8 — brak pomiaru** i **9 — brak
        zjawiska**. Pusty status przy `TMAX` znaczy, że pomiar jest w porządku.
        Pusta komórka opadu ze statusem 9 znaczy, że **tego dnia nie padało**,
        czyli opad wynosi 0 mm. Gdyby status był 8, wartości trzeba by
        traktować jako nieznaną — to nie to samo co zero.

## 3. Import do arkusza

Dwuklik w plik CSV otworzy go z ustawieniami domyślnymi: polskie litery
mogą się zepsuć, a liczby z kropką zamienić w daty. Dlatego plik się
**importuje** i samemu ustawia trzy rzeczy:

| Ustawienie | Wartość dla pliku IMGW |
| --- | --- |
| zestaw znaków (kodowanie) | Europa Środkowa — Windows-1250 |
| separator | przecinek |
| zapis liczb | z kropką — ustawienia regionalne „angielski (USA)” |

**W LibreOffice Calc:** **Plik → Otwórz**, wybierz plik CSV. Otworzy się
okno importu tekstu: zestaw znaków **Europa Środkowa (Windows-1250)**,
język **angielski (USA)**, separator — zaznaczony tylko **przecinek**.
W podglądzie na dole sprawdź, czy kolumny się rozdzieliły i czy widać
`TARNÓW`, potem **OK**.

**W Excelu:** pusty skoroszyt → **Dane → Z tekstu/CSV** → wybierz plik.
W oknie podglądu ustaw **Pochodzenie pliku: 1250: Europa Środkowa
(Windows)** i **Ogranicznik: Przecinek**, potem **Przekształć dane**.
W edytorze zaznacz kolumny z liczbami, zmień ich typ na liczbę dziesiętną
**z ustawieniami regionalnymi: angielski (Stany Zjednoczone)** i kliknij
**Zamknij i załaduj**.

Na koniec dopisz nagłówki: wstaw pusty pierwszy wiersz i wklej do niego
kody kolumn z pliku `s_d_nagłówek.csv` (też rozdzielone przecinkami —
zaimportuj go tak samo albo przepisz potrzebne kody).

!!! example "Przewiduj"

    Po imporcie sprawdzasz kolumnę `TMAX`. Jak po samym wyglądzie komórek
    rozpoznasz, czy import się udał? I ile liczb powinno być w tej kolumnie,
    skoro plik ma 365 wierszy, a opis mówi o statusie 8 przy czterech dniach?

    ??? success "Przewiduj, potem sprawdź wynik"

        Liczby wyrównane do **prawej** — import się udał. Liczby przy lewej
        krawędzi albo daty typu `5 wrz` — zły zapis liczb. `=ILE.LICZB()`
        dla tej kolumny ma dać **361**: 365 dni minus 4 dni bez pomiaru
        (2, 3, 12 i 13 września).

## 4. Dane przygotowane do analizy

Surowy plik ma 65 kolumn, a do pytań o temperaturę i opad potrzebujesz
sześciu. Nie usuwaj danych źródłowych — zbuduj obok **nową tabelę**,
która bierze z nich tylko to, czego potrzebujesz, i od razu naprawia
problemy. W skoroszycie do ćwiczeń zakładka *Surowe dane* zawiera plik po
poprawnym imporcie z nagłówkami, a zakładka *Pogoda* czeka na formuły:

| Kolumna | Formuła w wierszu 5 | Po co |
| --- | --- | --- |
| Data | `=DATA('Surowe dane'!C2;'Surowe dane'!D2;'Surowe dane'!E2)` | z trzech kolumn (rok, miesiąc, dzień) jedna data |
| Miesiąc | `=MIESIĄC(A5)` | do zestawień miesięcznych |
| Tmax | `=JEŻELI('Surowe dane'!F2="";"";'Surowe dane'!F2)` | brak pomiaru zostaje pusty, nie zamienia się w 0 |
| Tmin, Tśr | tak samo z kolumn `H` i `J` | |
| Opad | `=JEŻELI('Surowe dane'!N2="";0;'Surowe dane'!N2)` | pusty opad ma status 9 — nie padało, więc 0 mm |

Zwróć uwagę na różnicę: brak pomiaru temperatury zostawiasz **pusty**, a brak
opadu zamieniasz na **zero**. Gdybyś brakującą temperaturę wpisał jako 0 °C,
`ŚREDNIA` policzyłaby ją jak mroźny dzień we wrześniu.

!!! example "Przewiduj"

    We wrześniu 2025 r. średnia dobowa temperatura `Tśr` ma pomiar tylko
    z 26 dni. Ile wyniesie średnia wrześniowa, jeśli cztery brakujące dni
    potraktujesz jako puste, a ile — jeśli wpiszesz w nie zera? Która
    liczba jest bliższa prawdy?

    ??? success "Przewiduj, potem sprawdź wynik"

        Z pustymi komórkami: **15,9 °C** — średnia z 26 zmierzonych dni.
        Z zerami: suma tych samych 26 dni podzielona przez 30, czyli około
        **13,8 °C**. Bliższa prawdy jest pierwsza liczba, ale w raporcie
        i tak trzeba napisać, że we wrześniu brakuje czterech dni pomiarów.

## 5. Przetwarzanie: rok, miesiące, wykres

**Statystyki roku** liczysz funkcjami, które już znasz:

```text
=MAX(C5:C369)                    najwyższa Tmax w roku
=MIN(D5:D369)                    najniższa Tmin
=ZAOKR(ŚREDNIA(E5:E369);1)       średnia roczna temperatura
=SUMA(F5:F369)                   suma opadu w roku
=LICZ.JEŻELI(C5:C369;">=30")     dni upalne — Tmax co najmniej 30 °C
=LICZ.JEŻELI(D5:D369;"<0")       dni z przymrozkiem — Tmin poniżej zera
```

*Na ocenę 5:* **datę** najcieplejszego dnia znajdziesz, łącząc dwie funkcje:
`PODAJ.POZYCJĘ` znajduje, w którym wierszu stoi maksimum, a `INDEKS`
odczytuje datę z tego wiersza:

```text
=INDEKS(A5:A369;PODAJ.POZYCJĘ(K6;C5:C369;0))      K6 — wynik MAX
```

**Miesiące.** Kolumna `Miesiąc` pozwala liczyć dla każdego miesiąca osobno:

```text
=ZAOKR(ŚREDNIA.JEŻELI($B$5:$B$369;H17;$E$5:$E$369);1)   średnia Tśr miesiąca o numerze z H17
=SUMA.JEŻELI($B$5:$B$369;H17;$F$5:$F$369)                suma opadu miesiąca
```

To samo zestawienie da tabela przestawna z poprzedniego tematu: `Miesiąc`
w wierszach, średnia `Tśr` i suma `Opad` w wartościach. Porównaj wyniki —
muszą się zgadzać.

!!! example "Przewiduj"

    Który miesiąc 2025 r. był w Tarnowie najcieplejszy (najwyższa średnia
    Tśr), a który miał najwięcej opadu? Zgadnij, zanim policzysz.

    ??? success "Przewiduj, potem sprawdź wynik"

        Najcieplejszy — **lipiec, 19,7 °C**, ale sierpień (19,3 °C)
        i czerwiec (19,2 °C) są tuż obok. Najwięcej opadu — **maj,
        97,9 mm**, przed lipcem (94,6 mm). Maj był przy tym niewiele
        cieplejszy od kwietnia (11,8 °C wobec 11,5 °C). Najmniej padało
        w grudniu — 2,4 mm.

**Wykres przebiegu w czasie.** Temperaturę z całego roku pokazuje wykres
punktowy **z liniami bez znaczników**: data na osi X, `Tmax` i `Tmin` jako
dwie serie. Zaznacz kolumny `A`, `C` i `D` (z ++ctrl++) i wstaw wykres
punktowy, jak w temacie o pomiarach. Widać na nim rok: zimę, wiosenny
wzrost, lato i jesień — i dziurę we wrześniu, gdzie brakuje pomiarów. Do
porównania sum opadu w miesiącach pasuje **wykres kolumnowy** — każdy
miesiąc to osobna kategoria.

## 6. Raport: liczby, ograniczenia, źródło

Analiza kończy się raportem — kilkoma zdaniami z liczbami, które
odpowiadają na pytanie. Dobry raport ma trzy części:

1. **Co pokazują dane** — najważniejsze liczby z jednostkami i datami:
   „Najcieplejszy był 3 lipca — 35,3 °C”.
2. **Czego dane nie mówią** — jedna stacja i jeden rok to nie klimat
   regionu; we wrześniu i październiku brakuje kilku dni pomiarów;
   bez porównania z poprzednimi latami nie wiesz, czy rok był „ciepły”.
3. **Źródło** — zdanie wymagane przez regulamin IMGW-PIB i informacja,
   że dane zostały przetworzone.

!!! warning "Najczęstsze błędy przy pobieraniu i opracowaniu danych"

    | Objaw | Przyczyna | Co zrobić |
    | --- | --- | --- |
    | Wszystkie dane w jednej kolumnie | zły separator przy imporcie | separator: przecinek |
    | `TARN?W` albo dziwne znaki zamiast polskich liter | zły zestaw znaków | Windows-1250 (Europa Środkowa) |
    | Zamiast `5,9` data albo tekst przy lewej krawędzi | liczby z kropką wczytane z polskimi ustawieniami | język / ustawienia regionalne: angielski (USA) |
    | Pierwszy dzień roku zniknął albo stał się nagłówkiem | arkusz uznał pierwszy wiersz za nazwy kolumn | plik nie ma nagłówka — nagłówek dopisz osobno |
    | Średnia temperatura wrześniowa za niska | brak pomiaru wpisany jako 0 | braki temperatury zostaw puste |
    | Suma opadu daje błąd albo za mało dni z opadem | puste komórki opadu nie zamienione na 0 | pusty opad ze statusem 9 to 0 mm |
    | Kolumna `Miesiąc` pokazuje daty z 1900 r. | komórka ma format daty | zmień format na liczbę |
    | W raporcie brak źródła | — | dopisz zdanie z regulaminu IMGW-PIB |

## Ćwiczenia

Ćwiczenia 1 i 2 robisz na pierwszej lekcji, 3–6 — na drugiej. Ćwiczenia 1–4
robi każdy — to wymagania na oceny 2–3. Ćwiczenie 5 jest na ocenę 4,
ćwiczenie 6 — na ocenę 5.

[:material-file-excel: Skoroszyt do ćwiczeń (.xlsx)](../pliki/arkusz-pogoda-1a.xlsx){ .md-button .md-button--primary download="arkusz-pogoda-1a.xlsx" }
[:material-folder-zip: Zapasowa kopia pliku IMGW (.zip)](../pliki/imgw-2025_575_s.zip){ .md-button download="imgw-2025_575_s.zip" }

Zapasowej kopii użyj tylko wtedy, gdy serwis IMGW-PIB nie działa. Źródłem
pochodzenia danych jest Instytut Meteorologii i Gospodarki Wodnej –
Państwowy Instytut Badawczy.

!!! note "Ćwiczenie 1. Pobierz plik i zajrzyj do środka"

    1. Wejdź na [danepubliczne.imgw.pl](https://danepubliczne.imgw.pl),
       zaakceptuj regulamin i przejdź ścieżką z sekcji 2 do pliku
       `2025_575_s.zip`. Pobierz go i rozpakuj. Pobierz też
       `s_d_nagłówek.csv` z katalogu `synop`.
    2. Otwórz `s_d_575_2025.csv` w Notatniku. Policz kolumny w pierwszym
       wierszu albo odczytaj je z opisu (`s_d_format.txt`).
    3. Zapisz w karcie: ile wierszy ma plik, jaki jest separator, czy jest
       nagłówek, jaką nazwę stacji widzisz i jaką najwyższą temperaturę
       zmierzono 1 stycznia 2025 r.

!!! note "Ćwiczenie 2. Import do arkusza"

    1. Zaimportuj `s_d_575_2025.csv` do nowego skoroszytu z ustawieniami
       z sekcji 3.
    2. Wstaw na górze pusty wiersz i wpisz w nim co najmniej kody kolumn
       od `NSP` do `STD` (pierwsze 10 kolumn).
    3. Test: nazwa stacji to `TARNÓW` z poprawnym `Ó`, w `F2` jest `5,9`
       wyrównane do prawej, a `=ILE.LICZB(F2:F366)` daje **361**.
    4. Zrób zrzut ekranu z widocznym testem.

    ??? tip "Podpowiedź 1"

        Jeśli w podglądzie importu wszystko jest w jednej kolumnie — zmień
        separator. Jeśli zamiast `Ó` jest dziwny znak — zestaw znaków.

    ??? tip "Podpowiedź 2"

        Liczby z kropką arkusz rozpozna, gdy ustawisz język (Calc) albo
        ustawienia regionalne typu kolumny (Excel) na **angielski (USA)**.

    ??? tip "Podpowiedź 3"

        Calc: zestaw znaków *Europa Środkowa (Windows-1250)*, język
        *angielski (USA)*, separator tylko *przecinek*. Excel: *1250: Europa
        Środkowa (Windows)*, *Przecinek*, potem typ kolumn liczbowych
        z ustawieniami regionalnymi *angielski (Stany Zjednoczone)*.

!!! note "Ćwiczenie 3. Tabela „Pogoda” — skoroszyt do ćwiczeń"

    1. W zakładce *Pogoda* wpisz w wierszu 5 formuły z tabeli w sekcji 4
       i skopiuj je do wiersza 369 (dwuklik w uchwyt).
    2. Test: `=ILE.LICZB(E5:E369)` daje **359**, a suma kolumny `Opad` —
       **604,2** mm.
    3. Znajdź w tabeli dni bez pomiaru temperatury i zapisz w karcie ich daty.

    ??? tip "Podpowiedź 1"

        W surowych danych rok, miesiąc i dzień są w kolumnach `C`, `D`, `E`,
        `TMAX` w `F`, `TMIN` w `H`, `STD` w `J`, opad `SMDB` w `N`.

    ??? tip "Podpowiedź 2"

        Wiersz 5 zakładki *Pogoda* bierze dane z wiersza 2 zakładki
        *Surowe dane*. Adresy bez dolarów — przy kopiowaniu w dół mają się
        przesuwać.

    ??? tip "Podpowiedź 3"

        `C5`: `=JEŻELI('Surowe dane'!F2="";"";'Surowe dane'!F2)`,
        `F5`: `=JEŻELI('Surowe dane'!N2="";0;'Surowe dane'!N2)`. Jeśli suma
        opadu się nie zgadza, sprawdź, czy formuła sięga do wiersza 369.

!!! note "Ćwiczenie 4. Statystyki roku"

    W komórkach `K5:K12` zakładki *Pogoda* policz statystyki z opisów
    w kolumnie `H` (sekcja 5). Przepisz wyniki do karty. *Na ocenę 5:*
    w `K13` znajdź datę najcieplejszego dnia funkcjami `INDEKS`
    i `PODAJ.POZYCJĘ`.

!!! note "Ćwiczenie 5. Miesiące i wykresy"

    *Na ocenę 4.*

    1. W tabeli miesięcy (`J17:L28`) policz średnią Tśr, sumę opadu
       i liczbę dni z pomiarem Tśr dla każdego miesiąca.
    2. Wstaw wykres przebiegu w czasie: `Tmax` i `Tmin` przez cały rok,
       punktowy z liniami bez znaczników, z tytułem i opisami osi.
    3. Wstaw wykres kolumnowy sumy opadu w miesiącach.
    4. Test: lipiec — 19,7 °C, grudzień — 2,4 mm opadu, wrzesień — 26 dni
       z pomiarem.

    ??? tip "Podpowiedź 1"

        Kryterium w `ŚREDNIA.JEŻELI` i `SUMA.JEŻELI` to numer miesiąca
        z kolumny `H`. Zakresy z dolarami — są te same dla każdego miesiąca.

    ??? tip "Podpowiedź 2"

        Liczbę dni z pomiarem policzysz `LICZ.WARUNKI`: miesiąc równy
        numerowi i temperatura będąca liczbą, np. `">=-100"`.

    ??? tip "Podpowiedź 3"

        `J17`: `=ZAOKR(ŚREDNIA.JEŻELI($B$5:$B$369;H17;$E$5:$E$369);1)`,
        `L17`: `=LICZ.WARUNKI($B$5:$B$369;H17;$E$5:$E$369;">=-100")`.
        Wykres: zaznacz `A4:A369`, potem z ++ctrl++ `C4:D369`.

!!! note "Ćwiczenie 6. Raport „Rok 2025 w Tarnowie”"

    *Na ocenę 5.* Napisz w karcie raport w 5–6 zdaniach według sekcji 6:
    co pokazują dane (co najmniej cztery liczby z jednostkami), czego nie
    mówią (co najmniej dwa ograniczenia) i skąd pochodzą (zdanie
    o źródle i o przetworzeniu danych). Dołącz zrzut ekranu wykresu.

## Sprawdź się

<div class="quiz" markdown="0">
<script type="application/json">
[
  {
    "pytanie": "Co to są otwarte dane?",
    "opcje": ["Dane, które można dowolnie zmieniać w cudzym serwisie", "Dane udostępnione tak, że każdy może je pobrać i wykorzystać, zwykle bez logowania", "Dane bez żadnych zasad korzystania", "Dane zapisane tylko w formacie .xlsx"],
    "poprawna": 1,
    "wyjasnienie": "Otwarte dane każdy może pobrać i opracować, ale nadal obowiązują zasady — np. IMGW-PIB wymaga podania źródła."
  },
  {
    "pytanie": "Plik CSV z IMGW otwierasz w arkuszu i wszystkie wartości są w kolumnie A, oddzielone przecinkami. Co jest źle ustawione?",
    "opcje": ["Zestaw znaków", "Separator", "Format daty", "Szerokość kolumny"],
    "poprawna": 1,
    "wyjasnienie": "Arkusz nie podzielił wiersza na kolumny, bo nie wie, że separatorem jest przecinek. Zestaw znaków psuje polskie litery, nie podział na kolumny."
  },
  {
    "pytanie": "Zamiast TARNÓW widzisz nazwę stacji z dziwnym znakiem w miejscu Ó. Co poprawisz przy imporcie?",
    "opcje": ["Separator", "Zestaw znaków na Windows-1250 (Europa Środkowa)", "Język na angielski (USA)", "Nic — tak ma być"],
    "poprawna": 1,
    "wyjasnienie": "Plik zapisano w kodowaniu Windows-1250. Przy innym zestawie znaków polskie litery zamieniają się w przypadkowe symbole."
  },
  {
    "pytanie": "W kolumnie opadu komórka jest pusta, a status pomiaru to 9 (brak zjawiska). Jaką wartość wpiszesz w tabeli do analizy?",
    "opcje": ["0 mm — tego dnia nie padało", "Zostawisz pustą — brak pomiaru", "Średnią z sąsiednich dni", "Usuniesz cały wiersz"],
    "poprawna": 0,
    "wyjasnienie": "Status 9 znaczy, że zjawiska nie było — opad wynosi 0. Status 8 (brak pomiaru) oznaczałby wartość nieznaną."
  },
  {
    "pytanie": "We wrześniu brakuje 4 dni pomiaru temperatury. Co się stanie ze średnią, jeśli wpiszesz w te dni 0 °C?",
    "opcje": ["Nic", "Będzie wyraźnie za niska", "Będzie za wysoka", "Arkusz pokaże błąd"],
    "poprawna": 1,
    "wyjasnienie": "ŚREDNIA policzy cztery wymyślone zimne dni. Puste komórki ŚREDNIA pomija — dlatego braki zostawia się puste."
  },
  {
    "pytanie": "Którą formułą policzysz dni z przymrozkiem (Tmin poniżej 0 °C) w kolumnie D?",
    "opcje": ["=LICZ.JEŻELI(D5:D369;\"<0\")", "=SUMA.JEŻELI(D5:D369;\"<0\")", "=MIN(D5:D369)", "=ILE.LICZB(D5:D369)"],
    "poprawna": 0,
    "wyjasnienie": "LICZ.JEŻELI liczy komórki spełniające warunek. SUMA.JEŻELI dodałaby temperatury, a MIN podałby jedną najniższą wartość."
  },
  {
    "pytanie": "Jaki wykres wybierzesz, żeby pokazać Tmax i Tmin dzień po dniu przez cały rok?",
    "opcje": ["Kołowy", "Punktowy z liniami bez znaczników — wykres przebiegu w czasie", "Kolumnowy z 365 kategoriami", "Warstwowy 3D"],
    "poprawna": 1,
    "wyjasnienie": "Czas jest na osi X, punkty leżą gęsto, a linie pokazują zmiany. Kolumnowy pasuje do 12 miesięcy, nie do 365 dni."
  },
  {
    "pytanie": "Czego wymaga regulamin serwisu IMGW-PIB od każdego, kto wykorzystuje dane? Wpisz jednym słowem, co trzeba podać.",
    "odpowiedz": ["źródło", "źródło danych", "zrodlo"],
    "wyjasnienie": "Trzeba podać zdanie „Źródłem pochodzenia danych jest Instytut Meteorologii i Gospodarki Wodnej – Państwowy Instytut Badawczy”, a przy przetworzonych danych — także informację o przetworzeniu."
  }
]
</script>
</div>

## Karta pracy

Wypełnij kartę na tej stronie, a potem pobierz gotowy dokument Worda i oddaj
go przez **Zadania domowe w dzienniku VULCAN**. Do zrzutów ekranu wystarczy
klawisz ++print-screen++ albo ++win+shift+s++.

<div class="kp-podsumowanie" data-karta="gromadzenie-danych"></div>

<span id="karta" class="kp-kotwica"></span>

???+ karta "Rozwiń kartę pracy"

    <div class="karta-pracy" data-karta="gromadzenie-danych"></div>

---

*Dane: IMGW-PIB, serwis danepubliczne.imgw.pl, dane dobowe ze stacji
synoptycznej Tarnów (plik `2025_575_s.zip`). Źródłem pochodzenia danych jest
Instytut Meteorologii i Gospodarki Wodnej – Państwowy Instytut Badawczy.
Dane Instytutu Meteorologii i Gospodarki Wodnej – Państwowego Instytutu
Badawczego zostały przetworzone. Wszystkie liczby na stronie policzono na
tym pliku. Nazwy poleceń podane są w polskiej wersji Excela (Microsoft 365)
i LibreOffice Calc. Stan sprawdzony 2 grudnia 2026 r.*

Poprzedni temat: [Tabele przestawne](tabele-przestawne.md).
