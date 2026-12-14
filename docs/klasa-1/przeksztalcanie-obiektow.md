# Przekształcanie obiektów

!!! abstract "O tym temacie"

    **1 godzina lekcyjna** · Dział III. Grafika wektorowa
    · podstawa programowa **II.3.a**

    Kwiat ma kilkanaście płatków, mozaika — kilkaset kafelków. Rysować każdy
    z osobna nie ma sensu, a poprawianie ich po kolei jest jeszcze gorsze.
    Na tej lekcji uczysz się trzech sposobów, w których program robi to za
    ciebie: **klonów** (kopii, które podążają za oryginałem), **interpolacji**
    (kształtów pośrednich między dwoma rysunkami) i **deformacji obwiedni**
    (wyginania obiektu tak, jakby był z gumy).

    ??? abstract "Plan lekcji"

        | Minuty | Co robisz |
        | :---: | --- |
        | 5 | rozgrzewka |
        | 15 | klony i układ klonów (sekcje 1–2, ćwiczenia 1–2) |
        | 15 | interpolacja (sekcja 3, ćwiczenie 3) |
        | 10 | deformacja obwiedni (sekcja 4, ćwiczenie 4) |
        | 5 | zapis pliku i karta pracy |

    Ćwiczenie 1 to wymaganie na ocenę 3, ćwiczenie 2 — na ocenę 4,
    ćwiczenia 3 i 4 — na ocenę 5.

??? rozgrzewka "Na rozgrzewkę — 3 minuty, bez zaglądania"

    Odpowiedz w zeszycie, zanim zaczniesz nowy temat. Odpowiedzi rozwiń
    dopiero wtedy, gdy wszyscy skończą — nie liczą się do oceny.

    1. **Z poprzedniej lekcji.** Czym różni się węzeł ostry od gładkiego?
    2. **Sprzed kilku tygodni.** Czym tabela przestawna różni się od tabeli
       zbudowanej z przepisanych formuł, gdy zmienią się dane?
    3. **Z dawniejszych tematów.** Co to jest krok pomiaru i co znajdziesz
       między dwoma kolejnymi pomiarami?

    ??? success "Odpowiedzi"

        1. W węźle **ostrym** oba uchwyty są niezależne, więc krzywa może się
           załamać. W **gładkim** leżą na jednej prostej i krzywa płynie bez
           załamania.
        2. Tabela przestawna **odświeża się z danych**: zmieniasz dane
           i wszystko liczy się od nowa. Przepisane formuły trzeba poprawiać
           osobno. Dziś klon działa tak samo: zmieniasz oryginał, a kopie
           zmieniają się za nim.
        3. **Krok pomiaru** to odstęp między kolejnymi pomiarami (na przykład
           co 10 minut). Między dwoma pomiarami można policzyć wartości
           pośrednie — tak samo interpolacja w grafice tworzy kształty
           pośrednie między dwoma rysunkami.

!!! success "Kryteria sukcesu — sprawdź się na koniec tematu"

    Po tym temacie:

    1. Zrobię klon obiektu i wyjaśnię, czym różni się od zwykłej kopii (duplikatu).
    2. Zmienię jednym ruchem wygląd wszystkich klonów, zmieniając oryginał.
    3. Zbuduję układ klonów: siatkę kafelków z obrotem.
    4. Zrobię interpolację, czyli kształty pośrednie między dwoma obiektami.
    5. Odkształcę napis deformacją obwiedni, na przykład na łuk.

## 1. Klon a duplikat

**Duplikat** (++ctrl+d++) to zwykła kopia: od chwili powstania żyje własnym
życiem. Zmienisz kolor oryginału — kopia zostanie, jaka była.

**Klon** (++alt+d++) to **żywe odbicie oryginału**. Nie ma własnego kształtu,
tylko wskazuje oryginał i go pokazuje. Zmienisz oryginał — wszystkie klony
zmienią się razem z nim.

| | Duplikat | Klon |
| --- | --- | --- |
| Zmieniam kształt oryginału | kopia się **nie zmienia** | klon **się zmienia** |
| Zmieniam kolor oryginału | kopia się **nie zmienia** | klon **się zmienia** |
| Przesuwam, obracam, skaluję klon | tylko kopia | tylko klon (oryginał zostaje) |
| Rozmiar pliku SVG | każda kopia to pełny opis kształtu | klon to krótki odnośnik do oryginału |

