# Publikacja i ocena strony WWW

!!! abstract "O tym temacie"

    **1 godzina lekcyjna** · Dział III. Tworzenie stron internetowych
    · podstawa programowa **I.1, II.2, II.3.f**

    Twoja strona z poprzednich lekcji działa na twoim komputerze — nikt inny
    jej nie zobaczy. Dziś **sprawdzisz ją listą kontrolną**, **wybierzesz usługę
    hostingową**, **opublikujesz stronę** w GitHub Pages i **ocenisz**, czy
    realizuje cel z projektu.

    **Ta lekcja:** sekcje 1–5, ćwiczenia 1–4 i karta pracy.

??? rozgrzewka "Na rozgrzewkę — 3 minuty, bez zaglądania"

    Odpowiedz w zeszycie, zanim zaczniesz nowy temat. Odpowiedzi rozwiń
    dopiero wtedy, gdy wszyscy skończą — nie liczą się do oceny.

    1. **Z poprzedniej lekcji.** Jakim elementem podłączasz arkusz `style.css` do strony i w której części dokumentu go umieszczasz?
    2. **Sprzed kilku tygodni.** Dlaczego strona główna nazywa się `index.html`, a do czego służy walidator HTML?
    3. **Z dawniejszych tematów.** Co wypisze `sorted([3, 1, 2])` i czy zmieni listę, na której go wywołano?

    ??? success "Odpowiedzi"

        1. Elementem `<link rel="stylesheet" href="style.css">` w `head`.
        2. Serwer otwiera plik `index.html`, gdy w adresie nie ma nazwy pliku.
           Walidator sprawdza poprawność zapisu kodu — wskazuje m.in. niezamknięte znaczniki.
        3. `[1, 2, 3]` — `sorted` zwraca **nową** posortowaną listę, a oryginalnej nie zmienia
           (zmienia ją dopiero `lista.sort()`).

!!! success "Kryteria sukcesu — sprawdź się na koniec lekcji"

    Po tej lekcji:

    1. Wyjaśnię, czym są serwer WWW, domena i adres URL.
    2. Sprawdzę stronę listą kontrolną i zwalidowanymi plikami HTML i CSS.
    3. Porównam usługi hostingowe według kryteriów (koszt, konto, wiek, adres, trwałość) i uzasadnię wybór.
    4. Opublikuję stronę w internecie i otworzę ją z innego urządzenia pod własnym adresem.
    5. Ocenię stronę (swoją lub koleżeńską) według celu z projektu i wskażę, co poprawić.

!!! tip "Jak pracować na tej lekcji"

    Pracujesz na **własnych plikach** z poprzednich lekcji: `index.html`,
    podstronach, `style.css` i folderze `obrazy`. Okienko w ćwiczeniu 1
    pokazuje tylko typowe błędy, które łatwo przeoczyć. Do karty pracy
    dołącz zrzuty ekranu (++print-screen++ albo ++win+shift+s++).
    **Zanim odsłonisz odpowiedź**, przewiduj.

## 1. Serwer, domena, adres URL

Plik na twoim dysku ma adres w stylu `C:\Users\ola\strona\index.html` — działa
tylko na tym komputerze. Żeby stronę zobaczył ktoś inny, jej pliki muszą
leżeć na **serwerze WWW**: komputerze, który jest stale włączony, podłączony
do internetu i wysyła pliki każdemu, kto o nie poprosi. Wynajęcie miejsca na
takim serwerze to **hosting**.

Adres strony (**URL**) składa się z części:

```text
https://ola.github.io/przewodnik/atrakcje.html
└─┬──┘   └────┬────┘ └───┬────┘ └─────┬──────┘
protokół   domena     folder     plik
```

- **protokół** `https` — połączenie szyfrowane,
- **domena** — czytelna nazwa serwera (komputery w sieci mają numery, a domena to nazwa zamiast numeru),
- **ścieżka** — folder i plik na serwerze; gdy nazwy pliku brak, serwer otwiera `index.html`.

!!! question "Przewiduj"

    Wpisujesz w przeglądarce `https://ola.github.io/przewodnik/`. Który plik
    otworzy serwer?

    ??? success "Odpowiedź"

        `index.html` z folderu `przewodnik`. Dlatego strona główna zawsze
        nazywa się `index.html`.

## 2. Przed publikacją — lista kontrolna

Błąd na stronie opublikowanej widzą wszyscy, więc **przed wysłaniem** przejdź listę.
Każdy punkt sprawdź na własnych plikach.

