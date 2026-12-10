# Plan — klasa 2LOA, Dział III. Tworzenie stron internetowych (6 h)

## Kontekst

Dział III (6 h) ma cztery tematy, w spisie `docs/klasa-2/index.md` jeszcze „w przygotowaniu”:
`projekt-strony` (1 h), `podstawy-html` (2 h), `podstawy-css` (2 h), `publikacja-strony` (1 h).
Podstawa programowa z tabeli działu: wszystkie I.1, II.2, II.3.f; projekt dodatkowo IV.3.
Wszystkie cztery tematy budują jedną stronę ucznia: projekt → HTML → CSS → walidacja i publikacja.

---

## 1. Wymagania → tematy

| Ocena | Wymaganie (dosłownie z `wymagania-i-bhp.md`) | Temat | Gdzie sprawdzane |
| :---: | --- | --- | --- |
| 2 | zna etapy tworzenia strony WWW | projekt-strony | quiz, karta z1 |
| 2 | z pomocą nauczyciela tworzy szablon strony WWW | podstawy-html (l. 1) | ćw. 1 (szkielet z luk), karta |
| 2 | wie, czym są kaskadowe arkusze stylów | podstawy-css (l. 1) | Przewiduj, quiz |
| 2 | waliduje kod HTML strony | podstawy-html (l. 2) | ćw. walidacja, karta (zrzut) |
| 3 | planuje etapy tworzenia strony WWW | projekt-strony | karta z2 (harmonogram 4 lekcji) |
| 3 | samodzielnie tworzy szablon prostej strony WWW | podstawy-html (l. 1) | ćw. 2 (szkielet bez podpowiedzi) |
| 3 | analizuje reguły CSS z pomocą nauczyciela | podstawy-css (l. 1) | ćw. „selektor–właściwość–wartość” z podpowiedziami |
| 3 | waliduje arkusz CSS strony | podstawy-css (l. 2) | ćw. walidacja CSS, karta (zrzut) |
| 4 | przygotowuje projekt prostej witryny WWW | projekt-strony | karta z3 (mapa witryny + makieta) |
| 4 | samodzielnie tworzy szablon strony WWW | podstawy-html | ćw. 3 (druga podstrona, ten sam szablon) |
| 4 | analizuje reguły CSS | podstawy-css | „Przewiduj” kaskada/specyficzność, ćw. 4 |
| 4 | dokonuje wyboru usługi hostingowej | publikacja-strony | karta: tabela porównania + uzasadnienie |
| 5 | przygotowuje projekt witryny WWW | projekt-strony | karta z4 (kilka podstron, nawigacja, paleta, treści) |
| 5 | wstawia elementy do dokumentu HTML | podstawy-html (l. 2) | ćw. 4 (lista, tabela, obraz z `alt`, odnośnik, osadzona mapa/wideo) |
| 5 | projektuje wygląd typowych elementów strony | podstawy-css (l. 2) | ćw. 5 (nagłówek, menu, stopka, karta/ramka) |
| 5 | publikuje stronę WWW na serwerze | publikacja-strony | ćw. publikacja, adres w karcie |
| 6 | projektuje witrynę na urządzenia mobilne | zadania6 (A) | — |
| 6 | definiuje główne składowe strony WWW | zadania6 (A) + wzmianka w podstawy-html (`header/nav/main/footer`) | — |
| 6 | dostosowuje wygląd strony do różnych urządzeń | zadania6 (B) | — |
| 6 | ocenia stronę WWW pod względem realizacji założonego celu | zadania6 (C) | — |

Wymagania na 6 nie wchodzą do tematów (zgodnie z CLAUDE.md) — trafiają do `narzedzia/zadania6.json`,
klucz „Dział III. Tworzenie stron internetowych”, trzy zadania:
**A** projekt wersji mobilnej + opis składowych strony, **B** reguły `@media` (telefon/komputer),
**C** ocena własnej (lub koleżeńskiej) strony wg celu z projektu — lista kryteriów i poprawki.
Semantyczne `header/nav/main/footer` i tak są w szablonie z tematu HTML (to ułatwia, nie zastępuje zadania A).

---

## 2. Tematy

### Wspólna strona ucznia: „Przewodnik po mojej okolicy”

- Mini-witryna: `index.html` + co najmniej jedna podstrona (`atrakcje.html` lub podobna), `style.css`,
  folder `obrazy/`. Nazwy plików małymi literami, bez spacji i polskich znaków.
- Temat strony = miejscowość lub okolica ucznia (przewodnik). Uczeń może wybrać inny temat, ale
  wtedy traci most do działu IV.