Dzięki temu rysunek z setką klonów poprawisz **jedną zmianą**. W pliku SVG klon
to element `<use>` — odwołanie do oryginału po jego identyfikatorze.

Klon możesz przesuwać, obracać, skalować i odbijać — oryginał zostaje na
miejscu. Wygląd (kształt, kolor) zmieniasz w **oryginale**.

<!-- ZRZUT: oryginał, klon i duplikat płatka obok siebie, po zmianie koloru oryginału; klon ma nowy kolor, duplikat — stary. -->

!!! example "Przewiduj"

    Masz oryginał i dwie kopie: jedną zrobioną jako klon, drugą jako duplikat.
    Zmieniasz wypełnienie oryginału z żółtego na fioletowe. Jakie kolory będą
    mieć obie kopie?

    ??? success "Przewiduj, potem sprawdź wynik"

        **Klon będzie fioletowy**, bo pokazuje oryginał na bieżąco. **Duplikat
        zostanie żółty**, bo jest niezależną kopią z dnia, w którym go zrobiłeś.

---

## 2. Układ klonów

Siatkę z kafelków, wianek z listków, kwiat z płatków — to wszystko **układy
klonów**: jeden obiekt powtórzony wiele razy według reguły. Program ma do tego
osobne polecenie, które tworzy wiele klonów naraz. Podajesz:

- **liczbę wierszy i kolumn** (na przykład 6 × 6),
- **przesunięcie** — o ile oddalać kolejne klony,
- **obrót** — o ile obracać każdy kolejny klon (osobno dla wiersza i kolumny).

Oryginał stoi w pierwszej komórce układu. Zmiana wyglądu oryginału zmienia
**wszystkie** klony w układzie. Jeśli układ ci się nie podoba, usuń same
klony i wygeneruj go jeszcze raz z innymi liczbami — oryginał zostaje.

<!-- ZRZUT: okno ustawień kafelkowanych klonów (6 wierszy, 6 kolumn, obrót na kolumnę) obok gotowego układu na płótnie. -->

!!! example "Przewiduj"

    Układ 6 × 6 ma obrót 15° na każdą kolejną kolumnę. Pod jakim kątem będzie
    obrócony płatek w ostatniej, szóstej kolumnie? A w pierwszej?

    ??? success "Przewiduj, potem sprawdź wynik"

        W pierwszej kolumnie **0°** (to oryginał), w szóstej
        **5 × 15° = 75°**. Kąt rośnie z każdą kolumną o 15°, a pierwsza
        kolumna jest „zerową”.

---

## 3. Interpolacja

**Interpolacja** to tworzenie **kształtów pośrednich** między dwoma obiektami.
Wybierasz kształt początkowy (okrąg) i końcowy (gwiazdę), podajesz liczbę
**kroków**, a program rysuje kolejne etapy przemiany: pierwszy bardzo podobny
do okręgu, ostatni bardzo podobny do gwiazdy. Zmieniają się też kolory
i położenie.

Liczba kroków decyduje o wyglądzie:

| Mało kroków (na przykład 5) | Dużo kroków (na przykład 10 i więcej) |
| --- | --- |
| widać osobne kształty, jak stopklatki | kształty zlewają się w płynne przejście |
| rysunek lekki | więcej obiektów w pliku |

To dokładnie ta sama myśl, co **krok pomiaru**: między dwiema wartościami
policzonymi osobno program dopowiada wartości pośrednie.

Program zwykle wymaga, żeby oba obiekty były **ścieżkami**. Jeśli masz zwykły
kształt, najpierw zamień go w ścieżkę (**Obiekt w ścieżkę**, jak w poprzednim
temacie). Polecenie interpolacji znajdziesz w menu Rozszerzenia,
w grupie poleceń generujących obiekty ze ścieżek.

Interpolacja tworzy **zwykłe obiekty**, nie żywy efekt. Gdy zmienisz potem
oryginalny okrąg, pośrednie kształty już się nie zmienią — trzeba je wygenerować
od nowa.

<!-- ZRZUT: okno rozszerzenia interpolacji z ustawioną liczbą kroków oraz wynik: okrąg przechodzący w gwiazdę. -->

