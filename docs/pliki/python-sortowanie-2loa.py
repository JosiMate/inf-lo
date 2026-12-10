# Sortowanie bąbelkowe i przez wstawianie — szkielet ćwiczeń
# Informatyka, zakres podstawowy, klasa 2LOA — PCEiKZ Szczucin
#
# Jak pracować:
#   1. Skopiuj zawartość tego pliku do edytora na stronie online-python.com
#      albo rób każde ćwiczenie w okienku pod jego treścią na stronie tematu.
#   2. Wykonuj ćwiczenia po kolei. Uruchamiaj program po KAŻDEJ zmianie.
#   3. Wiersze z komentarzem „ma być …” mówią, jaki wynik jest poprawny.
#   4. Na koniec lekcji zapisz plik — strona online-python.com nie pamięta
#      twojej pracy.
#
# Przypomnienie: zamiana dwóch elementów listy jednym wierszem:
#   a[j], a[j + 1] = a[j + 1], a[j]


# =====================================================================
# ĆWICZENIE 1. Gotowe sortowanie
# =====================================================================
# Wypisz: wyniki rosnąco, wyniki malejąco, trzy najlepsze wyniki,
# a na końcu listę wyniki — ma zostać bez zmian.

wyniki = [12, 45, 7, 33, 45, 20, 18]

print()    # TODO: wyniki rosnąco
print()    # TODO: wyniki malejąco
print()    # TODO: trzy najlepsze wyniki
print(wyniki)


# =====================================================================
# ĆWICZENIE 2. Jedno przejście
# =====================================================================
# Funkcja przejscie(a) wykonuje JEDNO przejście sortowania bąbelkowego:
# porównuje kolejne pary sąsiadów i zamienia te w złej kolejności.

def przejscie(a):
    for j in range(len(a) - 1):
        pass    # TODO: jeśli a[j] > a[j + 1], zamień je miejscami


liczby = [5, 1, 4, 2, 8]
przejscie(liczby)
print(liczby)    # ma być [1, 4, 2, 5, 8]


# =====================================================================
# ĆWICZENIE 3. Sortowanie bąbelkowe
# =====================================================================
# Funkcja sortuj_babelkowo(a) sortuje listę rosnąco, w miejscu,
# bez sorted() i sort(). Niczego nie wypisuje.

def sortuj_babelkowo(a):
    n = len(a)
    # TODO: zewnętrzna pętla — n - 1 przejść (k = 0, 1, …)
    #       wewnętrzna pętla — pary sąsiadów, pomijając k elementów z końca
    #       zamiana, gdy a[j] > a[j + 1]
    pass


liczby = [6, 2, 9, 1, 5]
sortuj_babelkowo(liczby)
print(liczby)    # ma być [1, 2, 5, 6, 9]


# =====================================================================
# ĆWICZENIE 4. Od największego
# =====================================================================
# Funkcja sortuj_malejaco(a) sortuje listę MALEJĄCO metodą bąbelkową.
# Zacznij od swojej funkcji z ćwiczenia 3.

def sortuj_malejaco(a):
    pass    # TODO: sortowanie bąbelkowe, ale od największego


liczby = [5, 1, 4, 2, 8]
sortuj_malejaco(liczby)
print(liczby)    # ma być [8, 5, 4, 2, 1]


# =====================================================================
# ĆWICZENIE 5. Sortowanie przez wstawianie
# =====================================================================
# Funkcja sortuj_wstawianie(a) sortuje listę rosnąco metodą przez
# wstawianie, w miejscu, bez sorted() i sort(). Niczego nie wypisuje.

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


# =====================================================================
# ĆWICZENIE 6. Ile porównań? (dla chętnych)
# =====================================================================
# Funkcja porownania_wstawianie(a) sortuje listę przez wstawianie
# i zwraca liczbę porównań a[j] > x.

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