- Pliki zaczyna z gotowego zestawu startowego: `docs/pliki/strona-start-2loa.zip`
  (szkielet HTML5 z komentarzami `<!-- TODO -->`, pusty `style.css`, bez obrazów) —
  generowany skryptem w `../_materialy-nauczycielskie/2LOA/` (jak pliki `.py` działu II).
- Każda lekcja kończy się zapisaniem stanu plików; karta pracy ma załączniki (`zalaczniki.js`,
  doczytywany przez `karta.js`) — uczeń dołącza `index.html` i `style.css`.

**Most do działu IV.** Wymagania działu IV mówią o planowaniu projektu, danych i kartogramach,
e-mapie, nagraniu wywiadu i **prezentacji** — strony WWW w nich nie ma. Strona nie może więc być
obowiązkową bazą działu IV, ale może być **pojemnikiem i miejscem pokazu**: temat przewodnika
wybrany w dziale III staje się tematem projektu, e-mapę (dział IV, „Spersonalizowana e-mapa”)
i nagranie (`<audio>`/`<video>`) da się osadzić na tej stronie. Decyzja — w „Do sprawdzenia”.

### 2.1 Projekt strony internetowej (`projekt-strony`, 1 h)

- **Plan (45 min):** rozgrzewka 3' · etapy tworzenia strony (cel → odbiorca → treści → mapa witryny →
  makieta → kod → walidacja → publikacja → ocena) 10' · analiza dwóch gotowych stron (co działa, co nie) 7' ·
  praca nad projektem własnego przewodnika 20' · quiz 5'.
- **Sekcje:** 1. Jak powstaje strona (etapy, kto co robi) · 2. Cel i odbiorca · 3. Mapa witryny
  (drzewo podstron) · 4. Makieta (szkic bloków: nagłówek, menu, treść, stopka; wersja telefon — tylko
  zapowiedź na 6) · 5. Treści i prawo (zdjęcia własne / wolne licencje — nawiązanie do „Prawa w sieci”) ·
  najczęstsze błędy.
- **Ćwiczenia:** 1 (min.) uporządkuj etapy (Przewiduj/kroki) · 2 (min.) harmonogram moich 4 lekcji ·
  3 (na 4) mapa witryny + makieta strony głównej · 4 (na 5) pełny projekt: podstrony, menu, paleta
  2–3 kolorów, czcionka, lista treści i źródeł obrazów — z trzema podpowiedziami.
- **Karta pracy (pola i `poziom`):** z1 `wybor`/`tabela` etapy w kolejności — ocena 2 · z2 `tabela`
  harmonogram lekcja→co zrobię — ocena 3 · z3 `zrzut` makieta (zdjęcie szkicu) + `tekst` mapa witryny — ocena 4 ·
  z4 `tabela` projekt: cel, odbiorca, podstrony, kolory, czcionka, źródła obrazów — ocena 5.
- **Rozgrzewka:** 1. (poprzedni temat — sortowanie) ile zamian wykona sortowanie bąbelkowe dla [3, 1, 2] ·
  2. (napisy) co wypisze `"<h1>".upper()` albo `len("<p>Ala</p>")` — „dziś: kod strony to też napis” ·
  3. (Dział I, prawo w sieci) czy wolno wstawić na swoją stronę zdjęcie z wyszukiwarki grafik.

### 2.2 Podstawy pracy z HTML-em (`podstawy-html`, 2 h)

- **Plan:** lekcja 1 — sekcje 1–3, ćw. 1–2; lekcja 2 — sekcje 4–6, ćw. 3–5, walidacja, karta.
- **Sekcje:** 1. Znacznik, element, atrybut (podgląd na żywo) · 2. Szkielet HTML5 (`<!DOCTYPE>`, `lang`,
  `meta charset`, `title`) · 3. Struktura: `header`, `nav`, `main`, `footer`, nagłówki `h1–h3`, akapity ·
  4. Listy, tabela, odnośniki (do podstrony i zewnętrzne), obraz z `alt` · 5. Osadzanie (mapa `iframe`,
  `audio/video` — zapowiedź działu IV) · 6. Walidator W3C HTML · najczęstsze błędy.
- **Ćwiczenia (z automatycznym sprawdzaniem — p. 3):** 1 (2, min.) uzupełnij szkielet z luk ·
  2 (3) napisz szkielet od zera: `h1`, `nav` z 2 linkami, `main`, `footer` · 3 (4) druga podstrona na tym
  samym szablonie, menu działa w obie strony · 4 (5) wstaw listę, tabelę, obraz z `alt`, odnośnik zewnętrzny,
  osadzoną mapę · 5 (2, wszyscy) walidacja: popraw wszystkie *Errors* — 3 podpowiedzi pod 3 i 4.
