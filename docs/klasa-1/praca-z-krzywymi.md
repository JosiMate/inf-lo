# Praca z krzywymi

!!! abstract "O tym temacie"

    **2 godziny lekcyjne** · Dział III. Grafika wektorowa
    · podstawa programowa **II.3.a**

    Koło, prostokąt i gwiazdę zrobisz z gotowych kształtów. Liść, serce, literę
    albo falę — już nie. Do takich kształtów służy **krzywa Béziera**: kilka
    węzłów i uchwytów wystarczy, żeby opisać gładką linię o dowolnym kształcie.
    Na tych lekcjach rysujesz krzywe narzędziem **Pióro**, poprawiasz ich węzły,
    zamieniasz kształty w ścieżki, układasz napis na okręgu, a potem
    budujesz proste wzory: kwiat w trybie **Spiro**, girlandę z listków i ornament z fal.

    ??? abstract "Plan dwóch lekcji"

        | Lekcja | Sekcje | Ćwiczenia |
        | :---: | --- | --- |
        | 1 | 1–4: Pióro i krzywe Béziera, rodzaje węzłów, obiekt w ścieżkę, tekst na ścieżkę | 1–4 |
        | 2 | 5–7: tryb Spiro, deseń wzdłuż ścieżki, proste wzory z krzywych | 5–7 |

    Ćwiczenie 1 to wymaganie na ocenę 2, ćwiczenia 2 i 4 — na ocenę 3,
    ćwiczenie 3 — na ocenę 4, ćwiczenia 5–7 — na ocenę 5.

??? rozgrzewka "Na rozgrzewkę — 3 minuty, bez zaglądania"

    Odpowiedz w zeszycie, zanim zaczniesz nowy temat. Odpowiedzi rozwiń
    dopiero wtedy, gdy wszyscy skończą — nie liczą się do oceny.

    1. **Z poprzedniej lekcji.** Czym różni się wypełnienie obiektu od jego konturu?
    2. **Sprzed kilku tygodni.** Wykres funkcji rysujesz jako wykres punktowy
       „z gładkimi liniami”. Z czego arkusz rysuje taką gładką krzywą?
    3. **Z dawniejszych tematów.** Dlaczego liczby wylosowane funkcją
       `LOS.ZAKR` zmieniają się po naciśnięciu ++f9++?

    ??? success "Odpowiedzi"

        1. Wypełnienie to kolor (albo gradient) **wnętrza**, kontur to linia
           **dookoła** — ma osobny kolor, grubość i styl.
        2. Z **punktów** (par `x` i `y`) obliczonych w tabeli: arkusz łączy je
           linią, a wersja „gładka” wygładza połączenia. Dziś zrobisz to samo
           w grafice: krzywa przechodzi przez węzły i jest gładka.
        3. Funkcja losuje od nowa przy każdym przeliczeniu arkusza. Krzywe
           z dzisiejszej lekcji są odwrotnością losowości: każdy kształt jest
           opisany dokładnie przez położenie węzłów i uchwytów.

!!! success "Kryteria sukcesu — sprawdź się na koniec tematu"

    Po tym temacie:

    1. Narysuję krzywą narzędziem Pióro, obrysowując gotowy kształt (z pomocą nauczyciela, jeśli będzie trzeba).
    2. Wyjaśnię, czym jest krzywa Béziera, do czego służą jej węzły i uchwyty i kiedy się ją stosuje.
    3. Wstawię napis na ścieżkę, na przykład na okrąg.
    4. Rozpoznam rodzaje węzłów (ostry, gładki, symetryczny), zmienię ich typ i wygładzę ścieżkę.
    5. Zamienię kształt w ścieżkę i powiem, co się przy tym zmienia.
    6. Narysuję proste wzory z krzywych Béziera: falę i ornament.
    7. Nałożę na ścieżkę tryb Spiro i wstawię deseń wzdłuż ścieżki.

## 1. Pióro, węzły i uchwyty

