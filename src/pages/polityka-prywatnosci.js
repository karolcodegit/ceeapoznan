import React from "react"
import { Link } from "gatsby"

import PageHeroV2 from "../components/PageHeroV2/PageHeroV2"
import Seo from "../components/seo"

const SECTIONS = [
  {
    title: "Wprowadzenie",
    paragraphs: [
      "Dla Administratora niniejszej strony internetowej (ceea.org.pl) ochrona danych osobowych Użytkowników jest sprawą najwyższej wagi. Dokłada on starań, aby Użytkownicy czuli się bezpiecznie, powierzając swoje dane osobowe podczas korzystania ze strony.",
      "Użytkownik to osoba fizyczna, osoba prawna albo jednostka organizacyjna nieposiadająca osobowości prawnej, której ustawa przyznaje zdolność prawną, korzystająca z usług elektronicznych dostępnych w ramach strony internetowej — w szczególności z formularza kontaktowego, rejestracji na kursy oraz sklepu z książkami.",
      "Niniejsza polityka prywatności wyjaśnia zasady i zakres przetwarzania danych osobowych Użytkownika, przysługujące mu prawa, jak też obowiązki administratora tych danych, a także informuje o plikach cookies i podobnych technologiach używanych na stronie.",
      "Administrator stosuje środki techniczne i organizacyjne odpowiednie do ryzyka, mające na celu ochronę przetwarzanych danych osobowych oraz zabezpieczenie przed dostępem osób nieupoważnionych.",
    ],
  },
  {
    title: "I. Administrator danych osobowych",
    paragraphs: [
      "Administratorem danych osobowych jest EUROPEJSKA FUNDACJA DS. SZKOLENIA W ANESTEZJOLOGII z siedzibą przy ul. Sokolnickiej 56, 62-021 Paczkowo, wpisana do Krajowego Rejestru Sądowego pod numerem KRS 0000347155, NIP 7773146100, REGON 301341024.",
      "W sprawach związanych z ochroną danych osobowych można kontaktować się poprzez formularz na stronie „Kontakt” lub pod adresami e-mail wskazanymi na tej stronie.",
    ],
  },
  {
    title: "II. Cel przetwarzania danych osobowych",
    paragraphs: [
      "Administrator przetwarza dane osobowe Użytkownika w następujących celach, wynikających z funkcji strony:",
      "a) obsługa formularza kontaktowego — udzielenie odpowiedzi na zapytanie;",
      "b) rejestracja i organizacja udziału w kursach CEEA (w tym komunikacja organizacyjna oraz — gdy Użytkownik o to wnioskuje — wystawienie faktury);",
      "c) realizacja zamówień w sklepie z książkami (w tym dostawa oraz — gdy Użytkownik o to wnioskuje — wystawienie faktury);",
      "d) obsługa płatności: przelew tradycyjny na rachunek Fundacji albo płatność online za pośrednictwem operatora płatności Tpay;",
      "e) wypełnianie obowiązków prawnych ciążących na Administratorze (m.in. obowiązki podatkowe i rachunkowe);",
      "f) ustalenie, dochodzenie lub obrona roszczeń związanych z korzystaniem z usług strony.",
      "Jeżeli Użytkownik wyrazi na to odrębną zgodę, dane mogą być też przetwarzane w celu przesyłania informacji o nowościach i ofercie Fundacji. Brak takiej zgody nie ogranicza korzystania z pozostałych funkcji strony.",
    ],
  },
  {
    title: "III. Rodzaj danych",
    paragraphs: [
      "Zakres danych zależy od usługi, z której Użytkownik korzysta. Administrator przetwarza dane podane przez Użytkownika lub niezbędne do realizacji wybranego celu, w szczególności:",
      "a) formularz kontaktowy: imię, adres e-mail, treść wiadomości;",
      "b) rejestracja na kurs: imię i nazwisko, dane adresowe, telefon, e-mail, data urodzenia, informacje zawodowe podane w formularzu (m.in. NPWZ, staż, specjalizacja), wybrane opcje udziału, metoda płatności oraz — przy wniosku o fakturę — dane do faktury (w tym NIP);",
      "c) zamówienie książek: imię i nazwisko, e-mail, telefon, dane dostawy (adres albo wskazany paczkomat InPost), metoda płatności, zawartość zamówienia oraz — przy wniosku o fakturę — dane do faktury (w tym NIP);",
      "d) dane techniczne związane z działaniem strony i bezpieczeństwem (np. preferencje interfejsu zapisane lokalnie w przeglądarce).",
    ],
  },
  {
    title: "IV. Podstawa prawna przetwarzania danych osobowych",
    paragraphs: [
      "Dane osobowe są przetwarzane zgodnie z przepisami Rozporządzenia Parlamentu Europejskiego i Rady (UE) 2016/679 z dnia 27 kwietnia 2016 r. (RODO).",
      "W zależności od celu podstawą przetwarzania może być: art. 6 ust. 1 lit. b RODO (niezbędność do wykonania umowy lub podjęcia działań na żądanie Użytkownika przed jej zawarciem — rejestracja na kurs, zamówienie książek, odpowiedź na zapytanie), art. 6 ust. 1 lit. c RODO (obowiązek prawny — m.in. rozliczenia podatkowe), art. 6 ust. 1 lit. a RODO (zgoda — wyłącznie gdy jest wymagana, np. opcjonalne informacje o ofercie) albo art. 6 ust. 1 lit. f RODO (prawnie uzasadniony interes Administratora — m.in. bezpieczeństwo usług i dochodzenie roszczeń).",
      "Wyrażenie zgody — tam gdzie jest wymagana — jest dobrowolne. Odmowa lub wycofanie zgody nie wpływa na legalność przetwarzania dokonanego przed jej wycofaniem ani na przetwarzanie oparte na innych podstawach prawnych.",
    ],
  },
  {
    title: "V. Prawa przysługujące Użytkownikowi",
    paragraphs: [
      "Użytkownik może zażądać od Administratora informacji o zakresie przetwarzania danych osobowych.",
      "Użytkownik może zażądać poprawienia bądź sprostowania swoich danych osobowych.",
      "Użytkownik może wycofać zgodę na przetwarzanie danych osobowych, jeżeli przetwarzanie odbywa się na podstawie zgody — bez wpływu na zgodność z prawem przetwarzania sprzed wycofania zgody.",
      "Użytkownik może żądać usunięcia danych, z zastrzeżeniem przypadków, w których Administrator ma obowiązek lub prawo ich dalszego przetwarzania (np. obowiązki rachunkowe).",
      "Użytkownik może wnieść sprzeciw wobec przetwarzania danych opartego na prawnie uzasadnionym interesie Administratora.",
      "Użytkownik może zażądać ograniczenia przetwarzania danych osobowych.",
      "Użytkownik może zażądać przekazania danych dostarczonych Administratorowi w ustrukturyzowanym, powszechnie używanym formacie nadającym się do odczytu maszynowego (prawo do przenoszenia danych), w zakresie przewidzianym przez RODO.",
      "Użytkownik ma prawo wnieść skargę do Prezesa Urzędu Ochrony Danych Osobowych.",
      "Administrator informuje Użytkownika o podjętych działaniach bez zbędnej zwłoki, a w każdym razie w terminie miesiąca od otrzymania żądania (z możliwością przedłużenia zgodnie z RODO).",
    ],
  },
  {
    title: "VI. Odbiorcy danych i powierzenie przetwarzania",
    paragraphs: [
      "Administrator może powierzać przetwarzanie danych osobowych podmiotom współpracującym w zakresie niezbędnym do realizacji usług strony, w szczególności:",
      "a) operatorowi płatności online Tpay — w zakresie obsługi płatności elektronicznych;",
      "b) dostawcy usług kurierskich / paczkomatów InPost — w zakresie realizacji dostawy zamówień książkowych;",
      "c) dostawcom hostingu, poczty elektronicznej oraz infrastruktury technicznej niezbędnej do działania strony i systemów rejestracji / zamówień.",
      "Podmioty te przetwarzają dane w zakresie niezbędnym do świadczenia swoich usług i na podstawie umów lub regulaminów obowiązujących w relacjach z Administratorem.",
      "Poza celami wskazanymi w niniejszej Polityce Prywatności dane osobowe Użytkowników nie są udostępniane osobom trzecim w celu przesyłania materiałów marketingowych tych osób trzecich.",
      "Administrator nie przekazuje danych osobowych poza Europejski Obszar Gospodarczy w ramach zwykłego działania strony. Jeżeli w przyszłości taka konieczność by wystąpiła, nastąpi to wyłącznie przy zapewnieniu wymaganego prawem poziomu ochrony.",
    ],
  },
  {
    title: "VII. Cookies i podobne technologie",
    paragraphs: [
      "Strona korzysta z lokalnego magazynu przeglądarki (localStorage) w celach technicznych, m.in. do zapamiętania preferencji wyglądu (tryb jasny/ciemny), stanu koszyka zakupowego oraz — opcjonalnie — podglądu motywów sezonowych. Są to dane potrzebne do działania funkcji strony w przeglądarce Użytkownika.",
      "Podczas płatności online Użytkownik jest przekierowywany do serwisu operatora Tpay, który może stosować własne pliki cookies i mechanizmy techniczne zgodnie z polityką prywatności Tpay.",
      "Użytkownik może zarządzać cookies i danymi lokalnymi w ustawieniach swojej przeglądarki. Ograniczenie ich zapisu może utrudnić korzystanie z niektórych funkcji strony (np. koszyka).",
    ],
  },
  {
    title: "VIII. Postanowienia końcowe",
    paragraphs: [
      "Niniejsza Polityka Prywatności jest zgodna z przepisami wynikającymi z art. 13 ust. 1 i ust. 2 rozporządzenia RODO.",
      "Regulamin korzystania z usług elektronicznych dostępnych na stronie znajduje się pod adresem /regulamin/.",
      "Administrator może aktualizować treść niniejszej polityki; aktualna wersja jest zawsze dostępna na tej stronie.",
    ],
  },
]

