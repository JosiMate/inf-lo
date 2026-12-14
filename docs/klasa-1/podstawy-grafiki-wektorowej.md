# Podstawy edycji grafiki wektorowej

!!! abstract "O tym temacie"

    **1 godzina lekcyjna** · Dział III. Grafika wektorowa
    · podstawa programowa **II.3.a**

    Powiększ zdjęcie dziesięć razy — zobaczysz kwadraciki. Powiększ logo
    firmy na billboardzie — krawędzie dalej są ostre. To różnica między
    grafiką **rastrową** (siatka kolorowych punktów) a **wektorową**
    (opis kształtów: „okrąg o takim środku, promieniu i kolorze”). Na tej
    lekcji składasz rysunek z gotowych kształtów, porządkujesz go, nadajesz
    kolory i dodajesz napis w programie **Inkscape**.

    Ćwiczenia 1–2 to wymagania na oceny 2–3, ćwiczenie 3 — na ocenę 4,
    ćwiczenie 4 — na ocenę 5.

??? rozgrzewka "Na rozgrzewkę — 3 minuty, bez zaglądania"

    Odpowiedz w zeszycie, zanim zaczniesz nowy temat. Odpowiedzi rozwiń
    dopiero wtedy, gdy wszyscy skończą — nie liczą się do oceny.

    1. **Z poprzedniej lekcji.** W danych z IMGW brakuje pomiaru temperatury
       i pomiaru opadu. Co robisz z każdym z tych braków?
    2. **Sprzed kilku tygodni.** W tabeli przestawnej chcesz zsumować kwoty
       zakupów. Do którego obszaru przeciągniesz pole `Kwota`?
    3. **Z dawniejszych tematów.** Dlaczego liczby wylosowane funkcją
       `LOS.ZAKR` zmieniają się po naciśnięciu ++f9++?

    ??? success "Odpowiedzi"

        1. Brak pomiaru temperatury zostawiasz **pusty**, a brak opadu
           zamieniasz na **zero**.
        2. Do **Wartości**.
        3. Funkcja losuje od nowa przy każdym przeliczeniu arkusza. Dziś
           będzie odwrotnie: obiekty wektorowe **pamiętają** swoje parametry
           i niczego nie losują.

!!! success "Kryteria sukcesu — sprawdź się na koniec tematu"

    Po tym temacie:

    1. Wykonam prosty rysunek z gotowych kształtów i dodam do niego napis Narzędziem Tekst (z pomocą nauczyciela, jeśli będzie trzeba).
    2. Wyjaśnię, czym jest grafika wektorowa, i podam jej zalety i wady w porównaniu z rastrową.
    3. Utworzę kopię obiektu (duplikat).
    4. Wyrównam i pogrupuję obiekty oraz ustawię ich kolejność, tak by rysunek wyglądał jak trzeba.
    5. Ustawię wypełnienie i kontur obiektu: kolor, grubość, linię przerywaną i gradient.
    6. Zapiszę rysunek w formacie SVG.

## 1. Wektor czy raster

**Grafika rastrowa** to prostokątna siatka **pikseli**, a każdy piksel ma
kolor. Tak działa zdjęcie z telefonu. Rysunek ma stały rozmiar: powiększony
ponad niego, dostaje większe, widoczne kwadraciki.

**Grafika wektorowa** zapamiętuje **obiekty**: prostokąt, okrąg, krzywą,
napis. Dla każdego zapisane są położenie, wymiary, kolor wypełnienia, kolor
i grubość konturu. Gdy powiększasz rysunek, program liczy go od nowa dla
nowej wielkości, więc krawędzie zostają ostre.

| | Grafika wektorowa | Grafika rastrowa |
| --- | --- | --- |
| Z czego się składa | z obiektów (kształty, krzywe, tekst) | z pikseli |
| Po powiększeniu | ostra, bez utraty jakości | rozmyta albo „kwadratowa” |
| Rozmiar pliku | mały przy prostym rysunku, rośnie z liczbą obiektów | zależy od liczby pikseli |
| Poprawianie | każdy obiekt osobno: przesuń, pokoloruj, usuń | zmieniasz piksele, trudno wydzielić „obiekt” |
| Najlepsza do | logo, ikon, schematów, infografik, napisów | zdjęć i obrazów z płynnymi przejściami barw |