- **„Przewiduj”:** co pokaże przeglądarka przy niezamkniętym `<strong>`; co się stanie, gdy obraz ma złą ścieżkę.
- **Karta pracy:** z1 `tabela` znacznik → do czego służy — 2 · z2 `zrzut` walidator bez błędów — 2 ·
  z3 `tekst` kod `<nav>` z linkami do podstron — 3/4 · z4 `tekst` kod tabeli lub listy z treścią przewodnika — 5 ·
  załączniki: `index.html`, podstrona.
- **Rozgrzewka:** 1. (projekt-strony) wymień etapy po makiecie · 2. (wyszukiwanie wzorca) co zwróci
  `"<p>Ala</p>".find("</")` — „zamknięcie znacznika to wzorzec w tekście” · 3. (szyfrowanie) `ord("<")` →
  60 / dlaczego `<` w treści zapisujemy jako `&lt;` (znak „zastępczy” jak w szyfrze podstawieniowym).

### 2.3 Podstawy pracy z CSS-em (`podstawy-css`, 2 h)

- **Plan:** lekcja 1 — sekcje 1–3, ćw. 1–3; lekcja 2 — sekcje 4–6, ćw. 4–6, walidacja CSS, karta.
- **Sekcje:** 1. Po co CSS — oddzielenie treści od wyglądu; `<link>` do `style.css` · 2. Reguła:
  selektor { właściwość: wartość; } · 3. Selektory: znacznik, `.klasa`, `#id`, potomek (`nav a`) ·
  4. Kaskada i specyficzność — co wygrywa · 5. Kolory, czcionki, model pudełkowy (`margin`, `padding`,
  `border`) · 6. Typowe elementy: nagłówek, menu poziome (`display: flex`), stopka, ramka „ciekawostka” ·
  walidator CSS W3C · najczęstsze błędy.
- **Ćwiczenia:** 1 (2) podłącz `style.css`, zmień kolor tła i czcionkę · 2 (3, z pomocą) opisz 3 reguły:
  który element, co zmienia — z podpowiedziami · 3 (3) walidacja CSS · 4 (4) „Przewiduj”: który kolor wygra
  (kaskada, klasa vs znacznik) i wyjaśnij · 5 (5) zaprojektuj menu, nagłówek i stopkę wg palety z projektu ·
  6 (5) klasa `.ciekawostka` dla ramki — trzy podpowiedzi pod 4–6.
- **Karta pracy:** z1 `wybor` czym jest CSS — 2 · z2 `tabela` reguła → selektor / właściwość / wartość /
  co zmienia — 3 · z3 `zrzut` walidator CSS bez błędów — 3 · z4 `tekst` wyjaśnij, która reguła wygrywa — 4 ·
  z5 `zrzut` strona po stylizacji + `tekst` reguły menu — 5 · załącznik `style.css`.
- **Rozgrzewka:** 1. (podstawy-html) do czego służy `alt` · 2. (przetwarzanie napisów) co wypisze
  `"color: red".split(":")` — „reguła CSS to też para klucz–wartość” · 3. (funkcje) czym są parametr i wartość
  zwracana — „selektor wybiera, właściwość mówi co, wartość — jak”.

### 2.4 Publikacja i ocena strony WWW (`publikacja-strony`, 1 h)

- **Plan (45 min):** rozgrzewka 3' · lista kontrolna przed publikacją (walidacja HTML+CSS, `index.html`,
  wielkość liter w nazwach, ścieżki względne, `alt`) 10' · porównanie usług hostingowych 7' · publikacja 15' ·
  ocena strony wg celu z projektu (lista kryteriów, także koleżeńska) 7' · quiz 3'.
- **Sekcje:** 1. Serwer, domena, adres URL · 2. Przed publikacją — lista kontrolna (`- [ ]`, jak
  `lista-kontrolna.js` w inf-tt — tylko jeśli przeniesiony, inaczej zwykła lista) · 3. Wybór hostingu
  (tabela kryteriów: koszt, konto, wiek, reklamy, adres, trwałość) · 4. Publikacja krok po kroku (wariant
  wybrany przez nauczyciela) · 5. Ocena strony: czy realizuje cel z projektu · najczęstsze błędy
  (`Style.css` vs `style.css`, ścieżki `C:\…`).
