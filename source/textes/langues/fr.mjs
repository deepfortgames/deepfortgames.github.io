/* Textes de Turncore et Streetcrown en français, sur le modèle de Yummy Trip. Le français fait foi.
   tc = Turncore (confidentialité + aide), sc = Streetcrown (aide ; sa confidentialité FR/EN est dans streetcrown-confidentialite.mjs).
   {{SOCIETE}} et {{EMAIL}} sont remplacés à la construction du site. */
const SUP = 'https://deepfortgames.com/support/';
const G = 'https://support.google.com/googleplay/answer/2479637', A = 'https://reportaproblem.apple.com';
export default {
  tcPrivacy: {
    title: 'Politique de confidentialité de Turncore', updated: 'Dernière mise à jour : 11 décembre 2026',
    desc: 'Politique de confidentialité de Turncore (Deepfort Games) : pas de compte, pas de publicité, données gardées sur l’appareil, achats via les stores.',
    s: [
      ['Qui sommes-nous ?', [`Turncore est un jeu édité par Deepfort Games ({{SOCIETE}}). Responsable du traitement : Deepfort Games. Pour toute question : ${SUP} ou {{EMAIL}}.`]],
      ['L’essentiel', [
        '• Pas de compte ni d’inscription. Deepfort Games n’a pas de serveur pour le jeu et ne reçoit aucune donnée personnelle, sauf si tu nous écris.',
        '• Ta progression et tes réglages restent sur ton appareil.',
        '• Le jeu n’affiche aucune publicité et n’utilise aucun outil de statistiques ou de suivi.',
        '• Les achats passent par l’App Store ou Google Play : nous ne voyons jamais tes informations de paiement.']],
      ['Données enregistrées sur ton appareil', [
        'Le jeu enregistre sur ton appareil : ton niveau de joueur, tes rouages et tes gemmes, tes records, ce que tu as débloqué (Atelier, Carnet, badges, Pass), ta partie en cours, tes réglages (langue, son, musique, économie de batterie) et la liste des achats déjà livrés. Ces données ne nous sont pas envoyées.',
        'Elles sont effacées si tu désinstalles le jeu ou si tu effaces ses données ; tu peux aussi tout remettre à zéro dans Réglages › Compte › Effacer la progression. Si la sauvegarde de ton appareil (iCloud ou sauvegarde Android) est activée, ces données peuvent y être incluses ; cette sauvegarde est gérée par Apple ou Google, pas par nous.']],
      ['Publicité et statistiques', [
        'Aujourd’hui, Turncore n’affiche aucune publicité, ne contient aucun outil de mesure d’audience et n’utilise pas l’identifiant publicitaire de ton appareil.',
        'Si nous ajoutons un jour de la publicité ou des statistiques, cette politique sera mise à jour avant, le nom du prestataire y sera indiqué, et le jeu te demandera ton accord quand la loi l’exige.']],
      ['Achats dans le jeu', [
        'Les gemmes, « Sans publicité », le Pack de départ et le Pass doré sont payés avec le système d’achat intégré de l’App Store (Apple) ou de Google Play (Google), selon leurs propres politiques de confidentialité. Deepfort Games ne reçoit ni ton nom, ni ton e-mail, ni tes informations de paiement. Le jeu reçoit seulement, sur ton appareil, ce qu’il faut pour te donner le contenu acheté (identifiants du produit et de la commande). « Restaurer les achats » interroge l’App Store ou Google Play. Pour un remboursement, passe par la boutique où tu as payé.']],
      ['Si tu nous écris', [
        `Si tu nous contactes (formulaire « Aide et contact » de ${SUP} ou e-mail), nous recevons ton adresse e-mail, ton message et, si tu viens du jeu, le nom du jeu, sa version et ton type d’appareil (iPhone, iPad ou Android). Le formulaire est transmis par le service Web3Forms (https://web3forms.com), qui nous fait suivre le message par e-mail. Nous utilisons ces informations seulement pour te répondre (base : notre intérêt légitime à traiter ta demande) et les gardons au plus 3 ans après notre dernier échange.`]],
      ['Ce que nous ne faisons pas', [
        '• Pas de compte, pas de messagerie entre joueurs, pas de localisation.',
        '• Aucun accès à tes contacts, photos, fichiers, micro ou caméra.',
        '• Aucune vente ni location de données.']],
      ['Âge', ['Turncore s’adresse aux joueurs de 13 ans et plus ; il n’est pas conçu pour les enfants de moins de 13 ans. Les mineurs doivent demander l’accord d’un parent avant tout achat.']],
      ['Bases légales, durée et transferts', ['Les données enregistrées sur ton appareil sont nécessaires au fonctionnement du jeu (sauvegarde de ta progression) et y restent tant que le jeu est installé ou jusqu’à ce que tu les effaces. La livraison et la restauration des achats sont nécessaires pour te fournir ce que tu as acheté. Apple, Google et Web3Forms peuvent traiter des données hors de l’Union européenne, selon leurs propres règles et avec les garanties prévues par le droit européen.']],
      ['Tes droits', [`Tu peux demander l’accès à tes données, leur rectification, leur effacement, ou t’opposer à leur utilisation. Comme Deepfort Games ne garde aucune donnée de jeu te concernant, le plus simple est d’utiliser Réglages › Compte › Effacer la progression dans le jeu. Tu peux aussi nous écrire via ${SUP} ou à {{EMAIL}} et, en France, saisir la CNIL (https://www.cnil.fr).`]],
      ['Changements', ['Si cette politique change, la date en haut de la page est mise à jour ; un changement important est signalé dans le jeu.']],
    ],
  },
  tcFaq: { faq: 'Questions fréquentes', q: [
    ['Quand sort Turncore ?', ['Le jeu est en fabrication. La date de sortie sera annoncée sur cette page et sur la page du jeu : https://deepfortgames.com/turncore/']],
    ['Sur quels appareils pourra-t-on jouer ?', ['Turncore sortira sur iPhone et iPad (App Store) et sur Android (Google Play). Il se joue en mode paysage.']],
    ['J’ai payé mais je n’ai pas reçu mon achat', [
      '1. Vérifie ta connexion Internet, puis ferme complètement le jeu et relance-le.',
      '2. Va dans Réglages › Compte › Restaurer les achats.',
      '3. Vérifie que tu es connecté au même compte Google ou Apple que lors de l’achat.',
      '4. Si rien ne change, écris-nous avec le formulaire ci-dessous en indiquant le numéro de commande du reçu reçu par e-mail (Google Play : il commence par GPA. ; ou numéro de commande Apple).',
      `Les paiements et les remboursements sont gérés par Google et Apple, pas par nous. Google Play : ${G} · App Store : ${A}`]],
    ['Comment restaurer mes achats ?', [
      'Va dans Réglages › Compte › Restaurer les achats (le bouton est aussi en bas de la Boutique), en étant connecté au compte Google ou Apple utilisé pour l’achat. « Sans publicité » et le Pack de départ reviennent gratuitement, sur le même appareil ou sur un nouveau.',
      'Les gemmes et le Pass doré sont utilisés dès l’achat : ils ne peuvent pas être restaurés.',
      'Un achat fait sur Android ne se restaure pas sur iPhone ou iPad, et inversement : chaque store garde ses propres achats.']],
    ['J’ai perdu ma progression', [
      'Turncore n’a pas de compte : ta partie est enregistrée seulement sur ton appareil. Nous n’en avons aucune copie et ne pouvons pas la récupérer.',
      'Elle est effacée si tu désinstalles le jeu, si tu effaces ses données ou avec Réglages › Compte › Effacer la progression.',
      'Pour la garder en changeant d’appareil, active la sauvegarde de ton appareil (sauvegarde Google sur Android, iCloud sur iPhone et iPad) et restaure-la sur le nouveau : selon l’appareil, les données du jeu suivent.',
      'Tes achats « Sans publicité » et Pack de départ, eux, se restaurent toujours (voir la question précédente).']],
    ['Quelles données le jeu utilise-t-il ?', ['Aucune donnée ne quitte ton appareil : pas de compte, pas de publicité, pas de statistiques. Tout est expliqué dans la politique de confidentialité : https://deepfortgames.com/turncore/confidentialite/']],
    ['Je voudrais tester le jeu avant sa sortie', ['Écris-nous avec le formulaire ci-dessous en indiquant ton appareil (iPhone, iPad ou Android). Nous te recontacterons quand une version de test sera prête.']],
  ] },
  scFaq: { faq: 'Questions fréquentes', q: [
    ['Quand sort Streetcrown ?', ['Le jeu est en fabrication. La date de sortie sera annoncée sur cette page et sur la page du jeu : https://deepfortgames.com/streetcrown/']],
    ['Sur quels téléphones pourra-t-on jouer ?', ['Streetcrown sortira sur iPhone (App Store) et sur Android (Google Play). Il se joue en mode portrait, d’une main.']],
    ['De quoi parle le jeu ?', ['Tu incarnes une personne ruinée qui dort dans la rue et repart de zéro. Chaque scène se termine par un choix : tes décisions changent ton argent, ta santé, ta réputation et la suite de ton histoire.']],
    ['J’ai payé mais je n’ai pas reçu mon achat', [
      '1. Vérifie ta connexion Internet, puis ferme complètement le jeu et relance-le.',
      '2. Va dans Options › Restaurer mes achats.',
      '3. Vérifie que tu es connecté au même compte Google ou Apple que lors de l’achat.',
      '4. Si rien ne change, écris-nous avec le formulaire ci-dessous en indiquant le numéro de commande du reçu reçu par e-mail (Google Play : il commence par GPA. ; ou numéro de commande Apple).',
      `La boutique du jeu n’est pas encore ouverte. Quand elle le sera, les paiements et les remboursements seront gérés par Google et Apple, pas par nous. Google Play : ${G} · App Store : ${A}`]],
    ['Comment restaurer mes achats ?', [
      'Va dans Options › Restaurer mes achats, en étant connecté au compte Google ou Apple utilisé pour l’achat. Les contenus achetés une fois pour toutes reviennent gratuitement, sur le même téléphone ou sur un nouveau.',
      'Un achat fait sur Android ne se restaure pas sur iPhone, et inversement : chaque store garde ses propres achats.']],
    ['J’ai perdu ma progression', [
      'Streetcrown n’a pas de compte : ta partie est enregistrée seulement sur ton téléphone. Nous n’en avons aucune copie et ne pouvons pas la récupérer.',
      'Elle est effacée si tu désinstalles le jeu, si tu effaces ses données ou avec Options › Mes données › Supprimer mes données et ma progression.',
      'Pour la garder en changeant de téléphone, active la sauvegarde de ton téléphone (sauvegarde Google sur Android, iCloud sur iPhone) et restaure-la sur le nouveau. Options › Mes données › Télécharger mes données te donne aussi une copie.']],
    ['Comment changer mes choix sur les données ?', ['Dans Options › Gérer mes consentements. Le jeu n’affiche aucune publicité et n’envoie aucune statistique : tout est expliqué dans la politique de confidentialité : https://deepfortgames.com/streetcrown/confidentialite/']],
    ['Je voudrais tester le jeu avant sa sortie', ['Écris-nous avec le formulaire ci-dessous en indiquant ton téléphone (iPhone ou Android). Nous te recontacterons quand une version de test sera prête.']],
  ] },
};
