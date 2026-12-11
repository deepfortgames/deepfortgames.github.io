/* Turncore and Streetcrown texts in English (translation; the French version prevails). */
const SUP = 'https://deepfortgames.com/support/';
const G = 'https://support.google.com/googleplay/answer/2479637', A = 'https://reportaproblem.apple.com';
export default {
  tcPrivacy: {
    title: 'Turncore privacy policy', updated: 'Last updated: 11 December 2026',
    s: [
      ['Who are we?', [`Turncore is a game published by Deepfort Games ({{SOCIETE}}). Data controller: Deepfort Games. For any question: ${SUP} or {{EMAIL}}.`]],
      ['In short', [
        '• No account, no sign-up. Deepfort Games has no server for the game and receives no personal data, unless you write to us.',
        '• Your progress and settings stay on your device.',
        '• The game shows no ads and uses no analytics or tracking tools.',
        '• Purchases go through the App Store or Google Play: we never see your payment details.']],
      ['Data saved on your device', [
        'The game saves on your device: your player level, your cogs and gems, your records, what you have unlocked (Workshop, Logbook, badges, Pass), your current run, your settings (language, sound, music, battery saver) and the list of purchases already delivered. This data is not sent to us.',
        'It is deleted if you uninstall the game or clear its data; you can also reset everything in Settings › Account › Reset progress. If your device backup (iCloud or Android backup) is on, this data may be included in it; that backup is managed by Apple or Google, not by us.']],
      ['Ads and analytics', [
        'Today, Turncore shows no ads, contains no analytics tool and does not use your device’s advertising ID.',
        'If we ever add ads or analytics, this policy will be updated first, the provider will be named here, and the game will ask for your consent where the law requires it.']],
      ['In-game purchases', [
        'Gems, “No ads”, the Starter pack and the Golden pass are paid with the in-app purchase system of the App Store (Apple) or Google Play (Google), under their own privacy policies. Deepfort Games receives neither your name, nor your e-mail, nor your payment details. The game only receives, on your device, what it needs to give you the content you bought (product and order identifiers). “Restore purchases” asks the App Store or Google Play. For a refund, go through the store where you paid.']],
      ['If you write to us', [
        `If you contact us (“Help and contact” form at ${SUP} or e-mail), we receive your e-mail address, your message and, if you come from the game, the game’s name, its version and your device type (iPhone, iPad or Android). The form is sent through the Web3Forms service (https://web3forms.com), which forwards the message to us by e-mail. We use this information only to answer you (basis: our legitimate interest in handling your request) and keep it at most 3 years after our last exchange.`]],
      ['What we do not do', [
        '• No account, no chat between players, no location.',
        '• No access to your contacts, photos, files, microphone or camera.',
        '• No selling or renting of data.']],
      ['Age', ['Turncore is meant for players aged 13 and over; it is not designed for children under 13. Minors must ask a parent before any purchase.']],
      ['Legal bases, retention and transfers', ['The data saved on your device is needed for the game to work (saving your progress) and stays there as long as the game is installed or until you delete it. Delivering and restoring purchases is needed to give you what you bought. Apple, Google and Web3Forms may process data outside the European Union, under their own rules and with the safeguards provided by European law.']],
      ['Your rights', [`You can ask to access, correct or delete your data, or object to its use. As Deepfort Games keeps no game data about you, the simplest way is to use Settings › Account › Reset progress in the game. You can also write to us via ${SUP} or at {{EMAIL}} and, in France, lodge a complaint with the CNIL (https://www.cnil.fr).`]],
      ['Changes', ['If this policy changes, the date at the top of the page is updated; any major change is announced in the game.']],
    ],
  },
  tcFaq: { faq: 'Frequently asked questions', q: [
    ['When does Turncore come out?', ['The game is in the works. The release date will be announced on this page and on the game’s page: https://deepfortgames.com/turncore/']],
    ['Which devices will it run on?', ['Turncore will be released on iPhone and iPad (App Store) and Android (Google Play). It is played in landscape mode.']],
    ['I paid but did not get my purchase', [
      '1. Check your Internet connection, then fully close the game and open it again.',
      '2. Go to Settings › Account › Restore purchases.',
      '3. Make sure you are signed in to the same Google or Apple account as when you bought it.',
      '4. If nothing changes, write to us with the form below and give the order number from the e-mail receipt (Google Play: it starts with GPA.; or the Apple order number).',
      `Payments and refunds are handled by Google and Apple, not by us. Google Play: ${G} · App Store: ${A}`]],
    ['How do I restore my purchases?', [
      'Go to Settings › Account › Restore purchases (the button is also at the bottom of the Shop), signed in to the Google or Apple account used for the purchase. “No ads” and the Starter pack come back for free, on the same device or a new one.',
      'Gems and the Golden pass are used as soon as they are bought: they cannot be restored.',
      'A purchase made on Android cannot be restored on iPhone or iPad, and the other way round: each store keeps its own purchases.']],
    ['I lost my progress', [
      'Turncore has no account: your game is saved only on your device. We have no copy of it and cannot recover it.',
      'It is deleted if you uninstall the game, clear its data or use Settings › Account › Reset progress.',
      'To keep it when you change devices, turn on your device backup (Google backup on Android, iCloud on iPhone and iPad) and restore it on the new one: depending on the device, the game data comes along.',
      'Your “No ads” and Starter pack purchases can always be restored (see the previous question).']],
    ['What data does the game use?', ['No data leaves your device: no account, no ads, no analytics. Everything is explained in the privacy policy: https://deepfortgames.com/turncore/confidentialite/']],
    ['I would like to test the game before release', ['Write to us with the form below and tell us your device (iPhone, iPad or Android). We will get back to you when a test version is ready.']],
  ] },
  scFaq: { faq: 'Frequently asked questions', q: [
    ['When does Streetcrown come out?', ['The game is in the works. The release date will be announced on this page and on the game’s page: https://deepfortgames.com/streetcrown/']],
    ['Which phones will it run on?', ['Streetcrown will be released on iPhone (App Store) and Android (Google Play). It is played in portrait mode, with one hand.']],
    ['What is the game about?', ['You play someone who has lost everything, sleeps on the street and starts over from nothing. Every scene ends with a choice: your decisions change your money, health, reputation and the rest of your story.']],
    ['I paid but did not get my purchase', [
      '1. Check your Internet connection, then fully close the game and open it again.',
      '2. Go to Options › Restore my purchases.',
      '3. Make sure you are signed in to the same Google or Apple account as when you bought it.',
      '4. If nothing changes, write to us with the form below and give the order number from the e-mail receipt (Google Play: it starts with GPA.; or the Apple order number).',
      `The game’s shop is not open yet. When it opens, payments and refunds will be handled by Google and Apple, not by us. Google Play: ${G} · App Store: ${A}`]],
    ['How do I restore my purchases?', [
      'Go to Options › Restore my purchases, signed in to the Google or Apple account used for the purchase. Content bought once and for all comes back for free, on the same phone or a new one.',
      'A purchase made on Android cannot be restored on iPhone, and the other way round: each store keeps its own purchases.']],
    ['I lost my progress', [
      'Streetcrown has no account: your game is saved only on your phone. We have no copy of it and cannot recover it.',
      'It is deleted if you uninstall the game, clear its data or use Options › My data › Delete my data and progress.',
      'To keep it when you change phones, turn on your phone backup (Google backup on Android, iCloud on iPhone) and restore it on the new one. Options › My data › Download my data also gives you a copy.']],
    ['How do I change my data choices?', ['In Options › Manage my consents. The game shows no ads and sends no analytics: everything is explained in the privacy policy: https://deepfortgames.com/streetcrown/confidentialite/']],
    ['I would like to test the game before release', ['Write to us with the form below and tell us your phone (iPhone or Android). We will get back to you when a test version is ready.']],
  ] },
};
