# Sortowanie bąbelkowe i przez wstawianie

!!! abstract "O tym temacie"

    **2 godziny lekcyjne** · Dział II. Algorytmika i programowanie w Pythonie
    · podstawa programowa **I.1, I.2.c, I.3**

    Ranking w grze, lista klasy w dzienniku, sklep internetowy „od
    najtańszych” — wszędzie tam program porządkuje dane. W Pythonie robi to
    jedno słowo: `sorted()`. Dziś zajrzysz do środka i napiszesz sortowanie
    sam, na dwa sposoby: **bąbelkowo** i **przez wstawianie**. Na koniec
    policzysz, ile pracy wykonuje każdy z nich — i zobaczysz, że ten sam
    wynik można osiągnąć bardzo różnym kosztem.

    ??? abstract "Plan dwóch lekcji"

        | Lekcja | Sekcje | Ćwiczenia |
        | :---: | --- | --- |
        | 1 | 1–4: po co sortować, `sorted()` i `sort()`, zamiana elementów, sortowanie bąbelkowe | 1–3 |
        | 2 | 5–6: sortowanie przez wstawianie, liczenie porównań, porównanie metod | 4–6 |

??? rozgrzewka "Na rozgrzewkę — 3 minuty, bez zaglądania"

    Odpowiedz w zeszycie, zanim zaczniesz nowy temat. Odpowiedzi rozwiń
    dopiero wtedy, gdy wszyscy skończą — nie liczą się do oceny.

    1. **Z poprzedniej lekcji.** Co wypisze program?

        ```python
        pierwsza = [True] * 4
        pierwsza[2] = False
        print(pierwsza, len(pierwsza))
        ```

    2. **Sprzed kilku tygodni.** Co wypisze `print(a, b)` po wierszach `a, b = 3, 7` i `a, b = b, a`?
    3. **Z dawniejszych tematów.** Jakie wartości przyjmie `i` w pętli `for i in range(1, 5):`?

    ??? success "Odpowiedzi"

        1. `[True, True, False, True] 4` — indeksy liczy się od zera, więc
           `pierwsza[2]` to trzeci element. Dziś też będziemy zmieniać
           elementy listy wskazane indeksem.
        2. `7 3` — przypisanie równoległe z algorytmu Euklidesa zamienia
           wartości miejscami. Dziś tak zamienimy dwa elementy listy.
        3. `1, 2, 3, 4` — od pierwszej liczby do drugiej, ale **bez** niej.

!!! success "Kryteria sukcesu — sprawdź się na koniec tematu"

    Po tych dwóch lekcjach:

    1. Podam przykłady, gdzie w praktyce sortuje się dane, i posortuję listę gotowymi narzędziami `sorted()` i `sort()`.
    2. Zamienię miejscami dwa elementy listy jednym wierszem i wyjaśnię, dlaczego dwa osobne przypisania gubią wartość.
    3. Omówię sortowanie bąbelkowe i rozpiszę na kartce kolejne przejścia dla krótkiej listy.
    4. Napiszę funkcję sortującą bąbelkowo i wyjaśnię, dlaczego wewnętrzna pętla to `range(n - 1 - k)`.
    5. Omówię sortowanie przez wstawianie, rozpiszę je na kartce i napiszę je w Pythonie.
    6. Policzę porównania obu metod dla danych posortowanych, odwrotnie posortowanych i pomieszanych — i powiem, która kiedy wygrywa.

!!! tip "Przykłady uruchomisz na tej stronie"

    Pod przykładami są okienka z Pythonem: zmień kod i kliknij **▶ Uruchom**
    (albo ++ctrl+enter++). **Zanim klikniesz, przewiduj**, co wypisze program —
    wynik sprawdzisz w ramce „Przewiduj, potem sprawdź wynik”. W ćwiczeniach
    przycisk **✓ Sprawdź** wywoła twoje funkcje na kilku listach i powie,
    czy wynik się zgadza, a pod poleceniem są podpowiedzi — odsłaniaj je po
    kolei.

## 1. Po co sortować

**Sortowanie** to ustawienie elementów w określonym porządku — liczb od
najmniejszej do największej (**rosnąco**) albo odwrotnie (**malejąco**),
napisów alfabetycznie. Spotykasz je codziennie:

| Gdzie | Co jest sortowane | W jakim porządku |
| --- | --- | --- |
| dziennik elektroniczny | lista uczniów | alfabetycznie, po nazwisku |
| tabela wyników w grze | punkty graczy | malejąco — najlepszy na górze |
| sklep internetowy | produkty | po cenie, „od najtańszych” |
| folder z plikami | pliki | po nazwie, dacie albo rozmiarze |
| słownik, encyklopedia | hasła | alfabetycznie |

Sortuje się nie tylko po to, żeby ładnie wyglądało. W uporządkowanych
danych **łatwiej szukać** — w słowniku od razu wiesz, w której części go
otworzyć. Trzy najlepsze wyniki to po prostu trzy pierwsze elementy listy
posortowanej malejąco, a powtórzenia stają obok siebie, więc łatwo je
policzyć.

---

## 2. Gotowe sortowanie w Pythonie

