# Projekt strony internetowej

!!! abstract "O tym temacie"

    **1 godzina lekcyjna** · Dział III. Tworzenie stron internetowych
    · podstawa programowa **I.1, II.2, II.3.f, IV.3**

    Strona, która „po prostu powstaje” w edytorze, zwykle kończy się
    bałaganem: nie wiadomo, dla kogo jest, gdzie co leży i skąd wziąć
    zdjęcia. Dlatego zanim napiszesz pierwszy znak kodu, **zaprojektujesz**
    swoją stronę: ustalisz cel i odbiorcę, narysujesz mapę witryny
    i makietę, zaplanujesz treści. W kolejnych tematach działu zamienisz ten
    projekt w kod HTML i CSS, sprawdzisz go walidatorem i opublikujesz.

    Przez cały dział budujesz jedną witrynę: **„Przewodnik po mojej okolicy”**
    (może to być też inny temat, jeśli ustalisz to z nauczycielem). Składa się
    z pliku `index.html`, co najmniej jednej podstrony, arkusza `style.css`
    i folderu `obrazy`.

??? rozgrzewka "Na rozgrzewkę — 3 minuty, bez zaglądania"

    Odpowiedz w zeszycie, zanim zaczniesz nowy temat. Odpowiedzi rozwiń
    dopiero wtedy, gdy wszyscy skończą — nie liczą się do oceny.

    1. **Z poprzedniej lekcji.** Ile zamian wykona sortowanie bąbelkowe dla listy `[3, 1, 2]`?
    2. **Sprzed kilku tygodni.** Ile wynosi `len("<p>Ala</p>")`?
    3. **Z dawniejszych tematów.** Czy wolno wstawić na swoją stronę zdjęcie znalezione w wyszukiwarce grafik?

    ??? success "Odpowiedzi"

        1. `2` — w pierwszym przejściu `3` zamienia się z `1`, potem z `2`: `[1, 3, 2]`, `[1, 2, 3]`.
           Drugie przejście niczego już nie zamienia.
        2. `10` — `<p>` to 3 znaki, `Ala` to 3, `</p>` to 4. Dziś zobaczysz, że kod strony to też tylko napis.
        3. Nie wprost. Zdjęcie jest utworem chronionym, dopóki licencja albo domena publiczna nie pozwala
           go użyć — trzeba sprawdzić licencję i podpisać autora. Dziś wrócimy do tego przy treściach strony.

!!! success "Kryteria sukcesu — sprawdź się na koniec lekcji"

    Po tej lekcji:

    1. Wymienię w kolejności etapy tworzenia strony WWW i powiem, co powstaje na każdym z nich.
    2. Zaplanuję swoją pracę nad witryną na kolejne lekcje działu.
    3. Sformułuję cel strony i opiszę jej odbiorcę.
    4. Narysuję mapę witryny i makietę strony głównej.
    5. Przygotuję pełny projekt witryny: podstrony, menu, kolory, czcionkę, listę treści i źródeł obrazów.
    6. Dobiorę do strony zdjęcia, które wolno na niej umieścić, i podam ich źródło.

!!! tip "Jak pracować na tej lekcji"

    Ta lekcja jest bez programowania: pracujesz na kartce i w karcie pracy.
    **Zanim odsłonisz odpowiedź**, przewiduj — wynik sprawdzisz w ramce
    „Przewiduj, potem sprawdź”. W sekcji 4 i 6 są okienka z podglądem
    strony: zmieniaj kod i patrz, co się dzieje — na razie bez
    zapamiętywania, to tylko przykłady.

## 1. Jak powstaje strona — etapy

Profesjonalna strona nie zaczyna się od kodu. Wygląda to mniej więcej tak:

| Nr | Etap | Pytanie, na które odpowiadasz | Co powstaje |
| :---: | --- | --- | --- |
| 1 | **Cel** | Po co ta strona? | jedno zdanie o celu |
| 2 | **Odbiorca** | Kto z niej skorzysta i na czym ją otworzy? | opis odbiorcy |
| 3 | **Treści** | Co na niej będzie: teksty, zdjęcia, mapy? | lista treści i ich źródeł |
| 4 | **Mapa witryny** | Z jakich podstron się składa i jak się łączą? | schemat podstron |
| 5 | **Makieta** | Jak wygląda układ strony? | szkic bloków |
| 6 | **Kod** | Jak to zapisać w HTML i CSS? | pliki `.html` i `.css` |
| 7 | **Walidacja** | Czy kod jest poprawny? | strona bez błędów w walidatorze |
| 8 | **Publikacja** | Gdzie ją umieścić, żeby inni ją zobaczyli? | adres strony |
| 9 | **Ocena** | Czy strona osiągnęła cel? | lista poprawek |