- **Ćwiczenia:** 1 (2) lista kontrolna + walidacja obu plików · 2 (4) wybierz hosting z tabeli i uzasadnij ·
  3 (5) opublikuj i sprawdź z innego urządzenia · 4 (dla chętnych, zapowiedź 6) ocena strony koleżanki/kolegi.
- **Karta pracy:** z1 `tabela` lista kontrolna przed publikacją — 2/3 · z2 `tabela` porównanie 2 usług +
  `tekst` wybór — 4 · z3 `tekst` adres opublikowanej strony + `zrzut` z telefonu — 5.
- **Rozgrzewka:** 1. (podstawy-css) jak podłączyć `style.css` · 2. (podstawy-html) dlaczego strona główna
  nazywa się `index.html` / do czego służy walidator · 3. (Python, sortowanie lub Euklides) — powtórka
  działu II przed jego sprawdzianem (do uzgodnienia).

Do banku `docs/assets/rozgrzewki/klasa-2.json`: po 4–6 pytań na temat, nowe klucze w `kolejnosc` i `tytuly`.

---

## 3. Podgląd HTML/CSS i automatyczne sprawdzanie

### Przeniesienie `html-podglad.js` z inf-tt — **tak, warto**

- 111 wierszy, bez zależności; montuje się na `document$` (zgodny z `navigation.instant`, jak inne skrypty
  inf-lo). Ramka `iframe sandbox` bez skryptów — nic nie wychodzi ze strony ucznia.
- Ma przyciski „Telefon / Komputer” (szerokość 360 px) — przydatne do zadania na 6 (`@media`).
- Do przeniesienia: `docs/assets/js/html-podglad.js` (kopia), blok CSS z `../inf-tt/docs/assets/extra.css`
  (od komentarza „podgląd HTML i CSS na żywo”, ok. 40 wierszy) do `docs/assets/extra.css`, wpis
  w `extra_javascript` w `mkdocs.yml`, opis składni w AGENTS.md sekcja 6.
- Składnia autorska: `<div class="html-podglad" markdown="0" data-wysokosc="…">` + ukryte `<textarea>`
  z `data-jezyk="html"` / `"css"` (nie `<script>` — opisane w nagłówku pliku).

### Automatyczne sprawdzanie — **da się, bez serwera**

Rozszerzenie podglądu o trzecie ukryte pole `data-jezyk="testy"` z JSON-em (analogicznie do `py-testy`
w konsoli Pythona) i przycisk „✓ Sprawdź”:

```json
[
 {"html": "h1", "opis": "jest nagłówek <h1>"},
 {"html": "nav a", "ile": 2, "opis": "w <nav> są co najmniej 2 odnośniki"},
 {"brak": "img:not([alt])", "opis": "każdy obraz ma alt"},
 {"css": "p", "opis": "jest reguła dla p"},
 {"css": "nav a", "wlasciwosc": "color", "opis": "linki w menu mają kolor"}
]
```

- HTML: `DOMParser` na tekście z pola → `querySelectorAll(selektor)` (nie trzeba sięgać do ramki,
  której sandbox i tak by nie pozwolił).
- CSS: `new CSSStyleSheet()` + `replaceSync(css)` → przejście po `cssRules` (także wewnątrz `@media`),
  porównanie `selectorText` (po podziale przecinkami) i `style.getPropertyValue(…)`.
- Wynik: lista ✓/✗ z `opis`, bez oceny i bez wysyłania; ok. 60–80 nowych wierszy.
- Ograniczenia (napisać uczniom): `DOMParser` naprawia błędy po cichu, więc testy **nie zastępują**
  walidatora W3C; sprawdzają obecność, nie wygląd.
- Wariant minimum, gdyby rozszerzenie odpadło: sam podgląd + lista kontrolna do odhaczenia.

Opcjonalnie (do decyzji): przycisk „Pobierz jako index.html” i zapamiętywanie kodu ucznia
w `localStorage` pod `data-klucz` — wtedy cały dział da się zrobić w przeglądarce, bez edytora.

---

## 4. Walidacja i publikacja

### Walidacja (bez konta)

- HTML: `https://validator.w3.org/` — *Validate by File Upload* (tak już opisuje inf-tt).
- CSS: walidator CSS W3C (`https://jigsaw.w3.org/css-validator/`) — wgranie pliku lub wklejenie kodu.
- W stronach tematu: instrukcja „Errors trzeba poprawić, Warnings przeczytać” + zrzut do karty pracy.