| Zapis | Co robi | Co zwraca |
| --- | --- | --- |
| `sorted(lista)` | tworzy **nową**, posortowaną listę; stara zostaje bez zmian | nową listę |
| `lista.sort()` | sortuje listę **w miejscu** — zmienia ją samą | `None` |
| `reverse=True` | w obu: porządek malejący | — |

```python
wyniki = [7, 3, 9, 1, 5]
print(sorted(wyniki))
print(wyniki)
print(sorted(wyniki, reverse=True))
wyniki.sort()
print(wyniki)
print(wyniki.sort())
```

<div class="py-konsola"></div>

??? success "Przewiduj, potem sprawdź wynik"

    ```text
    [1, 3, 5, 7, 9]
    [7, 3, 9, 1, 5]
    [9, 7, 5, 3, 1]
    [1, 3, 5, 7, 9]
    None
    ```

    `sorted()` nie ruszył listy `wyniki` — dopiero `sort()` ją zmienił.
    Ostatni wiersz to pułapka: `sort()` niczego nie zwraca, więc wypisuje
    się `None`. Dlatego nigdy nie pisz `wyniki = wyniki.sort()` — stracisz
    listę.

Wycinki działają na listach tak samo jak na napisach: `lista[:3]` to trzy
pierwsze elementy, a `lista[-1]` — ostatni.

### Napisy sortują się po kodach znaków

```python
imiona = ["Ola", "adam", "Zenek", "Łucja", "bartek"]
print(sorted(imiona))
print(sorted(imiona, key=str.lower))
```

<div class="py-konsola"></div>

??? success "Przewiduj, potem sprawdź wynik"

    ```text
    ['Ola', 'Zenek', 'adam', 'bartek', 'Łucja']
    ['adam', 'bartek', 'Ola', 'Zenek', 'Łucja']
    ```

    Python porównuje napisy znak po znaku według kodów znaków: **wszystkie
    wielkie litery** stoją przed małymi, a polskie litery — za całym
    alfabetem łacińskim. `key=str.lower` każe porównywać napisy tak, jakby
    były zapisane małymi literami, ale „Łucja” i tak ląduje na końcu.
    Poprawne polskie sortowanie wymaga dodatkowych narzędzi — na tej lekcji
    wystarczy, że wiesz, skąd ten wynik.

---

## 3. Zamiana dwóch elementów listy

Każde sortowanie przestawia elementy. Element listy wskazujesz indeksem,
tak jak znak napisu — ale w liście możesz go **zmienić**:

```python
a = [7, 3, 9, 1, 5]
print(a[0], a[4], len(a))
a[0], a[1] = a[1], a[0]
print(a)

b = [7, 3, 9]
b[0] = b[1]
b[1] = b[0]
print(b)
```

<div class="py-konsola"></div>

??? success "Przewiduj, potem sprawdź wynik"

    ```text
    7 5 5
    [3, 7, 9, 1, 5]
    [3, 3, 9]
    ```

    Przypisanie równoległe `a[0], a[1] = a[1], a[0]` najpierw odczytuje
    **obie** wartości, a dopiero potem je wpisuje — dlatego zamiana się
    udała. W liście `b` pierwsze przypisanie nadpisało 7, zanim ktokolwiek
    ją zapamiętał; siódemka zginęła, a trójka jest dwa razy.

---

## 4. Sortowanie bąbelkowe

Pomysł jest prosty: **porównuj sąsiadów** i zamieniaj ich, gdy stoją
w złej kolejności. Idziesz od początku do końca listy — to jedno
**przejście**. Prześledź je dla listy `[6, 3, 8, 2]`:

| Krok | Porównuję | Zamiana? | Lista po kroku |
| :---: | --- | :---: | --- |
| 1 | `a[0]` i `a[1]`: 6 > 3 | tak | `[3, 6, 8, 2]` |
| 2 | `a[1]` i `a[2]`: 6 > 8? | nie | `[3, 6, 8, 2]` |
| 3 | `a[2]` i `a[3]`: 8 > 2 | tak | `[3, 6, 2, 8]` |

Największa liczba, 8, „wypłynęła” na koniec jak bąbelek powietrza w wodzie —
stąd nazwa. Po jednym przejściu lista nie jest jeszcze posortowana, ale
**ostatni element stoi już na swoim miejscu**. Kolejne przejście
wypchnie na przedostatnie miejsce drugą co do wielkości liczbę i tak dalej.

Jedno przejście w Pythonie — program wypisuje listę po każdym porównaniu:

```python
a = [5, 1, 4, 2, 8]
n = len(a)
for j in range(n - 1):                  # pary (0, 1), (1, 2), …, (n - 2, n - 1)
    if a[j] > a[j + 1]:
        a[j], a[j + 1] = a[j + 1], a[j]
    print(a)
```

<div class="py-konsola"></div>

??? success "Przewiduj, potem sprawdź wynik"

    ```text
    [1, 5, 4, 2, 8]
    [1, 4, 5, 2, 8]
    [1, 4, 2, 5, 8]
    [1, 4, 2, 5, 8]
    ```

    Piątka wędrowała w prawo, dopóki nie trafiła na większą od siebie
    ósemkę. Teraz to ósemka „niesie” bąbelek — i już stoi na końcu.

Pętla idzie po `range(n - 1)`, a nie `range(n)`: w liście o `n` elementach
jest tylko `n − 1` par sąsiadów. Przy `j = n − 1` wyrażenie `a[j + 1]`
sięgnęłoby poza listę.

