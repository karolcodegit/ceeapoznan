import React from "react"
import { Link } from "gatsby"

import PageHeroV2 from "../components/PageHeroV2/PageHeroV2"
import Seo from "../components/seo"

const SECTIONS = [
  {
    title: "§ 1. Postanowienia ogólne",
    paragraphs: [
      "Niniejszy Regulamin określa zasady korzystania ze strony internetowej ceea.org.pl (dalej: „Strona”), w szczególności z formularza kontaktowego, rejestracji na kursy oraz sklepu z książkami.",
      "Właścicielem Strony i organizatorem usług jest EUROPEJSKA FUNDACJA DS. SZKOLENIA W ANESTEZJOLOGII z siedzibą przy ul. Sokolnickiej 56, 62-021 Paczkowo, KRS 0000347155, NIP 7773146100, REGON 301341024 (dalej: „Fundacja”).",
      "Korzystanie ze Strony oznacza zapoznanie się z niniejszym Regulaminem oraz Polityką prywatności dostępną pod adresem /polityka-prywatnosci/.",
    ],
  },
  {
    title: "§ 2. Usługi dostępne na Stronie",
    paragraphs: [
      "Strona umożliwia w szczególności:",
      "a) zapoznanie się z informacjami o Fundacji, kursach CEEA oraz ofercie książek;",
      "b) przesłanie zapytania poprzez formularz kontaktowy;",
      "c) rejestrację na kursy organizowane przez Fundację;",
      "d) złożenie zamówienia na książki oraz wybór metody płatności i dostawy.",
      "Szczegółowe informacje o konkretnym kursie lub produkcie (cena, termin, warunki uczestnictwa) są podawane na odpowiedniej podstronie oferty.",
    ],
  },
  {
    title: "§ 3. Rejestracja na kursy",
    paragraphs: [
      "Rejestracja na kurs odbywa się poprzez wypełnienie formularza rejestracyjnego dostępnego na Stronie i przesłanie go Fundacji.",
      "Zgłoszenie staje się wiążące po jego poprawnym złożeniu. Udział w kursie wymaga opłacenia należności zgodnie z informacjami podanymi przy rejestracji (przelew tradycyjny albo płatność online).",
      "Potwierdzenie rejestracji oraz — w przypadku przelewu tradycyjnego — dane do wpłaty są przekazywane na wskazany adres e-mail.",
      "Fundacja może odmówić przyjęcia zgłoszenia lub anulować rejestrację, jeżeli dane są niekompletne, płatność nie została zaksięgowana w wymaganym terminie albo liczba miejsc została wyczerpana — o czym Użytkownik zostanie poinformowany.",
    ],
  },
  {
    title: "§ 4. Sklep z książkami",
    paragraphs: [
      "Zamówienia książek składa się poprzez koszyk na Stronie. Wymagane jest podanie danych kontaktowych oraz danych niezbędnych do dostawy.",
      "Dostawa realizowana jest za pośrednictwem InPost (paczkomat albo kurier), zgodnie z wyborem Użytkownika i dostępnymi opcjami na Stronie.",
      "Ceny widoczne przy produktach oraz koszty dostawy i ewentualne opłaty związane z wybraną metodą płatności są podawane przed złożeniem zamówienia.",
      "Umowa sprzedaży zostaje zawarta z chwilą przyjęcia zamówienia przez Fundację. Realizacja zamówienia następuje po zaksięgowaniu płatności.",
    ],
  },
  {
    title: "§ 5. Płatności",
    paragraphs: [
      "Dostępne metody płatności zależą od konfiguracji Strony i mogą obejmować:",
      "a) przelew tradycyjny na rachunek bankowy Fundacji — dane do przelewu przekazywane są po złożeniu zgłoszenia lub zamówienia;",
      "b) płatność online (m.in. BLIK, karta, szybki przelew) obsługiwaną przez operatora Tpay — Użytkownik jest przekierowywany do serwisu płatności Tpay.",
      "Przy płatności online mogą obowiązywać dodatkowe opłaty obsługi wskazane przed potwierdzeniem płatności.",
      "Status płatności online jest potwierdzany przez operatora Tpay. Do czasu pozytywnego potwierdzenia wpłaty zamówienie lub rejestracja mogą pozostawać w oczekiwaniu.",
    ],
  },
  {
    title: "§ 6. Obowiązki Użytkownika",
    paragraphs: [
      "Użytkownik zobowiązuje się podawać prawdziwe i aktualne dane niezbędne do realizacji wybranej usługi.",
      "Użytkownik nie może korzystać ze Strony w sposób naruszający prawo, dobre obyczaje ani zakłócający działanie systemów Fundacji.",
      "Konto w zewnętrznym „Panelu kursanta” (jeżeli Użytkownik z niego korzysta) podlega odrębnym zasadom dostępu wskazanym przy logowaniu do tego panelu.",
    ],
  },
  {
    title: "§ 7. Odstąpienie, reklamacje i kontakt",
    paragraphs: [
      "W sprawach związanych z kursami, zamówieniami książek lub działaniem Strony Użytkownik może kontaktować się z Fundacją poprzez formularz na stronie „Kontakt” lub pod danymi kontaktowymi wskazanymi na tej stronie.",
      "Reklamacje dotyczące zamówień lub rejestracji należy zgłaszać niezwłocznie, z podaniem danych umożliwiających identyfikację zgłoszenia (m.in. imię i nazwisko, e-mail, numer zamówienia lub nazwa kursu).",
      "Uprawnienia konsumentów wynikające z bezwzględnie obowiązujących przepisów prawa (w tym prawo odstąpienia od umowy zawartej na odległość, o ile przysługuje) pozostają w mocy. Szczegóły realizacji konkretnego świadczenia wynikają z opisu oferty i korespondencji z Fundacją.",
    ],
  },
  {
    title: "§ 8. Ochrona danych osobowych",
    paragraphs: [
      "Zasady przetwarzania danych osobowych określa Polityka prywatności dostępna pod adresem /polityka-prywatnosci/.",
    ],
  },
  {
    title: "§ 9. Postanowienia końcowe",
    paragraphs: [
      "Fundacja może zmieniać treść Regulaminu; aktualna wersja jest zawsze publikowana na tej stronie. Do zgłoszeń i zamówień złożonych przed zmianą stosuje się wersję obowiązującą w chwili złożenia, o ile przepisy prawa nie stanowią inaczej.",
      "W sprawach nieuregulowanych niniejszym Regulaminem zastosowanie mają przepisy prawa polskiego.",
    ],
  },
]