W prawdziwej pracy etapy się powtarzają: po ocenie wracasz do treści albo
makiety i poprawiasz. Na tych lekcjach przejdziesz je po kolei.

W większych firmach za różne etapy odpowiadają różni ludzie: zleceniodawca
ustala cel, projektant rysuje makietę, programista pisze kod, tester szuka
błędów. W szkolnym projekcie wszystkie te role grasz sam.

Przeczytaj historię: *Ola od razu otworzyła edytor i napisała całą stronę
o swoim mieście. Po publikacji kolega powiedział: „Fajne, ale nie wiem,
gdzie kliknąć, żeby znaleźć kino”.*

??? success "Przewiduj, potem sprawdź"

    Ola pominęła etapy 2–5: nie ustaliła, czego szukają odbiorcy, ani nie
    zaplanowała mapy witryny i menu. Naprawianie układu po napisaniu kodu
    jest dużo droższe niż poprawienie szkicu — dlatego **kod jest dopiero
    szóstym etapem**.

---

## 2. Cel i odbiorca

**Cel** mówi, po co strona istnieje. Dobry cel da się sprawdzić: po
publikacji możesz ocenić, czy został osiągnięty.

| Słaby cel | Dobry cel |
| --- | --- |
| „Strona ma być ładna.” | „Strona pomoże turyście zaplanować jednodniową wycieczkę po mojej miejscowości.” |
| „Strona o moim mieście.” | „Strona pokaże pięć miejsc wartych odwiedzenia i powie, jak do nich dojść.” |

**Odbiorca** to konkretna grupa: *turysta, który nie zna okolicy i szuka
informacji na telefonie*, a nie „wszyscy”. Od odbiorcy zależy język
(formalny czy luźny), ilość tekstu i to, czy strona ma być czytelna na
małym ekranie.

Pomaga szablon zdania:

> Ta strona ma pomóc **[komu]** w **[czym]**, żeby mógł **[co zrobić]**.

---

## 3. Mapa witryny

**Witryna** to zbiór podstron połączonych odnośnikami. **Mapa witryny**
pokazuje, jakie są podstrony i które prowadzą do których. Rysujesz ją jako
drzewo — na górze strona główna:

```text
index.html  (strona główna)
├── atrakcje.html
│   └── zamek.html
├── historia.html
└── kontakt.html
```

Zasady, których trzymamy się w tym projekcie:

- **Strona główna** nazywa się `index.html` — tak przeglądarka i serwer
  rozpoznają, co otworzyć jako pierwsze.
- **Nazwy plików**: małe litery, bez spacji i polskich znaków, słowa
  łączysz myślnikiem: `atrakcje.html`, `stary-rynek.html`.
- **Każda podstrona ma drogę powrotną**: z każdej podstrony da się wrócić do
  strony głównej, najlepiej z menu, które jest na każdej stronie.
- Zacznij od małej witryny: strona główna i 2–4 podstrony. Łatwiej ją
  skończyć, a rozbudować zawsze zdążysz.

---

## 4. Makieta

**Makieta** (ang. *wireframe*) to szkic układu strony: bez kolorów i bez
zdjęć, same prostokąty z podpisami. Rysujesz ją ołówkiem na kartce,
w ciągu kilku minut. Typowa strona ma cztery bloki:

| Blok | Co zawiera | Jak się powtarza |
| --- | --- | --- |
| nagłówek | nazwę strony, czasem logo | na każdej podstronie |
| menu | odnośniki do podstron | na każdej podstronie |
| treść | to, co jest ważne na tej podstronie | inna na każdej |
| stopka | autor, rok, źródła zdjęć | na każdej podstronie |

Tak wygląda makieta strony głównej zamieniona w kod. Zmień nazwy bloków
albo ich kolejność i zobacz, jak zmienia się układ:

