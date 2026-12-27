// Esegui preparaFoglio dall'editor privato di Apps Script.
// Solo doPost riceve dati dal sito. Gli ospiti non scelgono il file né la scheda.
const LIMITE_AL_MINUTO = 30;
const SCHEDE = {
  rsvp: { titolo: 'Conferme', colonne: ['Data e ora (Roma)', 'Nome e cognome', 'Partecipa'], larghezze: [180, 240, 115] },
  dietary: { titolo: 'Allergie', colonne: ['Data e ora (Roma)', 'Nome e cognome', 'Allergie ed esigenze alimentari'], larghezze: [180, 240, 480] }
};

function nuovaScheda_(scheda) {
  const intestazioni = scheda.colonne.map(testo => ({
    userEnteredValue: { stringValue: testo },
    userEnteredFormat: {
      backgroundColor: { red: 0.21, green: 0.33, blue: 0.27 },
      textFormat: { bold: true, foregroundColor: { red: 1, green: 1, blue: 1 } },
      verticalAlignment: 'MIDDLE'
    }
  }));
  return {
    properties: {
      title: scheda.titolo,
      gridProperties: { frozenRowCount: 1, columnCount: scheda.colonne.length, rowCount: 1000 }
    },
    data: [{
      rowData: [{ values: intestazioni }],
      rowMetadata: [{ pixelSize: 36 }],
      columnMetadata: scheda.larghezze.map(pixelSize => ({ pixelSize }))
    }]
  };
}

function preparaFoglio() {
  const lock = LockService.getScriptLock();
  lock.waitLock(10000);
  try {
    const props = PropertiesService.getScriptProperties();
    let id = props.getProperty('RISPOSTE_ID');
    if (!id) {
      const file = Sheets.Spreadsheets.create({
        properties: { title: 'Eleonora e Antonio · Risposte al matrimonio', timeZone: 'Europe/Rome', locale: 'it_IT' },
        sheets: [nuovaScheda_(SCHEDE.rsvp), nuovaScheda_(SCHEDE.dietary)]
      });
      id = file.spreadsheetId;
      if (!id) throw new Error('Creazione del foglio non confermata.');
      props.setProperty('RISPOSTE_ID', id);
    }
    console.log('https://docs.google.com/spreadsheets/d/' + id + '/edit');
  } finally {
    lock.releaseLock();
  }
}

function risposta_(status) {
  return ContentService.createTextOutput(JSON.stringify({ status }))
    .setMimeType(ContentService.MimeType.JSON);
}

function testo_(value, max) {
  return typeof value === 'string' && value.length <= max ? value.trim() : '';
}

function leggiInvio_(raw) {
  if (typeof raw !== 'string' || raw.length > 8192) return null;
  let input;
  try { input = JSON.parse(raw); } catch (_) { return null; }
  if (!input || input.website || !['rsvp', 'dietary'].includes(input.type)) return null;
  const nome = testo_(input.name, 120);
  if (!nome) return null;
  if (input.type === 'rsvp') {
    if (!['yes', 'no'].includes(input.attendance)) return null;
    return { intervallo: "'Conferme'!A:C", valori: [nome, input.attendance === 'yes' ? 'Sì' : 'No'] };
  }
  const note = testo_(input.notes, 1000);
  return note ? { intervallo: "'Allergie'!A:C", valori: [nome, note] } : null;
}

// Limite globale per minuto. Il contatore non contiene dati personali.
function consentiInvio_(props) {
  const lock = LockService.getScriptLock();
  if (!lock.tryLock(3000)) return false;
  try {
    const minuto = Math.floor(Date.now() / 60000);
    const ultimo = JSON.parse(props.getProperty('FREQUENZA') || '{}');
    const numero = ultimo.minuto === minuto ? ultimo.numero + 1 : 1;
    if (numero > LIMITE_AL_MINUTO) return false;
    props.setProperty('FREQUENZA', JSON.stringify({ minuto, numero }));
    return true;
  } finally {
    lock.releaseLock();
  }
}

function doPost(e) {
  try {
    const invio = leggiInvio_(e && e.postData && e.postData.contents);
    if (!invio) return risposta_('invalid');
    const props = PropertiesService.getScriptProperties();
    const id = props.getProperty('RISPOSTE_ID');
    if (!id) return risposta_('unavailable');
    if (!consentiInvio_(props)) return risposta_('limit');
    const ora = Utilities.formatDate(new Date(), 'Europe/Rome', 'yyyy-MM-dd HH:mm:ss');
    // RAW conserva anche le risposte che iniziano con "=" come testo.
    const esito = Sheets.Spreadsheets.Values.append(
      { values: [[ora, ...invio.valori]] }, id, invio.intervallo,
      { valueInputOption: 'RAW', insertDataOption: 'INSERT_ROWS' }
    );
    return risposta_(esito.updates && esito.updates.updatedRows === 1 ? 'ok' : 'unavailable');
  } catch (_) {
    return risposta_('unavailable');
  }
}
