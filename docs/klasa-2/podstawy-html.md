# Podstawy pracy z HTML-em

!!! abstract "O tym temacie"

    **2 godziny lekcyjne** · Dział III. Tworzenie stron internetowych
    · podstawa programowa **I.1, II.2, II.3.f**

    Masz już projekt „Przewodnika po mojej okolicy”: cel, mapę witryny
    i makietę. Teraz zamienisz go w **kod HTML** — język, w którym
    zapisuje się strukturę strony: co jest nagłówkiem, co menu, co listą,
    a co obrazem. Napiszesz szkielet strony, drugą podstronę na tym samym
    szablonie, wstawisz listę, tabelę, obraz, odnośniki i mapę, a na końcu
    sprawdzisz kod walidatorem W3C.

    **Lekcja 1:** sekcje 1–3 i ćwiczenia 1–2 (szkielet strony).
    **Lekcja 2:** sekcje 4–6 i ćwiczenia 3–5, walidacja i karta pracy.

??? rozgrzewka "Na rozgrzewkę — 3 minuty, bez zaglądania"

    Odpowiedz w zeszycie, zanim zaczniesz nowy temat. Odpowiedzi rozwiń
    dopiero wtedy, gdy wszyscy skończą — nie liczą się do oceny.

    1. **Z poprzedniej lekcji.** Wymień po kolei etapy tworzenia strony, które następują po makiecie.
    2. **Sprzed kilku tygodni.** Co zwróci `"<p>Ala</p>".find("</")`?
    3. **Z dawniejszych tematów.** Ile wynosi `ord("<")`? Jak myślisz, dlaczego znak `<` w treści strony zapisuje się czasem jako `&lt;`?

    ??? success "Odpowiedzi"

        1. Kod, walidacja, publikacja, ocena.
        2. `6` — `<p>` to indeksy 0–2, `Ala` to 3–5, a `</` zaczyna się na indeksie 6.
           Zamknięcie znacznika to po prostu wzorzec w tekście.
        3. `60`. Znak `<` zaczyna znacznik, więc żeby wyświetlić go jako zwykły znak,
           zastępujemy go zapisem `&lt;` — podobnie jak w szyfrze podstawieniowym
           jeden znak zastępuje drugi.

!!! success "Kryteria sukcesu — sprawdź się na koniec lekcji"

    Po tych dwóch lekcjach:

    1. Rozpoznam w kodzie znacznik, element i atrybut i wyjaśnię, do czego służą podstawowe znaczniki.
    2. Uzupełnię szkielet strony HTML5 z lukami (z pomocą nauczyciela i podpowiedzi).
    3. Napiszę samodzielnie szkielet prostej strony: nagłówek `h1`, menu z dwoma odnośnikami, treść i stopkę.
    4. Zbuduję drugą podstronę na tym samym szablonie tak, żeby menu działało w obie strony.
    5. Wstawię do strony listę, tabelę, obraz z opisem `alt`, odnośnik zewnętrzny i osadzoną mapę.
    6. Sprawdzę stronę walidatorem HTML i poprawię wszystkie błędy (*Errors*).

!!! tip "Jak pracować na tej lekcji"

    W okienkach z podglądem zmieniasz kod i od razu widzisz stronę;
    przycisk **✓ Sprawdź** pokazuje, czy kod ma wymagane elementy. Zmiany
    w okienkach **nie są zapamiętywane** — kod, który ma zostać, zapisz
    w prawdziwych plikach. Zacznij od zestawu startowego:

    [:material-download: Pliki startowe strony (.zip)](../pliki/strona-start-2loa.zip){ .md-button .md-button--primary download="strona-start-2loa.zip" }

    W środku jest `index.html` z szablonem i komentarzami `TODO`, pusty
    `style.css` i folder `obrazy`. Rozpakuj je do własnego folderu — na
    dysku, na którym zapisujesz pliki między lekcjami. Pliki edytuj w
    edytorze tekstu (np. Notatniku), a otwieraj w przeglądarce. **Zanim
    odsłonisz odpowiedź**, przewiduj — wynik sprawdzisz w ramkach
    „Przewiduj, potem sprawdź”.