const Regulamin = () => {
  return (
    <div className="w-full bg-white dark:bg-slate-950 text-slate-900 dark:text-gray-100">
      <PageHeroV2
        title="Regulamin"
        subtitle="Zasady korzystania ze strony"
        description="Regulamin usług elektronicznych na ceea.org.pl — kursy, sklep z książkami i płatności."
        crumbs={[
          { label: "Strona główna", to: "/" },
          { label: "Regulamin" },
        ]}
        actions={
          <div className="flex flex-wrap gap-3">
            <Link
              to="/polityka-prywatnosci/"
              className="inline-flex rounded-full bg-white px-5 py-2.5 text-sm font-bold text-[#002C7C] transition hover:bg-sky-50 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E8A317]"
            >
              Polityka prywatności
            </Link>
            <Link
              to="/kontakt/"
              className="inline-flex rounded-full border border-white/70 bg-transparent px-5 py-2.5 text-sm font-bold text-white transition hover:bg-white/10 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E8A317]"
            >
              Kontakt
            </Link>
          </div>
        }
      />

      <section className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8 py-12 sm:py-16">
        <article className="space-y-10">
          {SECTIONS.map(section => (
            <section key={section.title}>
              <h2 className="text-xl sm:text-2xl font-bold text-[#002C7C] dark:text-sky-300">
                {section.title}
              </h2>
              <div className="mt-4 space-y-3">
                {section.paragraphs.map(text => (
                  <p
                    key={text.slice(0, 48)}
                    className="text-sm sm:text-base leading-relaxed text-slate-700 dark:text-slate-300"
                  >
                    {text}
                  </p>
                ))}
              </div>
            </section>
          ))}
        </article>
      </section>
    </div>
  )
}

export const Head = ({ location }) => (
  <Seo
    title="Regulamin"
    description="Regulamin ceea.org.pl — zasady korzystania ze strony, rejestracji na kursy CEEA, sklepu z książkami oraz płatności (przelew, Tpay)."
    pathname={location?.pathname || "/regulamin/"}
  />
)
export default Regulamin