**Ścieżka** to linia złożona z **węzłów** połączonych **odcinkami**. Odcinek
może być prosty albo zakrzywiony. Zakrzywiony odcinek między dwoma węzłami to
**krzywa Béziera**. Kształt łuku ustalają **uchwyty** — krótkie odcinki
wychodzące z węzła:

- **kierunek** uchwytu mówi, w którą stronę krzywa wychodzi z węzła,
- **długość** uchwytu mówi, jak daleko krzywa „ciągnie” w tę stronę: długi
  uchwyt daje łuk bardziej wypukły, krótki — ciaśniejszy.

Uchwyty to nie część rysunku, tylko narzędzie do jego poprawiania. W pliku
SVG zapisane są razem z węzłami jako liczby, więc krzywa skaluje się ostro
jak każda inna grafika wektorowa.

Krzywymi Béziera opisuje się **litery w czcionkach, logo, ikony i ścieżki
w plikach SVG**. Stosuje się je wszędzie tam, gdzie kształt jest gładki,
a nie da się go złożyć z prostokątów i okręgów: liść, serce, fala, sylwetka,
litera. Im mniej węzłów, tym gładsza krzywa i mniejszy plik.

Narzędzie **Pióro** (++b++) działa tak:

| Co robisz | Co powstaje |
| --- | --- |
| **Klikasz** | węzeł bez uchwytów, odcinek do niego jest prosty |
| **Klikasz i przeciągasz** | węzeł z uchwytami, odcinek jest zakrzywiony |
| **Klikasz pierwszy węzeł** | ścieżka się zamyka |
| **Enter** | kończysz ścieżkę bez zamykania |

Poprawiasz ją narzędziem **Węzły** (++n++): zaznaczasz węzeł i przeciągasz
go albo jego uchwyty.

<!-- ZRZUT: narzędzie Pióro, narysowany liść z zaznaczonym węzłem; widoczne uchwyty węzła i pasek ustawień narzędzia. -->

!!! example "Przewiduj"

    Pierwszy raz w życiu narzędziem Pióro **tylko klikasz** w czterech
    miejscach, bez przeciągania, i zamykasz ścieżkę. Jaki kształt dostaniesz?

    ??? success "Przewiduj, potem sprawdź wynik"

        **Czworokąt z prostymi bokami.** Węzły bez uchwytów łączą się odcinkami
        prostymi. Żeby bok się wygiął, trzeba przy węźle przeciągnąć myszą
        albo później wyciągnąć uchwyty narzędziem Węzły.

---

## 2. Rodzaje węzłów i wygładzanie

Węzeł decyduje, jak krzywa **przechodzi** przez dane miejsce. Są cztery
najważniejsze rodzaje:

| Rodzaj | Uchwyty | Wygląd w węźle | Do czego |
| --- | --- | --- | --- |
| **Ostry** | dwa niezależne, każdy w swoją stronę | załamanie, narożnik | czubek liścia, róg, koniec strzałki |
| **Gładki** | leżą na jednej prostej, mogą mieć różną długość | płynny przebieg, bez załamania | większość krzywych |
| **Symetryczny** | na jednej prostej i **równej długości** | płynny przebieg, łuk równy po obu stronach | regularna fala, zaokrąglenie |
| **Automatyczny** | program sam dobiera uchwyty | płynny przebieg bez ręcznych poprawek | szybkie wygładzenie łamanej |

Typ zmieniasz na pasku narzędzia Węzły albo skrótami: ++shift+c++ (ostry),
++shift+s++ (gładki), ++shift+y++ (symetryczny), ++shift+a++ (automatyczny).

**Wygładzanie** to zamiana ostrych załamań w płynną linię. Zaznaczasz węzły
łamanej i ustawiasz je jako gładkie albo automatyczne; kontrolujesz
też liczbę węzłów: im mniej ich masz, tym gładsza krzywa.