!!! example "Przewiduj"

    Interpolujesz między czerwonym kwadratem a niebieskim kołem w 3 krokach.
    Ile obiektów pośrednich powstanie (nie licząc kwadratu i koła) i jakiego koloru będzie środkowy?

    ??? success "Przewiduj, potem sprawdź wynik"

        **Trzy** obiekty pośrednie, rozłożone równo między kwadratem a kołem.
        Środkowy będzie mieszanką czerwieni i błękitu, czyli kolorem
        **fioletowym**, o kształcie w połowie drogi między kwadratem a kołem.

---

## 4. Deformacja obwiedni

Zwykłe skalowanie rozciąga obiekt w prostokącie. **Deformacja obwiedni**
pozwala wygiąć go tak, jakby leżał na gumowej siatce: przeciągasz **krawędź
obwiedni** (ramki wokół obiektu), a cały obiekt układa się w nowy kształt.

To efekt ścieżki, więc działa **na żywo**: gdy poprawisz obwiednię, obiekt
zmienia się od razu. Tak robi się napisy na łukach, wygięte flagi i fale.

Kroki:

1. Zamień napis w ścieżkę (efekt działa na ścieżkach, nie na tekście).
2. Zaznacz ścieżkę i dodaj efekt „Deformacja obwiedni” (okno efektów ścieżki).
3. Przeciągaj uchwyty na krawędziach obwiedni, aż napis ułoży się wzdłuż
   łuku.

Czym to się różni od tekstu na ścieżce z poprzedniego tematu? Tam napis dalej
jest tekstem: litery tylko się obracają i **same pozostają takie, jakie były**.
Tutaj litery są kształtami i **same się wyginają**: cieńsze lub grubsze, pochylone,
rozciągnięte.

<!-- ZRZUT: napis zamieniony w ścieżkę z nałożoną obwiednią; widoczne uchwyty krawędzi i napis wygięty w łuk. -->

!!! example "Przewiduj"

    Napis ma efekt obwiedni. Przeciągasz górną krawędź obwiedni w górę, a dolną
    zostawiasz. Co stanie się z napisem?

    ??? success "Przewiduj, potem sprawdź wynik"

        **Napis rozciągnie się ku górze**: dolna część liter zostaje na
        miejscu, górna idzie za krawędzią. Nie edytujesz przy tym pojedynczych
        liter — zmieniasz tylko obwiednię.

!!! warning "Najczęstsze błędy"

    | Objaw | Przyczyna | Co zrobić |
    | --- | --- | --- |
    | Po zmianie koloru oryginału kopia została stara | zrobiony został duplikat, nie klon | usuń kopię i zrób klon (++alt+d++) |
    | Klon nie chce zmienić koloru | kolor jest ustawiony w oryginale | zmień kolor oryginału |
    | Układ klonów nakłada się na siebie | przesunięcie mniejsze niż rozmiar obiektu | zwiększ przesunięcie albo zmniejsz oryginał |
    | Układ jest za duży albo za mały | zła liczba wierszy lub kolumn | usuń klony i wygeneruj układ jeszcze raz |
    | Interpolacja nic nie robi | obiekty nie są ścieżkami albo zaznaczono tylko jeden | zamień oba kształty w ścieżki i zaznacz oba |
    | Interpolacja wyszła tylko z jednego obiektu | zaznaczono więcej niż dwa obiekty | zaznacz dokładnie dwa |
    | Efekt obwiedni nie jest dostępny | zaznaczony jest tekst, nie ścieżka | zamień napis w ścieżkę |
    | Napis się „rozjechał” przy zmianie obwiedni | przeciągnięty został zły uchwyt | cofnij (++ctrl+z++) i przeciągaj po jednym uchwycie |
    | Po zamknięciu programu rysunek zniknął | nie zapisano pliku | zapisz jako SVG i sprawdź, że plik jest w folderze |

---

## Ćwiczenia

Pobierz plik: ma cztery pola, po jednym na każde ćwiczenie. Otwórz go w Inkscape.

Ćwiczenie 1 robi każdy — to wymaganie na ocenę 3. Ćwiczenie 2 jest na ocenę 4,
ćwiczenia 3 i 4 — na ocenę 5.

[:material-shape-plus: Pobierz plik (.svg)](../pliki/grafika-przeksztalcanie-1a.svg){ .md-button .md-button--primary download="grafika-przeksztalcanie-1a.svg" }