<div class="html-podglad" markdown="0" data-wysokosc="260">
<textarea hidden data-jezyk="html">
<div class="blok">Nagłówek: Przewodnik po mojej okolicy</div>
<div class="blok">Menu: Start | Atrakcje | Historia | Kontakt</div>
<div class="blok wysoki">Treść: zdjęcie i trzy zdania o miejscowości</div>
<div class="blok">Stopka: autor, rok, źródła zdjęć</div>
</textarea>
<textarea hidden data-jezyk="css">
body { font-family: sans-serif; }
.blok { border: 2px dashed #888; padding: 10px; margin-bottom: 8px; background: #f3f3f3; }
.wysoki { padding: 40px 10px; }
</textarea>
</div>

Na makiecie **nie ma** kodu — to rysunek, który mówi, *co gdzie ma być*.
Wersję na telefon dopiero zapowiadamy: układ „jedna kolumna” zaprojektujesz
w zadaniu dla chętnych na całym dziale.

---

## 5. Treści i prawo

Zanim zaczniesz pisać kod, przygotuj to, co na stronie ma być:

- **Teksty** piszesz sam — krótko, własnymi słowami. Skopiowany akapit
  z cudzej strony to naruszenie praw autorskich.
- **Zdjęcia**: najlepiej własne (zrób je telefonem). Cudze wolno wstawić
  tylko wtedy, gdy licencja na to pozwala — na przykład z Wikimedia Commons
  na licencji Creative Commons albo z domeny publicznej — i **zawsze z
  podpisem** autora, tytułu i licencji. Szczegóły: [Prawo w sieci](prawo-w-sieci.md).
- **Ludzie na zdjęciach**: wizerunek osoby to jej dobro osobiste.
  Nie publikuj zdjęć, na których ktoś jest rozpoznawalny, bez jego zgody.
- **Lista źródeł** — od początku zapisuj, skąd pochodzi każdy obraz.
  Później trafi do stopki strony.

---

## 6. Dobra i słaba strona — analiza

Poniżej są dwie wersje tej samej strony głównej. Obejrzyj je i zanim
odsłonisz odpowiedź, zapisz, co działa, a co nie.

**Wersja A**

<div class="html-podglad" markdown="0" data-wysokosc="200">
<textarea hidden data-jezyk="html">
<h2>STRONA</h2>
<p>Witamy na stronie. Mieszkam w mieście, w którym jest dużo różnych miejsc, a także ludzie i inne rzeczy, o których można długo opowiadać i opowiadać, więc zapraszam do czytania wszystkiego po kolei od początku do końca.</p>
<p>Zdjęcie: z internetu</p>
</textarea>
<textarea hidden data-jezyk="css">
body { font-family: sans-serif; }
</textarea>
</div>

**Wersja B**

<div class="html-podglad" markdown="0" data-wysokosc="240">
<textarea hidden data-jezyk="html">
<h2>Przewodnik po mojej okolicy</h2>
<p><a href="#">Start</a> | <a href="#">Atrakcje</a> | <a href="#">Kontakt</a></p>
<p>Jednodniowa wycieczka: zamek, rynek, park. Wybierz miejsce z menu.</p>
<p><small>Zdjęcie: własne. Autor strony: Ola, 2026.</small></p>
</textarea>
<textarea hidden data-jezyk="css">
body { font-family: sans-serif; }
</textarea>
</div>

??? success "Przewiduj, potem sprawdź"

    | | Wersja A | Wersja B |
    | --- | --- | --- |
    | Cel i odbiorca | nie wiadomo, po co strona i dla kogo | od razu widać: turysta planuje wycieczkę |
    | Tytuł | „STRONA” nic nie mówi | nazwa mówi, o czym jest witryna |
    | Nawigacja | brak menu — nie ma dokąd kliknąć | menu z trzema podstronami |
    | Tekst | jeden długi akapit, ogólniki | krótko i konkretnie |
    | Źródło zdjęcia | „z internetu” — nie da się sprawdzić licencji | zdjęcie własne, autor strony podany |

---

## Najczęstsze błędy

| Objaw | Przyczyna | Co zrobić |
| --- | --- | --- |
| Nie wiadomo, dla kogo jest strona | nie ustalono celu i odbiorcy | napisz zdanie według szablonu z sekcji 2 |
| Podstrony mają różne menu | brak mapy witryny | narysuj mapę i trzymaj się jej |
| Plik `Strona Główna.html` nie otwiera się na serwerze | spacja i wielkie litery w nazwie | `index.html`, małe litery, bez spacji |
| Zdjęcie z wyszukiwarki w stopce „źródło: internet” | nie sprawdzono licencji | użyj własnego zdjęcia albo z Commons i podaj licencję |
| Makieta jest pełna kolorów i ozdób | szkic zamieniony w projekt graficzny | na makiecie same prostokąty z podpisami |

---

## Ćwiczenia

Ćwiczenia 1–2 to **minimum dla wszystkich**, ćwiczenie 3 jest na ocenę
dobrą, ćwiczenie 4 — na bardzo dobrą. Odpowiedzi zapisujesz w karcie pracy
pod koniec strony.

!!! note "Ćwiczenie 1. Który to etap?"

    Do każdej sytuacji dopisz numer i nazwę etapu z tabeli w sekcji 1:

    1. Kolega sprawdził stronę w walidatorze i znalazł dwa błędy.
    2. Narysowałaś na kartce prostokąty: nagłówek, menu, treść, stopka.
    3. Zastanawiasz się, czy ktoś będzie czytał stronę głównie na telefonie.
    4. Wgrywasz pliki na serwer i dostajesz adres strony.
    5. Zbierasz zdjęcia i zapisujesz, skąd każde pochodzi.

!!! note "Ćwiczenie 2. Harmonogram mojej pracy"

    Dział III to **6 lekcji**: projekt (dziś), HTML (2), CSS (2),
    publikacja i ocena (1). Zaplanuj w karcie, co będzie gotowe na koniec
    każdej lekcji, np. „gotowy `index.html` z nagłówkiem i menu”. Pamiętaj
    o etapach z sekcji 1.

!!! note "Ćwiczenie 3. Mapa witryny i makieta"

    Narysuj na kartce **mapę witryny** (strona główna i co najmniej dwie
    podstrony) oraz **makietę strony głównej** (nagłówek, menu, treść,
    stopka). Zrób zdjęcie szkicu telefonem i dołącz je do karty. Mapę
    wpisz też tekstem, jak w sekcji 3.

    ??? tip "Podpowiedź 1"

        Zacznij od strony głównej na górze kartki i dopisz pod nią
        podstrony, które odbiorca na pewno będzie chciał zobaczyć.

    ??? tip "Podpowiedź 2"

        Makieta to cztery prostokąty jeden pod drugim: nagłówek, menu,
        treść, stopka. W treści narysuj kratkę tam, gdzie ma być zdjęcie,
        i kreski tam, gdzie tekst.

    ??? tip "Podpowiedź 3"

        Mapa w zapisie tekstowym:
        `index.html` → `atrakcje.html`, `historia.html`, `kontakt.html`.
        Każda nazwa pliku małymi literami, bez spacji i polskich znaków.

!!! note "Ćwiczenie 4. Pełny projekt witryny"

    Przygotuj projekt „Przewodnika po mojej okolicy” w karcie pracy:
    cel i odbiorca, lista podstron i menu, **2–3 kolory** i czcionka,
    lista treści oraz **źródła każdego obrazu** (z licencją).

    ??? tip "Podpowiedź 1"

        Zacznij od celu i odbiorcy (sekcja 2) — reszta decyzji z nich
        wynika. Kolory wybierz tak, żeby tekst był dobrze czytelny na tle.

    ??? tip "Podpowiedź 2"

        Wybierz jeden kolor główny, jeden dodatkowy i jasne tło. Jako
        czcionkę wpisz rodzinę bezszeryfową, np. `sans-serif`. Zdjęcia
        zrób sam albo wyszukaj na Wikimedia Commons.

    ??? tip "Podpowiedź 3"

        Przykładowy wiersz listy źródeł: „zamek.jpg — własne, zrobione
        telefonem”; albo „rynek.jpg — Jan Kowalski, *Rynek*, CC BY-SA 4.0,
        Wikimedia Commons”. Dla każdego pliku z folderu `obrazy` powinien
        być jeden wiersz.

---

## Sprawdź się

<div class="quiz" markdown="0">
<script type="application/json">
[
  {
    "pytanie": "Który etap tworzenia strony jest pierwszy?",
    "opcje": ["pisanie kodu HTML", "ustalenie celu strony", "publikacja", "wybór kolorów"],
    "poprawna": 1,
    "wyjasnienie": "Bez celu nie wiadomo, jakie treści i jaki układ będą potrzebne. Kod jest dopiero szóstym etapem."
  },
  {
    "pytanie": "Po co rysuje się makietę przed napisaniem kodu?",
    "opcje": [
      "Żeby sprawdzić kod w walidatorze",
      "Żeby zaplanować układ, zanim zacznie się go zapisywać w HTML",
      "Żeby wybrać hosting",
      "Żeby zastąpić mapę witryny"
    ],
    "poprawna": 1,
    "wyjasnienie": "Poprawienie szkicu zajmuje kilka minut, a przebudowanie gotowego kodu — o wiele dłużej. Makieta nie zastępuje mapy witryny: ta pokazuje podstrony, makieta — układ jednej strony."
  },
  {
    "pytanie": "Która nazwa pliku strony głównej jest zgodna z zasadami projektu?",
    "opcje": ["Strona Główna.html", "index.html", "Index.HTML", "główna strona.html"],
    "poprawna": 1,
    "wyjasnienie": "Strona główna to index.html: małe litery, bez spacji i polskich znaków. Pozostałe nazwy łamią co najmniej jedną z tych zasad."
  },
  {
    "pytanie": "Strona główna prowadzi do podstron „atrakcje” i „kontakt”, a „atrakcje” do podstrony „zamek”. Ile podstron ma ta witryna, nie licząc strony głównej?",
    "odpowiedz": ["3", "trzy"],
    "wyjasnienie": "Podstrony to atrakcje, kontakt i zamek, czyli trzy; razem ze stroną główną plików HTML jest cztery."
  },
  {
    "pytanie": "Który cel strony jest sformułowany najlepiej?",
    "opcje": [
      "Strona ma być ładna.",
      "Strona o moim mieście.",
      "Strona pomoże turyście zaplanować jednodniową wycieczkę po miejscowości.",
      "Strona ma mieć dużo kolorów."
    ],
    "poprawna": 2,
    "wyjasnienie": "Dobry cel mówi, dla kogo strona jest i co ma ułatwić, więc można później sprawdzić, czy się udało. „Ładna” i „dużo kolorów” nie dają się ocenić."
  },
  {
    "pytanie": "Czy możesz wstawić na stronę zdjęcie znalezione w wyszukiwarce grafik, jeśli podasz „źródło: internet”?",
    "opcje": [
      "Tak, podanie źródła wystarcza",
      "Nie — trzeba ustalić autora i licencję, a licencja musi na to pozwalać",
      "Tak, jeśli zdjęcie jest małe",
      "Tak, jeśli strona jest szkolna"
    ],
    "poprawna": 1,
    "wyjasnienie": "O użyciu decyduje licencja (albo domena publiczna), a podpis musi pozwalać znaleźć autora i licencję. „Źródło: internet” tego nie spełnia; rozmiar i szkolny charakter strony niczego nie zmieniają."
  },
  {
    "pytanie": "Który etap następuje bezpośrednio przed publikacją strony?",
    "opcje": ["makieta", "walidacja kodu", "ocena", "odbiorca"],
    "poprawna": 1,
    "wyjasnienie": "Najpierw sprawdzasz kod walidatorem i poprawiasz błędy, dopiero potem publikujesz. Ocena jest ostatnim etapem — po publikacji."
  },
  {
    "pytanie": "Które bloki zwykle powtarzają się na każdej podstronie witryny?",
    "opcje": [
      "nagłówek, menu i stopka",
      "tylko treść",
      "tylko zdjęcia",
      "tylko mapa witryny"
    ],
    "poprawna": 0,
    "wyjasnienie": "Nagłówek, menu i stopka dają witrynie spójny wygląd i pozwalają wrócić do strony głównej. Treść jest inna na każdej podstronie."
  }
]
</script>
</div>

## Karta pracy

Wypełnij kartę na tej stronie, a potem pobierz gotowy dokument Worda i oddaj
go przez **Zadania domowe w dzienniku VULCAN**. Do zrzutów ekranu wystarczy
klawisz ++print-screen++ albo ++win+shift+s++.

<div class="kp-podsumowanie" data-karta="projekt-strony"></div>

<span id="karta" class="kp-kotwica"></span>

???+ karta "Rozwiń kartę pracy"

    <div class="karta-pracy" data-karta="projekt-strony"></div>

---

*Zasady nazewnictwa plików i rozmiaru witryny są ustaleniami tego
projektu szkolnego. Dalej w dziale: podstawy HTML, podstawy CSS, publikacja
i ocena strony WWW.*
