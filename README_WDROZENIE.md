# Cargo Horizon — Website 2.1

19.12.2026 · Aktualizacja zachowanej wersji 2.0.

## Co się zmieniło?
- Pięć prawdziwych, nieprzycinanych zrzutów z gry dostarczonych przez twórcę.
- Galeria PL/EN z powiększeniem, przewijaniem strzałkami, przyciskiem zamknięcia i dostępem do pełnych obrazów.
- Aktualności projektu PL/EN oraz wskazanie bieżącego etapu testów.
- Paczka prasowa z oryginalnymi zrzutami, dostępna również ze stron partnerstwa.
- Zachowano mapę demonstracyjną, podstrony, wersje językowe, kontakt oraz linki do testów i Discorda.
- Nie dodano filmu (brak materiału wideo), Patronite (oczekuje na weryfikację) ani niepotwierdzonych logotypów partnerów.

## Podgląd na komputerze
Prawym przyciskiem na pobranym ZIP → Wyodrębnij wszystkie. Otwórz rozpakowany index.html w przeglądarce. Nie przenoś osobno plików z assets. Nie potrzeba instalować żadnych pakietów.

## Wgranie przez przeglądarkę (GitHub)
1. Otwórz https://github.com/jakubofc/cargo-horizon i zaloguj się na konto mające dostęp do zapisu.
2. Przejdź do Settings → Pages. Sprawdź źródło publikacji: gałąź (np. main) i katalog (/ root albo /docs). Nie zmieniaj tych ustawień, jeśli strona już działa. Jeśli źródłem jest GitHub Actions, zachowaj istniejący sposób wdrażania.
3. Wróć do Code, wybierz gałąź używaną przez Pages. Gdy źródłem jest /docs, otwórz folder docs; w przypadku / (root) pozostań na głównej stronie repozytorium.
4. Kliknij Add file → Upload files.
5. Otwórz Eksplorator plików Windows, wejdź do rozpakowanego folderu 2.1 tak, aby zobaczyć index.html i assets obok siebie. Zaznacz pliki index.html, en.html, partnerzy.html, partners-en.html, sitemap.xml oraz CAŁY folder assets (użyj Ctrl, aby zaznaczyć wiele pozycji). Przeciągnij je razem na pole przesyłania w GitHub. Nie przesyłaj pliku ZIP ani nadrzędnego katalogu z nazwą paczki.
6. Sprawdź listę ścieżek przed zapisem: ma być index.html, en.html oraz assets/style.css, assets/gallery.js, assets/screenshots/map.webp itd. Nie może być dodatkowego poziomu Cargo_Horizon_Website_2.1. Na GitHubie foldery tworzą się automatycznie przy zapisie plików.
7. W polu Commit message wpisz: Cargo Horizon website 2.1 – gameplay gallery. Zapisz Commit changes. Jeśli repozytorium wymaga pull requesta, prześlij i scal zmiany zgodnie z regułami repo.
8. W zakładce Actions sprawdź, czy wdrożenie Pages zakończyło się sukcesem. Po kilku minutach otwórz https://jakubofc.github.io/cargo-horizon/ (Ctrl+F5 odświeży bez pamięci podręcznej). Sprawdź galerię, angielską wersję i stronę partnerów. 
9. Jeśli przeglądarka nie przyjmie folderu, pobierz GitHub Desktop, sklonuj repozytorium, skopiuj wskazane pliki i folder assets do lokalnego repozytorium (zastąp istniejące pliki), wykonaj Commit i Push origin. Nie kopiuj katalogu .git z innych projektów.

## Ważne: istniejące dokumenty prawne
privacy.html i dane.html dołączono bez zmian względem wersji 2.0. Jeżeli są już opublikowane na GitHubie, pozostaw je bez zmian, szczególnie gdy są nowsze. Przesyłaj je tylko wtedy, gdy brakuje tych plików. Nie zmieniaj ich nazw ani kotwicy dane.html#cargo-account.

## Struktura po wdrożeniu
index.html
en.html
partnerzy.html
partners-en.html
privacy.html
dane.html
sitemap.xml
assets/
  style.css
  site.js
  europe.js
  gallery.js
  hero.webp
  road.webp
  feature.png
  icon.png
  media-kit-pl.pdf
  cargo-horizon-screenshots.zip
  screenshots/
    map.webp
    orders.webp
    fleet.webp
    staff.webp
    growth.webp

README_WDROZENIE.md służy wyłącznie jako instrukcja — nie musisz go publikować.

## Weryfikacja
Zweryfikowano składnię JavaScript, lokalne odnośniki i kotwice na sześciu stronach, 12 kombinacji mapy (PL/EN, desktop/mobile, droga/kolej/intermodal), zachowanie galerii w symulacji DOM oraz zgodność oryginalnych zrzutów i dokumentów prawnych. Pełny wizualny test w przeglądarce pozostaje do wykonania: lokalne środowisko nie udostępniało działającego Chromium. Nie publikowano na GitHub Pages.

Instrukcja GitHub: https://docs.github.com/en/repositories/working-with-files/managing-files/adding-a-file-to-a-repository
Ustawienia Pages: https://docs.github.com/en/pages/getting-started-with-github-pages/configuring-a-publishing-source-for-your-github-pages-site
