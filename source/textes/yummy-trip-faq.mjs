/* Page support de Yummy Trip (FAQ), 16 langues. Le français fait foi.
   {{EMAIL}} est remplacé à la construction du site (source/config.json, clé email).
   Les noms de menus sont ceux du jeu dans chaque langue (game/lang/*.js). Les adresses web deviennent des liens. */
const G = 'https://support.google.com/googleplay/answer/2479637';
const A = 'https://reportaproblem.apple.com';
const P = 'https://deepfortgames.com/yummy-trip/confidentialite/';
export const SUPPORT = {
 fr: {
  name: 'Français', title: 'Support de Yummy Trip',
  intro: 'Un souci dans le jeu, un achat, une question sur tes données ? Écris-nous à {{EMAIL}}. Nous répondons en français et en anglais, en général sous 2 jours ouvrés.',
  tip: 'Pour une réponse plus rapide, indique ton téléphone (iPhone ou Android) et la version du jeu, affichée en bas des Réglages.',
  faq: 'Questions fréquentes',
  q: [
   ['J’ai payé mais je n’ai pas reçu mon achat', [
    '1. Vérifie ta connexion Internet, puis ferme complètement le jeu et relance-le.',
    '2. Va dans Réglages > Restaurer mes achats.',
    '3. Vérifie que tu es connecté au même compte Google ou Apple que lors de l’achat.',
    '4. Si rien ne change, écris-nous à {{EMAIL}} avec le reçu reçu par e-mail : numéro de commande Google Play (il commence par GPA.) ou numéro de commande Apple.',
    `Les paiements et les remboursements sont gérés par Google et Apple, pas par nous. Google Play : ${G} · App Store : ${A}`]],
   ['Comment restaurer mes achats ?', [
    'Va dans Réglages > Restaurer mes achats (le bouton est aussi en bas de la Boutique), en étant connecté au compte Google ou Apple utilisé pour l’achat. « Sans pub » et les packs déjà achetés reviennent gratuitement, sur le même téléphone ou sur un nouveau.',
    'Les toques d’or et le Pass du Chef sont utilisés dès l’achat : ils ne peuvent pas être restaurés.',
    'Un achat fait sur Android ne se restaure pas sur iPhone, et inversement : chaque store garde ses propres achats.']],
   ['J’ai perdu ma progression', [
    'Yummy Trip n’a pas de compte : ta partie est enregistrée seulement sur ton téléphone. Nous n’en avons aucune copie et ne pouvons pas la récupérer.',
    'Elle est effacée si tu désinstalles le jeu, si tu effaces ses données ou avec Réglages > Effacer ma progression.',
    'Pour la garder en changeant de téléphone, active la sauvegarde de ton téléphone (sauvegarde Google sur Android, iCloud sur iPhone) et restaure-la sur le nouveau : selon l’appareil, les données du jeu suivent.',
    'Tes achats « Sans pub » et packs, eux, se restaurent toujours (voir la question précédente).']],
   ['Comment changer mes choix sur la publicité ?', [
    `Dans Réglages > Confidentialité et pubs. Tout est expliqué dans la politique de confidentialité : ${P}`]],
  ],
 },
 en: {
  name: 'English', title: 'Yummy Trip Support',
  intro: 'A problem in the game, a purchase, a question about your data? Write to us at {{EMAIL}}. We answer in English and French, usually within 2 business days.',
  tip: 'For a faster answer, tell us your phone (iPhone or Android) and the game version, shown at the bottom of Settings.',
  faq: 'Frequently asked questions',
  q: [
   ['I paid but didn’t receive my purchase', [
    '1. Check your internet connection, then fully close the game and open it again.',
    '2. Go to Settings > Restore my purchases.',
    '3. Make sure you are signed in to the same Google or Apple account you used to buy.',
    '4. If nothing changes, write to us at {{EMAIL}} with the receipt you got by email: the Google Play order number (it starts with GPA.) or the Apple order ID.',
    `Payments and refunds are handled by Google and Apple, not by us. Google Play: ${G} · App Store: ${A}`]],
   ['How do I restore my purchases?', [
    'Go to Settings > Restore my purchases (the button is also at the bottom of the Shop) while signed in to the Google or Apple account you used to buy. “No ads” and packs you already bought come back for free, on the same phone or a new one.',
    'Gold toques and the Chef Pass are used as soon as you buy them: they cannot be restored.',
    'A purchase made on Android cannot be restored on iPhone, and vice versa: each store keeps its own purchases.']],
   ['I lost my progress', [
    'Yummy Trip has no account: your game is saved only on your phone. We have no copy of it and cannot recover it.',
    'It is erased if you uninstall the game, clear its data or use Settings > Erase my progress.',
    'To keep it when you change phones, turn on your phone’s backup (Google backup on Android, iCloud on iPhone) and restore it on the new one: depending on the device, the game data comes along.',
    'Your “No ads” and pack purchases can always be restored (see the previous question).']],
   ['How do I change my ad choices?', [
    `In Settings > Privacy and ads. Everything is explained in the privacy policy: ${P}`]],
  ],
 },
 es: {
  name: 'Español', title: 'Soporte de Yummy Trip',
  intro: '¿Un problema en el juego, una compra, una pregunta sobre tus datos? Escríbenos a {{EMAIL}}. Respondemos en inglés y francés, normalmente en 2 días hábiles.',
  tip: 'Para una respuesta más rápida, indica tu teléfono (iPhone o Android) y la versión del juego, que aparece al final de Ajustes.',
  faq: 'Preguntas frecuentes',
  q: [
   ['He pagado pero no he recibido mi compra', [
    '1. Comprueba tu conexión a Internet, cierra el juego por completo y vuelve a abrirlo.',
    '2. Ve a Ajustes > Restaurar mis compras.',
    '3. Comprueba que usas la misma cuenta de Google o Apple con la que compraste.',
    '4. Si nada cambia, escríbenos a {{EMAIL}} con el recibo que recibiste por correo: número de pedido de Google Play (empieza por GPA.) o ID de pedido de Apple.',
    `Los pagos y reembolsos los gestionan Google y Apple, no nosotros. Google Play: ${G} · App Store: ${A}`]],
   ['¿Cómo restauro mis compras?', [
    'Ve a Ajustes > Restaurar mis compras (el botón también está al final de la Tienda) con la cuenta de Google o Apple que usaste para comprar. «Sin anuncios» y los packs ya comprados vuelven gratis, en el mismo teléfono o en uno nuevo.',
    'Los gorros de oro y el Pase del Chef se usan al comprarlos: no se pueden restaurar.',
    'Una compra hecha en Android no se restaura en iPhone, ni al revés: cada tienda guarda sus propias compras.']],
   ['He perdido mi progreso', [
    'Yummy Trip no tiene cuentas: tu partida se guarda solo en tu teléfono. No tenemos ninguna copia y no podemos recuperarla.',
    'Se borra si desinstalas el juego, borras sus datos o usas Ajustes > Borrar mi progreso.',
    'Para conservarla al cambiar de teléfono, activa la copia de seguridad del teléfono (copia de Google en Android, iCloud en iPhone) y restáurala en el nuevo: según el dispositivo, los datos del juego se transfieren.',
    'Tus compras «Sin anuncios» y packs siempre se pueden restaurar (ver la pregunta anterior).']],
   ['¿Cómo cambio mis opciones de publicidad?', [
    `En Ajustes > Privacidad y anuncios. Todo se explica en la política de privacidad: ${P}`]],
  ],
 },
 pt: {
  name: 'Português', title: 'Suporte do Yummy Trip',
  intro: 'Um problema no jogo, uma compra, uma dúvida sobre seus dados? Escreva para {{EMAIL}}. Respondemos em inglês e francês, normalmente em até 2 dias úteis.',
  tip: 'Para uma resposta mais rápida, informe seu celular (iPhone ou Android) e a versão do jogo, que aparece no fim das Configurações.',
  faq: 'Perguntas frequentes',
  q: [
   ['Paguei mas não recebi minha compra', [
    '1. Verifique sua conexão com a internet, feche o jogo completamente e abra de novo.',
    '2. Vá em Configurações > Restaurar minhas compras.',
    '3. Confira se você está na mesma conta Google ou Apple usada na compra.',
    '4. Se nada mudar, escreva para {{EMAIL}} com o recibo recebido por e-mail: número do pedido do Google Play (começa com GPA.) ou ID do pedido da Apple.',
    `Pagamentos e reembolsos são feitos pelo Google e pela Apple, não por nós. Google Play: ${G} · App Store: ${A}`]],
   ['Como restauro minhas compras?', [
    'Vá em Configurações > Restaurar minhas compras (o botão também fica no fim da Loja), conectado à conta Google ou Apple usada na compra. «Sem anúncios» e os pacotes já comprados voltam de graça, no mesmo celular ou em um novo.',
    'As toucas de ouro e o Passe do Chef são usados na hora da compra: não podem ser restaurados.',
    'Uma compra feita no Android não é restaurada no iPhone, e vice-versa: cada loja guarda as próprias compras.']],
   ['Perdi meu progresso', [
    'O Yummy Trip não tem conta: seu jogo fica salvo só no seu celular. Não temos nenhuma cópia e não podemos recuperá-lo.',
    'Ele é apagado se você desinstalar o jogo, apagar os dados dele ou usar Configurações > Apagar meu progresso.',
    'Para mantê-lo ao trocar de celular, ative o backup do celular (backup do Google no Android, iCloud no iPhone) e restaure no novo: dependendo do aparelho, os dados do jogo vão junto.',
    'Suas compras «Sem anúncios» e pacotes sempre podem ser restauradas (veja a pergunta anterior).']],
   ['Como mudo minhas escolhas de anúncios?', [
    `Em Configurações > Privacidade e anúncios. Tudo está explicado na política de privacidade: ${P}`]],
  ],
 },
 de: {
  name: 'Deutsch', title: 'Yummy Trip Support',
  intro: 'Ein Problem im Spiel, ein Kauf, eine Frage zu deinen Daten? Schreib uns an {{EMAIL}}. Wir antworten auf Englisch und Französisch, meist innerhalb von 2 Werktagen.',
  tip: 'Für eine schnellere Antwort nenne uns dein Handy (iPhone oder Android) und die Spielversion, die unten in den Einstellungen steht.',
  faq: 'Häufige Fragen',
  q: [
   ['Ich habe bezahlt, aber meinen Kauf nicht erhalten', [
    '1. Prüfe deine Internetverbindung, schließe das Spiel vollständig und starte es neu.',
    '2. Geh zu Einstellungen > Käufe wiederherstellen.',
    '3. Prüfe, ob du mit demselben Google- oder Apple-Konto angemeldet bist wie beim Kauf.',
    '4. Wenn sich nichts ändert, schreib uns an {{EMAIL}} mit dem Beleg aus deiner E-Mail: Google-Play-Bestellnummer (beginnt mit GPA.) oder Apple-Bestellnummer.',
    `Zahlungen und Erstattungen laufen über Google und Apple, nicht über uns. Google Play: ${G} · App Store: ${A}`]],
   ['Wie stelle ich meine Käufe wieder her?', [
    'Geh zu Einstellungen > Käufe wiederherstellen (der Knopf ist auch unten im Shop), angemeldet mit dem Google- oder Apple-Konto des Kaufs. „Ohne Werbung“ und bereits gekaufte Pakete kommen kostenlos zurück, auf demselben oder einem neuen Handy.',
    'Goldmützen und der Chef-Pass werden beim Kauf verbraucht: Sie können nicht wiederhergestellt werden.',
    'Ein Kauf auf Android lässt sich nicht auf dem iPhone wiederherstellen und umgekehrt: Jeder Store verwaltet seine eigenen Käufe.']],
   ['Mein Spielstand ist weg', [
    'Yummy Trip hat kein Konto: Dein Spielstand wird nur auf deinem Handy gespeichert. Wir haben keine Kopie und können ihn nicht wiederherstellen.',
    'Er wird gelöscht, wenn du das Spiel deinstallierst, seine Daten löschst oder Einstellungen > Fortschritt löschen nutzt.',
    'Um ihn beim Handywechsel zu behalten, schalte die Sicherung deines Handys ein (Google-Sicherung auf Android, iCloud auf dem iPhone) und stelle sie auf dem neuen Gerät wieder her: Je nach Gerät werden die Spieldaten übernommen.',
    'Deine Käufe „Ohne Werbung“ und Pakete lassen sich immer wiederherstellen (siehe vorherige Frage).']],
   ['Wie ändere ich meine Werbe-Einstellungen?', [
    `Unter Einstellungen > Datenschutz und Werbung. Alles wird in der Datenschutzerklärung erklärt: ${P}`]],
  ],
 },
 it: {
  name: 'Italiano', title: 'Assistenza Yummy Trip',
  intro: 'Un problema nel gioco, un acquisto, una domanda sui tuoi dati? Scrivici a {{EMAIL}}. Rispondiamo in inglese e francese, di solito entro 2 giorni lavorativi.',
  tip: 'Per una risposta più rapida, indica il tuo telefono (iPhone o Android) e la versione del gioco, visibile in fondo alle Impostazioni.',
  faq: 'Domande frequenti',
  q: [
   ['Ho pagato ma non ho ricevuto il mio acquisto', [
    '1. Controlla la connessione a Internet, poi chiudi completamente il gioco e riaprilo.',
    '2. Vai in Impostazioni > Ripristina i miei acquisti.',
    '3. Verifica di usare lo stesso account Google o Apple dell’acquisto.',
    '4. Se non cambia nulla, scrivici a {{EMAIL}} con la ricevuta arrivata via e-mail: numero d’ordine Google Play (inizia con GPA.) o ID ordine Apple.',
    `Pagamenti e rimborsi sono gestiti da Google e Apple, non da noi. Google Play: ${G} · App Store: ${A}`]],
   ['Come ripristino i miei acquisti?', [
    'Vai in Impostazioni > Ripristina i miei acquisti (il pulsante è anche in fondo al Negozio), con l’account Google o Apple usato per l’acquisto. «Senza pubblicità» e i pacchetti già acquistati tornano gratis, sullo stesso telefono o su uno nuovo.',
    'Le toque d’oro e il Chef Pass si usano al momento dell’acquisto: non possono essere ripristinati.',
    'Un acquisto fatto su Android non si ripristina su iPhone, e viceversa: ogni store conserva i propri acquisti.']],
   ['Ho perso i miei progressi', [
    'Yummy Trip non ha account: la tua partita è salvata solo sul telefono. Non ne abbiamo copia e non possiamo recuperarla.',
    'Viene cancellata se disinstalli il gioco, ne cancelli i dati o usi Impostazioni > Cancella i miei progressi.',
    'Per conservarla cambiando telefono, attiva il backup del telefono (backup Google su Android, iCloud su iPhone) e ripristinalo sul nuovo: a seconda del dispositivo, i dati del gioco vengono trasferiti.',
    'Gli acquisti «Senza pubblicità» e i pacchetti si possono sempre ripristinare (vedi la domanda precedente).']],
   ['Come cambio le mie scelte sulla pubblicità?', [
    `In Impostazioni > Privacy e pubblicità. Tutto è spiegato nell’informativa sulla privacy: ${P}`]],
  ],
 },
 nl: {
  name: 'Nederlands', title: 'Yummy Trip support',
  intro: 'Een probleem in het spel, een aankoop, een vraag over je gegevens? Schrijf ons op {{EMAIL}}. We antwoorden in het Engels en Frans, meestal binnen 2 werkdagen.',
  tip: 'Voor een sneller antwoord: vermeld je telefoon (iPhone of Android) en de spelversie, onderaan in Instellingen.',
  faq: 'Veelgestelde vragen',
  q: [
   ['Ik heb betaald maar mijn aankoop niet ontvangen', [
    '1. Controleer je internetverbinding, sluit het spel helemaal af en open het opnieuw.',
    '2. Ga naar Instellingen > Mijn aankopen herstellen.',
    '3. Controleer of je met hetzelfde Google- of Apple-account bent ingelogd als bij de aankoop.',
    '4. Verandert er niets, schrijf ons dan op {{EMAIL}} met het bewijs uit je e-mail: Google Play-bestelnummer (begint met GPA.) of Apple-bestel-ID.',
    `Betalingen en terugbetalingen lopen via Google en Apple, niet via ons. Google Play: ${G} · App Store: ${A}`]],
   ['Hoe herstel ik mijn aankopen?', [
    'Ga naar Instellingen > Mijn aankopen herstellen (de knop staat ook onderaan de Winkel), ingelogd met het Google- of Apple-account van de aankoop. „Zonder reclame” en al gekochte pakketten komen gratis terug, op dezelfde of een nieuwe telefoon.',
    'Gouden toques en de Chef Pass worden bij aankoop gebruikt: ze kunnen niet worden hersteld.',
    'Een aankoop op Android kan niet op iPhone worden hersteld, en andersom: elke winkel bewaart zijn eigen aankopen.']],
   ['Ik ben mijn voortgang kwijt', [
    'Yummy Trip heeft geen account: je spel wordt alleen op je telefoon bewaard. Wij hebben geen kopie en kunnen het niet terughalen.',
    'Het wordt gewist als je het spel verwijdert, de gegevens wist of Instellingen > Mijn voortgang wissen gebruikt.',
    'Wil je het houden bij een nieuwe telefoon, zet dan de back-up van je telefoon aan (Google-back-up op Android, iCloud op iPhone) en zet die terug op de nieuwe: afhankelijk van het toestel gaan de spelgegevens mee.',
    'Je aankopen „Zonder reclame” en pakketten kun je altijd herstellen (zie de vorige vraag).']],
   ['Hoe wijzig ik mijn keuzes over reclame?', [
    `Via Instellingen > Privacy en reclame. Alles staat uitgelegd in het privacybeleid: ${P}`]],
  ],
 },
 pl: {
  name: 'Polski', title: 'Pomoc Yummy Trip',
  intro: 'Problem w grze, zakup, pytanie o twoje dane? Napisz do nas: {{EMAIL}}. Odpowiadamy po angielsku i francusku, zwykle w ciągu 2 dni roboczych.',
  tip: 'Aby szybciej uzyskać odpowiedź, podaj swój telefon (iPhone lub Android) i wersję gry, widoczną na dole Ustawień.',
  faq: 'Częste pytania',
  q: [
   ['Zapłaciłem, ale nie dostałem zakupu', [
    '1. Sprawdź połączenie z internetem, zamknij grę całkowicie i uruchom ją ponownie.',
    '2. Wejdź w Ustawienia > Przywróć moje zakupy.',
    '3. Sprawdź, czy jesteś zalogowany na to samo konto Google lub Apple, co przy zakupie.',
    '4. Jeśli nic się nie zmieni, napisz do nas na {{EMAIL}} i dołącz potwierdzenie z e-maila: numer zamówienia Google Play (zaczyna się od GPA.) lub identyfikator zamówienia Apple.',
    `Płatnościami i zwrotami zajmują się Google i Apple, nie my. Google Play: ${G} · App Store: ${A}`]],
   ['Jak przywrócić zakupy?', [
    'Wejdź w Ustawienia > Przywróć moje zakupy (przycisk jest też na dole Sklepu), będąc zalogowanym na konto Google lub Apple użyte do zakupu. „Bez reklam” i kupione pakiety wracają za darmo, na tym samym lub nowym telefonie.',
    'Złote toki i Przepustka Szefa są zużywane przy zakupie: nie można ich przywrócić.',
    'Zakupu z Androida nie da się przywrócić na iPhonie i odwrotnie: każdy sklep przechowuje własne zakupy.']],
   ['Straciłem postęp w grze', [
    'Yummy Trip nie ma kont: twoja gra jest zapisana tylko na telefonie. Nie mamy jej kopii i nie możemy jej odzyskać.',
    'Zostaje usunięta, gdy odinstalujesz grę, wyczyścisz jej dane lub użyjesz Ustawienia > Usuń mój postęp.',
    'Aby ją zachować przy zmianie telefonu, włącz kopię zapasową telefonu (kopia Google na Androidzie, iCloud na iPhonie) i przywróć ją na nowym: zależnie od urządzenia dane gry zostaną przeniesione.',
    'Zakupy „Bez reklam” i pakiety zawsze można przywrócić (patrz poprzednie pytanie).']],
   ['Jak zmienić ustawienia reklam?', [
    `W Ustawienia > Prywatność i reklamy. Wszystko wyjaśnia polityka prywatności: ${P}`]],
  ],
 },
 tr: {
  name: 'Türkçe', title: 'Yummy Trip Destek',
  intro: 'Oyunda bir sorun, bir satın alma, verilerinle ilgili bir soru mu var? {{EMAIL}} adresine yaz. İngilizce ve Fransızca yanıt veriyoruz, genellikle 2 iş günü içinde.',
  tip: 'Daha hızlı yanıt için telefonunu (iPhone veya Android) ve Ayarlar’ın altında görünen oyun sürümünü belirt.',
  faq: 'Sık sorulan sorular',
  q: [
   ['Ödeme yaptım ama satın aldığımı alamadım', [
    '1. İnternet bağlantını kontrol et, oyunu tamamen kapatıp yeniden aç.',
    '2. Ayarlar > Satın alımlarımı geri yükle’ye git.',
    '3. Satın alırken kullandığın Google veya Apple hesabıyla giriş yaptığını kontrol et.',
    '4. Hiçbir şey değişmezse, e-postayla gelen makbuzla birlikte {{EMAIL}} adresine yaz: Google Play sipariş numarası (GPA. ile başlar) veya Apple sipariş kimliği.',
    `Ödemeler ve iadeler bizim değil, Google ve Apple’ın sorumluluğundadır. Google Play: ${G} · App Store: ${A}`]],
   ['Satın alımlarımı nasıl geri yüklerim?', [
    'Satın alırken kullandığın Google veya Apple hesabıyla Ayarlar > Satın alımlarımı geri yükle’ye git (düğme Mağaza’nın altında da var). “Reklamsız” ve satın aldığın paketler aynı ya da yeni telefonda ücretsiz geri gelir.',
    'Altın şapkalar ve Şef Pass satın alındığı anda kullanılır: geri yüklenemez.',
    'Android’de yapılan bir satın alma iPhone’da geri yüklenemez, tersi de geçerli: her mağaza kendi satın alımlarını tutar.']],
   ['İlerlememi kaybettim', [
    'Yummy Trip’te hesap yoktur: oyunun yalnızca telefonunda kayıtlıdır. Bizde kopyası yoktur, geri getiremeyiz.',
    'Oyunu kaldırırsan, verilerini silersen veya Ayarlar > İlerlememi sil’i kullanırsan silinir.',
    'Telefon değiştirirken korumak için telefonunun yedeklemesini aç (Android’de Google yedeklemesi, iPhone’da iCloud) ve yeni telefona geri yükle: cihaza göre oyun verileri de taşınır.',
    '“Reklamsız” ve paket satın alımların her zaman geri yüklenebilir (önceki soruya bak).']],
   ['Reklam tercihlerimi nasıl değiştiririm?', [
    `Ayarlar > Gizlilik ve reklamlar bölümünden. Her şey gizlilik politikasında açıklanıyor: ${P}`]],
  ],
 },
 ru: {
  name: 'Русский', title: 'Поддержка Yummy Trip',
  intro: 'Проблема в игре, покупка, вопрос о твоих данных? Напиши нам: {{EMAIL}}. Мы отвечаем на английском и французском, обычно в течение 2 рабочих дней.',
  tip: 'Чтобы мы ответили быстрее, укажи свой телефон (iPhone или Android) и версию игры — она внизу Настроек.',
  faq: 'Частые вопросы',
  q: [
   ['Я заплатил, но не получил покупку', [
    '1. Проверь подключение к интернету, полностью закрой игру и запусти её снова.',
    '2. Открой Настройки > Восстановить покупки.',
    '3. Убедись, что вошёл в тот же аккаунт Google или Apple, что и при покупке.',
    '4. Если ничего не изменилось, напиши на {{EMAIL}} и приложи чек из письма: номер заказа Google Play (начинается с GPA.) или номер заказа Apple.',
    `Оплатой и возвратами занимаются Google и Apple, а не мы. Google Play: ${G} · App Store: ${A}`]],
   ['Как восстановить покупки?', [
    'Открой Настройки > Восстановить покупки (кнопка есть и внизу Магазина), войдя в аккаунт Google или Apple, с которого была покупка. «Без рекламы» и купленные наборы вернутся бесплатно — на этом же или новом телефоне.',
    'Золотые колпаки и Пропуск шефа расходуются при покупке: их нельзя восстановить.',
    'Покупку с Android нельзя восстановить на iPhone, и наоборот: каждый магазин хранит свои покупки.']],
   ['Я потерял прогресс', [
    'В Yummy Trip нет аккаунтов: игра сохраняется только на твоём телефоне. У нас нет копии, и мы не можем её восстановить.',
    'Прогресс удаляется, если удалить игру, стереть её данные или нажать Настройки > Стереть мой прогресс.',
    'Чтобы сохранить его при смене телефона, включи резервное копирование (Google на Android, iCloud на iPhone) и восстанови копию на новом: в зависимости от устройства данные игры перенесутся.',
    'Покупки «Без рекламы» и наборы всегда можно восстановить (см. предыдущий вопрос).']],
   ['Как изменить настройки рекламы?', [
    `В Настройки > Конфиденциальность и реклама. Всё подробно описано в политике конфиденциальности: ${P}`]],
  ],
 },
 ar: {
  name: 'العربية', title: 'دعم Yummy Trip',
  intro: 'مشكلة في اللعبة، أو عملية شراء، أو سؤال عن بياناتك؟ راسلنا على {{EMAIL}}. نجيب بالإنجليزية والفرنسية، عادةً خلال يومَي عمل.',
  tip: 'لردّ أسرع، اذكر نوع هاتفك (iPhone أو Android) وإصدار اللعبة الظاهر أسفل الإعدادات.',
  faq: 'الأسئلة الشائعة',
  q: [
   ['دفعت ولكن لم أستلم مشترياتي', [
    '1. تحقّق من اتصالك بالإنترنت، ثم أغلق اللعبة تمامًا وافتحها من جديد.',
    '2. اذهب إلى الإعدادات > استعادة مشترياتي.',
    '3. تأكّد أنك مسجّل الدخول بحساب Google أو Apple نفسه الذي استخدمته عند الشراء.',
    '4. إن لم يتغيّر شيء، راسلنا على {{EMAIL}} مع الإيصال الذي وصلك بالبريد: رقم طلب Google Play (يبدأ بـ GPA.) أو معرّف طلب Apple.',
    `تتولّى Google وApple الدفع والاسترداد، وليس نحن. Google Play: ${G} · App Store: ${A}`]],
   ['كيف أستعيد مشترياتي؟', [
    'اذهب إلى الإعدادات > استعادة مشترياتي (الزر موجود أيضًا أسفل المتجر) وأنت مسجّل بحساب Google أو Apple المستخدم في الشراء. يعود «بلا إعلانات» والحزم التي اشتريتها مجانًا، على الهاتف نفسه أو على هاتف جديد.',
    'القبعات الذهبية وبطاقة الشيف تُستهلك عند الشراء: لا يمكن استعادتها.',
    'لا يمكن استعادة شراء تمّ على Android في iPhone، والعكس كذلك: كل متجر يحتفظ بمشترياته.']],
   ['فقدت تقدّمي', [
    'لا توجد حسابات في Yummy Trip: لعبتك محفوظة على هاتفك فقط. ليست لدينا نسخة منها ولا يمكننا استرجاعها.',
    'تُمسح إذا حذفت اللعبة أو مسحت بياناتها أو استخدمت الإعدادات > مسح تقدّمي.',
    'للاحتفاظ بها عند تغيير الهاتف، فعّل النسخ الاحتياطي للهاتف (نسخ Google على Android وiCloud على iPhone) واستعده على الهاتف الجديد: حسب الجهاز، تنتقل بيانات اللعبة معه.',
    'مشترياتك «بلا إعلانات» والحزم يمكن استعادتها دائمًا (راجع السؤال السابق).']],
   ['كيف أغيّر اختياراتي بشأن الإعلانات؟', [
    `من الإعدادات > الخصوصية والإعلانات. كل التفاصيل في سياسة الخصوصية: ${P}`]],
  ],
 },
 hi: {
  name: 'हिन्दी', title: 'Yummy Trip सहायता',
  intro: 'गेम में कोई दिक्कत, कोई ख़रीदारी, या अपने डेटा के बारे में सवाल? हमें {{EMAIL}} पर लिखें। हम अंग्रेज़ी और फ़्रेंच में, आमतौर पर 2 कामकाजी दिनों में जवाब देते हैं।',
  tip: 'जल्दी जवाब के लिए अपना फ़ोन (iPhone या Android) और गेम का वर्ज़न बताएँ, जो सेटिंग के नीचे दिखता है।',
  faq: 'अक्सर पूछे जाने वाले सवाल',
  q: [
   ['मैंने पैसे दिए लेकिन ख़रीदारी नहीं मिली', [
    '1. इंटरनेट कनेक्शन जाँचें, फिर गेम को पूरी तरह बंद करके दोबारा खोलें।',
    '2. सेटिंग > ख़रीदारी वापस लाओ पर जाएँ।',
    '3. देखें कि आप उसी Google या Apple खाते से लॉग इन हैं जिससे ख़रीदा था।',
    '4. फिर भी कुछ न बदले, तो ईमेल में मिली रसीद के साथ {{EMAIL}} पर लिखें: Google Play ऑर्डर नंबर (GPA. से शुरू होता है) या Apple ऑर्डर ID।',
    `भुगतान और रिफ़ंड Google और Apple संभालते हैं, हम नहीं। Google Play: ${G} · App Store: ${A}`]],
   ['अपनी ख़रीदारी वापस कैसे लाऊँ?', [
    'ख़रीदारी वाले Google या Apple खाते से लॉग इन रहकर सेटिंग > ख़रीदारी वापस लाओ पर जाएँ (बटन शॉप के नीचे भी है)। "बिना विज्ञापन" और ख़रीदे गए पैक उसी या नए फ़ोन पर मुफ़्त वापस आ जाते हैं।',
    'सुनहरी टोपियाँ और शेफ पास ख़रीदते ही इस्तेमाल हो जाते हैं: इन्हें वापस नहीं लाया जा सकता।',
    'Android पर की गई ख़रीदारी iPhone पर वापस नहीं आती, और न ही उल्टा: हर स्टोर अपनी ख़रीदारी अलग रखता है।']],
   ['मेरी प्रोग्रेस खो गई', [
    'Yummy Trip में कोई खाता नहीं है: आपका गेम सिर्फ़ आपके फ़ोन में सेव होता है। हमारे पास इसकी कोई कॉपी नहीं है और हम इसे वापस नहीं ला सकते।',
    'गेम हटाने, उसका डेटा मिटाने या सेटिंग > मेरी प्रोग्रेस मिटाओ से यह मिट जाती है।',
    'फ़ोन बदलते समय इसे रखने के लिए फ़ोन का बैकअप चालू करें (Android पर Google बैकअप, iPhone पर iCloud) और नए फ़ोन पर रीस्टोर करें: डिवाइस के हिसाब से गेम का डेटा भी आ जाता है।',
    '"बिना विज्ञापन" और पैक की ख़रीदारी हमेशा वापस लाई जा सकती है (पिछला सवाल देखें)।']],
   ['विज्ञापन से जुड़े अपने विकल्प कैसे बदलूँ?', [
    `सेटिंग > प्राइवेसी और विज्ञापन में। पूरी जानकारी प्राइवेसी पॉलिसी में है: ${P}`]],
  ],
 },
 id: {
  name: 'Bahasa Indonesia', title: 'Dukungan Yummy Trip',
  intro: 'Ada masalah di game, pembelian, atau pertanyaan tentang datamu? Tulis ke {{EMAIL}}. Kami menjawab dalam bahasa Inggris dan Prancis, biasanya dalam 2 hari kerja.',
  tip: 'Agar lebih cepat dijawab, sebutkan ponselmu (iPhone atau Android) dan versi game yang tertera di bagian bawah Pengaturan.',
  faq: 'Pertanyaan umum',
  q: [
   ['Aku sudah bayar tapi pembelianku belum masuk', [
    '1. Periksa koneksi internet, lalu tutup game sepenuhnya dan buka lagi.',
    '2. Buka Pengaturan > Pulihkan pembelianku.',
    '3. Pastikan kamu masuk dengan akun Google atau Apple yang sama saat membeli.',
    '4. Jika tidak ada perubahan, tulis ke {{EMAIL}} dengan tanda terima dari email: nomor pesanan Google Play (diawali GPA.) atau ID pesanan Apple.',
    `Pembayaran dan pengembalian dana diurus oleh Google dan Apple, bukan kami. Google Play: ${G} · App Store: ${A}`]],
   ['Bagaimana memulihkan pembelianku?', [
    'Buka Pengaturan > Pulihkan pembelianku (tombolnya juga ada di bawah Toko) dengan akun Google atau Apple yang dipakai saat membeli. "Tanpa iklan" dan paket yang sudah dibeli kembali gratis, di ponsel yang sama atau yang baru.',
    'Topi emas dan Chef Pass langsung terpakai saat dibeli: tidak bisa dipulihkan.',
    'Pembelian di Android tidak bisa dipulihkan di iPhone, begitu juga sebaliknya: setiap toko menyimpan pembeliannya sendiri.']],
   ['Progresku hilang', [
    'Yummy Trip tidak memakai akun: permainanmu hanya tersimpan di ponselmu. Kami tidak punya salinannya dan tidak bisa memulihkannya.',
    'Progres terhapus jika kamu menghapus game, menghapus datanya, atau memakai Pengaturan > Hapus progresku.',
    'Agar tetap ada saat ganti ponsel, aktifkan cadangan ponsel (cadangan Google di Android, iCloud di iPhone) lalu pulihkan di ponsel baru: tergantung perangkat, data game ikut terbawa.',
    'Pembelian "Tanpa iklan" dan paket selalu bisa dipulihkan (lihat pertanyaan sebelumnya).']],
   ['Bagaimana mengubah pilihan iklanku?', [
    `Di Pengaturan > Privasi dan iklan. Semuanya dijelaskan di kebijakan privasi: ${P}`]],
  ],
 },
 ja: {
  name: '日本語', title: 'Yummy Trip サポート',
  intro: 'ゲームの不具合、購入、データについてのご質問は {{EMAIL}} までお送りください。英語またはフランス語で、通常2営業日以内にお返事します。',
  tip: 'お使いの端末（iPhone または Android）と、設定画面の下に表示されるゲームのバージョンを書いていただくと、早くお答えできます。',
  faq: 'よくある質問',
  q: [
   ['支払ったのに購入したものが届かない', [
    '1. インターネット接続を確認し、ゲームを完全に終了してから再起動してください。',
    '2. 設定 > 購入を復元 を開いてください。',
    '3. 購入時と同じ Google または Apple アカウントでログインしているか確認してください。',
    '4. それでも変わらない場合は、メールで届いた領収書を添えて {{EMAIL}} までご連絡ください：Google Play の注文番号（GPA. で始まります）または Apple の注文 ID。',
    `支払いと返金は当社ではなく Google と Apple が扱います。Google Play：${G} ・ App Store：${A}`]],
   ['購入を復元するには？', [
    '購入に使った Google または Apple アカウントでログインした状態で、設定 > 購入を復元 を開いてください（ボタンはショップの下にもあります）。「広告なし」と購入済みのパックが、同じ端末でも新しい端末でも無料で戻ります。',
    '金のコック帽とシェフパスは購入時に使われるため、復元できません。',
    'Android での購入は iPhone では復元できません（逆も同様）。購入はストアごとに管理されます。']],
   ['進行状況が消えてしまった', [
    'Yummy Trip にはアカウントがなく、データはお使いの端末にのみ保存されます。当社にはコピーがないため、復元できません。',
    'ゲームを削除したとき、データを消去したとき、または 設定 > 進行状況を消去 を使ったときに消えます。',
    '機種変更でも残したい場合は、端末のバックアップ（Android は Google バックアップ、iPhone は iCloud）を有効にし、新しい端末で復元してください。端末によってはゲームのデータも引き継がれます。',
    '「広告なし」とパックの購入はいつでも復元できます（前の質問をご覧ください）。']],
   ['広告の設定を変えるには？', [
    `設定 > プライバシーと広告 から変更できます。詳しくはプライバシーポリシーをご覧ください：${P}`]],
  ],
 },
 ko: {
  name: '한국어', title: 'Yummy Trip 지원',
  intro: '게임 문제, 구매, 데이터에 관한 질문이 있나요? {{EMAIL}}로 연락해 주세요. 영어와 프랑스어로, 보통 영업일 기준 2일 이내에 답변합니다.',
  tip: '더 빠른 답변을 위해 사용하는 휴대폰(iPhone 또는 Android)과 설정 화면 아래에 표시된 게임 버전을 알려 주세요.',
  faq: '자주 묻는 질문',
  q: [
   ['결제했는데 구매한 항목을 받지 못했어요', [
    '1. 인터넷 연결을 확인한 뒤 게임을 완전히 종료하고 다시 실행하세요.',
    '2. 설정 > 구매 복원하기로 이동하세요.',
    '3. 구매할 때와 같은 Google 또는 Apple 계정으로 로그인했는지 확인하세요.',
    '4. 그래도 바뀌지 않으면 이메일로 받은 영수증과 함께 {{EMAIL}}로 연락해 주세요: Google Play 주문 번호(GPA.로 시작) 또는 Apple 주문 ID.',
    `결제와 환불은 당사가 아니라 Google과 Apple이 처리합니다. Google Play: ${G} · App Store: ${A}`]],
   ['구매를 복원하려면?', [
    '구매에 사용한 Google 또는 Apple 계정으로 로그인한 상태에서 설정 > 구매 복원하기로 이동하세요(버튼은 상점 아래에도 있습니다). "광고 제거"와 이미 구매한 팩이 같은 휴대폰이나 새 휴대폰에서 무료로 복원됩니다.',
    '황금 모자와 셰프 패스는 구매 즉시 사용되므로 복원할 수 없습니다.',
    'Android에서 한 구매는 iPhone에서 복원되지 않으며, 그 반대도 마찬가지입니다. 각 스토어가 구매를 따로 관리합니다.']],
   ['진행 상황이 사라졌어요', [
    'Yummy Trip에는 계정이 없으며, 게임은 휴대폰에만 저장됩니다. 당사에는 사본이 없어 복구할 수 없습니다.',
    '게임을 삭제하거나, 데이터를 지우거나, 설정 > 진행 상황 지우기를 사용하면 삭제됩니다.',
    '휴대폰을 바꿀 때 유지하려면 휴대폰 백업(Android는 Google 백업, iPhone은 iCloud)을 켜고 새 휴대폰에서 복원하세요. 기기에 따라 게임 데이터도 함께 옮겨집니다.',
    '"광고 제거"와 팩 구매는 언제든 복원할 수 있습니다(이전 질문 참고).']],
   ['광고 설정을 바꾸려면?', [
    `설정 > 개인정보 및 광고에서 바꿀 수 있습니다. 자세한 내용은 개인정보처리방침을 참고하세요: ${P}`]],
  ],
 },
 zh: {
  name: '简体中文', title: 'Yummy Trip 客服',
  intro: '游戏出问题、购买问题，或对你的数据有疑问？请写信至 {{EMAIL}}。我们用英语和法语回复，通常在 2 个工作日内。',
  tip: '为了更快回复，请告诉我们你的手机（iPhone 或 Android）以及设置页面底部显示的游戏版本。',
  faq: '常见问题',
  q: [
   ['我付了款，但没有收到购买的内容', [
    '1. 检查网络连接，然后完全关闭游戏并重新打开。',
    '2. 前往 设置 > 恢复我的购买。',
    '3. 确认你登录的是购买时使用的同一个 Google 或 Apple 账号。',
    '4. 如果仍然没有变化，请附上邮件收到的收据写信至 {{EMAIL}}：Google Play 订单号（以 GPA. 开头）或 Apple 订单 ID。',
    `付款和退款由 Google 和 Apple 处理，而不是我们。Google Play：${G} · App Store：${A}`]],
   ['如何恢复我的购买？', [
    '登录购买时使用的 Google 或 Apple 账号，前往 设置 > 恢复我的购买（商店底部也有这个按钮）。“无广告”和已购买的礼包会在同一部或新手机上免费恢复。',
    '金厨帽和主厨通行证在购买时即被使用，无法恢复。',
    '在 Android 上的购买无法在 iPhone 上恢复，反之亦然：每个商店各自保存购买记录。']],
   ['我的进度丢失了', [
    'Yummy Trip 没有账号：你的游戏只保存在你的手机上。我们没有任何副本，无法找回。',
    '卸载游戏、清除游戏数据或使用 设置 > 清除我的进度 后，进度会被删除。',
    '换手机时如需保留，请开启手机备份（Android 用 Google 备份，iPhone 用 iCloud）并在新手机上恢复：视设备而定，游戏数据会一并迁移。',
    '“无广告”和礼包的购买随时都可以恢复（见上一个问题）。']],
   ['如何更改我的广告选择？', [
    `在 设置 > 隐私与广告 中更改。详细说明见隐私政策：${P}`]],
  ],
 },
};