**Zalety wektora:** skaluje się bez utraty jakości, pliki prostych rysunków
są małe, każdy element można poprawić osobno. **Wady:** nie nadaje się do
zdjęć (miliony odcieni trudno opisać kształtami), złożony rysunek ma tysiące
obiektów i wolniej się otwiera, a wygląd bywa „płaski”, jeśli nie wiesz, jak
dodać cieniowanie.

!!! example "Przewiduj"

    Masz ten sam domek jako rysunek wektorowy i jako obrazek 24 × 24 piksele.
    Powiększasz oba 20 razy. Co zobaczysz?

    ??? success "Przewiduj, potem sprawdź wynik"

        Wektorowy domek **zostaje ostry**: program narysował go od nowa
        w większej skali. Obrazek z pikseli pokaże **duże kwadraty** albo
        rozmyte plamy — w pliku jest tylko 576 punktów i nic więcej. Tak samo
        wygląda zdjęcie powiększone ponad rozdzielczość.

Najczęściej używanym formatem grafiki wektorowej w sieci jest **SVG**.
To zwykły plik tekstowy (w języku podobnym do HTML), który opisuje obiekty.
Przeglądarka otwiera go bez żadnych dodatków.

---

## 2. Kształty, zaznaczanie i operacje na obiektach

W Inkscape rysujesz **kształty podstawowe**: prostokąt, elipsę (okrąg),
wielokąt i gwiazdę. Każdy narysowany kształt to **obiekt**. Żeby coś z nim
zrobić, trzeba go najpierw **zaznaczyć** narzędziem zaznaczania (strzałka):
kliknij obiekt, a wokół niego pojawią się uchwyty do zmiany rozmiaru
i obrotu. Kilka obiektów zaznaczysz, przytrzymując ++shift++ albo
przeciągając ramkę wokół nich.

<!-- ZRZUT: okno Inkscape z narysowanym prostokątem i zaznaczonym obiektem (uchwyty wokół), widoczny pasek narzędzi i pasek wymiarów. -->

Podstawowe operacje na obiektach:

| Operacja | Po co | Skrót |
| --- | --- | --- |
| **Duplikat** | kopia obiektu obok oryginału; od razu możesz ją zmienić | ++ctrl+d++ |
| **Kolejność** (przesuń wyżej / niżej) | obiekt „wyżej” zasłania „niższe”; domek: słońce za dachem, okno na ścianie | ++page-up++ / ++page-down++ |
| **Na wierzch / na spód** | skrajne położenie w kolejności | ++home++ / ++end++ |
| **Grupowanie** | kilka obiektów zachowuje się jak jeden: przesuwasz i skalujesz razem | ++ctrl+g++ |
| **Rozgrupowanie** | wracasz do osobnych obiektów | ++ctrl+shift+g++ |
| **Wyrównanie i rozmieszczenie** | kilka obiektów ustawiasz w jednej linii albo w równych odstępach | ++ctrl+shift+a++ |

<!-- ZRZUT: panel wyrównania i rozmieszczenia z trzema zaznaczonymi kołami; zaznaczony przycisk wyrównania do wspólnej osi. -->

Grupa to nie scalenie: obiekty w niej dalej istnieją osobno (można je
zmienić, wchodząc do grupy dwuklikiem). Dzięki temu cały domek przesuniesz
jednym ruchem, a oknu dalej zmienisz kolor.

!!! example "Przewiduj"

    Rysujesz czerwone koło, a potem większy niebieski prostokąt w tym samym
    miejscu. Widzisz tylko prostokąt. Czy koło zniknęło? Jak je odzyskasz
    bez przesuwania?

    ??? success "Przewiduj, potem sprawdź wynik"

        Koło **jest na miejscu**, tylko **pod** prostokątem: nowszy obiekt
        domyślnie ląduje na wierzchu. Wystarczy przesunąć prostokąt niżej
        w kolejności (na spód) albo koło na wierzch.

---

## 3. Wypełnienie i kontur

Każdy kształt ma dwie osobne części wyglądu:

- **wypełnienie** — kolor (albo gradient) wnętrza,
- **kontur** — linia dookoła: kolor, grubość, styl (ciągła, przerywana),
  zakończenia i narożniki.