<!-- ZRZUT: narzędzie Węzły, zaznaczony jeden węzeł gładki z dwoma uchwytami; pasek narzędzi z przyciskami typów węzłów. -->

!!! example "Przewiduj"

    Węzeł jest **gładki**. Przeciągasz jego uchwyt w górę. Co robi uchwyt po
    drugiej stronie tego węzła? A co, gdyby węzeł był **ostry**?

    ??? success "Przewiduj, potem sprawdź wynik"

        W węźle **gładkim** drugi uchwyt się obraca: oba zawsze leżą na jednej
        prostej, więc krzywa nie ma załamania (długość drugiego uchwytu
        zostaje). W węźle **ostrym** drugi uchwyt się **nie rusza** — każdy
        uchwyt działa osobno, więc załamanie zostaje.

---

## 3. Obiekt w ścieżkę

Koło, prostokąt czy gwiazda to **kształty**: program zna ich parametry
(promień, szerokość, liczbę wierzchołków) i pozwala je zmieniać. Węzłów
i uchwytów nie zobaczysz. Polecenie **Obiekt w ścieżkę** (++shift+ctrl+c++)
zamienia kształt na zwykłą ścieżkę. Dopiero wtedy narzędziem Węzły możesz
zmienić jego kontur: przesunąć węzeł, wyciągnąć uchwyt, dodać następny węzeł.

Dostajesz coś i coś tracisz:

- **zyskujesz** swobodę — kształt możesz zniekształcić w dowolny sposób,
- **tracisz** wygodne parametry — po zamianie koła nie zmienisz już promienia
  jedną liczbą.

Tak samo zamieniasz w ścieżkę napis: litery stają się kształtami. Napis
przestaje być wtedy tekstem, którego treść możesz poprawić, więc zrób to
na samym końcu pracy.

!!! example "Przewiduj"

    Zamieniasz koło w ścieżkę i przełączasz się na narzędzie Węzły. Ile
    węzłów zobaczysz i jakiego będą rodzaju?

    ??? success "Przewiduj, potem sprawdź wynik"

        **Cztery węzły gładkie**: na górze, na dole, z lewej i z prawej.
        Każdy ma uchwyty dopasowane tak, żeby cztery łuki składały się na
        koło. Zaznacz je i sprawdź sam.

---

## 4. Tekst na ścieżkę

Napis nie musi biec po prostej. Zaznaczasz **tekst** i **ścieżkę** (oba
obiekty naraz, ++shift++ + kliknięcia) i wybierasz polecenie **Umieść na
ścieżce** z menu Tekst. Napis układa się wzdłuż linii: litery obracają się
tak, żeby stały „pionowo” względem ścieżki. Tekst dalej jest tekstem, więc
nadal możesz go poprawić.

To sposób na odznaki, pieczątki, etykiety na łukach i znaki. Ścieżką może
być okrąg, fala, dowolna krzywa narysowana Piórem. Po przypięciu napisu
ścieżkę możesz ukryć, wyłączając jej kontur.

<!-- ZRZUT: napis ułożony na okręgu; zaznaczony tekst, pod spodem widoczna ścieżka okręgu. -->

!!! example "Przewiduj"

    Napis jest ułożony na górze okręgu. Przeciągasz ścieżkę-okrąg w prawo.
    Co się stanie z napisem?

    ??? success "Przewiduj, potem sprawdź wynik"

        **Napis jedzie razem ze ścieżką.** Jest do niej przypięty, więc każda
        zmiana kształtu ścieżki zmienia też jego układ. Dlatego napis na
        łuku możesz pochylić albo zagiąć, zmieniając tylko ścieżkę.

---

## 5. Tryb Spiro

Zwykłe Pióro wymaga uchwytów. W trybie **Spiro** ich nie ma: klikasz tylko
**punkty**, a program prowadzi przez nie gładką krzywą bez żadnych załamań.
To najszybszy sposób na kwiat, fale, chmury, kontury roślin. Tryb Spiro
wybierasz na pasku ustawień narzędzia Pióro, obok trybu zwykłej krzywej
Béziera.