### Cały algorytm — pętla w pętli

Lista o `n` elementach potrzebuje najwyżej `n − 1` przejść: gdy `n − 1`
największych liczb stoi na końcu, najmniejsza musi być na początku.
Po `k` przejściach ostatnie `k` elementów jest już na swoich miejscach,
więc nie trzeba ich porównywać — wewnętrzna pętla kończy się wcześniej:

```python
def sortuj_babelkowo(a):
    n = len(a)
    for k in range(n - 1):              # przejście numer k + 1
        for j in range(n - 1 - k):      # pomijamy k elementów z końca
            if a[j] > a[j + 1]:
                a[j], a[j + 1] = a[j + 1], a[j]
        print("po przejściu", k + 1, ":", a)


liczby = [5, 1, 4, 2, 8]
sortuj_babelkowo(liczby)
print(liczby)
```

<div class="py-konsola"></div>

??? success "Przewiduj, potem sprawdź wynik"

    ```text
    po przejściu 1 : [1, 4, 2, 5, 8]
    po przejściu 2 : [1, 2, 4, 5, 8]
    po przejściu 3 : [1, 2, 4, 5, 8]
    po przejściu 4 : [1, 2, 4, 5, 8]
    [1, 2, 4, 5, 8]
    ```

    Lista była gotowa już po drugim przejściu, ale algorytm o tym nie wie
    i wykonuje wszystkie cztery. Funkcja nie ma `return` — zmienia listę
    `liczby` w miejscu, tak jak `sort()`.

---

## 5. Sortowanie przez wstawianie

Tak porządkuje się karty w ręce: lewa część jest już ułożona, bierzesz
kolejną kartę i **wsuwasz ją we właściwe miejsce**, przesuwając w prawo
wszystkie większe od niej. Na początku „ułożona” jest tylko pierwsza karta.
Prześledź to dla `[7, 4, 9, 2]` — pionowa kreska oddziela część
posortowaną od reszty:

| Biorę | Co się dzieje | Lista po kroku |
| :---: | --- | --- |
| — | na początku ułożony jest tylko pierwszy element | `[7 │ 4, 9, 2]` |
| 4 | 7 > 4 — przesuwam 7 w prawo, 4 wstawiam na początek | `[4, 7 │ 9, 2]` |
| 9 | 7 > 9? nie — 9 zostaje na miejscu | `[4, 7, 9 │ 2]` |
| 2 | 9, 7 i 4 są większe — przesuwam wszystkie, 2 na początek | `[2, 4, 7, 9]` |

W Pythonie: zapamiętaj wstawiany element w zmiennej `x`, cofaj się
indeksem `j` po posortowanej części i przesuwaj w prawo elementy większe
od `x`. Gdy trafisz na element nie większy od `x` — albo wyjdziesz przed
początek listy — wstaw `x` na zwolnione miejsce `j + 1`.

```python
def sortuj_wstawianie(a):
    for i in range(1, len(a)):          # a[0] sam w sobie jest „ułożony”
        x = a[i]                        # element do wstawienia
        j = i - 1
        while j >= 0 and a[j] > x:
            a[j + 1] = a[j]             # przesuwam większy element w prawo
            j -= 1
        a[j + 1] = x                    # wstawiam x na zwolnione miejsce
        print("wstawiam", x, ":", a)


liczby = [5, 1, 4, 2, 8]
sortuj_wstawianie(liczby)
```

<div class="py-konsola"></div>

??? success "Przewiduj, potem sprawdź wynik"

    ```text
    wstawiam 1 : [1, 5, 4, 2, 8]
    wstawiam 4 : [1, 4, 5, 2, 8]
    wstawiam 2 : [1, 2, 4, 5, 8]
    wstawiam 8 : [1, 2, 4, 5, 8]
    ```

    Ósemka nie przesunęła niczego — wystarczyło jedno porównanie z piątką.

Warunek `j >= 0` stoi w pętli **przed** `a[j] > x` nie bez powodu. Gdy `x`
jest najmniejszy, `j` schodzi do `-1`: wtedy `j >= 0` daje fałsz i Python
nie sprawdza już drugiej części warunku. Bez tego zabezpieczenia `j`
zjeżdżałoby dalej, aż program zatrzyma się z błędem `IndexError`.

---

## 6. Który szybszy? Liczymy porównania

Czas działania zależy od komputera, dlatego informatycy liczą coś, co od
komputera nie zależy: **ile razy algorytm porównuje dwa elementy**.
Dopiszmy licznik do sortowania bąbelkowego:

```python
def porownania_babelkowe(a):
    n = len(a)
    licznik = 0
    for k in range(n - 1):
        for j in range(n - 1 - k):
            licznik += 1                # każde porównanie a[j] > a[j + 1]
            if a[j] > a[j + 1]:
                a[j], a[j + 1] = a[j + 1], a[j]
    return licznik


print(porownania_babelkowe([1, 2, 3, 4, 5, 6, 7, 8, 9, 10]))
print(porownania_babelkowe([10, 9, 8, 7, 6, 5, 4, 3, 2, 1]))
```

<div class="py-konsola"></div>