Ustawisz je w panelu Wypełnienie i kontur (++ctrl+shift+f++): trzy karty
— wypełnienie, kolor konturu, styl konturu. Wypełnienie możesz wyłączyć
(obiekt jest wtedy „pusty w środku”) i tak samo kontur.

<!-- ZRZUT: panel wypełnienia i konturu z zaznaczonym przyciskiem; karta stylu konturu: grubość, linia przerywana, zakończenia. -->

**Gradient** to płynne przejście od jednego koloru do drugiego (liniowe albo
kołowe). W pliku SVG zapisuje się go jako osobny opis, do którego obiekt się
odwołuje, więc skaluje się tak samo ostro jak kształt.

!!! example "Przewiduj"

    Obiekt ma wypełnienie żółte i kontur czarny, grubości 10. Wyłączasz
    **wypełnienie**. Co zostanie?

    ??? success "Przewiduj, potem sprawdź wynik"

        Zostanie **czarny obrys** z przezroczystym wnętrzem: widać to, co leży
        pod spodem. Kolor wypełnienia i kolor konturu to dwie różne
        właściwości — zmiana jednej nie rusza drugiej.

---

## 4. Narzędzie Tekst

Narzędziem Tekst (litera ++t++) klikasz w miejsce na rysunku i piszesz.
Powstaje **obiekt tekstowy**: ma położenie, rozmiar, krój pisma, wypełnienie
i kontur — jak każdy inny obiekt. Możesz go przesuwać, obracać, grupować
i kolorować. Zaznaczony tekst kolorujesz tak samo jak kształt — **wypełnieniem**.

Dwa warianty: kliknięcie tworzy tekst w jednym wierszu, a przeciągnięcie
ramki — tekst zawijany w prostokącie.

<!-- ZRZUT: narzędzie Tekst, napis „Mój domek” pod rysunkiem; widoczny pasek ustawień kroju i wielkości pisma. -->

---

## 5. Zapis i otwieranie pliku SVG

Rysunek zapisujesz w formacie SVG (**Zapisz jako**, ++ctrl+shift+s++). Plik
możesz otworzyć też w przeglądarce, a nawet w Notatniku: zobaczysz tekst
opisujący obiekty. Na koniec lekcji zapisz plik z własnym imieniem w nazwie.

!!! warning "Najczęstsze błędy"

    | Objaw | Przyczyna | Co zrobić |
    | --- | --- | --- |
    | Kliknięty obiekt się nie zaznacza | włączone inne narzędzie niż zaznaczanie | wybierz strzałkę albo naciśnij ++s++ |
    | Zmieniasz kolor, a obiekt zostaje taki sam | zmieniasz kolor konturu zamiast wypełnienia (albo odwrotnie) | sprawdź kartę „Wypełnienie” i „Kontur” w panelu |
    | Obiekt zniknął | leży pod innym | zmień kolejność: na wierzch / na spód |
    | Przesuwasz jeden element, a rusza się cały domek | obiekty są w grupie | wejdź do grupy dwuklikiem albo ją rozgrupuj |
    | Obiekty nie są równo ustawione | ustawiane „na oko” | użyj panelu wyrównania i rozmieszczenia |
    | Powiększony napis wygląda jak kwadraciki | wstawiony jako obrazek, nie jako tekst | napisz go Narzędziem Tekst |
    | Po zamknięciu programu rysunek zniknął | nie zapisano pliku | zapisz jako SVG i sprawdź, że plik jest w folderze |

---

## Ćwiczenia

Pobierz plik: ma cztery pola, po jednym na każde ćwiczenie. Otwórz go
w Inkscape.

Ćwiczenia 1 i 2 robi każdy — to wymagania na oceny 2–3. Ćwiczenie 3 jest na
ocenę 4, ćwiczenie 4 — na ocenę 5.

[:material-vector-square: Plik do ćwiczeń (.svg)](../pliki/grafika-podstawy-1a.svg){ .md-button .md-button--primary download="grafika-podstawy-1a.svg" }

