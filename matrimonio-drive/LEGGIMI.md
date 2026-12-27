# Le risposte degli invitati in Google Sheets

Se un invitato conferma la presenza e poi segnala un’allergia, vedrai una riga in **Conferme** e una in **Allergie**. Le due schede sono nello stesso file privato. Gli ospiti compilano i moduli sul sito senza inserire un codice e senza accedere a Google.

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
4. In una finestra anonima prova a confermare come “Invitato Test” e invia una nota alimentare fittizia. Controlla entrambe le schede. L’app riceve solo richieste POST, quindi aprire direttamente l’indirizzo `/exec` non prova l’invio.

Se un invio non viene confermato, controlla il foglio prima di riprovare, perché ogni invio crea una nuova riga. Verifica l’indirizzo e la sezione **Esecuzioni** del progetto. Dopo una modifica al codice Google, usa **Gestisci deployment → Modifica → Nuova versione**. Per chiudere la raccolta, archivia il deployment.

## Privacy e limiti

Chiunque conosca l’indirizzo pubblico può inviare risposte anche a nome di un’altra persona. L’app non restituisce i dati raccolti, non aggiorna risposte precedenti e non accetta foto. Un campo invisibile aiuta a scartare alcuni invii automatici. Il limite complessivo di 30 invii validi al minuto si applica ai due moduli insieme e non impedisce l’esaurimento delle [quote di Google](https://developers.google.com/apps-script/guides/services/quotas).

Le due schede condividono le autorizzazioni del file. Per comunicare al catering le informazioni necessarie al pasto, evita di condividere l’intero foglio. Cancella i dati sulle allergie quando non ti servono più.