- [ ] Strona główna to plik `index.html`.
- [ ] Wszystkie nazwy plików są **małymi literami**, bez spacji i polskich znaków (`o-mnie.html`, nie `O mnie.html`).
- [ ] Nazwy w kodzie zgadzają się z nazwami plików co do litery (`style.css` w `href` = plik `style.css`).
- [ ] Ścieżki są **względne** (`obrazy/zamek.jpg`), nie takie jak `C:\Users\…`.
- [ ] Każdy obraz ma `alt`, a plik obrazu leży w folderze `obrazy`.
- [ ] W każdym pliku HTML jest `<meta charset="UTF-8">` i `<title>`.
- [ ] Każda podstrona ma odnośnik do pozostałych (menu) i każdy odnośnik działa.
- [ ] HTML przeszedł walidator W3C **bez Errors** (`https://validator.w3.org/` → *Validate by File Upload*).
- [ ] CSS przeszedł walidator CSS **bez Errors** (`https://jigsaw.w3.org/css-validator/` → *By file upload*).
- [ ] Na stronie nie ma danych, których nie chcesz pokazywać światu (adres domowy, telefon, zdjęcia osób bez ich zgody).

!!! warning "Serwer to nie twój komputer"

    Windows nie odróżnia `Style.css` od `style.css`, a serwer — **tak**.
    Strona, która wygląda dobrze u ciebie, po publikacji może stracić wszystkie
    style, bo `href="style.css"` nie znajdzie pliku `Style.css`. Podobnie ścieżka
    `C:\Users\…` istnieje tylko na twoim dysku.

!!! question "Przewiduj"

    Na dysku masz plik `Style.css`, a w kodzie `<link rel="stylesheet" href="style.css">`.
    Na komputerze strona ma style. Co zobaczysz po publikacji na serwerze?

    ??? success "Odpowiedź"

        Stronę **bez stylów** — serwer szuka pliku `style.css`, a taki nie istnieje
        (jest `Style.css`). Wystarczy zmienić nazwę pliku na `style.css`.

## 3. Wybór usługi hostingowej

Usług hostingowych jest wiele. Wybierając, porównuj je według **kryteriów**,
a nie według tego, która jest najgłośniejsza:

| Kryterium | Pytanie |
| --- | --- |
| koszt | czy jest bezpłatna, czy płatna i ile? |
| konto | czy trzeba się zarejestrować (i podać e-mail)? |
| wiek | od ilu lat można założyć konto? |
| adres | jak wygląda adres i czy możesz go wybrać? |
| trwałość | jak długo strona będzie dostępna i kto ją może usunąć? |
| kontrola | kto widzi twoje pliki i kto decyduje, co jest na stronie? |

Dla porównania — dwie możliwości, które znasz z tej lekcji:

| Kryterium | GitHub Pages | serwer w pracowni (`python -m http.server`) |
| --- | --- | --- |
| koszt | bezpłatnie (dla stron w publicznych repozytoriach) | bezpłatnie |
| konto | potrzebne konto na github.com | niepotrzebne |
| wiek | konto od 13. roku życia | bez ograniczeń |
| adres | `https://<login>.github.io/<repozytorium>/` | `http://<numer-komputera>:8000/` — tylko w sieci szkolnej |
| trwałość | stoi, dopóki istnieje repozytorium | tylko wtedy, gdy program działa |
| kontrola | pliki są **publiczne** dla wszystkich | widać je tylko w sieci lokalnej |

!!! note "Serwer w pracowni — do próby"

    Serwer w pracowni uruchomisz poleceniem `python -m http.server 8000`
    w folderze ze stroną (to samo Python z działu II). Strona jest wtedy pod
    adresem `http://localhost:8000/` na tym komputerze. Dla innych komputerów
    dostępność zależy od sieci i zapory — **nie** jest to publikacja
    w internecie, tylko dobry sposób na **próbę** przed publikacją.

!!! info "Co z innymi usługami"

    Przed wyborem usługi sprawdź w jej regulaminie: czy wymaga konta, jak długo
    przechowuje stronę, czy dodaje reklamy i od jakiego wieku można z niej
    korzystać. Nie zakładaj tego z góry.

## 4. Publikacja krok po kroku — GitHub Pages

GitHub Pages to ten sam mechanizm, na którym działa strona, którą czytasz.

