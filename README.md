# **CEEA - Central European Education Association**

> Oficjalna strona Central European Education Association (CEEA) - **[ceea.org.pl](https://ceea.org.pl)**.

## **Opis projektu**

Strona internetowa **CEEA** to platforma edukacyjna dedykowana wspieraniu i promowaniu działań naukowych oraz edukacyjnych w Europie Środkowej. Umożliwia użytkownikom:
- Przeglądanie zasobów edukacyjnych.
- Zakup publikacji naukowych.
- Śledzenie nadchodzących wydarzeń i warsztatów.
- Kontakt z organizacją oraz zapisywanie się na kurs poprzez formularz.

Strona jest zaprojektowana w sposób responsywny, aby działać płynnie na różnych urządzeniach (komputery, tablety, smartfony).

---

## **Technologie**

Projekt został zrealizowany przy użyciu następujących technologii:

- **[Gatsby.js](https://www.gatsbyjs.com/)**: Framework oparty na React do budowy szybkich, statycznych stron.
- **React.js**: Do dynamicznego renderowania komponentów.
- **Tailwind CSS**: Framework CSS do stylizacji komponentów.
- **GraphQL**: Do zarządzania danymi w aplikacji.
- **Netlify**: Hosting / serverless functions (form + Airtable proxies); FTP deploy also used for static `public/`.
- **Airtable API**: Do zarządzania danymi i formularzami zamówień (server-side only via Netlify functions).
- **SendGrid**: Do wysyłania powiadomień e-mail (via Cloud Functions, proxied server-side).

## **Environment variables**

See `.env.example`. Privileged tokens must **not** use the `GATSBY_` prefix (those are inlined into the browser bundle). Public keys only: `GATSBY_SITE_URL`, `GATSBY_INPOST_API`, optional `GATSBY_FORMS_API_BASE`. After deploying the Netlify proxies, **rotate** previous Airtable / API / DatoCMS tokens that may have shipped in older client builds.

---

## **Funkcjonalności**

### **1. Podstawowe funkcje**
- **Strona główna**: Informacje o misji CEEA oraz aktualności.
- **Książki i publikacje**: Możliwość przeglądania i zamawiania publikacji naukowych.
- **Formularz**: Użytkownicy mogą zapisywać się na kurs.
- **Kontakt**: Sekcja umożliwiająca kontakt z organizacją.

### **2. Responsywność**
Strona dostosowuje się do każdego urządzenia, zapewniając optymalne doświadczenie użytkownika.

### **3. Wydajność**
- Szybkie ładowanie dzięki wykorzystaniu mechanizmu prerenderowania w Gatsby.
- Obsługa pamięci podręcznej oraz minimalizacji zasobów statycznych.

---