## 1. Znacznik, element, atrybut

HTML (*HyperText Markup Language*) to **język znaczników**: do zwykłego
tekstu dopisujesz znaczniki, które mówią przeglądarce, czym ten tekst jest.

```html
<a href="atrakcje.html">Zobacz atrakcje</a>
```

| Pojęcie | W przykładzie | Co to jest |
| --- | --- | --- |
| **znacznik otwierający** | `<a href="atrakcje.html">` | początek elementu, w nawiasach `< >` |
| **atrybut** | `href="atrakcje.html"` | dodatkowa informacja w znaczniku otwierającym: nazwa i wartość w cudzysłowie |
| **treść** | `Zobacz atrakcje` | to, co element zawiera |
| **znacznik zamykający** | `</a>` | koniec elementu, ma ukośnik |
| **element** | całość od `<a …>` do `</a>` | znacznik otwierający, treść i znacznik zamykający |

Elementy można wkładać jedne w drugie (**zagnieżdżać**), ale zamykasz je
w odwrotnej kolejności, niż otwierałeś: `<p>Ala <strong>ma</strong> kota</p>`.
Niektóre elementy nie mają treści i nie mają znacznika zamykającego,
np. `<img>`, `<br>`, `<meta>`.

Zmień tekst, dopisz element `<em>` albo usuń znacznik zamykający i patrz,
co się dzieje:

<div class="html-podglad" markdown="0" data-wysokosc="180">
<textarea hidden data-jezyk="html">
<h2>Zamek w Szczucinie</h2>
<p>To jest <strong>ważny</strong> zabytek, a oto <a href="#">odnośnik</a>.</p>
<p>Drugi akapit.</p>
</textarea>
</div>

W podglądzie **nie klikaj odnośników** — nie prowadzą do żadnej prawdziwej strony.

Przewiduj: co pokaże przeglądarka, jeśli w pierwszym akapicie usuniesz
`</strong>`?

??? success "Przewiduj, potem sprawdź"

    Przeglądarka nie zgłasza błędu — zgaduje i „naprawia” kod po cichu,
    więc **pogrubienie zwykle ciągnie się dalej, niż chciałeś**
    (w zależności od miejsca, w którym zakończy się akapit). Strona się
    wyświetla, ale kod jest błędny — dlatego potrzebny jest walidator
    (sekcja 6): przeglądarka cię nie ostrzeże.

Komentarz w HTML wygląda tak: `<!-- to widzisz tylko w kodzie -->`.
W zestawie startowym używamy go do oznaczenia miejsc `TODO`.

---

## 2. Szkielet strony HTML5

Każda strona zaczyna się od tego samego szkieletu:

```html
<!DOCTYPE html>
<html lang="pl">
<head>
  <meta charset="UTF-8">
  <title>Przewodnik po mojej okolicy</title>
</head>
<body>
  <!-- tu widoczna treść strony -->
</body>
</html>
```

| Element | Po co |
| --- | --- |
| `<!DOCTYPE html>` | informuje przeglądarkę, że to dokument HTML5 (nie jest znacznikiem) |
| `<html lang="pl">` | korzeń dokumentu; `lang` mówi, w jakim języku jest strona (czytniki ekranu i tłumacze to wykorzystują) |
| `<head>` | informacje o stronie — **nie** są wyświetlane w jej oknie |
| `<meta charset="UTF-8">` | kodowanie znaków — bez niego polskie litery mogą zamienić się w krzaczki; plik zapisz też jako UTF-8 |
| `<title>` | tytuł widoczny na karcie przeglądarki i w wynikach wyszukiwania |
| `<body>` | to, co widzi odbiorca |