1. Zaloguj się na [github.com](https://github.com) (konto zakłada się od 13. roku życia).
2. Utwórz **publiczne** repozytorium, np. `przewodnik`.
3. *Add file → Upload files*: przeciągnij `index.html`, pozostałe podstrony, `style.css` i folder `obrazy`. Kliknij *Commit changes*.
4. *Settings → Pages*: w *Build and deployment* wybierz *Deploy from a branch*, gałąź `main`, folder `/ (root)` i *Save*.
5. Po minucie lub dwóch strona będzie pod adresem `https://<twój-login>.github.io/przewodnik/`.
6. **Otwórz adres na telefonie** (albo na innym komputerze) i kliknij wszystkie odnośniki w menu.

!!! warning "Repozytorium jest publiczne"

    Wszystko, co wgrasz, widzi każdy. Nie wgrywaj niczego, czego nie chcesz
    pokazać światu: dokumentów, haseł ani zdjęć osób, które nie wyraziły na to
    zgody. Jako nazwy użytkownika i repozytorium nie używaj pełnego imienia
    i nazwiska, jeśli nie chcesz, żeby było w adresie.

!!! tip "Jak poprawić opublikowaną stronę"

    Zmieniasz plik na swoim komputerze, a potem w repozytorium: *Add file →
    Upload files* i wgrywasz **ten sam plik pod tą samą nazwą** — nowa wersja
    zastępuje starą. Odczekaj chwilę i odśwież stronę (++ctrl+f5++).

!!! note "Gdy nie możesz założyć konta"

    Jeśli nie możesz założyć konta, opisz w karcie pracy kroki publikacji
    własnymi słowami, a stronę pokaż nauczycielowi na własnym komputerze —
    otwartą przez serwer z `python -m http.server`.

### Najczęstsze błędy po publikacji

| Objaw | Przyczyna | Co zrobić |
| --- | --- | --- |
| strona bez stylów | `Style.css` zamiast `style.css` albo zła ścieżka w `href` | porównaj nazwę pliku i `href` co do litery |
| brakujące obrazy | zła wielkość liter w nazwie, ścieżka `C:\…` albo nie wgrano folderu `obrazy` | użyj ścieżek względnych i wgraj folder |
| „404 — There isn't a GitHub Pages site here” | Pages nie włączono albo upłynęło za mało czasu | sprawdź *Settings → Pages*, odczekaj 2 minuty |
| zamiast strony lista plików lub 404 | brak pliku `index.html` w głównym folderze | wgraj `index.html` do głównego folderu repozytorium |
| podstrona nie otwiera się | w menu `href="O mnie.html"` albo literówka | sprawdź nazwy, bez spacji i wielkich liter |

## 5. Ocena strony — czy realizuje cel?

Strona może być **poprawna** (walidator nie ma uwag) i mimo to **nie spełniać swojego
zadania**. Dlatego oceniasz ją według celu i odbiorcy z projektu
(sekcja o celu z tematu „Projekt strony internetowej”).

| Kryterium | Pytanie kontrolne |
| --- | --- |
| cel i odbiorca | czy od razu wiadomo, o czym jest strona i dla kogo? |
| treść | czy są wszystkie zaplanowane podstrony i czy teksty są zrozumiałe? |
| nawigacja | czy z każdej podstrony da się dojść do pozostałych? |
| wygląd | czy kolory z palety są użyte spójnie, a tekst czytelny (kontrast)? |
| telefon | czy strona da się czytać na telefonie, bez przewijania w bok? |
| dostępność | czy obrazy mają `alt`, a nagłówki tworzą sensowny układ? |
| poprawność | czy walidatory HTML i CSS nie zgłaszają błędów? |

Przy ocenie koleżeńskiej zasada jest prosta: **oceniasz stronę, nie osobę**.
Napisz jedną rzecz, która działa dobrze, i jedną, którą warto poprawić — razem
z uzasadnieniem.

---

## Ćwiczenia

Ćwiczenie 1 to **minimum**, ćwiczenie 2 — na ocenę dobrą, ćwiczenie 3 — na bardzo
dobrą, ćwiczenie 4 jest dla chętnych i zapowiada zadania na ocenę celującą.
Odpowiedzi do karty zapisujesz pod koniec strony.

!!! note "Ćwiczenie 1. Lista kontrolna i walidacja obu plików"

    **A.** W okienku jest strona z błędami, które łatwo przeoczyć. Popraw ją tak,
    żeby wszystkie wymagania w **✓ Sprawdź** były spełnione.

    **B.** Przejdź listę kontrolną z sekcji 2 na **własnych plikach**, zwaliduj
    `index.html` i `style.css` (sekcja 2) i wpisz wyniki do karty pracy.

    ??? tip "Podpowiedź 1"

        Przeczytaj nazwy plików w `href` i `src` na głos: czy któraś zaczyna się
        od wielkiej litery albo zawiera spację?

    ??? tip "Podpowiedź 2"

        Obraz bez `alt` łatwo przeoczyć — sprawdź każdy znacznik `img` osobno.

    ??? tip "Podpowiedź 3"

        Brak `lang` w `<html>` i brak `<title>` w `head` też są na liście.

<div class="html-podglad" markdown="0" data-wysokosc="320">
<textarea hidden data-jezyk="html">
<!DOCTYPE html>
<html>
<head>
  <meta charset="UTF-8">
  <link rel="stylesheet" href="Style.css">
</head>
<body>
  <h1>Przewodnik po okolicy</h1>
  <img src="C:\Users\ola\zamek.jpg">
  <a href="o mnie.html">O mnie</a>
</body>
</html>
</textarea>
<textarea hidden data-jezyk="css">
body { font-family: Arial, sans-serif; }
</textarea>
<textarea hidden data-jezyk="testy">
[
  {"html": "html[lang]", "opis": "znacznik html ma atrybut lang"},
  {"html": "title", "opis": "w head jest title"},
  {"html": "link[href='style.css']", "opis": "arkusz podłączony jako style.css (małymi literami)"},
  {"brak": "img:not([alt])", "opis": "każdy obraz ma alt"},
  {"brak": "img[src*='C:']", "opis": "obraz nie ma ścieżki z dysku C:"},
  {"brak": "a[href*=' ']", "opis": "odnośniki nie mają spacji w adresie"}
]
</textarea>
</div>

!!! note "Ćwiczenie 2. Wybierz hosting i uzasadnij"

    Na podstawie tabeli z sekcji 3 wybierz **jedną z dwóch** usług
    (GitHub Pages albo serwer w pracowni) dla swojej strony „Przewodnik
    po mojej okolicy”. W karcie wypełnij tabelę porównania i napisz **uzasadnienie**
    — co jest dla ciebie najważniejsze (np. trwały adres, brak konta, prywatność)
    i z czego rezygnujesz.

    ??? tip "Podpowiedź 1"

        Zacznij od pytania „kto ma zobaczyć moją stronę?”. Jeśli tylko klasa
        na lekcji — wystarczy serwer w pracowni.

    ??? tip "Podpowiedź 2"

        Jeśli strona ma być dostępna dla rodziny i znajomych w domu, potrzebny
        jest adres w internecie.

    ??? tip "Podpowiedź 3"

        Uzasadnienie to **powód z tabeli**, np. „wybieram …, bo …, mimo że …”.
        Samo „bo jest lepsze” nie wystarcza.

!!! note "Ćwiczenie 3. Opublikuj i sprawdź z innego urządzenia"

    Opublikuj stronę w GitHub Pages według sekcji 4. Gdy działa, **otwórz adres
    na telefonie** (albo innym komputerze), kliknij wszystkie odnośniki w menu
    i zrób zrzut ekranu. Adres wpisz do karty pracy.

    ??? tip "Podpowiedź 1"

        Jeśli po kilku minutach pojawia się 404, sprawdź *Settings → Pages*:
        musi być wybrana gałąź `main` i folder `/ (root)`.

    ??? tip "Podpowiedź 2"

        Brak stylów oznacza prawie zawsze `Style.css` zamiast `style.css` albo
        zły `href`. Porównaj nazwę pliku w repozytorium z kodem co do litery.

    ??? tip "Podpowiedź 3"

        Plik poprawiasz na komputerze, wgrywasz **pod tą samą nazwą** i odświeżasz
        stronę przez ++ctrl+f5++.

!!! note "Ćwiczenie 4 (dla chętnych). Oceń stronę koleżanki lub kolegi"

    Otwórz opublikowaną stronę kolegi lub koleżanki i oceń ją według tabeli
    z sekcji 5. Napisz jedną rzecz, która działa dobrze, i jedną do poprawy,
    z uzasadnieniem. Podyskutujcie, czy strona realizuje swój cel.

---

## Sprawdź się

<div class="quiz" markdown="0">
<script type="application/json">
[
  {
    "pytanie": "Czym jest serwer WWW?",
    "opcje": [
      "Komputer stale włączony i podłączony do internetu, który wysyła pliki strony każdemu, kto o nie poprosi",
      "Program do pisania stron",
      "Przeglądarka internetowa",
      "Plik z arkuszem stylów"
    ],
    "poprawna": 0,
    "wyjasnienie": "Serwer udostępnia pliki strony innym komputerom. Przeglądarka jest po stronie odbiorcy."
  },
  {
    "pytanie": "Jak nazywa się plik, który serwer otwiera, gdy w adresie nie ma nazwy pliku?",
    "odpowiedz": ["index.html", "index"],
    "wyjasnienie": "Serwer domyślnie otwiera index.html — dlatego strona główna zawsze tak się nazywa."
  },
  {
    "pytanie": "W adresie https://ola.github.io/przewodnik/ częścią „domena” jest:",
    "opcje": ["https", "ola.github.io", "przewodnik", "/"],
    "poprawna": 1,
    "wyjasnienie": "https to protokół, ola.github.io to domena (nazwa serwera), a /przewodnik/ to ścieżka do folderu."
  },
  {
    "pytanie": "Na komputerze strona ma style, a po publikacji ich nie ma. W repozytorium jest plik Style.css, w kodzie href=\"style.css\". Co jest przyczyną?",
    "opcje": [
      "Serwer nie obsługuje CSS",
      "Serwer rozróżnia wielkie i małe litery, więc nie znajduje pliku style.css",
      "Zbyt długa nazwa pliku",
      "Brak znacznika meta charset"
    ],
    "poprawna": 1,
    "wyjasnienie": "Windows nie odróżnia wielkości liter, a serwer tak. Nazwy pliku i ścieżki muszą zgadzać się co do litery."
  },
  {
    "pytanie": "Która ścieżka do obrazu zadziała także po opublikowaniu strony?",
    "opcje": [
      "C:\\Users\\ola\\strona\\zamek.jpg",
      "obrazy/zamek.jpg",
      "file:///C:/strona/zamek.jpg",
      "D:\\zamek.jpg"
    ],
    "poprawna": 1,
    "wyjasnienie": "Ścieżka względna (obrazy/zamek.jpg) działa wszędzie tam, gdzie ten sam układ folderów. Ścieżki z dysku istnieją tylko na twoim komputerze."
  },
  {
    "pytanie": "Który wniosek NIE wynika z tego, że walidator HTML nie zgłasza błędów?",
    "opcje": [
      "Kod jest zapisany poprawnie składniowo",
      "Strona na pewno realizuje swój cel i jest czytelna",
      "Znaczniki są prawidłowo zamknięte",
      "Nie ma błędów, które zgłasza walidator"
    ],
    "poprawna": 1,
    "wyjasnienie": "Walidator sprawdza poprawność zapisu, a nie treść, czytelność ani zgodność z celem strony — to ocena człowieka."
  },
  {
    "pytanie": "Który z poniższych elementów jest kryterium wyboru usługi hostingowej?",
    "opcje": [
      "kolor tła strony",
      "koszt, wymagane konto, minimalny wiek, trwałość adresu",
      "liczba akapitów na stronie",
      "nazwa przeglądarki ucznia"
    ],
    "poprawna": 1,
    "wyjasnienie": "Kryteria hostingu to m.in. koszt, konto, wiek, adres i trwałość. Wygląd strony nie ma tu znaczenia."
  },
  {
    "pytanie": "Repozytorium w GitHub Pages jest publiczne. Co z tego wynika?",
    "opcje": [
      "Pliki widzi tylko właściciel",
      "Pliki widzi każdy, więc nie wgrywa się nic, czego nie chce się pokazać światu",
      "Pliki widzi tylko nauczyciel",
      "Strona znika po tygodniu"
    ],
    "poprawna": 1,
    "wyjasnienie": "Publiczne znaczy: dostępne dla wszystkich w internecie. Nie wgrywaj danych osobistych ani zdjęć bez zgody osób na nich."
  },
  {
    "pytanie": "Co z poniższych oceni człowiek, a czego nie sprawdzi walidator?",
    "opcje": [
      "Czy znaczniki są zamknięte",
      "Czy strona jest zrozumiała dla odbiorcy i realizuje cel z projektu",
      "Czy właściwości CSS mają poprawne nazwy",
      "Czy w kodzie jest literówka w nazwie znacznika"
    ],
    "poprawna": 1,
    "wyjasnienie": "O tym, czy strona spełnia cel i jest czytelna, decyduje człowiek na podstawie kryteriów oceny."
  }
]
</script>
</div>

## Karta pracy

Wypełnij kartę na tej stronie, a potem pobierz gotowy dokument Worda i oddaj
go przez **Zadania domowe w dzienniku VULCAN**. Do zrzutów ekranu wystarczy
klawisz ++print-screen++ albo ++win+shift+s++. Do karty dołącz też pliki
**`index.html`** i **`style.css`** (sekcja „Załączniki” w karcie).

<div class="kp-podsumowanie" data-karta="publikacja-strony"></div>

<span id="karta" class="kp-kotwica"></span>

???+ karta "Rozwiń kartę pracy"

    <div class="karta-pracy" data-karta="publikacja-strony"></div>

---

*Zasady nazewnictwa plików to ustalenia tego projektu szkolnego. Dalej w dziale:
projekt multimedialny (dział IV).*