??? success "Przewiduj, potem sprawdź wynik"

    ```text
    45
    45
    ```

    Sortowanie bąbelkowe w tej wersji zawsze wykonuje tyle samo porównań:
    9 + 8 + … + 1 = 45 dla 10 elementów — nawet gdy lista jest już
    posortowana.

Tak samo policzono porównania `a[j] > x` w sortowaniu przez wstawianie:

| Lista 10 liczb | Bąbelkowe | Przez wstawianie |
| --- | :---: | :---: |
| już posortowana `[1, 2, …, 10]` | 45 | **9** |
| pomieszana `[3, 7, 1, 9, 4, 10, 2, 8, 6, 5]` | 45 | 28 |
| posortowana odwrotnie `[10, 9, …, 1]` | 45 | 45 |

Dla listy posortowanej wstawianie porównuje każdy element tylko z jego
lewym sąsiadem — i od razu wie, że nic nie trzeba przesuwać. Dla listy
odwrotnej każdy element wędruje na sam początek i obie metody pracują tak
samo ciężko. Dla 1000 elementów to już 499 500 porównań — dwukrotnie
dłuższa lista oznacza mniej więcej **czterokrotnie** więcej pracy.

Dlatego w prawdziwych programach używa się `sorted()` i `sort()`: Python
korzysta w nich ze sprytniejszego algorytmu, który z długimi listami radzi
sobie znacznie szybciej. Sortowanie bąbelkowe i przez wstawianie pisze się
po to, żeby zrozumieć, **jak** sortowanie działa i od czego zależy jego
koszt.

!!! warning "Najczęstsze błędy przy sortowaniu"

    | Objaw | Przyczyna | Co zrobić |
    | --- | --- | --- |
    | `IndexError: list index out of range` w sortowaniu bąbelkowym | wewnętrzna pętla po `range(n)` — przy ostatnim `j` wyrażenie `a[j + 1]` wychodzi poza listę | pętla po `range(n - 1 - k)` (albo co najmniej `range(n - 1)`) |
    | `IndexError: list index out of range` w sortowaniu przez wstawianie | w warunku `while` brak `j >= 0` — `j` zjeżdża poniżej zera | warunek `while j >= 0 and a[j] > x:` w tej kolejności |
    | po zamianie jedna liczba jest dwa razy, a innej brak | zamiana w dwóch wierszach `a[j] = a[j + 1]` i `a[j + 1] = a[j]` | jeden wiersz: `a[j], a[j + 1] = a[j + 1], a[j]` |
    | lista posortowana malejąco zamiast rosnąco | znak `<` zamiast `>` w porównaniu | rosnąco: zamieniaj, gdy `a[j] > a[j + 1]` |
    | po `lista = lista.sort()` wypisuje się `None` | `sort()` zmienia listę w miejscu i zwraca `None` | samo `lista.sort()` albo `lista = sorted(lista)` |
    | `print(sortuj_babelkowo(a))` wypisuje `None` | funkcja zmienia listę w miejscu i nic nie zwraca | wywołaj funkcję, a potem `print(a)` |
    | „Zenek” stoi przed „adam” | wielkie litery mają mniejsze kody niż małe | `sorted(lista, key=str.lower)` |

---

## Ćwiczenia

Na pierwszej lekcji zrób ćwiczenia 1–3, na drugiej 4–6. Ćwiczenia 1–2 robi
każdy (oceny 2–3), 3–4 są na ocenę dobrą, 5 — na bardzo dobrą, a 6 jest dla
chętnych. **✓ Sprawdź** uruchamia twój program albo wywołuje twoje funkcje
na kilku listach, a **⤓ Zapisz .py** zapisuje kod jako plik. Miejsca do
uzupełnienia są oznaczone komentarzem `# TODO`.

[:material-language-python: Szkielet ćwiczeń (.py)](../pliki/python-sortowanie-2loa.py){ .md-button .md-button--primary download="python-sortowanie-2loa.py" }

!!! note "Ćwiczenie 1. Gotowe sortowanie"

    Lista `wyniki` to punkty zdobyte w szkolnym turnieju. Wypisz — każdy
    wynik w osobnym wierszu, w tej kolejności:

    1. wyniki posortowane rosnąco,
    2. wyniki posortowane malejąco,
    3. trzy najlepsze wyniki (najwyższe, od największego),
    4. listę `wyniki` — ma zostać **bez zmian**.

    ```python
    wyniki = [12, 45, 7, 33, 45, 20, 18]

    print()    # TODO: wyniki rosnąco
    print()    # TODO: wyniki malejąco
    print()    # TODO: trzy najlepsze wyniki
    print(wyniki)
    ```

    <div class="py-konsola" data-nazwa="sortowanie-cw1.py"><script type="application/json" class="py-testy">[{"wejscie": "", "wynik": "[7, 12, 18, 20, 33, 45, 45]\n[45, 45, 33, 20, 18, 12, 7]\n[45, 45, 33]\n[12, 45, 7, 33, 45, 20, 18]"}]</script></div>

    ??? tip "Podpowiedź 1"

        Lista ma zostać bez zmian — więc `sorted()`, a nie `sort()`.

    ??? tip "Podpowiedź 2"

        Malejąco: `sorted(wyniki, reverse=True)`. Trzy pierwsze elementy listy wytnie `[:3]`.

    ??? tip "Podpowiedź 3"

        Trzeci wiersz: `print(sorted(wyniki, reverse=True)[:3])`.