const PolitykaPrywatnosci2 = () => {
  return (
    <div className="w-full bg-white dark:bg-slate-950 text-slate-900 dark:text-gray-100">
      <PageHeroV2
        title="Polityka prywatności"
        subtitle="Ochrona danych osobowych"
        description="Zasady przetwarzania danych na stronie ceea.org.pl — zgodnie z RODO."
        crumbs={[
          { label: "Strona główna", to: "/" },
          { label: "Polityka prywatności" },
        ]}
        actions={
          <div className="flex flex-wrap gap-3">
            <Link
              to="/kontakt/"
              className="inline-flex rounded-full bg-white px-5 py-2.5 text-sm font-bold text-[#002C7C] transition hover:bg-sky-50 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E8A317]"
            >
              Kontakt w sprawie danych
            </Link>
            <Link
              to="/regulamin/"
              className="inline-flex rounded-full border border-white/70 bg-transparent px-5 py-2.5 text-sm font-bold text-white transition hover:bg-white/10 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E8A317]"
            >
              Regulamin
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
    title="Polityka prywatności"
    description="Polityka prywatności ceea.org.pl — zasady przetwarzania danych osobowych zgodnie z RODO w Regionalnym Centrum CEEA w Poznaniu."
    pathname={location?.pathname || "/polityka-prywatnosci/"}
  />
)
export default PolitykaPrywatnosci2