Co zyskujesz: gładką krzywą bez poprawiania uchwytów. Co tracisz:
kontrolę nad każdym łukiem — dopasowanie przesuwaniem węzłów zostaje.
Spiro działa podobnie jak wygładzona linia na wykresie punktowym:
program dopasowuje płynną krzywą do punktów, które podajesz.

<!-- ZRZUT: pasek ustawień narzędzia Pióro z zaznaczonym trybem Spiro; obok rozpoczęta krzywa z kilkoma węzłami. -->

!!! example "Przewiduj"

    Punkty leżą na przemian daleko i blisko środka, po osiem wokół środka.
    Klikasz je po kolei w trybie Spiro i zamykasz krzywą. Jak będzie
    wyglądał kształt?

    ??? success "Przewiduj, potem sprawdź wynik"

        **Gwiazda o czterech płatkach z zaokrąglonymi ramionami**: cztery
        punkty dalekie to końce płatków, cztery bliskie to „zatoki” między
        nimi. Ten sam układ w zwykłym trybie z klikaniem dałby ostre załamania.

---

## 6. Deseń wzdłuż ścieżki

Girlandę z listków można zrobić, kopiując jeden listek dziesięć razy.
Szybciej: narysuj **jeden listek** (to będzie **wzór**) i **ścieżkę**
(girlandę). Efekt ścieżki **Wzór wzdłuż ścieżki** ułoży listki wzdłuż
ścieżki: rozciągnie je, obróci i dopasuje do jej zakrętów.

Kroki, gdy robisz to pierwszy raz:

1. Narysuj wzór (listek) i ścieżkę.
2. Skopiuj wzór (++ctrl+c++).
3. Zaznacz ścieżkę i dodaj do niej efekt „Wzór wzdłuż ścieżki” w oknie
   efektów ścieżki.
4. W efekcie wklej skopiowany wzór. Listki układają się wzdłuż ścieżki.
5. Wzór, który skopiowałeś, usuń albo odsuń — kopia jest już w efekcie.

Efekt jest „żywy”: gdy przesuniesz węzeł ścieżki, deseń podąża za nią.
Dzięki temu girlandę poprawisz jedną zmianą na ścieżce, a nie dziesięcioma
listkami.

<!-- ZRZUT: ścieżka z nałożonym deseniem; okno efektów ścieżki z efektem „Wzór wzdłuż ścieżki”. -->

!!! example "Przewiduj"

    Girlanda z listków leży na ścieżce z efektem. Przesuwasz jeden węzeł
    ścieżki w górę. Co się stanie z listkami?

    ??? success "Przewiduj, potem sprawdź wynik"

        **Listki ułożą się wzdłuż nowego kształtu ścieżki**: efekt jest
        przeliczany po każdej zmianie. Wzór zachowuje swój kształt, a ścieżka
        tylko prowadzi go po łuku.

---

## 7. Proste wzory z krzywych

Z jednego ładnego łuku zbudujesz cały wzór. Zasada: **narysuj jedną część,
powiel ją, połącz**.

1. Narysuj **okres** fali: trzy węzły, dwa łuki. Węzły na osi ustaw jako
   **gładkie** (albo symetryczne), żeby łuki łączyły się bez załamania.
2. Zrób **duplikat** (++ctrl+d++), przesuń go o szerokość okresu i połącz
   końce. Powtarzaj, aż fala będzie miała tyle okresów, ile chcesz.
3. Zrób drugą falę w **przeciwfazie** (odbij pierwszą w pionie względem osi).
   Obie fale tworzą łańcuch, a w miejscach przecięć wstaw kółka.

Tak powstają ornamenty, bordiury na dyplomach, wzory na tapetach i tkaninach.
Im mniej węzłów, tym gładszy wzór.