!!! note "Ćwiczenie 2. Jedno przejście"

    Napisz funkcję `przejscie(a)`, która wykonuje **jedno** przejście
    sortowania bąbelkowego: porównuje kolejne pary sąsiadów od początku
    listy i zamienia je, gdy stoją w złej kolejności. Funkcja zmienia listę
    w miejscu i nic nie zwraca. Po jednym przejściu największy element ma
    stać na końcu.

    W karcie pracy rozpisz na kartce wszystkie przejścia dla listy
    `[6, 2, 9, 1, 5]`.

    ```python
    def przejscie(a):
        for j in range(len(a) - 1):
            pass    # TODO: jeśli a[j] > a[j + 1], zamień je miejscami


    liczby = [5, 1, 4, 2, 8]
    przejscie(liczby)
    print(liczby)    # ma być [1, 4, 2, 5, 8]
    ```

    <div class="py-konsola" data-nazwa="sortowanie-cw2.py"><script type="application/json" class="py-testy">[{"kod": "a = [5, 1, 4, 2, 8]; przejscie(a); print(a)", "wynik": "[1, 4, 2, 5, 8]", "opis": "lista po", "pokaz": "przejscie([5, 1, 4, 2, 8])"}, {"kod": "a = [4, 3, 2, 1]; przejscie(a); print(a)", "wynik": "[3, 2, 1, 4]", "opis": "lista po", "pokaz": "przejscie([4, 3, 2, 1])"}, {"kod": "a = [9, 1]; przejscie(a); print(a)", "wynik": "[1, 9]", "opis": "lista po", "pokaz": "przejscie([9, 1])"}, {"kod": "a = [1, 2, 3]; przejscie(a); print(a)", "wynik": "[1, 2, 3]", "opis": "lista po", "pokaz": "przejscie([1, 2, 3])"}]</script></div>

    ??? tip "Podpowiedź 1"

        Pętla jest już gotowa — zamień tylko `pass` na warunek z zamianą. Wzór masz w sekcji 4.

    ??? tip "Podpowiedź 2"

        Warunek: `if a[j] > a[j + 1]:`. Zamianę zrób jednym wierszem — przypisaniem równoległym z sekcji 3.

    ??? tip "Podpowiedź 3"

        ```python
        if a[j] > a[j + 1]:
            a[j], a[j + 1] = a[j + 1], a[j]
        ```

!!! note "Ćwiczenie 3. Sortowanie bąbelkowe"

    Napisz funkcję `sortuj_babelkowo(a)`, która sortuje listę rosnąco
    metodą bąbelkową, w miejscu, bez `sorted()` i `sort()`. Funkcja ma
    działać także dla listy pustej, jednoelementowej, z powtórzeniami
    i z napisami. Niech **nie** wypisuje niczego.

    W karcie pracy wyjaśnij, dlaczego wewnętrzna pętla to
    `range(n - 1 - k)` i co by się stało przy `range(n)`.

    ```python
    def sortuj_babelkowo(a):
        n = len(a)
        # TODO: zewnętrzna pętla — n - 1 przejść (k = 0, 1, …)
        #       wewnętrzna pętla — pary sąsiadów, pomijając k elementów z końca
        #       zamiana, gdy a[j] > a[j + 1]
        pass


    liczby = [6, 2, 9, 1, 5]
    sortuj_babelkowo(liczby)
    print(liczby)    # ma być [1, 2, 5, 6, 9]
    ```

    <div class="py-konsola" data-nazwa="sortowanie-cw3.py"><script type="application/json" class="py-testy">[{"kod": "a = [5, 1, 4, 2, 8]; sortuj_babelkowo(a); print(a)", "wynik": "[1, 2, 4, 5, 8]", "opis": "lista po", "pokaz": "sortuj_babelkowo([5, 1, 4, 2, 8])"}, {"kod": "a = [6, 2, 9, 1, 5]; sortuj_babelkowo(a); print(a)", "wynik": "[1, 2, 5, 6, 9]", "opis": "lista po", "pokaz": "sortuj_babelkowo([6, 2, 9, 1, 5])"}, {"kod": "a = [3, -1, 3, 0]; sortuj_babelkowo(a); print(a)", "wynik": "[-1, 0, 3, 3]", "opis": "lista po", "pokaz": "sortuj_babelkowo([3, -1, 3, 0])"}, {"kod": "a = [10, 9, 8, 7, 6, 5, 4, 3, 2, 1]; sortuj_babelkowo(a); print(a)", "wynik": "[1, 2, 3, 4, 5, 6, 7, 8, 9, 10]", "opis": "lista po", "pokaz": "sortuj_babelkowo([10, 9, …, 1])"}, {"kod": "a = []; sortuj_babelkowo(a); print(a)", "wynik": "[]", "opis": "lista po", "pokaz": "sortuj_babelkowo([])"}, {"kod": "a = [7]; sortuj_babelkowo(a); print(a)", "wynik": "[7]", "opis": "lista po", "pokaz": "sortuj_babelkowo([7])"}, {"kod": "a = ['Ola', 'Ewa', 'Adam']; sortuj_babelkowo(a); print(a)", "wynik": "['Adam', 'Ewa', 'Ola']", "opis": "lista po", "pokaz": "sortuj_babelkowo(['Ola', 'Ewa', 'Adam'])"}]</script></div>

    ??? tip "Podpowiedź 1"

        Jedno przejście masz z ćwiczenia 2. Teraz trzeba je powtórzyć `n − 1` razy — w drugiej pętli.

    ??? tip "Podpowiedź 2"

        Zewnętrzna pętla `for k in range(n - 1):`, w niej wewnętrzna `for j in range(n - 1 - k):`, a w niej warunek z zamianą.

    ??? tip "Podpowiedź 3"

        ```python
        for k in range(n - 1):
            for j in range(n - 1 - k):
                if a[j] > a[j + 1]:
                    a[j], a[j + 1] = a[j + 1], a[j]
        ```

        Usuń `pass` — nie jest już potrzebne.