!!! warning "Zapisywanie pliku"

    Plik musi mieć rozszerzenie **`.html`** (nie `index.html.txt`). Jeśli
    w Eksploratorze nie widzisz rozszerzeń nazw plików, włącz ich
    wyświetlanie. Nazwy: małe litery, bez spacji i polskich znaków —
    `index.html`, `atrakcje.html`.

---

## 3. Struktura strony: nagłówek, menu, treść, stopka

Cztery bloki z makiety mają w HTML5 własne elementy:

| Blok z makiety | Element | Co zawiera |
| --- | --- | --- |
| nagłówek | `<header>` | nazwę strony, nagłówek `<h1>` |
| menu | `<nav>` | odnośniki do podstron |
| treść | `<main>` | to, co jest ważne na tej podstronie (jeden `main` na stronę) |
| stopka | `<footer>` | autor, rok, źródła zdjęć |

Takie elementy to **główne składowe strony**. Same nic nie zmieniają
w wyglądzie, ale mówią, **czym blok jest** — to czyta przeglądarka,
wyszukiwarka i czytnik ekranu.

Wewnątrz `main` porządkujesz tekst **nagłówkami** `<h1>`–`<h6>` (tytuł
strony to zwykle jeden `h1`, podrozdziały to `h2`, `h3`) i **akapitami**
`<p>`. Nagłówków nie używaj do powiększania liter — do wyglądu służy CSS
(następny temat).

<div class="html-podglad" markdown="0" data-wysokosc="260">
<textarea hidden data-jezyk="html">
<header>
  <h1>Przewodnik po mojej okolicy</h1>
</header>
<nav>
  <a href="#">Start</a> |
  <a href="#">Atrakcje</a>
</nav>
<main>
  <h2>Zamek</h2>
  <p>Zamek stoi nad rzeką od kilkuset lat.</p>
  <h3>Jak dojść</h3>
  <p>Od rynku prosto, potem w prawo.</p>
</main>
<footer>
  <p>Autor: Ola, 2026</p>
</footer>
</textarea>
</div>

Przewiduj: jak zmieni się wygląd, gdy zamienisz `<header>` na `<div>`?

??? success "Przewiduj, potem sprawdź"

    Wygląd się **nie zmieni** — `header`, `nav`, `main` i `footer` nie mają
    własnego stylu. Zmieni się **znaczenie**: zamiast „to jest nagłówek
    strony” dokument mówi tylko „to jakiś blok”. Dlatego wybieramy element
    według roli, nie według wyglądu.

---

## 4. Listy, tabele, odnośniki i obrazy

**Lista punktowana** `<ul>` i **numerowana** `<ol>` — każdy punkt to `<li>`:

```html
<ul>
  <li>zamek</li>
  <li>rynek</li>
</ul>
```

**Tabela** — wiersze `<tr>`, komórki nagłówkowe `<th>`, zwykłe `<td>`:

```html
<table>
  <tr><th>Miejsce</th><th>Godziny</th></tr>
  <tr><td>Zamek</td><td>9–17</td></tr>
</table>
```

**Odnośnik** `<a href="…">`. Adres zależy od tego, dokąd prowadzisz:

| Dokąd | Przykład | Uwagi |
| --- | --- | --- |
| podstrona w tym samym folderze | `<a href="atrakcje.html">` | adres **względny**, tylko nazwa pliku |
| plik w podfolderze | `<a href="obrazy/zamek.jpg">` | ścieżka z ukośnikiem |
| inna strona w internecie | `<a href="https://pl.wikipedia.org/">` | adres **bezwzględny**, z `https://` |

**Obraz** `<img src="…" alt="…">`:

```html
<img src="obrazy/zamek.jpg" alt="Zamek widziany od strony rzeki">
```

`src` to ścieżka do pliku, a `alt` to **opis obrazu**: czyta go czytnik
ekranu, a przeglądarka pokazuje go, gdy obrazu nie da się wczytać. Obraz
bez `alt` jest błędem w walidatorze. Pamiętaj, że autora i licencję
zdjęcia podajesz na stronie (np. w stopce) — tak jak ustaliłeś w projekcie.

