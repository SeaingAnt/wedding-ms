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
  return ContentService.createTextOutput(JSON.stringify({ status, version: 2 }))
    .setMimeType(ContentService.MimeType.JSON);
}

// Aprendo il link /exec si verifica la versione pubblicata senza accedere al foglio.
function doGet() {
  return risposta_('ready');
}

function testo_(value, max) {
  return typeof value === 'string' && value.length <= max ? value.trim() : '';
}

function leggiInvio_(raw) {
  if (typeof raw !== 'string' || raw.length > 8192) return null;
  let input;
  try { input = JSON.parse(raw); } catch (_) { return null; }
  // Accettiamo anche i moduli precedenti, che inviano i campi direttamente.
  if (input && input.version === 2) input = input.submission;
  if (!input || input.website || !['rsvp', 'dietary'].includes(input.type)) return null;
  const nome = testo_(input.name, 120);
  if (!nome) return null;
  const scheda = SCHEDE[input.type].titolo;
  if (input.type === 'rsvp') {
    if (!['yes', 'no'].includes(input.attendance)) return null;
    return { scheda, nome, risposta: input.attendance === 'yes' ? 'Sì' : 'No' };
  }
  const note = testo_(input.notes, 1000);
  return note ? { scheda, nome, risposta: note } : null;
}

// Limite globale per minuto. Il contatore non contiene dati personali.
function consentiInvio_(props) {
  const minuto = Math.floor(Date.now() / 60000);
  const ultimo = JSON.parse(props.getProperty('FREQUENZA') || '{}');
  const numero = ultimo.minuto === minuto ? ultimo.numero + 1 : 1;
  if (numero > LIMITE_AL_MINUTO) return false;
  props.setProperty('FREQUENZA', JSON.stringify({ minuto, numero }));
  return true;
}

function chiaveNome_(nome) {
  return String(nome || '').normalize('NFC').trim().toLowerCase().replace(/\s+/g, ' ');
}

// Usiamo il confronto più ampio solo per chiedere una verifica, mai per sovrascrivere.
function partiNome_(chiave) {
  return chiave.normalize('NFD').replace(/\p{M}/gu, '').replace(/['’ʼ.-]/g, '')
    .match(/[\p{L}\p{N}]+/gu) || [];
}

function nomeParziale_(breve, completo) {
  if (!breve.length || breve.length > completo.length) return false;
  // Cerca prima le parole più lunghe, così un'iniziale non prende il posto di un nome.
  const disponibili = completo.slice();
  const ordinate = breve.slice().sort((a, b) => b.length - a.length);
  return ordinate.every(parte => {
    const indice = disponibili.findIndex(parola => parola.startsWith(parte));
    if (indice < 0) return false;
    disponibili.splice(indice, 1);
    return true;
  });
}

function salvaInvio_(id, invio) {
  const chiave = chiaveNome_(invio.nome);
  const nome = partiNome_(chiave);
  const parole = nome.filter(parte => /\p{L}/u.test(parte) && !/^[a-z]$/.test(parte));
  if (parole.length < 2) return 'fullName';

  const foglio = "'" + invio.scheda + "'!";
  const righe = Sheets.Spreadsheets.Values.get(id, foglio + 'B2:B').values || [];
  const esatte = [];
  let parziale = false;
  righe.forEach(([valore], i) => {
    const salvato = chiaveNome_(valore);
    if (salvato === chiave) {
      esatte.push(i + 2);
    } else if (salvato && !parziale) {
      const parti = partiNome_(salvato);
      parziale = parti.join('') === nome.join('') ||
        nomeParziale_(parti, nome) || nomeParziale_(nome, parti);
    }
  });

  if (esatte.length > 1 || (!esatte.length && parziale)) return 'checkName';
  const riga = esatte[0];
  const ora = Utilities.formatDate(new Date(), 'Europe/Rome', 'yyyy-MM-dd HH:mm:ss');
  const dati = { values: [[ora, invio.nome, invio.risposta]] };
  // RAW conserva anche le risposte che iniziano con "=" come testo.
  if (riga) {
    const esito = Sheets.Spreadsheets.Values.update(
      dati, id, foglio + 'A' + riga + ':C' + riga, { valueInputOption: 'RAW' }
    );
    return esito.updatedRows === 1 ? 'ok' : 'unavailable';
  }
  const esito = Sheets.Spreadsheets.Values.append(
    dati, id, foglio + 'A:C', { valueInputOption: 'RAW', insertDataOption: 'INSERT_ROWS' }
  );
  return esito.updates && esito.updates.updatedRows === 1 ? 'ok' : 'unavailable';
}

function doPost(e) {
  const lock = LockService.getScriptLock();
  try {
    const invio = leggiInvio_(e && e.postData && e.postData.contents);
    if (!invio) return risposta_('invalid');
    const props = PropertiesService.getScriptProperties();
    const id = props.getProperty('RISPOSTE_ID');
    if (!id) return risposta_('unavailable');
    // Due invii simultanei devono leggere e scrivere il foglio uno alla volta.
    if (!lock.tryLock(10000) || !consentiInvio_(props)) return risposta_('limit');
    return risposta_(salvaInvio_(id, invio));
  } catch (_) {
    return risposta_('unavailable');
  } finally {
    if (lock.hasLock()) lock.releaseLock();
  }
}