!!! note "Ćwiczenie 4. Od największego"

    Napisz funkcję `sortuj_malejaco(a)`, która sortuje listę **malejąco**
    metodą bąbelkową, bez `sorted()` i `sort()`. Zacznij od swojej funkcji
    z ćwiczenia 3. Sprawdź ją na liczbach i na imionach.

    W karcie pracy zapisz, co zmieniłeś w kodzie, i podaj wynik dla listy
    `["ola", "ewa", "adam", "zenon"]`.

    ```python
    def sortuj_malejaco(a):
        pass    # TODO: sortowanie bąbelkowe, ale od największego


    liczby = [5, 1, 4, 2, 8]
    sortuj_malejaco(liczby)
    print(liczby)    # ma być [8, 5, 4, 2, 1]
    ```

    <div class="py-konsola" data-nazwa="sortowanie-cw4.py"><script type="application/json" class="py-testy">[{"kod": "a = [5, 1, 4, 2, 8]; sortuj_malejaco(a); print(a)", "wynik": "[8, 5, 4, 2, 1]", "opis": "lista po", "pokaz": "sortuj_malejaco([5, 1, 4, 2, 8])"}, {"kod": "a = ['ola', 'ewa', 'adam', 'zenon']; sortuj_malejaco(a); print(a)", "wynik": "['zenon', 'ola', 'ewa', 'adam']", "opis": "lista po", "pokaz": "sortuj_malejaco(['ola', 'ewa', 'adam', 'zenon'])"}, {"kod": "a = [1, 2, 2, 3]; sortuj_malejaco(a); print(a)", "wynik": "[3, 2, 2, 1]", "opis": "lista po", "pokaz": "sortuj_malejaco([1, 2, 2, 3])"}, {"kod": "a = []; sortuj_malejaco(a); print(a)", "wynik": "[]", "opis": "lista po", "pokaz": "sortuj_malejaco([])"}]</script></div>

    ??? tip "Podpowiedź 1"

        Skopiuj ciało funkcji `sortuj_babelkowo` z ćwiczenia 3. Wystarczy zmienić jeden znak.

    ??? tip "Podpowiedź 2"

        Malejąco: sąsiedzi stoją w złej kolejności, gdy **lewy jest mniejszy** od prawego.

    ??? tip "Podpowiedź 3"

        Warunek zamiany: `if a[j] < a[j + 1]:`. Reszta funkcji — bez zmian.

!!! note "Ćwiczenie 5. Sortowanie przez wstawianie"

    Dokończ funkcję `sortuj_wstawianie(a)`, która sortuje listę rosnąco
    metodą przez wstawianie, w miejscu, bez `sorted()` i `sort()`. Niech
    nie wypisuje niczego.

    W karcie pracy rozpisz na kartce sortowanie przez wstawianie listy
    `[6, 2, 9, 1, 5]` — wygląd listy po wstawieniu każdego elementu.

    ```python
    def sortuj_wstawianie(a):
        for i in range(1, len(a)):
            x = a[i]          # element do wstawienia
            j = i - 1
            # TODO: dopóki j >= 0 i a[j] > x — przesuń a[j] o jedno miejsce
            #       w prawo i zmniejsz j o 1
            # TODO: wstaw x na zwolnione miejsce


    liczby = [6, 2, 9, 1, 5]
    sortuj_wstawianie(liczby)
    print(liczby)    # ma być [1, 2, 5, 6, 9]
    ```

    <div class="py-konsola" data-nazwa="sortowanie-cw5.py"><script type="application/json" class="py-testy">[{"kod": "a = [5, 1, 4, 2, 8]; sortuj_wstawianie(a); print(a)", "wynik": "[1, 2, 4, 5, 8]", "opis": "lista po", "pokaz": "sortuj_wstawianie([5, 1, 4, 2, 8])"}, {"kod": "a = [6, 2, 9, 1, 5]; sortuj_wstawianie(a); print(a)", "wynik": "[1, 2, 5, 6, 9]", "opis": "lista po", "pokaz": "sortuj_wstawianie([6, 2, 9, 1, 5])"}, {"kod": "a = [10, 9, 8, 7, 6, 5, 4, 3, 2, 1]; sortuj_wstawianie(a); print(a)", "wynik": "[1, 2, 3, 4, 5, 6, 7, 8, 9, 10]", "opis": "lista po", "pokaz": "sortuj_wstawianie([10, 9, …, 1])"}, {"kod": "a = [3, -1, 3, 0]; sortuj_wstawianie(a); print(a)", "wynik": "[-1, 0, 3, 3]", "opis": "lista po", "pokaz": "sortuj_wstawianie([3, -1, 3, 0])"}, {"kod": "a = []; sortuj_wstawianie(a); print(a)", "wynik": "[]", "opis": "lista po", "pokaz": "sortuj_wstawianie([])"}, {"kod": "a = ['Ola', 'Ewa', 'Adam']; sortuj_wstawianie(a); print(a)", "wynik": "['Adam', 'Ewa', 'Ola']", "opis": "lista po", "pokaz": "sortuj_wstawianie(['Ola', 'Ewa', 'Adam'])"}]</script></div>

    ??? tip "Podpowiedź 1"

        Potrzebna jest pętla `while`, która cofa się po posortowanej części listy, dopóki trafia na elementy większe od `x`.

    ??? tip "Podpowiedź 2"

        Warunek pętli: `while j >= 0 and a[j] > x:` — w tej kolejności. W środku przesunięcie `a[j + 1] = a[j]` i `j -= 1`.

    ??? tip "Podpowiedź 3"

        ```python
        while j >= 0 and a[j] > x:
            a[j + 1] = a[j]
            j -= 1
        a[j + 1] = x
        ```

        Ostatni wiersz stoi **za** pętlą `while`, ale wciąż w pętli `for`.

