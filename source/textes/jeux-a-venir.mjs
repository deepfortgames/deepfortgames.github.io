/* Textes des jeux pas encore sortis (Turncore, Streetcrown) : politique de confidentialité provisoire et FAQ d'aide,
   en français et en anglais. Les autres langues reprennent l'anglais (build.mjs) tant que les jeux ne sont pas traduits.
   Repris des textes des jeux eux-mêmes (Turncore : js/menu.js ; Streetcrown : menu/jeu/legal.js), sans les éléments encore « à compléter ».
   {{SOCIETE}} et {{EMAIL}} sont remplacés à la construction du site. */
const UPD_FR = 'Version provisoire du 11 décembre 2026, avant la sortie du jeu', UPD_EN = 'Provisional version of 11 December 2026, before the game’s release';
const who = (g, fr) => fr
  ? ['Qui sommes-nous ?', [`${g} est un jeu édité par Deepfort Games ({{SOCIETE}}). Pour toute question sur tes données : {{EMAIL}} ou https://deepfortgames.com/support/`]]
  : ['Who are we?', [`${g} is a game published by Deepfort Games ({{SOCIETE}}). For any question about your data: {{EMAIL}} or https://deepfortgames.com/support/`]];
const buy = fr => fr
  ? ['Achats', ['Les achats intégrés passent par l’App Store (Apple) ou Google Play. Eux seuls traitent le paiement et tes coordonnées bancaires ; le jeu ne reçoit qu’une preuve d’achat, pour te donner ce que tu as acheté et pouvoir le restaurer. Leurs règles de confidentialité s’appliquent.']]
  : ['Purchases', ['In-app purchases go through the App Store (Apple) or Google Play. They alone handle the payment and your bank details; the game only receives a proof of purchase, to give you what you bought and to restore it. Their privacy rules apply.']];
const rights = (fr, del) => fr
  ? ['Tes droits', [`Tu peux effacer tes données à tout moment ${del}. Tu as aussi un droit d’accès, de rectification, d’effacement et d’opposition : écris-nous à {{EMAIL}}. Tu peux saisir la CNIL (https://www.cnil.fr).`]]
  : ['Your rights', [`You can delete your data at any time ${del}. You also have the right to access, correct, erase and object: write to {{EMAIL}}. You may lodge a complaint with the CNIL, the French data protection authority (https://www.cnil.fr).`]];

export const PRIVACY_TC = {
  fr: { title: 'Politique de confidentialité de Turncore', updated: UPD_FR, s: [
    who('Turncore', true),
    ['L’essentiel', [
      '• Pas de compte, pas d’adresse e-mail demandée.',
      '• Pas de publicité, pas de mesure d’audience, aucune donnée envoyée à un serveur.',
      '• Ta progression reste sur ton appareil.']],
    ['Ce que le jeu enregistre', ['Ton niveau, tes rouages et gemmes, tes records, ce que tu as débloqué et tes réglages. Tout reste sur ton appareil (stockage local de l’appli).']],
    buy(true),
    ['Plus tard', ['Si de la publicité ou une sauvegarde en ligne arrivent, cette page dira avant leur arrivée quelles données sont utilisées, par qui et pourquoi, et ton accord sera demandé quand la loi l’exige.']],
    rights(true, 'dans le jeu (Réglages › Compte › Effacer la progression) ou en désinstallant le jeu'),
  ] },
  en: { title: 'Turncore privacy policy', updated: UPD_EN, s: [
    who('Turncore', false),
    ['In short', [
      '• No account, no e-mail address asked.',
      '• No ads, no analytics, no data sent to a server.',
      '• Your progress stays on your device.']],
    ['What the game saves', ['Your level, cogs and gems, records, unlocks and settings, on your device only (the app’s local storage).']],
    buy(false),
    ['Later', ['If ads or cloud saves arrive, this page will say beforehand which data is used, by whom and why, and ask for your consent where the law requires it.']],
    rights(false, 'in the game (Settings › Account › Reset progress) or by uninstalling the game'),
  ] },
};