<div class="html-podglad" markdown="0" data-wysokosc="300">
<textarea hidden data-jezyk="html">
<h2>Co zobaczyć</h2>
<ul>
  <li>zamek</li>
  <li>rynek</li>
</ul>
<table border="1">
  <tr><th>Miejsce</th><th>Godziny</th></tr>
  <tr><td>Zamek</td><td>9–17</td></tr>
</table>
<p><a href="https://pl.wikipedia.org/">Wikipedia</a></p>
<img src="obrazy/nie-ma-takiego-pliku.jpg" alt="Zamek widziany od strony rzeki">
</textarea>
</div>

Przewiduj: co zobaczysz w miejscu obrazu, skoro ścieżka w `src` jest zła?

??? success "Przewiduj, potem sprawdź"

    Zobaczysz **ikonę uszkodzonego obrazu** (a w niektórych przeglądarkach
    tekst z `alt`). Przeglądarka nie podniesie alarmu — strona wyświetla się
    dalej. Najczęstsze przyczyny: literówka w nazwie, wielkie litery,
    zły folder, brak rozszerzenia (`.jpg`, `.png`). W tym podglądzie żaden
    obraz się nie wczyta, bo nie leży w żadnym folderze — na prawdziwej
    stronie sprawdzisz to w przeglądarce.

!!! note "Atrybut `border` i inne ozdoby"

    `border="1"` w tabeli służy tu tylko do tego, żeby krawędzie były
    widoczne w podglądzie. Wygląd strony zapisuje się w CSS, a nie
    w znacznikach — o tym w następnym temacie.

---

## 5. Osadzanie: mapa i multimedia

Do strony można **osadzić** cudzą zawartość — najczęściej mapę — elementem
`<iframe>` (ramka z inną stroną w środku):

```html
<iframe src="https://…adres z opcji „osadź”…" title="Mapa okolicy"
        width="400" height="300"></iframe>
```

Adres `src` i gotowy znacznik `iframe` dostajesz zwykle w serwisie z mapą,
w opcji udostępniania / osadzania mapy (HTML) — **kopiujesz go**, a nie
wymyślasz. Atrybut `title` opisuje ramkę dla czytnika ekranu.

W podglądzie na tej stronie osadzona mapa się nie wyświetli — ramka
podglądu ma zablokowane skrypty. Sprawdź ją w przeglądarce, otwierając
prawdziwy plik `.html`.

Podobnie osadza się dźwięk i film — tylko zapowiedź, wrócimy do tego
w projekcie multimedialnym:

```html
<audio controls src="nagrania/wywiad.mp3"></audio>
<video controls src="filmy/spacer.mp4" width="400"></video>
```

Atrybut `controls` włącza przyciski odtwarzacza.

---

## 6. Walidacja: walidator W3C

Przeglądarka wyświetli nawet błędny kod, więc „działa u mnie” **nie
oznacza**, że strona jest poprawna. Sprawdza to **walidator** — program
porównujący kod z regułami języka.

1. Wejdź na `https://validator.w3.org/`.
2. Wybierz zakładkę **Validate by File Upload**, wskaż plik `index.html`
   i kliknij **Check**.
3. Przeczytaj wynik: **Errors** (błędy) **popraw wszystkie**, **Warnings**
   (ostrzeżenia) przeczytaj i oceń, czy coś zmienić.
4. Popraw kod w pliku, zapisz i sprawdź ponownie, aż błędów nie będzie.
   Zrób zrzut ekranu wyniku — dołączysz go do karty pracy (++print-screen++
   albo ++win+shift+s++).

Każdy komunikat zawiera numer wiersza — zacznij od pierwszego błędu,
bo kolejne często z niego wynikają (jeden niezamknięty element potrafi
wygenerować kilka komunikatów).

Typowe błędy, które wychwytuje walidator:

| Objaw w walidatorze | Przyczyna | Co zrobić |
| --- | --- | --- |
| obraz bez `alt` | brak atrybutu | dopisz `alt="opis"` |
| brak elementu `title` w `head` | pominięty tytuł | dodaj `<title>…</title>` |
| ostrzeżenie o braku `lang` | `<html>` bez języka | `<html lang="pl">` |
| niezamknięty element | brak `</…>` | dopisz znacznik zamykający |
| element niedozwolony w tym miejscu | np. `<li>` poza `ul`/`ol` | umieść element w poprawnym rodzicu |

Walidator sprawdza **poprawność zapisu**, nie to, czy strona jest dobra,
ładna ani zgodna z celem projektu.

---

## Najczęstsze błędy

| Objaw | Przyczyna | Co zrobić |
| --- | --- | --- |
| zamiast polskich liter „krzaczki” | brak `<meta charset="UTF-8">` albo plik zapisany w innym kodowaniu | dopisz `meta`, zapisz plik jako UTF-8 |
| plik otwiera się jako tekst, nie jako strona | rozszerzenie `.txt` (`index.html.txt`) | zmień nazwę na `index.html` |
| obraz się nie wyświetla | zła ścieżka lub nazwa pliku (wielkość liter!) | sprawdź nazwę i folder `obrazy/` |
| odnośnik do podstrony nic nie robi lub pokazuje błąd | literówka w `href` albo plik w innym folderze | napisz nazwę pliku dokładnie jak na dysku |
| z podstrony nie da się wrócić | brak menu na podstronie | skopiuj menu do każdej podstrony |
| cały tekst jest pogrubiony | niezamknięty `<strong>` | dopisz `</strong>` |
| `<` w tekście „znika” | przeglądarka bierze go za początek znacznika | zapisz jako `&lt;` |
| wiele „Errors” w walidatorze | jeden błąd na początku | popraw pierwszy i sprawdź ponownie |

---

## Ćwiczenia

Ćwiczenia 1, 2 i 5 to **minimum**, ćwiczenie 3 jest na ocenę dobrą, ćwiczenie
4 — na bardzo dobrą. W okienkach z podglądem używaj przycisku **✓ Sprawdź**
— pokazuje, czego jeszcze brakuje w kodzie. Pamiętaj: sprawdza tylko
obecność elementów, **nie zastępuje walidatora**. Odpowiedzi do karty
zapisujesz pod koniec strony.

!!! note "Ćwiczenie 1. Uzupełnij szkielet"

    W kodzie są luki (`___` i komentarze). Uzupełnij je tak, żeby po
    kliknięciu **✓ Sprawdź** wszystkie wymagania były spełnione.

<div class="html-podglad" markdown="0" data-wysokosc="260">
<textarea hidden data-jezyk="html">
<!DOCTYPE html>
<html lang="___">
<head>
  <meta ___="UTF-8">
  <!-- tu wstaw znacznik title z tytułem strony -->
</head>
<body>
  <___>
    <h1>Przewodnik po mojej okolicy</h1>
  </___>
  <main>
    <p>Witaj na stronie.</p>
  </main>
  <footer>
    <p>Autor: ___</p>
  </footer>
</body>
</html>
</textarea>
<textarea hidden data-jezyk="testy">
[
  {"html": "html[lang=\"pl\"]", "opis": "znacznik html ma lang=\"pl\""},
  {"html": "meta[charset]", "opis": "jest meta z atrybutem charset"},
  {"html": "title", "opis": "jest element title"},
  {"html": "header h1", "opis": "w header jest nagłówek h1"},
  {"html": "main p", "opis": "w main jest akapit"},
  {"html": "footer", "opis": "jest stopka footer"}
]
</textarea>
</div>

!!! note "Ćwiczenie 2. Szkielet od zera"

    Napisz **samodzielnie** cały szkielet strony: `DOCTYPE`, `html` z `lang`,
    `head` z `meta charset` i `title`, a w `body` — `header` z `h1`, `nav`
    z **dwoma odnośnikami**, `main` i `footer`. Nie podglądaj sekcji 2–3
    do końca; zajrzyj tam dopiero, gdy utkniesz.