!!! note "Ćwiczenie 6. Ile porównań? (dla chętnych)"

    Napisz funkcję `porownania_wstawianie(a)`, która sortuje listę przez
    wstawianie i **zwraca liczbę porównań** `a[j] > x`. Sprawdź wyniki
    z tabeli w sekcji 6, a potem policz porównania dla listy 1000 liczb
    posortowanej i posortowanej odwrotnie — wpisz je do karty pracy.

    ```python
    def porownania_wstawianie(a):
        licznik = 0
        for i in range(1, len(a)):
            x = a[i]
            j = i - 1
            # TODO: przesuwanie jak w ćwiczeniu 5, ale licz każde porównanie a[j] > x
            a[j + 1] = x
        return licznik


    print(porownania_wstawianie(list(range(1, 11))))        # ma być 9
    print(porownania_wstawianie(list(range(10, 0, -1))))    # ma być 45
    ```

    <div class="py-konsola" data-nazwa="sortowanie-cw6.py"><script type="application/json" class="py-testy">[{"kod": "print(porownania_wstawianie([5, 1, 4, 2, 8]))", "wynik": "7", "opis": "wywołanie", "pokaz": "porownania_wstawianie([5, 1, 4, 2, 8])"}, {"kod": "print(porownania_wstawianie(list(range(20))))", "wynik": "19", "opis": "wywołanie", "pokaz": "porownania_wstawianie([0, 1, …, 19])"}, {"kod": "print(porownania_wstawianie(list(range(20, 0, -1))))", "wynik": "190", "opis": "wywołanie", "pokaz": "porownania_wstawianie([20, 19, …, 1])"}, {"kod": "print(porownania_wstawianie([3, 7, 1, 9, 4, 10, 2, 8, 6, 5]))", "wynik": "28", "opis": "wywołanie", "pokaz": "porownania_wstawianie([3, 7, 1, 9, 4, 10, 2, 8, 6, 5])"}, {"kod": "print(porownania_wstawianie([]))", "wynik": "0", "opis": "wywołanie", "pokaz": "porownania_wstawianie([])"}]</script></div>

    ??? tip "Podpowiedź 1"

        W warunku `while j >= 0 and a[j] > x` porównanie elementów jest schowane — nie da się przed nim dopisać licznika. Rozbij warunek na dwie części.

    ??? tip "Podpowiedź 2"

        Pętla `while j >= 0:`, a w niej: zwiększ licznik, potem `if a[j] > x:` przesuń i cofnij `j`, w przeciwnym razie `break`.

    ??? tip "Podpowiedź 3"

        ```python
        while j >= 0:
            licznik += 1
            if a[j] > x:
                a[j + 1] = a[j]
                j -= 1
            else:
                break
        ```

## Sprawdź się

