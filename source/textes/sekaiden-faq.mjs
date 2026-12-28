/* Questions fréquentes de Sekaiden, en français et en anglais (les autres langues reprennent l'anglais).
   Le jeu n'est pas sorti : ne rien promettre ici qui ne soit pas décidé. */
const FR = { faq: 'Questions fréquentes', q: [
 ['Quand sort Sekaiden ?', ['Le jeu est en fabrication. La date de sortie sera annoncée sur la page du jeu : https://deepfortgames.com/sekaiden/']],
 ['Sur quels appareils pourra-t-on jouer ?', ['Sekaiden est prévu sur iPhone et iPad (App Store) et sur téléphones et tablettes Android (Google Play). Il se joue avec l’écran à l’horizontale.']],
 ['De quoi parle le jeu ?', ['Chacun cache une force en soi : son aura. Tu explores un monde inventé, tu rencontres des combattants tous différents et tu formes ton équipe. Les combats se jouent au tour par tour, en un contre un.']],
 ['Le jeu sera-t-il gratuit ?', ['Oui, c’est ce qui est prévu, avec des publicités et des achats facultatifs. Une partie de ces achats concerne des tirages au hasard : les chances exactes seront affichées avant chaque tirage. Les tirages payants seront réservés aux joueurs de 16 ans et plus, ou de 18 ans et plus dans les pays où la loi l’exige.', 'Aujourd’hui, aucun achat n’est possible.']],
 ['Où est enregistrée ma partie ?', ['Seulement sur ton appareil. Il n’y a pas de compte, et nous n’avons aucune copie de ta partie. Elle est effacée si tu désinstalles le jeu ou si tu effaces ses données.', 'Tout est expliqué dans la politique de confidentialité : https://deepfortgames.com/sekaiden/confidentialite/']],
 ['Je voudrais tester le jeu avant sa sortie', ['Écris-nous avec le formulaire ci-dessous en indiquant ton appareil (iPhone, iPad ou Android). Nous te recontacterons si une version de test est ouverte.']],
] };
const EN = { faq: 'Frequently asked questions', q: [
 ['When is Sekaiden coming out?', ['The game is in the works. The release date will be announced on the game page: https://deepfortgames.com/sekaiden/']],
 ['Which devices will it run on?', ['Sekaiden is planned for iPhone and iPad (App Store) and for Android phones and tablets (Google Play). It is played with the screen held sideways.']],
 ['What is the game about?', ['Everyone hides a strength within: their aura. You explore an invented world, meet fighters who are all different and build your team. Fights are turn-based, one on one.']],
 ['Will the game be free?', ['Yes, that is the plan, with ads and optional purchases. Some of these purchases involve random draws: the exact chances will be shown before each draw. Paid draws will only be for players aged 16 and over, or 18 and over in countries where the law requires it.', 'Today, no purchase is possible.']],
 ['Where is my progress saved?', ['Only on your device. There is no account, and we have no copy of your progress. It is erased if you uninstall the game or clear its data.', 'Everything is explained in the privacy policy: https://deepfortgames.com/sekaiden/confidentialite/']],
 ['I would like to test the game before release', ['Write to us with the form below and tell us your device (iPhone, iPad or Android). We will get back to you if a test version opens.']],
] };
export const FAQ = Object.fromEntries(['fr', 'en', 'es', 'pt', 'de', 'it', 'nl', 'pl', 'tr', 'ru', 'ar', 'hi', 'id', 'ja', 'ko', 'zh'].map(l => [l, l === 'fr' ? FR : EN]));
