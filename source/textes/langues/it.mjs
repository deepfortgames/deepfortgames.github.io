/* Turncore e Streetcrown in italiano (traduzione; fa fede la versione francese). */
const SUP = 'https://deepfortgames.com/support/';
const G = 'https://support.google.com/googleplay/answer/2479637', A = 'https://reportaproblem.apple.com';
export default {
  tcPrivacy: {
    title: 'Informativa sulla privacy di Turncore', updated: 'Ultimo aggiornamento: 11 dicembre 2026',
    s: [
      ['Chi siamo?', [`Turncore è un gioco pubblicato da Deepfort Games ({{SOCIETE}}). Titolare del trattamento: Deepfort Games. Per qualsiasi domanda: ${SUP} o {{EMAIL}}.`]],
      ['L’essenziale', [
        '• Nessun account né registrazione. Deepfort Games non ha un server per il gioco e non riceve alcun dato personale, a meno che tu non ci scriva.',
        '• I tuoi progressi e le tue impostazioni restano sul tuo dispositivo.',
        '• Il gioco non mostra pubblicità e non usa strumenti di statistica o di tracciamento.',
        '• Gli acquisti passano dall’App Store o da Google Play: non vediamo mai i tuoi dati di pagamento.']],
      ['Dati salvati sul tuo dispositivo', [
        'Il gioco salva sul tuo dispositivo: il tuo livello di giocatore, i tuoi ingranaggi e gemme, i tuoi record, ciò che hai sbloccato (Officina, Taccuino, distintivi, Pass), la partita in corso, le tue impostazioni (lingua, suoni, musica, risparmio batteria) e l’elenco degli acquisti già consegnati. Questi dati non ci vengono inviati.',
        'Vengono cancellati se disinstalli il gioco o ne cancelli i dati; puoi anche azzerare tutto in Impostazioni › Account › Cancella i progressi. Se il backup del dispositivo (iCloud o backup Android) è attivo, questi dati possono esservi inclusi; quel backup è gestito da Apple o Google, non da noi.']],
      ['Pubblicità e statistiche', [
        'Oggi Turncore non mostra pubblicità, non contiene strumenti di misurazione del pubblico e non usa l’identificativo pubblicitario del tuo dispositivo.',
        'Se un giorno aggiungessimo pubblicità o statistiche, questa informativa sarà aggiornata prima, il nome del fornitore sarà indicato qui e il gioco ti chiederà il consenso quando la legge lo richiede.']],
      ['Acquisti nel gioco', [
        'Le gemme, «Senza pubblicità», il Pacchetto iniziale e il Pass dorato si pagano con il sistema di acquisti in-app dell’App Store (Apple) o di Google Play (Google), secondo le loro informative sulla privacy. Deepfort Games non riceve né il tuo nome, né la tua e-mail, né i tuoi dati di pagamento. Il gioco riceve solo, sul tuo dispositivo, ciò che serve per darti il contenuto acquistato (identificativi del prodotto e dell’ordine). «Ripristina acquisti» interroga l’App Store o Google Play. Per un rimborso, rivolgiti allo store in cui hai pagato.']],
      ['Se ci scrivi', [
        `Se ci contatti (modulo «Aiuto e contatti» su ${SUP} o e-mail), riceviamo il tuo indirizzo e-mail, il tuo messaggio e, se arrivi dal gioco, il nome del gioco, la versione e il tipo di dispositivo (iPhone, iPad o Android). Il modulo è inviato tramite il servizio Web3Forms (https://web3forms.com), che ci inoltra il messaggio per e-mail. Usiamo queste informazioni solo per risponderti (base: il nostro legittimo interesse a gestire la tua richiesta) e le conserviamo al massimo 3 anni dopo il nostro ultimo scambio.`]],
      ['Cosa non facciamo', [
        '• Nessun account, nessuna chat tra giocatori, nessuna localizzazione.',
        '• Nessun accesso a contatti, foto, file, microfono o fotocamera.',
        '• Nessuna vendita o noleggio di dati.']],
      ['Età', ['Turncore è rivolto a giocatori dai 13 anni in su; non è pensato per bambini sotto i 13 anni. I minori devono chiedere il permesso a un genitore prima di qualsiasi acquisto.']],
      ['Basi giuridiche, conservazione e trasferimenti', ['I dati salvati sul tuo dispositivo sono necessari al funzionamento del gioco (salvataggio dei progressi) e restano lì finché il gioco è installato o finché non li cancelli. La consegna e il ripristino degli acquisti sono necessari per fornirti ciò che hai comprato. Apple, Google e Web3Forms possono trattare dati al di fuori dell’Unione europea, secondo le proprie regole e con le garanzie previste dal diritto europeo.']],
      ['I tuoi diritti', [`Puoi chiedere l’accesso ai tuoi dati, la rettifica, la cancellazione o opporti al loro utilizzo. Poiché Deepfort Games non conserva alcun dato di gioco su di te, la cosa più semplice è usare Impostazioni › Account › Cancella i progressi nel gioco. Puoi anche scriverci tramite ${SUP} o a {{EMAIL}} e, in Francia, rivolgerti alla CNIL (https://www.cnil.fr).`]],
      ['Modifiche', ['Se questa informativa cambia, la data in cima alla pagina viene aggiornata; ogni modifica importante viene segnalata nel gioco.']],
    ],
  },
  tcFaq: { faq: 'Domande frequenti', q: [
    ['Quando esce Turncore?', ['Il gioco è in lavorazione. La data di uscita sarà annunciata su questa pagina e sulla pagina del gioco: https://deepfortgames.com/turncore/']],
    ['Su quali dispositivi si potrà giocare?', ['Turncore uscirà su iPhone e iPad (App Store) e su Android (Google Play). Si gioca in orizzontale.']],
    ['Ho pagato ma non ho ricevuto l’acquisto', [
      '1. Controlla la connessione a Internet, poi chiudi completamente il gioco e riaprilo.',
      '2. Vai in Impostazioni › Account › Ripristina acquisti.',
      '3. Controlla di aver effettuato l’accesso con lo stesso account Google o Apple usato per l’acquisto.',
      '4. Se non cambia nulla, scrivici con il modulo qui sotto indicando il numero d’ordine della ricevuta ricevuta per e-mail (Google Play: inizia con GPA.; oppure il numero d’ordine Apple).',
      `Pagamenti e rimborsi sono gestiti da Google e Apple, non da noi. Google Play: ${G} · App Store: ${A}`]],
    ['Come ripristino i miei acquisti?', [
      'Vai in Impostazioni › Account › Ripristina acquisti (il pulsante è anche in fondo al Negozio), con l’accesso all’account Google o Apple usato per l’acquisto. «Senza pubblicità» e il Pacchetto iniziale tornano gratis, sullo stesso dispositivo o su uno nuovo.',
      'Le gemme e il Pass dorato si usano al momento dell’acquisto: non possono essere ripristinati.',
      'Un acquisto fatto su Android non si ripristina su iPhone o iPad, e viceversa: ogni store conserva i propri acquisti.']],
    ['Ho perso i miei progressi', [
      'Turncore non ha account: la tua partita è salvata solo sul tuo dispositivo. Non ne abbiamo copie e non possiamo recuperarla.',
      'Viene cancellata se disinstalli il gioco, ne cancelli i dati o usi Impostazioni › Account › Cancella i progressi.',
      'Per conservarla cambiando dispositivo, attiva il backup (backup Google su Android, iCloud su iPhone e iPad) e ripristinalo sul nuovo: a seconda del dispositivo, i dati del gioco ti seguono.',
      'I tuoi acquisti «Senza pubblicità» e Pacchetto iniziale si possono sempre ripristinare (vedi la domanda precedente).']],
    ['Quali dati usa il gioco?', ['Nessun dato lascia il tuo dispositivo: niente account, niente pubblicità, niente statistiche. Tutto è spiegato nell’informativa sulla privacy: https://deepfortgames.com/turncore/confidentialite/']],
    ['Vorrei provare il gioco prima dell’uscita', ['Scrivici con il modulo qui sotto indicando il tuo dispositivo (iPhone, iPad o Android). Ti ricontatteremo quando sarà pronta una versione di prova.']],
  ] },
  scPrivacy: {
    title: 'Informativa sulla privacy di Streetcrown', updated: 'Ultimo aggiornamento: 11 dicembre 2026',
    s: [
      ['Chi siamo?', [`Streetcrown è un gioco pubblicato da Deepfort Games ({{SOCIETE}}). Titolare del trattamento: Deepfort Games. Per qualsiasi domanda: ${SUP} o {{EMAIL}}.`]],
      ['L’essenziale', [
        '• Nessun account né registrazione. Deepfort Games non ha un server per il gioco e non riceve alcun dato personale, a meno che tu non ci scriva.',
        '• I tuoi progressi, il tuo profilo e le tue impostazioni restano sul tuo telefono.',
        '• Il gioco non mostra pubblicità, non usa strumenti di statistica o tracciamento e non contatta server di terzi: immagini, video, testi e caratteri sono inclusi nell’app.',
        '• Gli eventuali acquisti passano dall’App Store o da Google Play: non vediamo mai i tuoi dati di pagamento.']],
      ['Dati salvati sul tuo telefono', [
        'Il gioco salva sul tuo dispositivo: il tuo profilo di giocatore (il soprannome che scegli, personaggio iniziale, tempo di gioco), la cronologia delle tue vite (orientamento, personaggio, punteggio, fortuna raggiunta, data), i tuoi successi, la partita in corso e le tue impostazioni (musica, effetti, vibrazione, notifiche, lingua, scelte sulla privacy). Questi dati non ci vengono inviati.',
        'Puoi scaricarli o cancellarli in qualsiasi momento in Opzioni › I miei dati. Vengono cancellati anche se disinstalli il gioco o ne cancelli i dati. Se il backup del telefono (iCloud o backup Android) è attivo, questi dati possono esservi inclusi; quel backup è gestito da Apple o Google, non da noi. Il soprannome resta sul tuo telefono: evita di usare il tuo vero nome.']],
      ['Pubblicità e statistiche', [
        'Oggi Streetcrown non mostra pubblicità, non contiene strumenti di misurazione del pubblico e non usa l’identificativo pubblicitario del tuo telefono. Gli interruttori «Statistiche» e «Pubblicità» in Opzioni › Consensi sono disattivati per impostazione predefinita e non inviano nulla.',
        'Se un giorno aggiungessimo pubblicità o statistiche, questa informativa sarà aggiornata prima, il nome del fornitore sarà indicato qui e il gioco ti chiederà il consenso prima di qualsiasi raccolta.']],
      ['Acquisti nel gioco', ['Se il gioco propone contenuti a pagamento, si pagano con il sistema di acquisti in-app dell’App Store (Apple) o di Google Play (Google), secondo le loro informative sulla privacy. Deepfort Games non riceve né il tuo nome, né la tua e-mail, né i tuoi dati di pagamento. Il gioco riceve solo, sul tuo telefono, ciò che serve per darti il contenuto acquistato (identificativi del prodotto e dell’ordine). «Ripristina i miei acquisti» interroga l’App Store o Google Play. Per un rimborso, rivolgiti allo store in cui hai pagato.']],
      ['Se ci scrivi', [`Se ci contatti (modulo «Aiuto e contatti» su ${SUP} o e-mail), riceviamo il tuo indirizzo e-mail, il tuo messaggio e, se arrivi dal gioco, il nome del gioco, la versione e il tipo di telefono (iPhone o Android). Il modulo è inviato tramite il servizio Web3Forms (https://web3forms.com), che ci inoltra il messaggio per e-mail. Usiamo queste informazioni solo per risponderti (base: il nostro legittimo interesse a gestire la tua richiesta) e le conserviamo al massimo 3 anni dopo il nostro ultimo scambio.`]],
      ['Cosa non facciamo', [
        '• Nessun account, nessuna chat tra giocatori, nessuna localizzazione.',
        '• Nessun accesso a contatti, foto, file, microfono o fotocamera.',
        '• Nessuna vendita o noleggio di dati.']],
      ['Età', ['Streetcrown affronta temi adulti (povertà, denaro, violenza lieve). È rivolto ad adolescenti e adulti e non è pensato per bambini sotto i 13 anni. I minori devono chiedere il permesso a un genitore prima di qualsiasi acquisto.']],
      ['Basi giuridiche, conservazione e trasferimenti', ['I dati salvati sul tuo telefono sono necessari al funzionamento del gioco (salvataggio dei progressi) e restano lì finché il gioco è installato o finché non li cancelli. La consegna e il ripristino degli acquisti sono necessari per fornirti ciò che hai comprato. Apple, Google e Web3Forms possono trattare dati al di fuori dell’Unione europea, secondo le proprie regole e con le garanzie previste dal diritto europeo.']],
      ['I tuoi diritti', [`Puoi chiedere l’accesso ai tuoi dati, la rettifica, la cancellazione o opporti al loro utilizzo. Poiché Deepfort Games non conserva alcun dato di gioco su di te, la cosa più semplice è usare Opzioni › I miei dati nel gioco. Puoi anche scriverci tramite ${SUP} o a {{EMAIL}} e, in Francia, rivolgerti alla CNIL (https://www.cnil.fr).`]],
      ['Modifiche', ['Se questa informativa cambia, la data in cima alla pagina viene aggiornata; ogni modifica importante viene segnalata nel gioco.']],
    ],
  },
  scFaq: { faq: 'Domande frequenti', q: [
    ['Quando esce Streetcrown?', ['Il gioco è in lavorazione. La data di uscita sarà annunciata su questa pagina e sulla pagina del gioco: https://deepfortgames.com/streetcrown/']],
    ['Su quali telefoni si potrà giocare?', ['Streetcrown uscirà su iPhone (App Store) e su Android (Google Play). Si gioca in verticale, con una mano.']],
    ['Di cosa parla il gioco?', ['Interpreti una persona rovinata che dorme per strada e riparte da zero. Ogni scena finisce con una scelta: le tue decisioni cambiano il tuo denaro, la tua salute, la tua reputazione e il resto della tua storia.']],
    ['Ho pagato ma non ho ricevuto l’acquisto', [
      '1. Controlla la connessione a Internet, poi chiudi completamente il gioco e riaprilo.',
      '2. Vai in Opzioni › Ripristina i miei acquisti.',
      '3. Controlla di aver effettuato l’accesso con lo stesso account Google o Apple usato per l’acquisto.',
      '4. Se non cambia nulla, scrivici con il modulo qui sotto indicando il numero d’ordine della ricevuta ricevuta per e-mail (Google Play: inizia con GPA.; oppure il numero d’ordine Apple).',
      `Il negozio del gioco non è ancora aperto. Quando lo sarà, pagamenti e rimborsi saranno gestiti da Google e Apple, non da noi. Google Play: ${G} · App Store: ${A}`]],
    ['Come ripristino i miei acquisti?', [
      'Vai in Opzioni › Ripristina i miei acquisti, con l’accesso all’account Google o Apple usato per l’acquisto. I contenuti acquistati una volta per tutte tornano gratis, sullo stesso telefono o su uno nuovo.',
      'Un acquisto fatto su Android non si ripristina su iPhone, e viceversa: ogni store conserva i propri acquisti.']],
    ['Ho perso i miei progressi', [
      'Streetcrown non ha account: la tua partita è salvata solo sul tuo telefono. Non ne abbiamo copie e non possiamo recuperarla.',
      'Viene cancellata se disinstalli il gioco, ne cancelli i dati o usi Opzioni › I miei dati › Elimina i miei dati e i progressi.',
      'Per conservarla cambiando telefono, attiva il backup (backup Google su Android, iCloud su iPhone) e ripristinalo sul nuovo. Opzioni › I miei dati › Scarica i miei dati ti dà anche una copia.']],
    ['Come cambio le mie scelte sui dati?', ['In Opzioni › Gestisci i miei consensi. Il gioco non mostra pubblicità e non invia statistiche: tutto è spiegato nell’informativa sulla privacy: https://deepfortgames.com/streetcrown/confidentialite/']],
    ['Vorrei provare il gioco prima dell’uscita', ['Scrivici con il modulo qui sotto indicando il tuo telefono (iPhone o Android). Ti ricontatteremo quando sarà pronta una versione di prova.']],
  ] },
};