!!! note "Ćwiczenie 1. Płatek: klon i duplikat — pole 1"

    *Na ocenę 3.*

    1. Zrób z płatka **klon** i **duplikat**. Obie kopie ustaw obok oryginału.
    2. Zmień wypełnienie **oryginału** na inny kolor.
    3. Zobacz, która kopia się zmieniła, i uzupełnij tabelę na karcie.
    4. Zrób zrzut ekranu rysunku.

    ??? tip "Podpowiedź 1"

        Zaznacz płatek i użyj dwóch różnych poleceń z menu Edycja: jednego do
        klonowania, drugiego do duplikowania.

    ??? tip "Podpowiedź 2"

        Skrótami: klon to ++alt+d++, duplikat to ++ctrl+d++. Kopie od razu
        leżą na oryginale — przesuń je.

    ??? tip "Podpowiedź 3"

        Zmieniaj kolor **oryginału**: zaznacz go i zmień wypełnienie. Klon
        będzie miał ten sam kolor, duplikat zostanie taki, jaki był.

!!! note "Ćwiczenie 2. Układ klonów 6 × 6 — pole 2"

    *Na ocenę 4.*

    1. Zaznacz zielony płatek w polu 2 i otwórz okno tworzenia kafelkowanych klonów.
    2. Ustaw **6 wierszy i 6 kolumn**, kolejny klon obracaj o **15° na kolumnę**
       i dobierz przesunięcia, żeby płatki na siebie nie nachodziły.
    3. Utwórz układ. Zmień kolor **oryginału** i sprawdź, czy zmienia się
       cały układ.
    4. Zrób zrzut ekranu układu.

    ??? tip "Podpowiedź 1"

        Polecenie jest w menu Edycja, w grupie poleceń klonowania. Najpierw
        zaznacz oryginał — płatek w lewym górnym rogu.

    ??? tip "Podpowiedź 2"

        W oknie są zakładki: jedna na przesunięcie, jedna na obrót, jedna na kolor.
        Obrót ustawiasz w zakładce obrotu, w kolumnie „na kolumnę”.

    ??? tip "Podpowiedź 3"

        Płatek ma około 40 jednostek długości. Przesunięcie o około 40–70 jednostek
        w poziomie i około 50 w pionie rozmieszcza go luźno. Zmień liczby i naciśnij
        „Utwórz” jeszcze raz — stare klony usuń najpierw.

!!! note "Ćwiczenie 3. Interpolacja — pole 3"

    *Na ocenę 5.*

    1. Zaznacz **okrąg** i **gwiazdę** (oba naraz).
    2. Uruchom interpolację z **5 krokami** i obejrzyj wynik. Cofnij ją.
    3. Uruchom ją jeszcze raz z **10 krokami** i porównaj wynik.
    4. Odpowiedz na karcie, jak liczba kroków zmienia wygląd.
    5. Zrób zrzut ekranu wyniku.

    ??? tip "Podpowiedź 1"

        Interpolacja to polecenie z menu Rozszerzenia, z grupy poleceń generujących
        obiekty ze ścieżek.

    ??? tip "Podpowiedź 2"

        Zaznacz oba kształty kliknięciem z ++shift++. W oknie rozszerzenia wpisz
        liczbę kroków i zatwierdź.

    ??? tip "Podpowiedź 3"

        Jeśli nic się nie dzieje, sprawdź, czy oba obiekty są ścieżkami. Jeśli nie —
        zamień je poleceniem **Obiekt w ścieżkę** (++shift+ctrl+c++).

!!! note "Ćwiczenie 4. Napis na łuk — pole 4"

    *Na ocenę 5.*

    1. Zamień napis w ścieżkę.
    2. Dodaj do niej efekt **Deformacja obwiedni**.
    3. Przeciągaj uchwyty obwiedni, aż napis ułoży się w szarym łuku.
    4. Zrób zrzut ekranu i odpowiedz na karcie, czym to się różni od tekstu
       na ścieżce.

    ??? tip "Podpowiedź 1"

        Napis to tekst. Najpierw użyj polecenia **Obiekt w ścieżkę**, inaczej
        efekt nie będzie dostępny.

    ??? tip "Podpowiedź 2"

        Efekty ścieżki znajdziesz w menu Ścieżka. Zaznacz napis (już jako
        ścieżkę), dodaj efekt i poszukaj w nim obwiedni.

    ??? tip "Podpowiedź 3"

        Wygnij górną krawędź ku górze, dolną — też, ale mniej. Przeciągaj po
        jednym uchwycie i obserwuj, jak zmienia się napis.

---

## Sprawdź się

