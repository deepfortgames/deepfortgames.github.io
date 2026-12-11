/* Aide de Street Crown (jeu pas encore sorti) : FAQ courte en français et en anglais.
   Les autres langues de la page d'aide reprennent l'anglais tant que le jeu n'est pas traduit.
   Même forme que yummy-trip-faq.mjs : { faq, q: [[question, [paragraphes]]] }. */
const fr = {
  faq: 'Questions fréquentes',
  q: [
    ['Quand sort Street Crown ?', [
      'Le jeu est en fabrication. La date de sortie sera annoncée sur cette page et sur la page du jeu : https://deepfortgames.com/street-crown/']],
    ['Sur quels téléphones pourra-t-on jouer ?', [
      'Street Crown sortira sur iPhone (App Store) et sur Android (Google Play). Il se joue en mode portrait, d’une main.']],
    ['De quoi parle le jeu ?', [
      'Tu incarnes une personne ruinée qui dort dans la rue et repart de zéro. Chaque scène se termine par un choix : tes décisions changent ton argent, ta santé, ta réputation et la suite de ton histoire.']],
    ['Je voudrais tester le jeu avant sa sortie', [
      'Écris-nous avec le formulaire ci-dessous en indiquant ton téléphone (iPhone ou Android). Nous te recontacterons quand une version de test sera prête.']],
  ],
};
const en = {
  faq: 'Frequently asked questions',
  q: [
    ['When does Street Crown come out?', [
      'The game is in the works. The release date will be announced on this page and on the game’s page: https://deepfortgames.com/street-crown/']],
    ['Which phones will it run on?', [
      'Street Crown will be released on iPhone (App Store) and Android (Google Play). It is played in portrait mode, with one hand.']],
    ['What is the game about?', [
      'You play someone who has lost everything, sleeps on the street and starts over from nothing. Every scene ends with a choice: your decisions change your money, health, reputation and the rest of your story.']],
    ['I would like to test the game before release', [
      'Write to us with the form below and tell us your phone (iPhone or Android). We will get back to you when a test version is ready.']],
  ],
};
const LANGS = ['fr', 'en', 'es', 'pt', 'de', 'it', 'nl', 'pl', 'tr', 'ru', 'ar', 'hi', 'id', 'ja', 'ko', 'zh'];
export const SUPPORT = Object.fromEntries(LANGS.map(l => [l, l === 'fr' ? fr : en]));