!!! note "Ćwiczenie 1. Domek z gotowych kształtów — pole 1"

    1. Z gotowych kształtów złóż domek: trawa na dole, ściana, dach na ścianie,
       drzwi i okno na ścianie, słońce na niebie.
    2. Narzędziem Tekst napisz pod domkiem „Mój domek”.
    3. Zrób **duplikat** okna i ustaw go na ścianie obok pierwszego.
    4. Zrób zrzut ekranu rysunku.

    Jeśli coś nie wychodzi, poproś nauczyciela o pomoc — to wymaganie na
    ocenę 2 właśnie na to pozwala.

!!! note "Ćwiczenie 2. Wektor i raster — pole 2"

    *Na ocenę 3.* W polu 2 stoją dwa rysunki tego samego domku.

    1. Przybliż oba rysunki dziesięciokrotnie, a potem tak, żeby zajmowały
       cały ekran. Opisz różnicę.
    2. Zapisz dwie zalety i jedną wadę grafiki wektorowej w porównaniu
       z rastrową.

!!! note "Ćwiczenie 3. Sygnalizator — pole 3"

    *Na ocenę 4.*

    1. Ustaw trzy światła **pionowo, w równych odstępach**, w jednej osi
       (panel wyrównania i rozmieszczenia).
    2. Obudowa przykrywa światła. Zmień kolejność tak, żeby światła były
       **na** obudowie, i ustaw je w jej środku.
    3. Pokoloruj światła: czerwone, żółte, zielone (wypełnienie).
    4. Zgrupuj obudowę i światła w jedną grupę — sygnalizator.

    ??? tip "Podpowiedź 1"

        Zaznacz trzy koła i otwórz panel wyrównania. Są dwie rodziny poleceń:
        wyrównywanie do wspólnej osi i rozmieszczanie w równych odstępach.

    ??? tip "Podpowiedź 2"

        Wyrównaj koła w pionie względem siebie, rozmieść je równo, potem
        przesuń je razem na obudowę. Obudowę przesuń na spód (++end++).

    ??? tip "Podpowiedź 3"

        Zaznacz koła (++shift++ + kliknięcia), wyrównaj do jednej osi
        pionowej, rozmieść w równych odstępach pionowych. Zaznacz obudowę
        i ++end++. Potem zaznacz wszystko (++ctrl+a++) i zgrupuj (++ctrl+g++).

!!! note "Ćwiczenie 4. Przyciski — pole 4"

    *Na ocenę 5.* Ustaw wypełnienie i kontur trzech przycisków:

    1. **Przycisk 1:** zielone wypełnienie, ciemnozielony kontur grubości 6.
    2. **Przycisk 2:** jasne wypełnienie, pomarańczowy **przerywany** kontur
       grubości 4 z zaokrąglonymi zakończeniami.
    3. **Przycisk 3:** wypełnienie **gradientem** liniowym z góry na dół
       (od jasnego do ciemnego niebieskiego).
    4. Zrób zrzut ekranu trzech przycisków.

    ??? tip "Podpowiedź 1"

        Wszystko robisz w panelu wypełnienia i konturu: trzy karty —
        wypełnienie, kolor konturu, styl konturu.

    ??? tip "Podpowiedź 2"

        Grubość, przerywanie i zakończenia są na karcie stylu konturu.
        Gradient wybierasz na karcie wypełnienia (przycisk gradientu
        liniowego).

    ??? tip "Podpowiedź 3"

        Gradient liniowy ma domyślnie kierunek poziomy. Żeby szedł z góry
        na dół, zaznacz obiekt narzędziem gradientu i przeciągnij linię
        z góry w dół. Kolor końca zmieniasz, klikając jego uchwyt.

---

## Sprawdź się