<div class="quiz" markdown="0">
<script type="application/json">
[
  {
    "pytanie": "Czym różni się klon od duplikatu?",
    "opcje": ["Niczym", "Klon podąża za oryginałem, duplikat jest niezależną kopią", "Duplikat podąża za oryginałem, klon jest niezależny", "Klon jest tylko w pliku PNG"],
    "poprawna": 1,
    "wyjasnienie": "Klon pokazuje oryginał na bieżąco, więc zmiana oryginału zmienia klon. Duplikat po utworzeniu żyje własnym życiem."
  },
  {
    "pytanie": "Zmieniasz kolor oryginału. Co dzieje się z jego klonem?",
    "opcje": ["Nic", "Klon zmienia kolor razem z oryginałem", "Klon znika", "Klon zmienia kolor na przeciwny"],
    "poprawna": 1,
    "wyjasnienie": "Klon to żywe odbicie oryginału, więc zmienia się razem z nim."
  },
  {
    "pytanie": "Jak zapisany jest klon w pliku SVG?",
    "opcje": ["Jako pełna kopia kształtu", "Jako odwołanie do oryginału (element use)", "Jako obraz PNG", "Jako tekst"],
    "poprawna": 1,
    "wyjasnienie": "Klon to krótki odnośnik do oryginału po jego identyfikatorze, dlatego plik z wieloma klonami jest mały."
  },
  {
    "pytanie": "Po co robi się układ klonów zamiast ręcznego kopiowania?",
    "opcje": ["Bo kopiować nie wolno", "Bo jedna zmiana oryginału poprawia cały układ", "Bo klony są kolorowe", "Bo układ zajmuje mało miejsca na ekranie"],
    "poprawna": 1,
    "wyjasnienie": "W układzie klonów wszystkie elementy wskazują na jeden oryginał, więc jedna zmiana poprawia je wszystkie."
  },
  {
    "pytanie": "Układ ma obrót 20° na kolumnę. Pod jakim kątem jest obrócony klon w czwartej kolumnie?",
    "opcje": ["20°", "60°", "80°", "0°"],
    "poprawna": 1,
    "wyjasnienie": "Pierwsza kolumna ma 0° (to oryginał), czwarta jest trzy kolumny dalej: 3 × 20° = 60°."
  },
  {
    "pytanie": "Co robi interpolacja?",
    "opcje": ["Zamienia tekst w ścieżkę", "Tworzy kształty pośrednie między dwoma obiektami", "Klonuje obiekt 36 razy", "Zmienia obraz w raster"],
    "poprawna": 1,
    "wyjasnienie": "Interpolacja rysuje kolejne etapy przemiany jednego kształtu w drugi, w podanej liczbie kroków."
  },
  {
    "pytanie": "Od czego zależy płynność przejścia w interpolacji?",
    "opcje": ["Od koloru tła", "Od liczby kroków", "Od grubości konturu", "Od nazwy pliku"],
    "poprawna": 1,
    "wyjasnienie": "Im więcej kroków, tym drobniejsze etapy i płynniejsze przejście. Przy kilku krokach widać osobne kształty."
  },
  {
    "pytanie": "Do czego służy deformacja obwiedni?",
    "opcje": ["Do zmiany koloru", "Do wyginania obiektu przez przeciąganie krawędzi obwiedni", "Do kopiowania obiektu", "Do zapisu pliku"],
    "poprawna": 1,
    "wyjasnienie": "Przeciągasz krawędzie obwiedni, a cały obiekt układa się w nowy kształt, na przykład napis w łuk."
  }
]
</script>
</div>

## Karta pracy

Wypełnij kartę na tej stronie, a potem pobierz gotowy dokument Worda i oddaj
go przez **Zadania domowe w dzienniku VULCAN**. Do zrzutów ekranu wystarczy
klawisz ++print-screen++ albo ++win+shift+s++.

<div class="kp-podsumowanie" data-karta="przeksztalcanie-obiektow"></div>

<span id="karta" class="kp-kotwica"></span>

???+ karta "Rozwiń kartę pracy"

    <div class="karta-pracy" data-karta="przeksztalcanie-obiektow"></div>

---

*Skróty klawiszowe i nazwy poleceń podano według domyślnych ustawień
Inkscape; w twojej wersji programu mogą się różnić. Płatki, okrąg, gwiazda
i napis w pliku do ćwiczeń to proste rysunki przygotowane na tę lekcję.*

Poprzedni temat: [Praca z krzywymi](praca-z-krzywymi.md).
