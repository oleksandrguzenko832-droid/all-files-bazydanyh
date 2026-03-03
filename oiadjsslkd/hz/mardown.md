
#  Mininetflix — Plan Projektu (Notatka Techniczna)

##  Tytuł roboczy / nazwa kodowa projektu
**Mininetflix** — lekka platforma streamingowa do prezentacji i przeglądania treści wideo (demo / MVP / projekt edukacyjny)

#  Architektura:

## Typ aplikacji
 SPA (Single Page Application)
 Monolit (wersja MVP)
 Gotowość pod przyszłą migrację do mikroserwisów

## Styl architektoniczny
 MVC (Model – View – Controller)
Warstwa API oddzielona logicznie od warstwy widoku

## Rendering
 Głównie SPA (client-side rendering)
 Opcjonalnie SSR dla:
 stron publicznych
 kart filmów
  SEO landing pages

## API
 REST API
 JSON jako główny format danych
 Endpointy wersjonowane `/api/v1/...`

#  Stack technologiczny:

## Frontend
 JavaScript (ES6+)
 HTML5
 CSS3 / SCSS
 Vite — bundler i dev server
 marked.js — render markdown opisów treści
 Fetch API / Axios

## Backend
 Node.js (API + logika)
**lub**
 PHP (wariant alternatywny)

## Format danych
 JSON — dane API
 Markdown — opisy treści, dokumentacja

## Narzędzia dodatkowe
 JWT — autoryzacja
 dotenv — konfiguracja środowiska
 ESLint + Prettier — standard kodu

#  Tokeny / klucze API:

## Przykłady integracji
 Repozytorium kodu (Git)
 API filmów / metadanych
 CDN plików

## Zasady
 Klucze tylko w `.env`
 Nigdy w kodzie repo
 Rotacja kluczy
 Role i zakresy dostępu


#  Logika biznesowa:

## Główne moduły
 Użytkownicy
 Katalog treści
 Odtwarzanie
 Listy ulubionych
 Historia oglądania
 Rekomendacje (proste — tagi/kategorie)

## Role użytkowników
 Gość
 Zarejestrowany użytkownik
 Administrator

## Reguły
 Treści dostępne publicznie lub po zalogowaniu
 Limity jakości zależne od roli
 Kontrola widoczności treści


#  Funkcjonalności i przepływy UX/UI:

## Przeglądanie treści
1. Wejście na stronę główną
2. Pobranie katalogu z API
3. Render kart filmów
4. Filtrowanie / wyszukiwanie

## Oglądanie
1. Wejście w kartę filmu
2. Pobranie metadanych
3. Start playera
4. Zapis historii oglądania

## Konto użytkownika
1. Rejestracja
2. Logowanie
3. Token JWT
4. Dashboard

## Administrator
 Dodawanie treści
 Edycja opisów (markdown)
 Upload miniatur
 Zarządzanie kategoriami

#  Grupa docelowa

## Odbiorca projektu
 Projekt edukacyjny
 Demo portfolio
 Mała platforma VOD
 Projekt uczelniany

## Potrzeby
 Szybkie działanie
 Prosty interfejs
 Responsywność
 Czytelna nawigacja

## Oczekiwania
 Stabilność
 Intuicyjność
 Minimalny próg wejścia

# Wymagania techniczne

 Responsywność (mobile-first)
 Obsługa nowoczesnych przeglądarek
 Fallback dla starszych
 Lazy loading treści
 Cache statycznych zasobów
 CDN dla mediów

# Wymagania prawne:

## Dane osobowe
 RODO
 Minimalizacja danych
 Prawo do usunięcia konta

## Cookies
Banner zgody
Tryb tylko niezbędne
Analityka opcjonalna

## Prawa autorskie
 Licencje treści
 Informacja o źródle materiałów
 Regulamin użytkowania

# Standaryzacja:

## WCAG 2.1
 Kontrast
 Napisy do wideo
 Nawigacja klawiaturą
 ARIA labels

## SEO
 Meta tagi
 OpenGraph
 Sitemap
 SSR dla stron publicznych

# Standardowe wymagania końcowe projektu:

## Kod
 Linter
 Formatowanie
 Testy jednostkowe
 Brak sekretów w repo

## Dokumentacja kodu
 JSDoc
 PHPDoc
 Opisy endpointów API

## Dokumentacja projektowa (Markdown)
 Architektura
 Logika biznesowa
 Diagramy przepływu
 Model danych
 Instrukcja uruchomienia

#  Możliwe rozszerzenia (roadmap)
 System rekomendacji ML
 Profile użytkowników
 Płatności
 Streaming adaptacyjny
 Mikroserwisy
 Aplikacja mobilna