### Publikacja — 3 możliwości (wybór w „Do sprawdzenia”)

| Wariant | Zalety | Wady |
| --- | --- | --- |
| **A. GitHub Pages, konto ucznia** (instrukcja jest w inf-tt, temat „Tworzenie stron internetowych”, sekcja 10) | prawdziwa publikacja, trwały adres, ten sam mechanizm co serwis lekcji | wymaga konta ucznia (inf-tt podaje: od 13. roku życia) i e-maila; czas na zakładanie kont na lekcji |
| **B. Nauczyciel publikuje za uczniów** — jedno repozytorium „galeria” na koncie nauczyciela, uczniowie oddają pliki w załącznikach karty, nauczyciel wgrywa je do folderów `uczen-NN/` | **zero kont uczniów**; pełna kontrola, co trafia do sieci; jeden adres na klasę | praca po stronie nauczyciela; uczeń nie wykonuje publikacji sam → wymaganie na 5 „publikuje stronę na serwerze” trzeba zrealizować inaczej (np. wariant C na lekcji); zgody na publikację nazwisk/zdjęć |
| **C. Serwer w pracowni** — `python -m http.server` na komputerze nauczyciela lub ucznia (sieć lokalna) | zero kont, nic nie wychodzi do internetu; nawiązanie do Pythona z działu II; uczeń sam „publikuje” i otwiera stronę z innego komputera | strona widoczna tylko w sieci szkoły i tylko podczas działania serwera; zależy od zapory i ustawień sieci pracowni |

Usługi typu „przeciągnij folder i dostaniesz adres” bez rejestracji istniały, ale ich warunki
(czy wymagają konta, jak długo trzymają stronę, wiek) **nie są tu sprawdzone** — nie wpisuję żadnej
do tabeli bez weryfikacji.

---

## Pliki do zmiany przy realizacji (kolejne sesje, po jednej na temat)

- nowe: `docs/klasa-2/{projekt-strony,podstawy-html,podstawy-css,publikacja-strony}.md`,
  `docs/assets/karty/<te same nazwy>.json`, `docs/assets/js/html-podglad.js`,
  `docs/pliki/strona-start-2loa.zip`
- zmiany: `docs/klasa-2/index.md` (linki, tekst tytułów bez zmian), `docs/klasa-2/.nav.yml`,
  `docs/karty/index.md`, licznik w `docs/index.md`, `docs/assets/rozgrzewki/klasa-2.json`,
  `docs/assets/extra.css`, `mkdocs.yml`, `AGENTS.md` (sekcja 6: podgląd HTML), `narzedzia/zadania6.json`
- poza repo: klucze kart w `../_materialy-nauczycielskie/2LOA/klucze/`, generator zestawu startowego.
- Kolejność sesji: (1) przeniesienie podglądu + testy, (2) projekt-strony, (3) podstawy-html,
  (4) podstawy-css, (5) publikacja-strony + zadania6.

## Weryfikacja (przy każdej sesji)

- `mkdocs build --strict -q`, `python narzedzia/sprawdz_rozgrzewki.py`, `python -m json.tool` na kartach.
- Podgląd/testy: szkielet ćwiczenia **nie przechodzi** testów, przykładowe rozwiązanie (niecommitowane) — przechodzi;
  sprawdzić przejście z menu (`navigation.instant`) i wejście wprost z adresu.

## Do sprawdzenia

1. **Hosting:** wybór A / B / C (albo B + C: C na lekcji jako „publikacja na serwerze”, B jako trwała galeria).
2. **Most do działu IV:** czy przewodnik z działu III ma być tematem projektu działu IV (strona jako miejsce
   pokazu e-mapy i nagrania) — wymagania działu IV mówią o prezentacji, nie o stronie.
3. Edytor w pracowni (Notatnik, Notepad++, VS Code?) i gdzie uczniowie trzymają pliki między lekcjami
   (pendrive, dysk sieciowy, OneDrive) — od tego zależy, czy potrzebne jest zapamiętywanie kodu w podglądzie.
4. Czy rozszerzać `html-podglad.js` o testy i pobieranie pliku (zmiana także do przeniesienia z powrotem do inf-tt).
5. Adres i obecne zasady walidatora CSS W3C (upload bez konta) — sprawdzić przed napisaniem sekcji.
6. Zgody na publikację: imię/nazwisko, zdjęcia osób na stronach uczniów (zwłaszcza w wariancie A/B).
7. Rozgrzewka pytanie 3 w `publikacja-strony` — powtórka Pythona czy pytanie z działu I.