<div class="html-podglad" markdown="0" data-wysokosc="300">
<textarea hidden data-jezyk="html">
<!-- Napisz tu cały szkielet strony -->
</textarea>
<textarea hidden data-jezyk="testy">
[
  {"html": "html[lang]", "opis": "html ma atrybut lang"},
  {"html": "meta[charset]", "opis": "jest meta charset"},
  {"html": "title", "opis": "jest title"},
  {"html": "header h1", "opis": "w header jest h1"},
  {"html": "nav a", "ile": 2, "opis": "w nav są co najmniej 2 odnośniki"},
  {"html": "main", "opis": "jest main"},
  {"html": "footer", "opis": "jest footer"}
]
</textarea>
</div>

Gdy szkielet przejdzie sprawdzanie, **przepisz go do pliku `index.html`**
(z zestawu startowego) i otwórz plik w przeglądarce.

!!! note "Ćwiczenie 3. Druga podstrona na tym samym szablonie"

    W folderze ze stroną zrób **drugi plik**, np. `atrakcje.html`, na tym
    samym szablonie co `index.html`: skopiuj plik i zmień tytuł, nagłówek
    `h1` oraz treść. **Menu w obu plikach** ma mieć odnośniki do obu stron
    — z `index.html` do `atrakcje.html` i z powrotem. Otwórz oba pliki
    w przeglądarce i sprawdź, czy klikając, przechodzisz w obie strony.
    Pliki dołączysz do karty pracy.

    ??? tip "Podpowiedź 1"

        Skopiuj `index.html` pod nową nazwą i zmień tylko to, co jest
        inne na podstronie: `title`, `h1` i zawartość `main`. Szkielet,
        `header`, `nav` i `footer` zostają takie same.

    ??? tip "Podpowiedź 2"

        Menu w obu plikach wygląda tak samo:
        `<a href="index.html">Start</a> | <a href="atrakcje.html">Atrakcje</a>`.
        Plik, na którym jesteś, też możesz zostawić w menu.

    ??? tip "Podpowiedź 3"

        Jeśli odnośnik pokazuje błąd „nie znaleziono”, porównaj `href`
        z nazwą pliku na dysku litera po literze — małe litery, bez
        spacji, rozszerzenie `.html`, oba pliki w tym samym folderze.

!!! note "Ćwiczenie 4. Lista, tabela, obraz, odnośnik, mapa"

    Na jednej z podstron wstaw: **listę** z co najmniej trzema punktami,
    **tabelę** z nagłówkami i jednym wierszem danych, **obraz z opisem
    `alt`** (z folderu `obrazy`), **odnośnik zewnętrzny** (np. do artykułu
    o miejscu) oraz **osadzoną mapę**. Najpierw ułóż układ w okienku, potem
    przenieś do pliku.

    ??? tip "Podpowiedź 1"

        Zaczynaj od najprostszych elementów: lista (`ul` i trzy `li`),
        potem tabela. Po każdym kliknij **✓ Sprawdź**.

    ??? tip "Podpowiedź 2"

        Obraz: `<img src="obrazy/zamek.jpg" alt="krótki opis, co widać">`.
        Plik musi leżeć w folderze `obrazy`, a nazwa w `src` musi się
        z nim zgadzać co do litery. Odnośnik zewnętrzny zaczyna się od
        `https://`.

    ??? tip "Podpowiedź 3"

        Mapę znajdź w serwisie z mapami, wyszukaj swoją miejscowość
        i w opcji udostępniania wybierz osadzenie (kod HTML). Skopiowany
        znacznik `<iframe …></iframe>` wklej do `main` i dopisz `title`.