!!! warning "Najczęstsze błędy"

    | Objaw | Przyczyna | Co zrobić |
    | --- | --- | --- |
    | Zamiast łuku powstaje prosty odcinek | węzeł tylko kliknięty, bez przeciągnięcia | przeciągnij przy węźle albo wyciągnij uchwyty narzędziem Węzły |
    | Krzywa ma ostre załamanie w środku łuku | węzeł jest ostry | ustaw go jako gładki albo symetryczny |
    | Po przesunięciu uchwytu kształt zachowuje się dziwnie | zaznaczony jest zły węzeł albo uchwyt | zaznacz jeden węzeł i przeciągaj jego uchwyt |
    | Koło po zamianie w ścieżkę nie ma już promienia do zmiany | kształt przestał być kształtem | cofnij zamianę albo zmieniaj węzły i uchwyty |
    | Napis nie układa się na okręgu | zaznaczony jest tylko tekst albo tylko ścieżka | zaznacz oba obiekty naraz (++shift++ + kliknięcie) |
    | Napis „wychodzi” poza łuk | napis dłuższy niż ścieżka albo zły punkt początku | skróć napis, zmniejsz pismo albo przesuń początek napisu |
    | Efekt deseniu nic nie robi | wzór nie został wklejony w efekt | skopiuj wzór i wklej go w ustawieniach efektu |
    | Krzywa w trybie Spiro nie robi załamania w narożniku | Spiro zawsze wygładza | do narożników użyj zwykłego trybu Pióra |
    | Po zamknięciu programu rysunek zniknął | nie zapisano pliku | zapisz jako SVG i sprawdź, że plik jest w folderze |

---

## Ćwiczenia

Pobierz dwa pliki. **Plik 1** ma cztery pola (ćwiczenia 1–4) i jest na
pierwszą lekcję, **plik 2** ma trzy pola (ćwiczenia 5–7) i jest na drugą.
Otwórz plik w Inkscape.

Ćwiczenia 1, 2 i 4 robi każdy — to wymagania na oceny 2–3. Ćwiczenie 3 jest
na ocenę 4, ćwiczenia 5–7 — na ocenę 5.

[:material-vector-bezier: Plik 1: krzywe (.svg)](../pliki/grafika-krzywe-1a.svg){ .md-button .md-button--primary download="grafika-krzywe-1a.svg" }
[:material-vector-curve: Plik 2: wzory (.svg)](../pliki/grafika-wzory-1a.svg){ .md-button .md-button--primary download="grafika-wzory-1a.svg" }

!!! note "Ćwiczenie 1. Obrys liścia — plik 1, pole 1"

    1. Wybierz narzędzie Pióro i obrysuj szary liść, klikając numerowane
       punkty po kolei, od 1 do 4.
    2. Punkty 1 i 3 to czubek i nasada liścia (**kliknij**). W punktach
       2 i 4 liść jest gładki (**kliknij i przeciągnij** wzdłuż konturu).
    3. Zamknij ścieżkę, klikając punkt 1.
    4. Zrób zrzut ekranu rysunku.

    Jeśli coś nie wychodzi, poproś nauczyciela o pomoc — to wymaganie na
    ocenę 2 właśnie na to pozwala.

    ??? tip "Podpowiedź 1"

        Zacznij od kliknięcia w punkt 1. Do punktów 2 i 4 klikasz tak samo,
        ale przeciągasz, zanim puścisz przycisk myszy.

    ??? tip "Podpowiedź 2"

        Przeciągaj w kierunku, w którym ma biec krzywa: w punkcie 2 w dół,
        w punkcie 4 w górę, mniej więcej wzdłuż szarego obrysu.

    ??? tip "Podpowiedź 3"

        Jeśli łuk wyszedł krzywo, przełącz się na narzędzie Węzły (++n++),
        zaznacz węzeł i popraw jego uchwyty. Nie musisz zaczynać od nowa.

