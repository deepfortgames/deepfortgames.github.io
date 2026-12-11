/* Turncore i Streetcrown po polsku (tłumaczenie; wiążąca jest wersja francuska). */
const SUP = 'https://deepfortgames.com/support/';
const G = 'https://support.google.com/googleplay/answer/2479637', A = 'https://reportaproblem.apple.com';
export default {
  tcPrivacy: {
    title: 'Polityka prywatności gry Turncore', updated: 'Ostatnia aktualizacja: 11 grudnia 2026',
    s: [
      ['Kim jesteśmy?', [`Turncore to gra wydana przez Deepfort Games ({{SOCIETE}}). Administrator danych: Deepfort Games. W razie pytań: ${SUP} lub {{EMAIL}}.`]],
      ['Najważniejsze', [
        '• Bez konta i rejestracji. Deepfort Games nie ma serwera dla gry i nie otrzymuje żadnych danych osobowych, chyba że do nas napiszesz.',
        '• Twoje postępy i ustawienia zostają na twoim urządzeniu.',
        '• Gra nie wyświetla reklam i nie używa żadnych narzędzi statystyk ani śledzenia.',
        '• Zakupy przechodzą przez App Store lub Google Play: nigdy nie widzimy twoich danych płatniczych.']],
      ['Dane zapisane na twoim urządzeniu', [
        'Gra zapisuje na twoim urządzeniu: twój poziom gracza, twoje zębatki i klejnoty, twoje rekordy, to, co odblokowałeś (Warsztat, Notatnik, odznaki, Przepustka), bieżącą rozgrywkę, ustawienia (język, dźwięk, muzyka, oszczędzanie baterii) oraz listę już dostarczonych zakupów. Te dane nie są do nas wysyłane.',
        'Są usuwane, gdy odinstalujesz grę lub wyczyścisz jej dane; możesz też wszystko wyzerować w Ustawienia › Konto › Usuń postępy. Jeśli kopia zapasowa urządzenia (iCloud lub kopia Androida) jest włączona, dane te mogą się w niej znaleźć; tą kopią zarządza Apple lub Google, nie my.']],
      ['Reklamy i statystyki', [
        'Obecnie Turncore nie wyświetla reklam, nie zawiera narzędzi do pomiaru oglądalności i nie używa identyfikatora reklamowego twojego urządzenia.',
        'Jeśli kiedyś dodamy reklamy lub statystyki, ta polityka zostanie wcześniej zaktualizowana, dostawca zostanie tu wskazany, a gra poprosi o twoją zgodę, gdy wymaga tego prawo.']],
      ['Zakupy w grze', [
        'Klejnoty, „Bez reklam”, Pakiet startowy i Złota przepustka są opłacane przez system zakupów w aplikacji App Store (Apple) lub Google Play (Google), zgodnie z ich własnymi politykami prywatności. Deepfort Games nie otrzymuje twojego imienia, e-maila ani danych płatniczych. Gra otrzymuje na twoim urządzeniu tylko to, co potrzebne, by dać ci kupioną zawartość (identyfikatory produktu i zamówienia). „Przywróć zakupy” odpytuje App Store lub Google Play. W sprawie zwrotu zwróć się do sklepu, w którym płaciłeś.']],
      ['Jeśli do nas napiszesz', [
        `Jeśli się z nami skontaktujesz (formularz „Pomoc i kontakt” na ${SUP} lub e-mail), otrzymamy twój adres e-mail, wiadomość oraz, jeśli piszesz z gry, nazwę gry, jej wersję i typ urządzenia (iPhone, iPad lub Android). Formularz jest przesyłany przez usługę Web3Forms (https://web3forms.com), która przekazuje nam wiadomość e-mailem. Używamy tych informacji wyłącznie, by ci odpowiedzieć (podstawa: nasz prawnie uzasadniony interes w obsłudze twojej prośby), i przechowujemy je najwyżej 3 lata od naszej ostatniej wymiany.`]],
      ['Czego nie robimy', [
        '• Bez konta, bez czatu między graczami, bez lokalizacji.',
        '• Brak dostępu do kontaktów, zdjęć, plików, mikrofonu czy aparatu.',
        '• Żadnej sprzedaży ani wynajmu danych.']],
      ['Wiek', ['Turncore jest przeznaczony dla graczy w wieku od 13 lat; nie jest przeznaczony dla dzieci poniżej 13 lat. Osoby niepełnoletnie muszą zapytać rodzica o zgodę przed każdym zakupem.']],
      ['Podstawy prawne, okres przechowywania i przekazywanie', ['Dane zapisane na twoim urządzeniu są potrzebne do działania gry (zapis postępów) i pozostają tam, dopóki gra jest zainstalowana lub dopóki ich nie usuniesz. Dostarczanie i przywracanie zakupów jest potrzebne, by dać ci to, co kupiłeś. Apple, Google i Web3Forms mogą przetwarzać dane poza Unią Europejską, według własnych zasad i z gwarancjami przewidzianymi w prawie europejskim.']],
      ['Twoje prawa', [`Możesz zażądać dostępu do swoich danych, ich sprostowania, usunięcia lub sprzeciwić się ich wykorzystaniu. Ponieważ Deepfort Games nie przechowuje żadnych danych z gry na twój temat, najprościej użyć w grze opcji Ustawienia › Konto › Usuń postępy. Możesz też napisać do nas przez ${SUP} lub na {{EMAIL}}, a we Francji zwrócić się do CNIL (https://www.cnil.fr).`]],
      ['Zmiany', ['Jeśli ta polityka się zmieni, data na górze strony zostanie zaktualizowana; ważna zmiana zostanie ogłoszona w grze.']],
    ],
  },
  tcFaq: { faq: 'Często zadawane pytania', q: [
    ['Kiedy wychodzi Turncore?', ['Gra jest w produkcji. Data premiery zostanie ogłoszona na tej stronie i na stronie gry: https://deepfortgames.com/turncore/']],
    ['Na jakich urządzeniach będzie można grać?', ['Turncore ukaże się na iPhone’a i iPada (App Store) oraz Androida (Google Play). Gra się w poziomie.']],
    ['Zapłaciłem, ale nie otrzymałem zakupu', [
      '1. Sprawdź połączenie z internetem, a potem całkowicie zamknij grę i uruchom ją ponownie.',
      '2. Przejdź do Ustawienia › Konto › Przywróć zakupy.',
      '3. Sprawdź, czy jesteś zalogowany na to samo konto Google lub Apple co przy zakupie.',
      '4. Jeśli nic się nie zmieni, napisz do nas przez formularz poniżej i podaj numer zamówienia z potwierdzenia otrzymanego e-mailem (Google Play: zaczyna się od GPA.; lub numer zamówienia Apple).',
      `Płatnościami i zwrotami zajmują się Google i Apple, nie my. Google Play: ${G} · App Store: ${A}`]],
    ['Jak przywrócić zakupy?', [
      'Przejdź do Ustawienia › Konto › Przywróć zakupy (przycisk jest też na dole Sklepu), będąc zalogowanym na konto Google lub Apple użyte do zakupu. „Bez reklam” i Pakiet startowy wracają za darmo, na tym samym lub nowym urządzeniu.',
      'Klejnoty i Złota przepustka są zużywane od razu przy zakupie: nie można ich przywrócić.',
      'Zakupu z Androida nie da się przywrócić na iPhonie lub iPadzie i odwrotnie: każdy sklep przechowuje własne zakupy.']],
    ['Straciłem postępy', [
      'Turncore nie ma kont: twoja gra jest zapisana tylko na twoim urządzeniu. Nie mamy jej kopii i nie możemy jej odzyskać.',
      'Jest usuwana, gdy odinstalujesz grę, wyczyścisz jej dane lub użyjesz Ustawienia › Konto › Usuń postępy.',
      'Aby ją zachować przy zmianie urządzenia, włącz kopię zapasową (kopia Google na Androidzie, iCloud na iPhonie i iPadzie) i przywróć ją na nowym: zależnie od urządzenia dane gry przechodzą razem z nią.',
      'Zakupy „Bez reklam” i Pakiet startowy zawsze można przywrócić (patrz poprzednie pytanie).']],
    ['Jakich danych używa gra?', ['Żadne dane nie opuszczają twojego urządzenia: bez konta, bez reklam, bez statystyk. Wszystko jest wyjaśnione w polityce prywatności: https://deepfortgames.com/turncore/confidentialite/']],
    ['Chciałbym przetestować grę przed premierą', ['Napisz do nas przez formularz poniżej i podaj swoje urządzenie (iPhone, iPad lub Android). Odezwiemy się, gdy wersja testowa będzie gotowa.']],
  ] },
  scPrivacy: {
    title: 'Polityka prywatności gry Streetcrown', updated: 'Ostatnia aktualizacja: 11 grudnia 2026',
    s: [
      ['Kim jesteśmy?', [`Streetcrown to gra wydana przez Deepfort Games ({{SOCIETE}}). Administrator danych: Deepfort Games. W razie pytań: ${SUP} lub {{EMAIL}}.`]],
      ['Najważniejsze', [
        '• Bez konta i rejestracji. Deepfort Games nie ma serwera dla gry i nie otrzymuje żadnych danych osobowych, chyba że do nas napiszesz.',
        '• Twoje postępy, profil i ustawienia zostają na twoim telefonie.',
        '• Gra nie wyświetla reklam, nie używa narzędzi statystyk ani śledzenia i nie łączy się z serwerami firm trzecich: obrazy, filmy, teksty i czcionki są zawarte w aplikacji.',
        '• Ewentualne zakupy przechodzą przez App Store lub Google Play: nigdy nie widzimy twoich danych płatniczych.']],
      ['Dane zapisane na twoim telefonie', [
        'Gra zapisuje na twoim urządzeniu: profil gracza (wybrany pseudonim, postać startowa, czas gry), historię twoich żyć (kierunek, postać, wynik, osiągnięty majątek, data), osiągnięcia, bieżącą rozgrywkę i ustawienia (muzyka, efekty, wibracje, powiadomienia, język, wybory dotyczące prywatności). Te dane nie są do nas wysyłane.',
        'W każdej chwili możesz je pobrać lub usunąć w Opcje › Moje dane. Są też usuwane, gdy odinstalujesz grę lub wyczyścisz jej dane. Jeśli kopia zapasowa telefonu (iCloud lub kopia Androida) jest włączona, dane te mogą się w niej znaleźć; tą kopią zarządza Apple lub Google, nie my. Pseudonim zostaje na twoim telefonie: nie używaj prawdziwego imienia i nazwiska.']],
      ['Reklamy i statystyki', [
        'Obecnie Streetcrown nie wyświetla reklam, nie zawiera narzędzi do pomiaru oglądalności i nie używa identyfikatora reklamowego twojego telefonu. Przełączniki „Statystyki” i „Reklamy” w Opcje › Zgody są domyślnie wyłączone i niczego nie wysyłają.',
        'Jeśli kiedyś dodamy reklamy lub statystyki, ta polityka zostanie wcześniej zaktualizowana, dostawca zostanie tu wskazany, a gra poprosi o twoją zgodę przed jakimkolwiek zbieraniem danych.']],
      ['Zakupy w grze', ['Jeśli gra zaoferuje płatne treści, będą one opłacane przez system zakupów w aplikacji App Store (Apple) lub Google Play (Google), zgodnie z ich własnymi politykami prywatności. Deepfort Games nie otrzymuje twojego imienia, e-maila ani danych płatniczych. Gra otrzymuje na twoim telefonie tylko to, co potrzebne, by dać ci kupioną zawartość (identyfikatory produktu i zamówienia). „Przywróć moje zakupy” odpytuje App Store lub Google Play. W sprawie zwrotu zwróć się do sklepu, w którym płaciłeś.']],
      ['Jeśli do nas napiszesz', [`Jeśli się z nami skontaktujesz (formularz „Pomoc i kontakt” na ${SUP} lub e-mail), otrzymamy twój adres e-mail, wiadomość oraz, jeśli piszesz z gry, nazwę gry, jej wersję i typ telefonu (iPhone lub Android). Formularz jest przesyłany przez usługę Web3Forms (https://web3forms.com), która przekazuje nam wiadomość e-mailem. Używamy tych informacji wyłącznie, by ci odpowiedzieć (podstawa: nasz prawnie uzasadniony interes w obsłudze twojej prośby), i przechowujemy je najwyżej 3 lata od naszej ostatniej wymiany.`]],
      ['Czego nie robimy', [
        '• Bez konta, bez czatu między graczami, bez lokalizacji.',
        '• Brak dostępu do kontaktów, zdjęć, plików, mikrofonu czy aparatu.',
        '• Żadnej sprzedaży ani wynajmu danych.']],
      ['Wiek', ['Streetcrown porusza dojrzałe tematy (bieda, pieniądze, lekka przemoc). Jest przeznaczony dla nastolatków i dorosłych i nie jest przeznaczony dla dzieci poniżej 13 lat. Osoby niepełnoletnie muszą zapytać rodzica o zgodę przed każdym zakupem.']],
      ['Podstawy prawne, okres przechowywania i przekazywanie', ['Dane zapisane na twoim telefonie są potrzebne do działania gry (zapis postępów) i pozostają tam, dopóki gra jest zainstalowana lub dopóki ich nie usuniesz. Dostarczanie i przywracanie zakupów jest potrzebne, by dać ci to, co kupiłeś. Apple, Google i Web3Forms mogą przetwarzać dane poza Unią Europejską, według własnych zasad i z gwarancjami przewidzianymi w prawie europejskim.']],
      ['Twoje prawa', [`Możesz zażądać dostępu do swoich danych, ich sprostowania, usunięcia lub sprzeciwić się ich wykorzystaniu. Ponieważ Deepfort Games nie przechowuje żadnych danych z gry na twój temat, najprościej użyć w grze opcji Opcje › Moje dane. Możesz też napisać do nas przez ${SUP} lub na {{EMAIL}}, a we Francji zwrócić się do CNIL (https://www.cnil.fr).`]],
      ['Zmiany', ['Jeśli ta polityka się zmieni, data na górze strony zostanie zaktualizowana; ważna zmiana zostanie ogłoszona w grze.']],
    ],
  },
  scFaq: { faq: 'Często zadawane pytania', q: [
    ['Kiedy wychodzi Streetcrown?', ['Gra jest w produkcji. Data premiery zostanie ogłoszona na tej stronie i na stronie gry: https://deepfortgames.com/streetcrown/']],
    ['Na jakich telefonach będzie można grać?', ['Streetcrown ukaże się na iPhone’a (App Store) i Androida (Google Play). Gra się w pionie, jedną ręką.']],
    ['O czym jest gra?', ['Wcielasz się w osobę, która straciła wszystko, śpi na ulicy i zaczyna od zera. Każda scena kończy się wyborem: twoje decyzje zmieniają twoje pieniądze, zdrowie, reputację i dalszy ciąg historii.']],
    ['Zapłaciłem, ale nie otrzymałem zakupu', [
      '1. Sprawdź połączenie z internetem, a potem całkowicie zamknij grę i uruchom ją ponownie.',
      '2. Przejdź do Opcje › Przywróć moje zakupy.',
      '3. Sprawdź, czy jesteś zalogowany na to samo konto Google lub Apple co przy zakupie.',
      '4. Jeśli nic się nie zmieni, napisz do nas przez formularz poniżej i podaj numer zamówienia z potwierdzenia otrzymanego e-mailem (Google Play: zaczyna się od GPA.; lub numer zamówienia Apple).',
      `Sklep w grze nie jest jeszcze otwarty. Gdy się otworzy, płatnościami i zwrotami będą zajmować się Google i Apple, nie my. Google Play: ${G} · App Store: ${A}`]],
    ['Jak przywrócić zakupy?', [
      'Przejdź do Opcje › Przywróć moje zakupy, będąc zalogowanym na konto Google lub Apple użyte do zakupu. Treści kupione na stałe wracają za darmo, na tym samym lub nowym telefonie.',
      'Zakupu z Androida nie da się przywrócić na iPhonie i odwrotnie: każdy sklep przechowuje własne zakupy.']],
    ['Straciłem postępy', [
      'Streetcrown nie ma kont: twoja gra jest zapisana tylko na twoim telefonie. Nie mamy jej kopii i nie możemy jej odzyskać.',
      'Jest usuwana, gdy odinstalujesz grę, wyczyścisz jej dane lub użyjesz Opcje › Moje dane › Usuń moje dane i postępy.',
      'Aby ją zachować przy zmianie telefonu, włącz kopię zapasową (kopia Google na Androidzie, iCloud na iPhonie) i przywróć ją na nowym. Opcje › Moje dane › Pobierz moje dane też daje ci kopię.']],
    ['Jak zmienić wybory dotyczące danych?', ['W Opcje › Zarządzaj zgodami. Gra nie wyświetla reklam i nie wysyła statystyk: wszystko jest wyjaśnione w polityce prywatności: https://deepfortgames.com/streetcrown/confidentialite/']],
    ['Chciałbym przetestować grę przed premierą', ['Napisz do nas przez formularz poniżej i podaj swój telefon (iPhone lub Android). Odezwiemy się, gdy wersja testowa będzie gotowa.']],
  ] },
};
