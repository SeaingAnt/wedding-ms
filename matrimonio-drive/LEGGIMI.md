# Le risposte degli invitati in Google Sheets

Se un invitato conferma la presenza e poi segnala un’allergia, vedrai una riga in **Conferme** e una in **Allergie**. Le due schede sono nello stesso file privato. Gli ospiti compilano i moduli sul sito senza inserire un codice e senza accedere a Google.

Se Anna Rossi cambia idea, può inviare di nuovo la risposta con lo stesso nome e cognome. Lo script aggiorna la data, l’ora e la risposta nella stessa riga di **Conferme**. La segnalazione in **Allergie** resta invariata. Per modificarla, Anna deve inviare di nuovo tutte le esigenze alimentari, perché il nuovo testo sostituisce il precedente.

Lo script aggiorna una riga solo se il nome e il cognome coincidono per intero con quelli di una sola riga. Ignora le maiuscole e gli spazi in più. Se trova solo “Anna” e riceve “Anna Rossi”, chiede di verificare il nome e lascia il foglio invariato. Lo stesso vale se cambia un accento o l’ordine delle parole. Chi inserisce solo “Anna” deve aggiungere il cognome. Due invitati possono avere lo stesso cognome, come “Anna Rossi” e “Giulia Rossi”. Se ci sono più righe con lo stesso nome e cognome, occorre controllarle a mano.

Il pulsante **Foto** mostra un avviso. Il caricamento delle foto va ancora configurato e non si attiverà automaticamente il giorno della cerimonia.

**Il collegamento è configurato.** Sia [il sito principale](../index.html) sia [la copia pronta da pubblicare](sito/index.html) leggono l’indirizzo dell’app da [sito/config.js](sito/config.js). Gli invii da entrambe le versioni, anche aprendo i file sul computer, arrivano allo stesso foglio. Per pubblicare il sito su HTTPS basta caricare il contenuto della cartella `matrimonio-drive/sito/`. La cartella `google/` resta fuori dal sito.

I passaggi seguenti servono se vuoi rifare la configurazione da zero.

## 1. Crea il foglio privato

1. Apri [Google Apps Script](https://script.google.com/home) con il tuo account personale. Crea un **Nuovo progetto** autonomo e chiamalo **Risposte al matrimonio**. Lo script creerà il file Google Sheets per te.
2. In **Impostazioni progetto** attiva **Mostra il file manifest appsscript.json nell’editor**.
3. Torna nell’**Editor**. Sostituisci tutto il contenuto di `appsscript.json` con [google/appsscript.json](google/appsscript.json). Sostituisci tutto il contenuto del file di codice predefinito con [google/Code.gs](google/Code.gs). Salva.
4. In alto, seleziona la funzione **preparaFoglio** e clicca su **Esegui**. Accedi con il tuo account, controlla il permesso richiesto e autorizza il tuo script. Il progetto usa il [permesso drive.file](https://developers.google.com/workspace/sheets/api/scopes) per i file creati dall’app o autorizzati per l’app. Se chiede l’accesso a tutti i file di Drive, controlla il manifest prima di procedere.
5. Apri il link che compare nel **Registro di esecuzione**. Verifica che il file **Eleonora e Antonio · Risposte al matrimonio** sia in modalità **Con limitazioni** e che solo tu abbia accesso. Tieni privato anche il progetto Apps Script.

| Scheda | Colonne |
| --- | --- |
| Conferme | Data e ora di Roma, nome e cognome, partecipazione |
| Allergie | Data e ora di Roma, nome e cognome, allergie ed esigenze alimentari |

Qui puoi fermarti per controllare il foglio. Nessuno può ancora inviare dati dal sito. Lo script conserva l’identificativo del file nelle proprietà del progetto. Ripetendo **preparaFoglio** ritrovi il link allo stesso file. Mantieni i nomi delle schede e l’ordine delle colonne.

## 2. Attiva l’invio quando sei pronto

1. In Apps Script scegli **Esegui il deployment → Nuovo deployment → App web**. Scegli **Esegui come → Me** e **Chi ha accesso → Chiunque**, compresi gli utenti senza account. Questa opzione rende pubblico l’indirizzo dell’app. Il foglio rimane privato. [Guida di Google alla pubblicazione](https://developers.google.com/apps-script/guides/web).
2. Copia l’URL dell’app web che termina con `/exec` fra le virgolette in [sito/config.js](sito/config.js). È l’unica impostazione del sito. Non inserire il link del foglio, password o token.
3. Usa il contenuto della cartella [sito](sito/) come sito su HTTPS. Se usi invece l’`index.html` principale, conserva anche il percorso `matrimonio-drive/sito/config.js`.
4. In una finestra anonima prova a confermare come “Invitato Test” e invia una nota alimentare fittizia. Poi rispondi “No” con lo stesso nome. Verifica che ci sia una sola riga per “Invitato Test” in **Conferme** con la risposta “No” e che la nota in **Allergie** sia rimasta invariata.

Se un invio non viene confermato, controlla il foglio prima di riprovare. Verifica l’indirizzo e la sezione **Esecuzioni** del progetto. Per chiudere la raccolta, archivia il deployment.

## Aggiorna il sito già configurato

1. In [Apps Script](https://script.google.com/home) apri il progetto esistente **Risposte al matrimonio**. Nell’editor sostituisci il contenuto del file di codice con tutto il testo di [google/Code.gs](google/Code.gs) e salva.
2. Scegli **Esegui il deployment → Gestisci deployment**. Seleziona l’app web attiva con lo stesso indirizzo di [sito/config.js](sito/config.js) e clicca sulla matita **Modifica**.
3. Nel menu **Versione** seleziona **Nuova versione**, poi **Esegui il deployment**. Mantieni lo stesso indirizzo e le stesse autorizzazioni. [Guida di Google](https://developers.google.com/apps-script/concepts/deployments?hl=it)
4. Apri l’indirizzo che termina con `/exec`. Se compare `{"status":"ready","version":2}`, il nuovo codice è attivo. Questo controllo non legge né modifica il foglio. Il numero 2 indica la versione del modulo e può essere diverso dal numero assegnato da Google al deployment.
5. Se il sito è online, aggiorna `index.html`, `assets/js/main.js` e `assets/css/styles.css` dalla cartella [sito](sito/). Se lo apri sul computer, ricarica la pagina. Il modulo aggiornato rifiuta l’invio finché il vecchio script è attivo.

Se hai già più righe di prova con lo stesso nome nella stessa scheda, conserva la risposta che vuoi tenere e sposta le altre in una scheda di archivio. Finché restano più corrispondenze esatte, il modulo chiede di verificare il nome.

## Privacy e limiti

Il modulo non verifica l’identità. Chi conosce il nome di un invitato può sostituire la sua risposta o la sua segnalazione. Anche due omonimi possono sovrascrivere i dati l’uno dell’altro. L’app non restituisce i dati raccolti e non accetta foto. Un campo invisibile aiuta a scartare alcuni invii automatici. Il limite complessivo di 30 invii validi al minuto si applica ai due moduli insieme e non impedisce l’esaurimento delle [quote di Google](https://developers.google.com/apps-script/guides/services/quotas).

Le due schede condividono le autorizzazioni del file. Per comunicare al catering le informazioni necessarie al pasto, evita di condividere l’intero foglio. Cancella i dati sulle allergie quando non ti servono più.