!!! note "Ćwiczenie 2. Serce — plik 1, pole 2"

    *Na ocenę 3.* Czerwona ścieżka w polu 2 ma same proste odcinki.

    1. Narzędziem Węzły zamień jej odcinki na krzywe i dopasuj je do szarego
       kształtu serca.
    2. Węzeł na dole serca i węzeł w zagłębieniu u góry zostaw **ostre**,
       pozostałe ustaw jako gładkie.
    3. Odpowiedz na karcie: po co są uchwyty i kiedy stosuje się krzywe Béziera.

    ??? tip "Podpowiedź 1"

        Zacznij od jednego boku: zaznacz węzły i wyciągnij z nich uchwyty,
        a dopiero potem przesuwaj ich końce.

    ??? tip "Podpowiedź 2"

        Wystarczy dopasować kilka uchwytów, nie ruszaj samych węzłów — leżą
        już w dobrych miejscach. Na pasku narzędzia Węzły są przyciski
        zamieniające odcinki na krzywe i zmieniające rodzaj węzła.

    ??? tip "Podpowiedź 3"

        Dla każdego węzła na bokach serca przeciągnij jeden uchwyt wzdłuż
        szarego konturu. Jeśli węzeł jest gładki, drugi uchwyt ustawi się
        sam po przeciwnej stronie.

!!! note "Ćwiczenie 3. Węzły i ścieżki — plik 1, pole 3"

    *Na ocenę 4.*

    1. Zamień **koło** w ścieżkę. Narzędziem Węzły policz węzły i sprawdź,
       jakiego są rodzaju.
    2. Zaznacz **zygzak** i zamień jego węzły na gładkie albo automatyczne,
       żeby powstała fala.
    3. Wypełnij w karcie tabelę rodzajów węzłów: ostry, gładki, symetryczny.

    ??? tip "Podpowiedź 1"

        Do zamiany koła na ścieżkę jest osobne polecenie w menu Ścieżka.
        Dopiero po nim zobaczysz węzły.

    ??? tip "Podpowiedź 2"

        Zaznacz wszystkie węzły zygzaka (++ctrl+a++ w narzędziu Węzły) i ustaw
        ich rodzaj na pasku narzędzia albo skrótem.

    ??? tip "Podpowiedź 3"

        Koło → ++shift+ctrl+c++. Zygzak → narzędzie Węzły (++n++), ++ctrl+a++,
        potem ++shift+a++ (automatyczne) albo ++shift+s++ (gładkie).

!!! note "Ćwiczenie 4. Odznaka — plik 1, pole 4"

    *Na ocenę 3.* Odznaka ma napis „1A” w środku i ciemny pierścień.

    1. Zaznacz napis „KLUB INFORMATYKI · KLASA 1A” i przerywany okrąg w polu.
    2. Umieść napis na ścieżce.
    3. Wyłącz kontur okręgu pomocniczego i sprawdź, czy napis mieści się
       na pierścieniu. Jeśli nie, zmień wielkość pisma.
    4. Zrób zrzut ekranu odznaki.

    ??? tip "Podpowiedź 1"

        Zaznacz oba obiekty naraz: kliknij napis, przytrzymaj ++shift++ i kliknij
        przerywany okrąg.

    ??? tip "Podpowiedź 2"

        Polecenie jest w menu Tekst. Napis ułoży się wzdłuż okręgu.

    ??? tip "Podpowiedź 3"

        Jeśli napis jest za długi i nie mieści się na okręgu, zmniejsz
        wielkość pisma narzędziem Tekst. Do zmiany położenia napisu na
        okręgu służy uchwyt początku napisu.