<div class="html-podglad" markdown="0" data-wysokosc="300">
<textarea hidden data-jezyk="html">
<main>
  <h2>Co zobaczyć</h2>
  <!-- lista z co najmniej 3 punktami -->
  <!-- tabela: wiersz nagłówków i wiersz danych -->
  <!-- obraz z opisem alt -->
  <!-- odnośnik zewnętrzny -->
  <!-- osadzona mapa (iframe) -->
</main>
</textarea>
<textarea hidden data-jezyk="testy">
[
  {"html": "ul li", "ile": 3, "opis": "lista ma co najmniej 3 punkty"},
  {"html": "table th", "opis": "tabela ma komórkę nagłówkową th"},
  {"html": "table td", "opis": "tabela ma komórkę danych td"},
  {"html": "img[alt]:not([alt=\"\"])", "opis": "obraz ma niepusty alt"},
  {"brak": "img:not([alt])", "opis": "żaden obraz nie jest bez alt"},
  {"html": "a[href^=\"http\"]", "opis": "jest odnośnik zewnętrzny"},
  {"html": "iframe[src]", "opis": "jest osadzona ramka (mapa)"}
]
</textarea>
</div>

!!! note "Ćwiczenie 5. Walidacja — popraw wszystkie Errors"

    **A.** W okienku poniżej jest strona z kilkoma błędami. Popraw je tak, żeby
    wszystkie wymagania w **✓ Sprawdź** były spełnione.

    **B.** Sprawdź w walidatorze W3C swój plik `index.html` (sekcja 6).
    Popraw **wszystkie Errors**, a ostrzeżenia przeczytaj. Zrób zrzut
    ekranu wyniku **bez błędów** i dołącz go do karty.

    **Uwaga.** Walidator mówi o poprawności zapisu; to, że przeszedłeś
    testy w okienku, **nie wystarcza** — okienko sprawdza tylko obecność
    elementów.

<div class="html-podglad" markdown="0" data-wysokosc="260">
<textarea hidden data-jezyk="html">
<!DOCTYPE html>
<html>
<head>
  <meta charset="UTF-8">
</head>
<body>
  <h1>Przewodnik</h1>
  <center>Witaj!</center>
  <img src="obrazy/zamek.jpg">
  <ul>
    <li>zamek
    <li>rynek
  </ul>
</body>
</html>
</textarea>
<textarea hidden data-jezyk="testy">
[
  {"html": "html[lang]", "opis": "html ma lang"},
  {"html": "title", "opis": "jest title"},
  {"brak": "center", "opis": "nie ma przestarzałego znacznika center"},
  {"brak": "img:not([alt])", "opis": "obraz ma alt"}
]
</textarea>
</div>

---

## Sprawdź się

