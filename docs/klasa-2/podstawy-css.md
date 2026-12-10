# Podstawy pracy z CSS-em

!!! abstract "O tym temacie"

    **2 godziny lekcyjne** · Dział III. Tworzenie stron internetowych
    · podstawa programowa **I.1, II.2, II.3.f**

    Twoja strona ma już strukturę w HTML-u, ale wygląda jak dokument
    z lat 90. Za wygląd odpowiadają **kaskadowe arkusze stylów (CSS)**.
    Nauczysz się czytać i pisać reguły, wybierać elementy selektorami,
    przewidywać, która reguła wygra, i ostylujesz nagłówek, menu, stopkę
    oraz ramkę „ciekawostka” według palety z projektu. Na końcu sprawdzisz
    arkusz walidatorem CSS.

    **Lekcja 1:** sekcje 1–3 i ćwiczenia 1–2 (reguły i selektory).
    **Lekcja 2:** sekcje 4–7 i ćwiczenia 3–6, walidacja i karta pracy.

??? rozgrzewka "Na rozgrzewkę — 3 minuty, bez zaglądania"

    Odpowiedz w zeszycie, zanim zaczniesz nowy temat. Odpowiedzi rozwiń
    dopiero wtedy, gdy wszyscy skończą — nie liczą się do oceny.

    1. **Z poprzedniej lekcji.** Do czego służy atrybut `alt` w elemencie `img`?
    2. **Sprzed kilku tygodni.** Co wypisze `"color: red".split(":")`?
    3. **Z dawniejszych tematów.** Czym różni się parametr funkcji od wartości, którą funkcja zwraca?

    ??? success "Odpowiedzi"

        1. Opisuje obraz słowami — dla czytnika ekranu i na wypadek, gdy obraz się nie wczyta.
        2. `['color', ' red']` — napis rozcięty na dwie części w miejscu dwukropka
           (druga część zaczyna się od spacji). Reguła CSS to też para
           „nazwa: wartość”, jak klucz i wartość w słowniku.
        3. Parametr to „wejście”, które funkcja dostaje (nazwa w nawiasie przy definicji);
           wartość zwracana to wynik, który oddaje przez `return`. W CSS:
           selektor wybiera, **właściwość** mówi, co zmienić, a **wartość** — jak.

!!! success "Kryteria sukcesu — sprawdź się na koniec lekcji"

    Po tych dwóch lekcjach:

    1. Wyjaśnię, czym jest CSS, i podłączę arkusz `style.css` do strony.
    2. Odczytam regułę CSS i powiem, który element wybiera, jaką właściwość zmienia i na jaką wartość (z podpowiedziami).
    3. Sprawdzę arkusz walidatorem CSS i poprawię błędy.
    4. Przewidzę, która reguła wygra, gdy do elementu pasuje kilka reguł (kaskada i specyficzność), i uzasadnię odpowiedź.
    5. Zaprojektuję nagłówek, menu poziome i stopkę zgodnie z paletą z mojego projektu.
    6. Zrobię ramkę „ciekawostka” jako klasę, której użyję w wielu miejscach strony.

!!! tip "Jak pracować na tej lekcji"

    W okienkach z podglądem zmieniasz kod HTML i CSS, a strona obok odświeża się
    sama. Przycisk **✓ Sprawdź** pokazuje, czy kod ma wymagane elementy. Zmiany
    w okienkach **nie są zapamiętywane** — kod, który ma zostać, zapisz w prawdziwych
    plikach. Możesz pracować na stronie z poprzedniej lekcji albo zacząć od gotowego
    zestawu (strona z treścią, dwie podstrony i arkusz z miejscami `TODO`):

    [:material-download: Pliki startowe do CSS (.zip)](../pliki/strona-css-start-2loa.zip){ .md-button .md-button--primary download="strona-css-start-2loa.zip" }

    Rozpakuj je do własnego folderu. Pliki edytuj w edytorze tekstu, a otwieraj
    w przeglądarce — po każdej zmianie w `style.css` zapisz plik i odśwież stronę
    (++f5++). **Zanim odsłonisz odpowiedź**, przewiduj.

## 1. Po co CSS

HTML mówi, **czym** jest element (nagłówkiem, menu, listą). CSS mówi, **jak ma
wyglądać**: kolor, czcionka, odstępy, układ. Dzięki temu treść i wygląd są
rozdzielone: zmieniasz jeden plik `style.css` i wygląd zmienia się na wszystkich
podstronach naraz.