<div class="quiz" markdown="0">
<script type="application/json">
[
  {
    "pytanie": "Powiększasz rysunek wektorowy 20 razy. Co się stanie z krawędziami?",
    "opcje": ["Zrobią się kwadratowe", "Zostaną ostre — program liczy rysunek od nowa", "Rozmyją się", "Zniknie kontur"],
    "poprawna": 1,
    "wyjasnienie": "Plik opisuje kształty, a nie piksele, więc przy każdej skali program rysuje je od nowa. Kwadraty i rozmycie to cecha rastra."
  },
  {
    "pytanie": "Do czego grafika wektorowa nadaje się najlepiej?",
    "opcje": ["Do zdjęć z wakacji", "Do logo, ikon i schematów", "Do skanów obrazów", "Do zdjęć rentgenowskich"],
    "poprawna": 1,
    "wyjasnienie": "Logo i ikony to proste kształty i kolory, które muszą dobrze wyglądać w każdej wielkości. Zdjęć nie da się wygodnie opisać kształtami."
  },
  {
    "pytanie": "Która jest wadą grafiki wektorowej?",
    "opcje": ["Nie skaluje się", "Trudno nią narysować zdjęcie z płynnymi przejściami barw", "Nie można zmienić koloru obiektu", "Nie da się jej wydrukować"],
    "poprawna": 1,
    "wyjasnienie": "Wektory świetnie skalują się i drukują, ale zdjęcie z milionami odcieni opisałyby tysiące obiektów."
  },
  {
    "pytanie": "Narysowałeś czerwone koło, a potem niebieski prostokąt w tym samym miejscu. Widzisz tylko prostokąt. Dlaczego?",
    "opcje": ["Koło zostało usunięte", "Prostokąt jest wyżej w kolejności i je zasłania", "Kolory się wymieszały", "Koło zamieniło się w prostokąt"],
    "poprawna": 1,
    "wyjasnienie": "Nowy obiekt trafia na wierzch. Koło jest pod spodem — zmień kolejność, a znów je zobaczysz."
  },
  {
    "pytanie": "Zaznaczasz grupę obiektów i przesuwasz ją. Co się dzieje?",
    "opcje": ["Przesuwa się tylko ostatni obiekt", "Wszystkie obiekty w grupie przesuwają się razem", "Grupa się rozpada", "Obiekty zlewają się w jeden"],
    "poprawna": 1,
    "wyjasnienie": "Grupa zachowuje się jak jeden obiekt, ale elementy dalej istnieją osobno — wejdziesz do grupy i zmienisz każdy z nich."
  },
  {
    "pytanie": "Wyłączasz wypełnienie obiektu, który ma gruby czarny kontur. Co zostaje?",
    "opcje": ["Nic", "Sam czarny obrys — wnętrze jest przezroczyste", "Obiekt zmienia kolor na biały", "Obiekt traci kontur"],
    "poprawna": 1,
    "wyjasnienie": "Wypełnienie i kontur to dwie niezależne właściwości. Wyłączasz jedną — druga zostaje."
  },
  {
    "pytanie": "Jak nazywa się najczęściej używany format grafiki wektorowej w przeglądarkach? Wpisz skrót.",
    "odpowiedz": ["SVG", "svg"],
    "wyjasnienie": "SVG to plik tekstowy opisujący obiekty — przeglądarka otwiera go bez dodatkowych programów."
  },
  {
    "pytanie": "Napis na rysunku chcesz powiększyć bez utraty ostrości. Jak go wstawić?",
    "opcje": ["Zrobić zrzut ekranu napisu i wkleić", "Narzędziem Tekst, jako obiekt tekstowy", "Narysować piksel po pikselu", "Nie da się"],
    "poprawna": 1,
    "wyjasnienie": "Obiekt tekstowy jest opisem liter, więc skaluje się ostro. Zrzut ekranu to raster."
  }
]
</script>
</div>

## Karta pracy

Wypełnij kartę na tej stronie, a potem pobierz gotowy dokument Worda i oddaj
go przez **Zadania domowe w dzienniku VULCAN**. Do zrzutów ekranu wystarczy
klawisz ++print-screen++ albo ++win+shift+s++.

<div class="kp-podsumowanie" data-karta="podstawy-grafiki-wektorowej"></div>

<span id="karta" class="kp-kotwica"></span>

???+ karta "Rozwiń kartę pracy"

    <div class="karta-pracy" data-karta="podstawy-grafiki-wektorowej"></div>

---

*Skróty klawiszowe podano według domyślnych ustawień Inkscape; w twojej
wersji programu nazwy poleceń i paneli mogą się różnić. Domek, sygnalizator
i przyciski w pliku do ćwiczeń to proste rysunki przygotowane na tę lekcję.*

Poprzedni temat: [Gromadzenie i przetwarzanie danych](gromadzenie-danych.md).