<div class="quiz" markdown="0">
<script type="application/json">
[
  {
    "pytanie": "Która część kodu <a href=\"atrakcje.html\">Atrakcje</a> jest atrybutem?",
    "opcje": ["a", "href=\"atrakcje.html\"", "Atrakcje", "</a>"],
    "poprawna": 1,
    "wyjasnienie": "Atrybut to dodatkowa informacja w znaczniku otwierającym: nazwa (href) i wartość w cudzysłowie. „Atrakcje” to treść elementu, a </a> — znacznik zamykający."
  },
  {
    "pytanie": "Który znacznik zawiera widoczną treść strony?",
    "opcje": ["<head>", "<title>", "<body>", "<meta>"],
    "poprawna": 2,
    "wyjasnienie": "Widoczną treść zawiera body. Head przechowuje informacje o stronie (tytuł, kodowanie), które nie są wyświetlane w oknie strony."
  },
  {
    "pytanie": "Po co w head jest <meta charset=\"UTF-8\">?",
    "opcje": [
      "Żeby strona miała tytuł",
      "Żeby polskie litery wyświetlały się poprawnie",
      "Żeby strona była szybsza",
      "Żeby strona miała kolory"
    ],
    "poprawna": 1,
    "wyjasnienie": "Określa kodowanie znaków. Bez niego (lub przy innym kodowaniu pliku) polskie litery mogą zamienić się w krzaczki."
  },
  {
    "pytanie": "Który element jest przeznaczony na menu z odnośnikami do podstron?",
    "opcje": ["<main>", "<nav>", "<footer>", "<table>"],
    "poprawna": 1,
    "wyjasnienie": "Menu nawigacyjne zapisujemy w nav. Main to główna treść, footer — stopka, table — tabela danych."
  },
  {
    "pytanie": "Jak zapisać odnośnik do podstrony kontakt.html, która leży w tym samym folderze?",
    "opcje": [
      "<a src=\"kontakt.html\">Kontakt</a>",
      "<a href=\"kontakt.html\">Kontakt</a>",
      "<link href=\"kontakt.html\">Kontakt</link>",
      "<a href=Kontakt.HTML>Kontakt</a>"
    ],
    "poprawna": 1,
    "wyjasnienie": "Adres odnośnika to atrybut href, a w tym samym folderze wystarczy nazwa pliku. src jest do obrazów, a wielkość liter w nazwie pliku musi się zgadzać."
  },
  {
    "pytanie": "Do czego służy atrybut alt w elemencie <img>?",
    "opcje": [
      "Do wyboru rozmiaru obrazu",
      "Do podania ścieżki do pliku",
      "Do opisania obrazu (dla czytnika ekranu i gdy obraz się nie wczyta)",
      "Do dodania ramki wokół obrazu"
    ],
    "poprawna": 2,
    "wyjasnienie": "alt opisuje obraz słowami. Ścieżkę podaje się w src, a wygląd (rozmiar, ramka) ustawia się w CSS. Obraz bez alt jest błędem w walidatorze."
  },
  {
    "pytanie": "Ile elementów <li> ma lista <ul><li>zamek</li><li>rynek</li><li>park</li></ul>?",
    "odpowiedz": ["3", "trzy"],
    "wyjasnienie": "Każdy punkt listy to osobny element li — tu zamek, rynek i park, czyli trzy."
  },
  {
    "pytanie": "Przeglądarka wyświetla twoją stronę bez problemu. Czy to znaczy, że kod jest poprawny?",
    "opcje": [
      "Tak, bo gdyby były błędy, strona by się nie wyświetliła",
      "Nie — przeglądarka naprawia wiele błędów po cichu, a poprawność sprawdza walidator",
      "Tak, jeśli strona ma kolory",
      "Nie — poprawny kod nigdy nie wyświetla się w przeglądarce"
    ],
    "poprawna": 1,
    "wyjasnienie": "Przeglądarki są tolerancyjne i zgadują, co autor miał na myśli. Dlatego kod sprawdza się walidatorem W3C — Errors poprawiasz, Warnings czytasz."
  },
  {
    "pytanie": "Jak zapisać w treści strony znak <, żeby przeglądarka nie wzięła go za początek znacznika?",
    "odpowiedz": ["&lt;"],
    "wyjasnienie": "Encja &lt; (od ang. less than) zastępuje znak <. Analogicznie &gt; zastępuje >, a &amp; zastępuje &."
  }
]
</script>
</div>

## Karta pracy

Wypełnij kartę na tej stronie, a potem pobierz gotowy dokument Worda i oddaj
go przez **Zadania domowe w dzienniku VULCAN**. Do zrzutów ekranu wystarczy
klawisz ++print-screen++ albo ++win+shift+s++. Do karty dołącz też
**pliki `index.html` i drugą podstronę** (sekcja „Załączniki” w karcie).

<div class="kp-podsumowanie" data-karta="podstawy-html"></div>

<span id="karta" class="kp-kotwica"></span>

???+ karta "Rozwiń kartę pracy"

    <div class="karta-pracy" data-karta="podstawy-html"></div>

---

*Nazwy plików i zasady zapisu to ustalenia tego projektu szkolnego. Dalej
w dziale: podstawy CSS, publikacja i ocena strony WWW.*