Arkusz podłączasz do strony elementem `link` w `head` — w każdym pliku HTML:

```html
<link rel="stylesheet" href="style.css">
```

`href` to ścieżka do pliku, tak samo jak w odnośnikach. W zestawie startowym ten
wiersz już jest. Jeśli arkusz „nie działa”, najpierw sprawdź właśnie `href`.

Te same elementy, ten sam HTML — inny wygląd. Zmień kolor i czcionkę w okienku:

<div class="html-podglad" markdown="0" data-wysokosc="200">
<textarea hidden data-jezyk="html">
<h1>Zamek w Szczucinie</h1>
<p>Zamek to ważny punkt na mapie okolicy.</p>
</textarea>
<textarea hidden data-jezyk="css">
h1 { color: #1a5276; }
p { font-family: Georgia, serif; }
</textarea>
</div>

Przewiduj: co się stanie, jeśli zamiast `#1a5276` wpiszesz `crimson`?

??? success "Przewiduj, potem sprawdź"

    Nagłówek zmieni kolor na karmazynowy. Kolor można podać **nazwą**
    (`crimson`, `teal`), zapisem **szesnastkowym** (`#1a5276`) albo funkcją
    `rgb(26, 82, 118)` — to trzy sposoby zapisania koloru.

---

## 2. Reguła: selektor, właściwość, wartość

Arkusz składa się z **reguł**. Każda ma ten sam kształt:

```css
selektor {
  właściwość: wartość;
}
```

Na przykład:

```css
h1 {
  color: navy;
  text-align: center;
}
```

- **selektor** (`h1`) — *które* elementy zmieniamy,
- **właściwość** (`color`, `text-align`) — *co* zmieniamy,
- **wartość** (`navy`, `center`) — *na co* zmieniamy,
- **deklaracja** to para `właściwość: wartość;` — na końcu zawsze średnik,
- wszystkie deklaracje reguły są w klamrach `{ }`.

Podobnie jak w Pythonie, drobny błąd zapisu (brak średnika, `:` zamiast `;`)
psuje deklarację — ale **przeglądarka nie zgłosi błędu**, tylko pominie błędną linię.
Dlatego potrzebny jest walidator (sekcja 7).

Komentarz w CSS wygląda tak: `/* to widzisz tylko w kodzie */`.

Najczęściej używane właściwości:

| Właściwość | Co zmienia | Przykładowa wartość |
| --- | --- | --- |
| `color` | kolor tekstu | `navy`, `#333333` |
| `background-color` | kolor tła | `#f4f6f7` |
| `font-family` | czcionka | `Arial, sans-serif` |
| `font-size` | wielkość tekstu | `18px`, `1.2em` |
| `text-align` | wyrównanie tekstu | `center` |
| `text-decoration` | podkreślenie | `none` |

Wartości liczbowe mają **jednostkę**: `18px`, `1.2em`, `2rem` (tylko `0` może być bez
jednostki). Zapis `font-size: 18` jest błędny.

---

## 3. Selektory: znacznik, klasa, identyfikator, potomek

Selektor wskazuje, których elementów dotyczy reguła:

| Selektor | Zapis | Wybiera |
| --- | --- | --- |
| znacznika | `p { … }` | wszystkie akapity |
| klasy | `.ciekawostka { … }` | elementy z `class="ciekawostka"` (może być ich wiele) |
| identyfikatora | `#glowny { … }` | jeden element z `id="glowny"` (id jest unikalne) |
| potomka | `nav a { … }` | odnośniki **wewnątrz** `nav` (spacja!) |
| grupy | `h1, h2 { … }` | i nagłówki h1, i nagłówki h2 |

Klasę nadajesz w HTML-u atrybutem `class`: `<p class="ciekawostka">`. Jeden element
może mieć kilka klas oddzielonych spacją.

Przewiduj: które odnośniki zmienią kolor — te z menu, te w treści, czy wszystkie?

<div class="html-podglad" markdown="0" data-wysokosc="260">
<textarea hidden data-jezyk="html">
<nav>
  <a href="#">Start</a> | <a href="#">Atrakcje</a>
</nav>
<main>
  <p>Zobacz też <a href="#">stronę gminy</a>.</p>
  <p class="wazne">Ważny akapit.</p>
</main>
</textarea>
<textarea hidden data-jezyk="css">
nav a { color: crimson; }
.wazne { font-weight: bold; }
</textarea>
</div>

??? success "Przewiduj, potem sprawdź"

    Zmienią kolor tylko odnośniki z `nav` — selektor `nav a` wybiera `a`
    **będące potomkami** `nav`. Odnośnik w `main` zostaje taki, jak był.
    Gdybyś napisał samo `a { … }`, zmieniłyby się wszystkie.

!!! note "Ćwiczenie 1. Podłącz arkusz, zmień tło i czcionkę"

    1. W zestawie startowym otwórz `index.html` i sprawdź, czy w `head` jest
       `<link rel="stylesheet" href="style.css">` (jeśli pracujesz na własnej stronie — dopisz go).
    2. W okienku poniżej ustaw `background-color` i `font-family` dla `body`
       i kliknij **✓ Sprawdź**.
    3. Te same dwie deklaracje wpisz do swojego `style.css`, zapisz plik
       i odśwież stronę w przeglądarce.

<div class="html-podglad" markdown="0" data-wysokosc="220">
<textarea hidden data-jezyk="html">
<h1>Przewodnik po mojej okolicy</h1>
<p>Zapraszam na spacer po mojej miejscowości.</p>
</textarea>
<textarea hidden data-jezyk="css">
/* tu wpisz regułę dla body: tło i czcionka */
</textarea>
<textarea hidden data-jezyk="testy">
[
  {"css": "body", "wlasciwosc": "background-color", "opis": "body ma kolor tła"},
  {"css": "body", "wlasciwosc": "font-family", "opis": "body ma ustawioną czcionkę"}
]
</textarea>
</div>

!!! note "Ćwiczenie 2. Co robi ta reguła? (z podpowiedziami)"

    W karcie pracy rozbierzesz na części trzy reguły. Najpierw przeczytaj je
    tutaj i sprawdź w okienku, co zmieniają — zmieniaj wartości i obserwuj:

    ```css
    nav a { color: white; background-color: #1a5276; }
    #glowny { text-align: center; }
    footer p { font-size: 0.8em; }
    ```

    ??? tip "Podpowiedź 1"

        Zacznij od selektora: nazwa bez kropki i bez `#` to znacznik, kropka to klasa,
        `#` to identyfikator, a dwa słowa ze spacją — potomek.

    ??? tip "Podpowiedź 2"

        Przed dwukropkiem jest **właściwość** (co zmieniamy), po dwukropku **wartość**
        (na co). W jednej regule może być kilka deklaracji.

    ??? tip "Podpowiedź 3"

        Żeby zobaczyć, co robi reguła, wyłącz ją na chwilę — ujmij w komentarz
        `/* … */` albo zmień wartość na wyraźnie inną (`red`) i patrz, co się zmieniło.

<div class="html-podglad" markdown="0" data-wysokosc="260">
<textarea hidden data-jezyk="html">
<nav><a href="#">Start</a> <a href="#">Atrakcje</a></nav>
<main id="glowny">
  <h2>Co zobaczyć</h2>
  <p>Zamek i rynek.</p>
</main>
<footer><p>Autor: Ola, 2026</p></footer>
</textarea>
<textarea hidden data-jezyk="css">
nav a { color: white; background-color: #1a5276; }
#glowny { text-align: center; }
footer p { font-size: 0.8em; }
</textarea>
</div>

---

## 4. Kaskada i specyficzność — która reguła wygra

Do jednego elementu może pasować **kilka reguł** naraz, także sprzecznych. Przeglądarka
wybiera zwycięzcę według zasad **kaskady**:

1. **Specyficzność** — im dokładniej selektor wskazuje element, tym jest „mocniejszy”:
   **identyfikator `#id`** wygrywa z **klasą `.klasa`**, a klasa ze **znacznikiem `p`**.
   Selektor potomka (`nav a`) jest mocniejszy od samego `a`.
2. **Kolejność** — gdy specyficzność jest taka sama, wygrywa reguła **później
   zapisana** w arkuszu.
3. Reguły się **łączą**: jeśli jedna ustawia kolor, a druga tło, zadziałają obie —
   spór dotyczy tylko tej samej właściwości.
4. Część właściwości (kolor, czcionka) **dziedziczy się**: akapit w `main` ma kolor
   tekstu ustawiony dla `body`, o ile nie ustawisz mu własnego.

Przewiduj, jakiego koloru będzie każdy z czterech akapitów, zanim odsłonisz odpowiedź:

<div class="html-podglad" markdown="0" data-wysokosc="240">
<textarea hidden data-jezyk="html">
<p>A — zwykły akapit</p>
<p class="wazne">B — klasa wazne</p>
<p class="wazne" id="szczegol">C — klasa i id</p>
<p class="wazne">D — klasa, reguła niżej w arkuszu</p>
</textarea>
<textarea hidden data-jezyk="css">
p { color: blue; }
.wazne { color: green; }
#szczegol { color: orange; }
p.wazne { color: purple; }
</textarea>
</div>

??? success "Przewiduj, potem sprawdź"

    **A** — niebieski (pasuje tylko `p`). **B** — fioletowy: `.wazne` i `p.wazne`
    pasują, a `p.wazne` jest bardziej szczegółowe (znacznik **i** klasa), więc
    wygrywa z samą klasą. **C** — pomarańczowy: `#szczegol` (identyfikator) wygrywa
    ze wszystkim, nawet z `p.wazne`, mimo że ta reguła jest niżej. **D** — fioletowy,
    tak samo jak B. Gdyby `p.wazne` zastąpić zwykłym `.wazne` w drugim miejscu,
    o wyniku zdecydowałaby kolejność — wygrałaby reguła niżej.

!!! warning "Nie rozwiązuj sporu przez `!important`"

    Zapis `color: red !important;` wymusza zwycięstwo, ale psuje kaskadę —
    potem trudno cokolwiek nadpisać. Jeśli reguła nie działa, zwykle wystarczy
    sprawdzić selektor i kolejność.

---

## 5. Kolory, czcionki i model pudełkowy

**Kolory i czcionki.** Trzymaj się **palety z projektu** — 3–4 kolory: tło, tekst,
kolor wiodący, akcent. Tekst musi być czytelny: ciemny na jasnym tle (albo odwrotnie),
nie szary na szarym. Czcionkę podawaj z zapasową:
`font-family: Arial, sans-serif;` — jeśli pierwszej nie ma na komputerze,
przeglądarka weźmie następną.

**Model pudełkowy.** Każdy element to prostokątne „pudełko” złożone z czterech warstw,
od środka:

1. **treść** (tekst lub obraz),
2. **`padding`** — odstęp od treści do ramki (wewnątrz),
3. **`border`** — ramka,
4. **`margin`** — odstęp od ramki do sąsiednich elementów (na zewnątrz).

```css
.ramka {
  padding: 12px;
  border: 2px solid #1a5276;   /* grubość, rodzaj, kolor */
  margin: 16px 0;              /* góra i dół 16px, boki 0 */
}
```

Zapis z dwiema wartościami (`16px 0`) oznacza: góra i dół, potem lewa i prawa. Zmień
`padding` i `margin` w okienku i zobacz, która wartość odsuwa co:

<div class="html-podglad" markdown="0" data-wysokosc="260">
<textarea hidden data-jezyk="html">
<p class="ramka">Pierwsze pudełko</p>
<p class="ramka">Drugie pudełko</p>
</textarea>
<textarea hidden data-jezyk="css">
.ramka {
  padding: 12px;
  border: 2px solid #1a5276;
  margin: 16px 0;
  background-color: #eaf2f8;
}
</textarea>
</div>

Przewiduj: gdy `padding` ustawisz na `40px`, co się zmieni — odstęp między
pudełkami czy odstęp tekstu od ramki?

??? success "Przewiduj, potem sprawdź"

    Zmieni się odstęp tekstu od ramki, **wewnątrz** pudełka — pudełko się
    powiększy. Odstęp między pudełkami reguluje `margin`.

---

## 6. Typowe elementy strony: nagłówek, menu, stopka, ramka

Z tych samych właściwości budujesz elementy, które ma prawie każda strona.

**Nagłówek i stopka** — kolor tła, kolor tekstu, odstęp, wyrównanie:

```css
header { background-color: #1a5276; color: white; padding: 16px; text-align: center; }
footer { background-color: #eaf2f8; font-size: 0.85em; padding: 12px; text-align: center; }
```

**Menu poziome.** Odnośniki w `nav` domyślnie są w jednej linii tekstu. Właściwość
`display: flex` układa elementy potomne **w rzędzie**, a `gap` ustawia odstępy między nimi:

```css
nav { display: flex; gap: 16px; background-color: #154360; padding: 8px 16px; }
nav a { color: white; text-decoration: none; }
```

**Ramka „ciekawostka”.** Wygląd, który ma się powtarzać, zapisz **raz jako klasę**
i nadawaj ją w HTML-u wszędzie, gdzie jest potrzebna:

```css
.ciekawostka { background-color: #fef9e7; border-left: 6px solid #f1c40f; padding: 12px; }
```

```html
<p class="ciekawostka">Zamek pochodzi z XVII wieku.</p>
```

Taka klasa to jak funkcja w Pythonie: piszesz raz, używasz wiele razy.

---

## 7. Walidacja CSS

Tak jak HTML, także arkusz sprawdza się walidatorem — bo przeglądarka błędne
deklaracje **po cichu pomija**, więc strona „wygląda prawie dobrze”, ale część stylów
nie działa.

1. Wejdź na `https://jigsaw.w3.org/css-validator/`.
2. Wybierz zakładkę wgrania pliku (**By file upload**), wskaż `style.css`
   i uruchom sprawdzanie.
3. Przeczytaj wynik: **Errors** (błędy) **popraw wszystkie**, **Warnings**
   przeczytaj i oceń, czy coś zmienić.
4. Popraw plik, zapisz i sprawdź ponownie. Zrób zrzut ekranu wyniku
   (++print-screen++ albo ++win+shift+s++) — dołączysz go do karty.

Typowe błędy w arkuszu:

| Zapis | Co jest nie tak | Poprawnie |
| --- | --- | --- |
| `colour: navy;` | nie ma takiej właściwości | `color: navy;` |
| `font-size: 18;` | brak jednostki | `font-size: 18px;` |
| `color: white text-decoration: none;` | brak średnika między deklaracjami | `color: white; text-decoration: none;` |
| `color= red;` | `=` zamiast `:` | `color: red;` |
| `ciekawostka { … }` | brak kropki — to selektor znacznika | `.ciekawostka { … }` |
| `h1 { color: red;` | brak zamykającej `}` | dopisz `}` |

Walidator sprawdza **poprawność zapisu**, nie to, czy strona jest ładna, czytelna
ani zgodna z projektem.

---

## Najczęstsze błędy

| Objaw | Przyczyna | Co zrobić |
| --- | --- | --- |
| styl w ogóle nie działa | brak `<link>` albo zły `href` (nazwa, folder) | sprawdź `link` w `head` i nazwę `style.css` |
| zmiana w arkuszu niewidoczna | plik niezapisany lub strona nieodświeżona | zapisz plik, odśwież (++f5++ albo ++ctrl+f5++) |
| reguła działa na wszystko albo na nic | zły selektor (kropka, `#`, spacja) | przeczytaj selektor na głos: „kogo wybiera?” |
| jedna deklaracja nie działa, reszta tak | literówka, brak jednostki lub średnika | sprawdź w walidatorze CSS |
| moja reguła przegrywa z inną | niższa specyficzność albo wcześniejsza kolejność | porównaj selektory: `#id` > `.klasa` > znacznik |
| tekst nieczytelny | zbyt mały kontrast kolorów | ciemny tekst na jasnym tle (lub odwrotnie) |
| menu nie jest w rzędzie | brak `display: flex` na `nav` | dopisz do reguły `nav` |

---

## Ćwiczenia

Ćwiczenia 1, 2 i 3 to **minimum**, ćwiczenie 4 jest na ocenę dobrą, ćwiczenia
5 i 6 — na bardzo dobrą. Przycisk **✓ Sprawdź** pokazuje, czego brakuje w kodzie,
ale **nie zastępuje walidatora** CSS. Ćwiczenia 1 i 2 są wyżej, w sekcjach 3
i 4; odpowiedzi do karty zapisujesz pod koniec strony.

!!! note "Ćwiczenie 3. Walidacja CSS — popraw błędy"

    **A.** W okienku jest arkusz z błędami, których przeglądarka nie zgłasza. Popraw
    je tak, żeby wszystkie wymagania w **✓ Sprawdź** były spełnione — wskazówka:
    każda linia z błędem jest po cichu pomijana, więc test „widzi” ją dopiero po poprawieniu.

    **B.** Sprawdź swój `style.css` walidatorem CSS (sekcja 7), popraw wszystkie
    **Errors** i zrób zrzut ekranu wyniku bez błędów — dołączysz go do karty.

<div class="html-podglad" markdown="0" data-wysokosc="260">
<textarea hidden data-jezyk="html">
<h1>Przewodnik</h1>
<nav><a href="#">Start</a> <a href="#">Atrakcje</a></nav>
<p>Witaj na stronie.</p>
</textarea>
<textarea hidden data-jezyk="css">
h1 { colour: navy; }
p { font-size: 18; }
nav a { color: white text-decoration: none; }
</textarea>
<textarea hidden data-jezyk="testy">
[
  {"css": "h1", "wlasciwosc": "color", "opis": "h1 ma ustawiony kolor"},
  {"css": "p", "wlasciwosc": "font-size", "wartosc": "px", "opis": "p ma rozmiar czcionki z jednostką px"},
  {"css": "nav a", "wlasciwosc": "color", "opis": "linki w menu mają kolor"},
  {"css": "nav a", "wlasciwosc": "text-decoration", "opis": "linki w menu mają ustawione podkreślenie"}
]
</textarea>
</div>

!!! note "Ćwiczenie 4. Która reguła wygra? (Przewiduj)"

    Zapisz w karcie pracy, jakiego koloru będzie każdy element, i **uzasadnij**
    jednym zdaniem (specyficzność czy kolejność?). Dopiero potem sprawdź w okienku.

    ??? tip "Podpowiedź 1"

        Dla każdego elementu wypisz **wszystkie** reguły, które do niego pasują —
        także te, które pasują przez klasę.

    ??? tip "Podpowiedź 2"

        Porównaj ich „moc”: identyfikator, potem klasa, potem znacznik. Dopiero gdy
        moc jest taka sama, patrz na kolejność.

    ??? tip "Podpowiedź 3"

        Potomek (`main p`) liczy się jako znacznik + znacznik, więc jest mocniejszy
        od samego `p`, ale słabszy od `.klasa`.

<div class="html-podglad" markdown="0" data-wysokosc="260">
<textarea hidden data-jezyk="html">
<main>
  <h2>Nagłówek</h2>
  <p>1. zwykły akapit w main</p>
  <p class="nowy">2. akapit z klasą nowy</p>
  <p class="nowy" id="top">3. klasa nowy i id top</p>
</main>
<p>4. akapit poza main</p>
</textarea>
<textarea hidden data-jezyk="css">
p { color: gray; }
main p { color: blue; }
.nowy { color: green; }
h2 { color: red; }
h2 { color: purple; }
#top { color: orange; }
</textarea>
</div>

!!! note "Ćwiczenie 5. Nagłówek, menu i stopka według palety"

    W okienku jest strona bez stylów. Zaprojektuj trzy elementy według **palety
    z twojego projektu** (jeśli jej nie masz — wybierz 3 kolory i zapisz je w komentarzu):

    - **nagłówek** — kolor wiodący jako tło (`background-color`), jasny tekst,
      wyśrodkowany, z `padding`,
    - **menu** — `display: flex`, odstępy `gap`, odnośniki bez podkreślenia (`text-decoration: none`),
      w kolorze czytelnym na tle menu,
    - **stopka** — jasne tło, mniejsza czcionka, wyśrodkowany tekst.

    Potem **przenieś reguły do swojego `style.css`** i zrób zrzut ekranu strony.

    ??? tip "Podpowiedź 1"

        Zacznij od nagłówka: `header { background-color: …; color: white; padding: 16px; }`.
        Kliknij **✓ Sprawdź** i dopiero potem przejdź do menu.

    ??? tip "Podpowiedź 2"

        Menu: reguła `nav` dostaje `display: flex; gap: 16px;`, a osobna reguła
        `nav a` — kolor i `text-decoration: none;`. To dwa różne selektory.

    ??? tip "Podpowiedź 3"

        Jeśli odnośniki w menu są niewidoczne, to kolor tekstu jest taki sam jak
        tło. Ustaw na `nav a` kolor kontrastujący z tłem `nav`.

<div class="html-podglad" markdown="0" data-wysokosc="320">
<textarea hidden data-jezyk="html">
<header><h1>Przewodnik po mojej okolicy</h1></header>
<nav>
  <a href="#">Start</a>
  <a href="#">Atrakcje</a>
  <a href="#">Kontakt</a>
</nav>
<main>
  <p>Zapraszam na spacer po miejscowości.</p>
</main>
<footer><p>Autor: Ola, 2026</p></footer>
</textarea>
<textarea hidden data-jezyk="css">
/* paleta: tło ..., tekst ..., wiodący ... */
</textarea>
<textarea hidden data-jezyk="testy">
[
  {"css": "header", "wlasciwosc": "background-color", "opis": "nagłówek ma kolor tła"},
  {"css": "header", "wlasciwosc": "text-align", "wartosc": "center", "opis": "tekst w nagłówku jest wyśrodkowany"},
  {"css": "nav", "wlasciwosc": "display", "wartosc": "flex", "opis": "menu jest w rzędzie (display: flex)"},
  {"css": "nav a", "wlasciwosc": "text-decoration", "wartosc": "none", "opis": "linki w menu bez podkreślenia"},
  {"css": "nav a", "wlasciwosc": "color", "opis": "linki w menu mają kolor"},
  {"css": "footer", "wlasciwosc": "background-color", "opis": "stopka ma kolor tła"},
  {"css": "footer", "wlasciwosc": "text-align", "wartosc": "center", "opis": "tekst w stopce jest wyśrodkowany"}
]
</textarea>
</div>

!!! note "Ćwiczenie 6. Klasa `.ciekawostka`"

    Zrób ramkę „ciekawostka”, której użyjesz **co najmniej dwa razy** na swojej stronie
    (np. w `index.html` i w `atrakcje.html`). W okienku dopisz klasę w HTML-u
    **i** regułę w CSS, a potem przenieś rozwiązanie do plików.

    ??? tip "Podpowiedź 1"

        Reguła klasy zaczyna się od kropki: `.ciekawostka { … }`, a w HTML-u
        piszesz `class="ciekawostka"` — **bez** kropki.

    ??? tip "Podpowiedź 2"

        Ramka z modelu pudełkowego: `padding` (odstęp w środku), `margin` (odstęp
        od sąsiadów), `border` lub `border-left` (grubsza linia z boku) i delikatne
        `background-color`.

    ??? tip "Podpowiedź 3"

        Jeśli ramka wygląda inaczej niż w innym miejscu, sprawdź, czy ta sama klasa
        jest wpisana w obu elementach i czy nie nadpisuje jej mocniejszy selektor
        (np. `main p`).

<div class="html-podglad" markdown="0" data-wysokosc="300">
<textarea hidden data-jezyk="html">
<h2>Zamek</h2>
<p>Zamek stoi nad rzeką.</p>
<p>Warto wiedzieć: pierwszy zapis o zamku pochodzi z dawnych kronik.</p>
<h2>Rynek</h2>
<p>Rynek ma kształt prostokąta.</p>
<p>Warto wiedzieć: w środku stoi studnia.</p>
</textarea>
<textarea hidden data-jezyk="css">
/* tu wpisz regułę klasy .ciekawostka */
</textarea>
<textarea hidden data-jezyk="testy">
[
  {"html": ".ciekawostka", "ile": 2, "opis": "klasa ciekawostka użyta w co najmniej dwóch miejscach"},
  {"css": ".ciekawostka", "wlasciwosc": "padding", "opis": "ramka ma padding"},
  {"css": ".ciekawostka", "wlasciwosc": "background-color", "opis": "ramka ma kolor tła"}
]
</textarea>
</div>

---

## Sprawdź się

<div class="quiz" markdown="0">
<script type="application/json">
[
  {
    "pytanie": "Czym jest CSS?",
    "opcje": [
      "Językiem opisującym wygląd strony (kolory, czcionki, odstępy)",
      "Językiem opisującym strukturę strony (nagłówki, listy)",
      "Programem do wysyłania strony na serwer",
      "Przeglądarką internetową"
    ],
    "poprawna": 0,
    "wyjasnienie": "CSS (kaskadowe arkusze stylów) odpowiada za wygląd. Strukturę strony opisuje HTML."
  },
  {
    "pytanie": "Jak podłączyć arkusz style.css do strony?",
    "opcje": [
      "<style src=\"style.css\"> w body",
      "<link rel=\"stylesheet\" href=\"style.css\"> w head",
      "<a href=\"style.css\">Styl</a>",
      "<css>style.css</css>"
    ],
    "poprawna": 1,
    "wyjasnienie": "Arkusz podłącza się elementem link w head; ścieżkę podaje atrybut href, tak jak w odnośnikach."
  },
  {
    "pytanie": "W regule h1 { color: navy; } czym jest „color”?",
    "opcje": ["selektorem", "właściwością", "wartością", "klasą"],
    "poprawna": 1,
    "wyjasnienie": "h1 to selektor, color to właściwość (co zmieniamy), navy to wartość (na co zmieniamy)."
  },
  {
    "pytanie": "Który selektor wybiera elementy z atrybutem class=\"ciekawostka\"?",
    "opcje": ["ciekawostka", "#ciekawostka", ".ciekawostka", "p.ciekawostka p"],
    "poprawna": 2,
    "wyjasnienie": "Klasę zapisuje się z kropką. #… to identyfikator, a samo słowo to selektor znacznika."
  },
  {
    "pytanie": "Co wybiera selektor nav a?",
    "opcje": [
      "Wszystkie elementy nav i wszystkie elementy a",
      "Odnośniki a znajdujące się wewnątrz nav",
      "Element nav, który jest odnośnikiem",
      "Element o klasie nav a"
    ],
    "poprawna": 1,
    "wyjasnienie": "Spacja między selektorami oznacza potomka: wybierane są elementy a leżące wewnątrz nav. Dwa selektory „wszystkie naraz” oddziela przecinek."
  },
  {
    "pytanie": "Akapit ma class=\"wazne\" i id=\"top\". Reguły: .wazne { color: green; } oraz #top { color: orange; }. Jaki kolor będzie miał akapit?",
    "opcje": ["zielony", "pomarańczowy", "zielony i pomarańczowy naraz", "domyślny — reguły się znoszą"],
    "poprawna": 1,
    "wyjasnienie": "Identyfikator ma wyższą specyficzność niż klasa, więc wygrywa niezależnie od kolejności w arkuszu."
  },
  {
    "pytanie": "Dwie reguły o takiej samej specyficzności: p { color: red; } wyżej, a p { color: blue; } niżej. Jaki kolor ma akapit?",
    "odpowiedz": ["niebieski", "blue", "niebieski blue"],
    "wyjasnienie": "Przy równej specyficzności wygrywa reguła zapisana później w arkuszu — tu niebieski."
  },
  {
    "pytanie": "Która warstwa modelu pudełkowego jest odstępem między ramką elementu a sąsiednimi elementami?",
    "opcje": ["padding", "border", "margin", "content"],
    "poprawna": 2,
    "wyjasnienie": "margin to odstęp na zewnątrz ramki; padding to odstęp między treścią a ramką; border to sama ramka."
  },
  {
    "pytanie": "Jaką właściwość ustawiasz na nav, żeby odnośniki ułożyły się w jednym rzędzie?",
    "odpowiedz": ["display: flex", "display:flex", "flex"],
    "wyjasnienie": "display: flex układa elementy potomne w rzędzie; odstępy między nimi ustawia gap."
  },
  {
    "pytanie": "W arkuszu jest font-size: 18; (bez jednostki). Co się stanie?",
    "opcje": [
      "Przeglądarka zgłosi błąd i nie wyświetli strony",
      "Przeglądarka po cichu pominie tę deklarację, a walidator CSS zgłosi błąd",
      "Tekst będzie miał 18 pikseli",
      "Tekst będzie miał 18 punktów"
    ],
    "poprawna": 1,
    "wyjasnienie": "Wartość liczbowa (poza 0) wymaga jednostki, np. 18px. Przeglądarka pomija błędną deklarację bez ostrzeżenia — wychwytuje ją dopiero walidator."
  }
]
</script>
</div>

## Karta pracy

Wypełnij kartę na tej stronie, a potem pobierz gotowy dokument Worda i oddaj
go przez **Zadania domowe w dzienniku VULCAN**. Do zrzutów ekranu wystarczy
klawisz ++print-screen++ albo ++win+shift+s++. Do karty dołącz też plik
**`style.css`** (sekcja „Załączniki” w karcie).

<div class="kp-podsumowanie" data-karta="podstawy-css"></div>

<span id="karta" class="kp-kotwica"></span>

???+ karta "Rozwiń kartę pracy"

    <div class="karta-pracy" data-karta="podstawy-css"></div>

---

*Zasady nazewnictwa plików to ustalenia tego projektu szkolnego. Dalej w dziale:
publikacja i ocena strony WWW.*