<div class="quiz" markdown="0">
<script type="application/json">
[
  {
    "pytanie": "Co wypisze print(sorted([3, 1, 2], reverse=True))?",
    "opcje": ["[1, 2, 3]", "[3, 2, 1]", "None", "[2, 1, 3]"],
    "poprawna": 1,
    "wyjasnienie": "sorted() zwraca nową, posortowaną listę, a reverse=True odwraca porządek na malejący. None zwraca sort(), nie sorted()."
  },
  {
    "pytanie": "Po wierszach lista = [3, 1, 2] i wynik = lista.sort() program wykonuje print(wynik). Co się wypisze?",
    "opcje": ["[1, 2, 3]", "[3, 1, 2]", "Komunikat o błędzie", "None"],
    "poprawna": 3,
    "wyjasnienie": "sort() sortuje listę w miejscu i nic nie zwraca, więc w zmiennej wynik jest None. Posortowana jest sama lista — print(lista) wypisałoby [1, 2, 3]."
  },
  {
    "pytanie": "Jak wygląda lista [4, 1, 3, 2] po jednym przejściu sortowania bąbelkowego?",
    "opcje": ["[1, 3, 2, 4]", "[1, 2, 3, 4]", "[1, 4, 3, 2]", "[4, 3, 2, 1]"],
    "poprawna": 0,
    "wyjasnienie": "Czwórka jest większa od każdego sąsiada, więc w trzech zamianach przechodzi na koniec: [1, 4, 3, 2] → [1, 3, 4, 2] → [1, 3, 2, 4]. Lista nie jest jeszcze posortowana — potrzebne jest kolejne przejście."
  },
  {
    "pytanie": "Co na pewno jest prawdą po pierwszym przejściu sortowania bąbelkowego?",
    "opcje": [
      "Najmniejszy element stoi na początku listy",
      "Lista jest już posortowana",
      "Największy element stoi na ostatnim miejscu",
      "Żaden element nie stoi na swoim miejscu"
    ],
    "poprawna": 2,
    "wyjasnienie": "Największy element zamienia się z każdym kolejnym sąsiadem i „wypływa” na koniec. Najmniejszy przesuwa się w jednym przejściu najwyżej o jedno miejsce w lewo, więc nie musi jeszcze stać na początku."
  },
  {
    "pytanie": "Lista a = [7, 3]. Program wykonuje a[0] = a[1], a potem a[1] = a[0]. Jaka jest teraz lista a?",
    "opcje": ["[3, 7]", "[7, 3]", "[7, 7]", "[3, 3]"],
    "poprawna": 3,
    "wyjasnienie": "Pierwsze przypisanie nadpisuje siódemkę trójką, zanim ktokolwiek ją zapamiętał. Drugie kopiuje tę trójkę z powrotem. Zamienić elementy można przypisaniem równoległym: a[0], a[1] = a[1], a[0]."
  },
  {
    "pytanie": "W sortowaniu przez wstawianie lista ma postać [2, 5, 8, 3, 1] — trzy pierwsze elementy są już ułożone. Jak wygląda lista po wstawieniu trójki?",
    "opcje": ["[2, 3, 5, 8, 1]", "[2, 5, 3, 8, 1]", "[1, 2, 3, 5, 8]", "[3, 2, 5, 8, 1]"],
    "poprawna": 0,
    "wyjasnienie": "Ósemka i piątka są większe od trójki, więc przesuwają się o jedno miejsce w prawo, a trójka trafia za dwójkę. Jedynka czeka na swoją kolej — wstawi się w następnym kroku."
  },
  {
    "pytanie": "Ile porównań wykona sortowanie przez wstawianie dla listy 10 liczb już posortowanych rosnąco?",
    "opcje": ["0", "45", "9", "100"],
    "poprawna": 2,
    "wyjasnienie": "Każdy z 9 elementów od drugiego do ostatniego porównuje się tylko z lewym sąsiadem — i od razu widzi, że nic nie trzeba przesuwać. 45 porównań wykonałoby sortowanie bąbelkowe bez ulepszeń."
  },
  {
    "pytanie": "Dlaczego w sortowaniu bąbelkowym wewnętrzna pętla to range(n - 1 - k)?",
    "opcje": [
      "Bo przy range(n - 1) program zgłosi błąd IndexError",
      "Bo po k przejściach ostatnie k elementów stoi już na swoich miejscach",
      "Bo po każdym przejściu lista robi się krótsza",
      "Bo k liczy zamiany wykonane w poprzednim przejściu"
    ],
    "poprawna": 1,
    "wyjasnienie": "Każde przejście ustawia na końcu kolejny największy element, więc nie trzeba go już porównywać. Pętla po range(n - 1) też dałaby dobry wynik — tylko z niepotrzebnymi porównaniami. Błąd IndexError powoduje dopiero range(n)."
  },
  {
    "pytanie": "Co wypisze print(sorted([\"Ola\", \"adam\", \"Zenek\"]))?",
    "opcje": [
      "['adam', 'Ola', 'Zenek']",
      "['Zenek', 'Ola', 'adam']",
      "['Ola', 'Zenek', 'adam']",
      "['adam', 'Zenek', 'Ola']"
    ],
    "poprawna": 2,
    "wyjasnienie": "Napisy porównuje się według kodów znaków, a wszystkie wielkie litery mają mniejsze kody niż małe. Dlatego „Ola” i „Zenek” stoją przed „adam”. Alfabetycznie bez względu na wielkość liter posortuje sorted(lista, key=str.lower)."
  }
]
</script>
</div>

## Karta pracy

Kartę wypełniasz przez obie lekcje: zadania 1–3 na pierwszej, 4–6 na
drugiej. Potem pobierz gotowy dokument Worda i oddaj go przez **Zadania
domowe w dzienniku VULCAN** — albo kliknij **Wyślij do nauczyciela**. Do
zrzutów ekranu wystarczy klawisz ++print-screen++ albo ++win+shift+s++.

<div class="kp-podsumowanie" data-karta="sortowanie"></div>

<span id="karta" class="kp-kotwica"></span>

???+ karta "Rozwiń kartę pracy"

    <div class="karta-pracy" data-karta="sortowanie"></div>

---

*Wyniki przykładów, tabela porównań i testy ćwiczeń policzono programami
z tej strony. Stan sprawdzony 9 grudnia 2026 r.*