export const PRIVACY_SC = {
  fr: { title: 'Politique de confidentialité de Streetcrown', updated: UPD_FR, s: [
    who('Streetcrown', true),
    ['L’essentiel', [
      '• Pas de compte ni d’inscription : Deepfort Games n’a pas de serveur pour le jeu et ne reçoit aucune donnée personnelle, sauf si tu nous écris.',
      '• Ton profil, ta progression, tes vies et tes réglages restent sur ton appareil.',
      '• Aucune publicité, aucun outil de statistiques ou de suivi. Les interrupteurs Statistiques et Publicité du jeu sont désactivés par défaut et n’envoient rien.',
      '• Les achats éventuels passent par l’App Store ou Google Play : nous ne voyons jamais tes informations de paiement.']],
    ['Ce que le jeu enregistre', ['Ton profil (pseudo), ta progression (vies jouées, choix, jauges, succès) et tes réglages, stockés sur ton appareil uniquement. Les polices et les images sont incluses dans le jeu : il ne contacte aucun service extérieur pour s’afficher.']],
    buy(true),
    ['Plus tard', ['Si de la publicité ou des statistiques arrivent un jour, ce sera seulement avec ton accord, et cette page dira avant leur arrivée quels services sont utilisés et pourquoi.']],
    ['Mineurs', ['Nous ne collectons pas sciemment de données sur des enfants de moins de 15 ans sans l’accord d’un parent.']],
    rights(true, 'dans le jeu (Options › Mes données, où tu peux aussi les télécharger) ou en désinstallant le jeu'),
  ] },
  en: { title: 'Streetcrown privacy policy', updated: UPD_EN, s: [
    who('Streetcrown', false),
    ['In short', [
      '• No account, no sign-up: Deepfort Games has no server for the game and receives no personal data, unless you write to us.',
      '• Your profile, progress, lives and settings stay on your device.',
      '• No ads, no analytics or tracking tools. The game’s Statistics and Advertising switches are off by default and send nothing.',
      '• Any purchases go through the App Store or Google Play: we never see your payment details.']],
    ['What the game saves', ['Your profile (nickname), your progress (lives played, choices, gauges, achievements) and your settings, on your device only. Fonts and images are bundled with the game: it contacts no outside service to display them.']],
    buy(false),
    ['Later', ['If ads or statistics ever arrive, it will only be with your consent, and this page will say beforehand which services are used and why.']],
    ['Minors', ['We do not knowingly collect data about children under 15 without a parent’s consent.']],
    rights(false, 'in the game (Options › My data, where you can also download it) or by uninstalling the game'),
  ] },
};

export const FAQ_TC = {
  fr: { faq: 'Questions fréquentes', q: [
    ['Quand sort Turncore ?', ['Le jeu est en fabrication. La date de sortie sera annoncée sur cette page et sur la page du jeu : https://deepfortgames.com/turncore/']],
    ['Sur quels appareils pourra-t-on jouer ?', ['Turncore sortira sur iPhone et iPad (App Store) et sur Android (Google Play). Il se joue en mode paysage.']],
    ['Où est enregistrée ma progression ?', ['Sur ton appareil uniquement : pas de compte, aucune donnée envoyée à un serveur. Si tu désinstalles le jeu, ta progression est effacée.']],
    ['Je voudrais tester le jeu avant sa sortie', ['Écris-nous avec le formulaire ci-dessous en indiquant ton appareil (iPhone, iPad ou Android). Nous te recontacterons quand une version de test sera prête.']],
  ] },
  en: { faq: 'Frequently asked questions', q: [
    ['When does Turncore come out?', ['The game is in the works. The release date will be announced on this page and on the game’s page: https://deepfortgames.com/turncore/']],
    ['Which devices will it run on?', ['Turncore will be released on iPhone and iPad (App Store) and Android (Google Play). It is played in landscape mode.']],
    ['Where is my progress saved?', ['On your device only: no account, no data sent to a server. If you uninstall the game, your progress is deleted.']],
    ['I would like to test the game before release', ['Write to us with the form below and tell us your device (iPhone, iPad or Android). We will get back to you when a test version is ready.']],
  ] },
};