!!! note "Ćwiczenie 5. Kwiat w trybie Spiro — plik 2, pole 1"

    *Na ocenę 5.*

    1. Wybierz narzędzie Pióro i ustaw tryb **Spiro**.
    2. Kliknij punkty 1–8 po kolei, a na końcu zamknij krzywą.
    3. Porównaj z wynikiem zwykłego trybu: narysuj te same punkty
       zwykłym Piórem, klikając bez przeciągania.
    4. Zrób zrzut ekranu kwiatu.

    ??? tip "Podpowiedź 1"

        Tryb wybierasz na pasku ustawień narzędzia Pióro: są tam przyciski
        trybów, jeden z nich to Spiro.

    ??? tip "Podpowiedź 2"

        W trybie Spiro nie przeciągasz — tylko klikasz. Krzywa sama się wygładza.

    ??? tip "Podpowiedź 3"

        Kliknij punkt 1, 2, … 8, a na końcu kliknij punkt 1 jeszcze raz, żeby
        zamknąć ścieżkę.

!!! note "Ćwiczenie 6. Girlanda z listków — plik 2, pole 2"

    *Na ocenę 5.*

    1. Skopiuj listek i dodaj do brązowej ścieżki efekt „Wzór wzdłuż ścieżki”.
    2. Wklej listek jako wzór. Listki mają ułożyć się wzdłuż girlandy.
    3. Przesuń jeden węzeł ścieżki i zobacz, co się dzieje z deseniem.
    4. Zrób zrzut ekranu girlandy.

    ??? tip "Podpowiedź 1"

        Efekty ścieżki znajdziesz w menu Ścieżka. Najpierw zaznacz
        **ścieżkę**, nie listek.

    ??? tip "Podpowiedź 2"

        Skopiuj listek (++ctrl+c++), zaznacz brązową ścieżkę, dodaj efekt
        i skorzystaj z przycisku wklejania wzoru w ustawieniach efektu.

    ??? tip "Podpowiedź 3"

        Gdy listki są rozciągnięte, popraw ustawienia efektu (rozmiar wzoru,
        odstępy). Pojedynczy listek możesz też zmniejszyć przed skopiowaniem.

!!! note "Ćwiczenie 7. Ornament z fal — plik 2, pole 3"

    *Na ocenę 5.* W polu 3 jest jeden okres fali.

    1. Zrób **cztery okresy** fali: powiel dany okres duplikatem i połącz końce.
    2. Dorysuj **drugą falę w przeciwfazie** (odbij pierwszą w pionie względem
       przerywanej osi).
    3. W miejscach, w których fale się przecinają, wstaw kółka.
    4. Odpowiedz na karcie, ile węzłów ma jeden okres i jakiego są rodzaju.

    ??? tip "Podpowiedź 1"

        Powielaj po jednym okresie i przesuwaj go o jego szerokość: w polu
        okres ma 240 jednostek szerokości.

    ??? tip "Podpowiedź 2"

        Jedna fala ma być jedną ścieżką: połącz końce sąsiednich okresów.
        Węzły na osi mają być gładkie, żeby w połączeniu nie było załamania.

    ??? tip "Podpowiedź 3"

        Zrób duplikat całej fali (++ctrl+d++), odbij go w pionie
        i ustaw tak, żeby oś przecinała obie fale w tych samych miejscach.
        Kółka wstaw w miejscach przecięć.

---

## Sprawdź się

<div class="quiz" markdown="0">
<script type="application/json">
[
  {
    "pytanie": "Co ustalają uchwyty węzła?",
    "opcje": ["Kolor krzywej", "Kierunek i zakrzywienie odcinka wychodzącego z węzła", "Liczbę węzłów w ścieżce", "Grubość konturu"],
    "poprawna": 1,
    "wyjasnienie": "Uchwyt mówi, w którą stronę krzywa wychodzi z węzła i jak mocno się wygina. Kolor i grubość to wypełnienie i kontur."
  },
  {
    "pytanie": "Klikasz Piórem w czterech miejscach, bez przeciągania. Co powstaje?",
    "opcje": ["Gładka krzywa", "Łamana z prostymi odcinkami", "Okrąg", "Nic"],
    "poprawna": 1,
    "wyjasnienie": "Węzły bez uchwytów łączą się odcinkami prostymi. Krzywa pojawia się dopiero po przeciągnięciu przy węźle."
  },
  {
    "pytanie": "Do czego najlepiej nadają się krzywe Béziera?",
    "opcje": ["Do zdjęć", "Do gładkich kształtów, takich jak litery, logo, liście, fale", "Do tabel", "Do zaznaczania tekstu"],
    "poprawna": 1,
    "wyjasnienie": "Krzywymi opisuje się kształty, których nie da się złożyć z prostokątów i okręgów: litery w czcionkach, logo, ikony."
  },
  {
    "pytanie": "Który węzeł zastosujesz w czubku liścia, gdzie krzywa ma ostre załamanie?",
    "opcje": ["Gładki", "Symetryczny", "Ostry", "Żaden — czubka nie da się narysować"],
    "poprawna": 2,
    "wyjasnienie": "W węźle ostrym oba uchwyty są niezależne, więc krzywa może się załamać. W gładkim i symetrycznym leżą na jednej prostej."
  },
  {
    "pytanie": "Przeciągasz uchwyt gładkiego węzła. Co robi uchwyt po drugiej stronie?",
    "opcje": ["Nic", "Obraca się, żeby leżeć na jednej prostej z pierwszym", "Znika", "Kopiuje ruch pierwszego w tę samą stronę"],
    "poprawna": 1,
    "wyjasnienie": "W gładkim węźle oba uchwyty leżą na jednej prostej, więc krzywa nie ma załamania. W ostrym drugi uchwyt zostałby w miejscu."
  },
  {
    "pytanie": "Co tracisz, zamieniając koło w ścieżkę?",
    "opcje": ["Kolor", "Możliwość zmiany promienia jedną liczbą — dostajesz za to węzły i uchwyty", "Wypełnienie", "Nic"],
    "poprawna": 1,
    "wyjasnienie": "Kształt ma parametry (promień), a ścieżka — węzły i uchwyty. Zyskujesz swobodę zmiany konturu, tracisz wygodne parametry."
  },
  {
    "pytanie": "Co zaznaczasz, żeby ułożyć napis na okręgu?",
    "opcje": ["Tylko tekst", "Tylko okrąg", "Tekst i ścieżkę (okrąg) naraz", "Całe płótno"],
    "poprawna": 2,
    "wyjasnienie": "Polecenie potrzebuje obu obiektów: tekstu i ścieżki, po której ma biec. Zaznaczysz je kliknięciami z klawiszem Shift."
  },
  {
    "pytanie": "Czym różni się tryb Spiro od zwykłego Pióra?",
    "opcje": ["Spiro rysuje tylko proste linie", "W trybie Spiro klikasz tylko punkty, a program sam prowadzi przez nie gładką krzywą", "Spiro służy tylko do tekstu", "Niczym"],
    "poprawna": 1,
    "wyjasnienie": "W trybie Spiro nie ma uchwytów do ręcznej korekty: program sam wygładza krzywą. Do ostrych narożników lepsze jest zwykłe Pióro."
  }
]
</script>
</div>

## Karta pracy

Wypełnij kartę na tej stronie, a potem pobierz gotowy dokument Worda i oddaj
go przez **Zadania domowe w dzienniku VULCAN**. Do zrzutów ekranu wystarczy
klawisz ++print-screen++ albo ++win+shift+s++.

<div class="kp-podsumowanie" data-karta="praca-z-krzywymi"></div>

<span id="karta" class="kp-kotwica"></span>

???+ karta "Rozwiń kartę pracy"

    <div class="karta-pracy" data-karta="praca-z-krzywymi"></div>

---

*Skróty klawiszowe i nazwy poleceń podano według domyślnych ustawień
Inkscape; w twojej wersji programu mogą się różnić. Liść, serce, odznaka
i ornament w plikach do ćwiczeń to proste rysunki przygotowane na te lekcje.*

Poprzedni temat: [Podstawy edycji grafiki wektorowej](podstawy-grafiki-wektorowej.md).
