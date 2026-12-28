const state = {
  lang: localStorage.getItem("weddingLang") || "it",
};

const dictionary = {
  it: {
    "hero.kicker": "Benvenuti al nostro inizio",
    "hero.subtitle": "Un giorno di amore, bellezza e festa.",
    "hero.scrollCta": "Programma",
    "hero.guide": "Guida a Cagliari",

    "details.kicker": "Programma della giornata",
    "details.ceremonyTitle": "Cerimonia",
    "details.ceremonyVenue": "Comune di Cagliari – Palazzo Civico",
    "details.ceremonyTime": "Inizio alle 16:00",
    "details.ceremonyMap": "Indicazioni per il Comune",
    "details.receptionTitle": "Ricevimento",
    "details.receptionAddress": "Via Paracelso snc, Cagliari (prolungamento di Via Parigi)",
    "details.timelineWelcome": "18:00 - Benvenuti al ristorante",
    "details.timelineCocktail": "19:00 - Aperitivo in giardino",
    "details.timelineDinner": "20:00 - Cena e brindisi",
    "details.receptionMap": "Indicazioni per il ricevimento",

    "dress.intro": "Scegli qualcosa di elegante e comodo per ballare con noi. Ci piacerebbe vederti in colori chiari e tonalità pastello.",
    "dress.colours": "Ti chiediamo di evitare il nero e i colori troppo accesi. Lasciamo il bianco alla sposa!",
    "dress.shoes": "Tra il selciato vicino al Comune e il giardino del ricevimento, un paio di ballerine o di sandali bassi di ricambio può tornarti utile.",

    "menu.title": "Menù",
    "menu.pending": "Da annunciare",
    "menu.dietary": "Segnalaci allergie o intolleranze",

    "gallery.button": "Foto",
    "gallery.close": "Chiudi",
    "gallery.title": "Le foto del matrimonio",
    "gallery.notice": "Il caricamento non è ancora disponibile. Durante la cerimonia potrai aggiungere qui le tue foto e condividerle con noi.",

    "contacts.link": "Contatti",
    "contacts.title": "Contatti di emergenza",
    "contacts.italy": "Italia",
    "contacts.france": "Francia",

    "dietary.title": "Allergie e intolleranze",
    "dietary.notes": "Allergeni o altre esigenze alimentari",
    "dietary.submit": "Invia segnalazione",

    "rsvp.title": "Conferma di partecipazione",
    "rsvp.name": "Nome e cognome",
    "rsvp.attendance": "Parteciperai?",
    "rsvp.selectPlaceholder": "Seleziona un'opzione",
    "rsvp.yes": "Sì, con gioia",
    "rsvp.no": "Con dispiacere non potrò esserci",
    "rsvp.edit": "Per cambiare la tua risposta, invia di nuovo il modulo con lo stesso nome e cognome.",
    "rsvp.submit": "Invia risposta",

    "travel.kicker": "Esplora",
    "arrival.title": "Come arrivare",
    "arrival.intro": "Questi voli sono diretti a Cagliari-Elmas (CAG). Le frequenze sono indicative. Controlla gli orari per le tue date prima di prenotare.",
    "arrival.rennes": "Da Rennes o Nantes",
    "arrival.train": "Prendi il treno per Parigi e da lì prosegui per Orly o Beauvais. Lascia abbastanza tempo tra l’arrivo del treno e il volo.",
    "arrival.paris": "Da Parigi",
    "arrival.parisFlights": "Da Orly (ORY) partono circa quattro voli a settimana con Transavia e da Beauvais (BVA) circa tre con Ryanair.",
    "arrival.milan": "Da Milano",
    "arrival.milanFlights": "Da Malpensa (MXP) ci sono voli giornalieri con Ryanair ed easyJet. Per Linate (LIN), verifica la disponibilità dei voli Aeroitalia a giugno.",
    "arrival.rome": "Da Roma",
    "arrival.romeFlights": "Da Ciampino (CIA) Ryanair offre di solito voli giornalieri. Se preferisci Fiumicino (FCO), controlla i collegamenti disponibili per giugno.",
    "arrival.naples": "Da Napoli",
    "arrival.naplesOptions": "Con Ryanair il volo da Capodichino (NAP) dura circa un’ora e un quarto. Sul traghetto notturno di Grimaldi Lines puoi portare anche l’auto.",
    "arrival.sailing": "Sabato 19 giugno la partenza del traghetto da Napoli è prevista alle 19:00, con arrivo a Cagliari domenica 20 alle 08:00.",
    "arrival.flight": "Voli Ryanair",
    "arrival.ferry": "Traghetti Grimaldi Lines",

    "hotel.title": "Dove dormire",
    "hotel.intro": "Ti consigliamo un B&B, un hotel o un appartamento nel centro storico. Potrai raggiungere la cerimonia a piedi e avrai bar, ristoranti e negozi a pochi passi.",
    "hotel.marina": "Di fronte al porto, a due passi dal Comune. È un quartiere vivace, con strade pianeggianti e tante trattorie tipiche.",
    "hotel.stampace": "Uno dei quartieri più antichi di Cagliari, in pieno centro e vicino alla stazione dei treni.",
    "hotel.villanova": "Tra le tranquille vie pedonali troverai case colorate, balconi fioriti e piccole boutique.",
    "hotel.castello": "Dalla parte più alta del centro storico si gode una splendida vista sulla città. Tieni conto delle salite e delle tante scale, soprattutto se porti i tacchi.",
    "hotel.booking": "A giugno in Sardegna inizia l’alta stagione. Ti consigliamo di prenotare l’alloggio appena conosci le date del viaggio, per avere più scelta e trovare prezzi migliori.",
    "hotel.suggestions": "I numeri sulla mappa corrispondono agli hotel che ti suggeriamo qui sotto.",
    "hotel.website": "Sito dell’hotel",

    "hall.short": "Il Comune",
    "hall.title": "Arrivare al Comune",
    "hall.intro": "Ci sposiamo al Palazzo Civico, in via Roma 145. Il Comune di Cagliari si affaccia sul porto, ai margini del quartiere Marina.",
    "hall.airport": "Dall’aeroporto",
    "hall.train": "Il treno da Elmas Aeroporto a Cagliari impiega 6–8 minuti. Dalla stazione al Comune sono circa due minuti a piedi.",
    "hall.bus": "In autobus",
    "hall.busStops": "Con gli autobus CTM puoi scendere in piazza Matteotti o in via Roma. Entrambe le fermate sono a pochi passi dal Comune.",
    "hall.car": "In auto",
    "hall.parking": "Parcheggia al porto o vicino alla stazione e prosegui a piedi per evitare le zone a traffico limitato (ZTL) del centro.",
    "hall.walk": "A piedi",
    "hall.walking": "Da Marina o Stampace, segui le indicazioni per il porto e via Roma. Da Castello, calcola qualche minuto in più per scendere le scale.",

    "travel.places": "Cosa vedere",
    "travel.bastione": "Passeggia tra i vicoli di Castello e fermati sulla terrazza al tramonto per ammirare i tetti della città e il porto.",
    "travel.poetto": "Inizia la giornata con un tuffo e poi prenditi un caffè in uno dei chioschi sul lungomare.",
    "travel.molentargius": "Segui i sentieri lungo le vecchie saline e cerca i fenicotteri rosa nelle acque basse degli stagni.",
    "travel.food": "Cosa assaggiare",
    "travel.fregula": "Piccole sfere di semola tostata, cotte nel brodo di pesce con le arselle.",
    "travel.culurgiones": "Li riconosci dalla chiusura a spiga. Il ripieno è di patate, pecorino e menta fresca.",
    "travel.seadas": "Lascia un po’ di spazio per una seada calda, con la sfoglia croccante, il cuore di formaggio fresco e un filo di miele.",
    privateNotes: "Solo gli sposi riceveranno questa segnalazione. Ogni invio sostituisce il precedente, quindi indica ogni volta tutte le tue esigenze alimentari.",
    absent: "Invio non ancora attivo. Contatta gli sposi.",
    outdated: "La risposta non è stata salvata. Avvisa gli sposi che il modulo deve essere aggiornato.",
    invalid: "Controlla i campi del modulo.",
    fullName: "Inserisci nome e cognome per esteso.",
    checkName: "Non abbiamo salvato la risposta. Controlla il nome e il cognome. Se sono corretti, contatta gli sposi.",
    limit: "Ci sono molti invii in questo momento. Riprova tra un minuto.",
    unavailable: "Invio non confermato. Verifica con gli sposi prima di riprovare.",
    pending: "Invio in corso…",
    rsvpSent: "Grazie, abbiamo ricevuto la tua risposta.",
    dietarySent: "Grazie, abbiamo ricevuto la tua segnalazione.",
  },
  en: {
    "hero.kicker": "Welcome to Our Beginning",
    "hero.subtitle": "A day of love, beauty, and celebration.",
    "hero.scrollCta": "Schedule",
    "hero.guide": "Cagliari guide",

    "details.kicker": "Wedding schedule",
    "details.ceremonyTitle": "Ceremony",
    "details.ceremonyVenue": "Cagliari Town Hall – Palazzo Civico",
    "details.ceremonyTime": "Starts at 16:00",
    "details.ceremonyMap": "Directions to Town Hall",
    "details.receptionTitle": "Reception",
    "details.receptionAddress": "Via Paracelso, Cagliari (continuation of Via Parigi)",
    "details.timelineCocktail": "18:00 - Cocktail hour in the garden",
    "details.timelineDinner": "20:00 - Dinner and toasts",
    "details.receptionMap": "Directions to the reception",

    "dress.intro": "Choose something elegant and comfortable enough to dance in. We’d love to see you in soft, light colours and pastels.",
    "dress.colours": "Please avoid black and very bright colours, and save white for the bride!",
    "dress.shoes": "With cobblestones around Town Hall and a garden at the reception, a spare pair of flats or sandals will come in handy.",

    "menu.title": "Menu",
    "menu.pending": "To be announced",
    "menu.dietary": "Let us know about any dietary needs",

    "gallery.button": "Photos",
    "gallery.close": "Close",
    "gallery.title": "Wedding photos",
    "gallery.notice": "Photo uploads aren’t available yet. During the ceremony, you’ll be able to share your photos with us here.",

    "contacts.link": "Contacts",
    "contacts.title": "Emergency contacts",
    "contacts.italy": "Italy",
    "contacts.france": "France",

    "dietary.title": "Food allergies",
    "dietary.notes": "Allergens or other dietary needs",
    "dietary.submit": "Send dietary notes",

    "rsvp.title": "Confirm your attendance",
    "rsvp.name": "First and last name",
    "rsvp.attendance": "Will you attend?",
    "rsvp.selectPlaceholder": "Select an option",
    "rsvp.yes": "Yes, with joy",
    "rsvp.no": "Sadly, I cannot attend",
    "rsvp.edit": "To change your reply, submit the form again with the same first and last name.",
    "rsvp.submit": "Send RSVP",

    "travel.kicker": "Explore",
    "arrival.title": "Getting here",
    "arrival.intro": "These flights go directly to Cagliari Elmas (CAG). Schedules can change, so check the dates with your airline.",
    "arrival.rennes": "From Rennes or Nantes",
    "arrival.train": "Take the train to Paris. Allow time to get from the station to Orly or Beauvais before your flight.",
    "arrival.paris": "From Paris",
    "arrival.parisFlights": "Transavia flies from Orly (ORY) about four times a week and Ryanair from Beauvais (BVA) about three times a week.",
    "arrival.milan": "From Milan",
    "arrival.milanFlights": "There are daily flights from Malpensa (MXP) with Ryanair and easyJet. For Linate (LIN), check Aeroitalia’s June schedule.",
    "arrival.rome": "From Rome",
    "arrival.romeFlights": "Ryanair usually flies daily from Ciampino (CIA). If you prefer Fiumicino (FCO), check which flights are available in June.",
    "arrival.naples": "From Naples",
    "arrival.naplesOptions": "Ryanair flies from Capodichino (NAP) in about 1 hour 15 minutes. You can also take your car on the overnight ferry with Grimaldi Lines.",
    "arrival.sailing": "The ferry is scheduled to leave Naples on Saturday 19 June at 19:00 and reach Cagliari on Sunday 20 June at 08:00.",
    "arrival.flight": "Ryanair flights",
    "arrival.ferry": "Grimaldi Lines ferries",

    "hotel.title": "Where to stay",
    "hotel.intro": "We recommend a B&B, hotel or apartment in the historic centre. You can walk to the ceremony and explore the cafés, restaurants and shops nearby.",
    "hotel.marina": "Just across from the harbour, a short walk from Town Hall. The streets are flat and lively, with plenty of traditional trattorias.",
    "hotel.stampace": "One of the oldest neighbourhoods in Cagliari, right in the centre and close to the main train station.",
    "hotel.villanova": "Follow the quiet pedestrian streets past colourful houses, flower-filled balconies and little boutiques.",
    "hotel.castello": "The hilltop old town has beautiful views. Expect steep streets and plenty of steps, especially tricky in heels.",
    "hotel.booking": "June marks the start of high season in Sardinia. Book your stay as soon as you know your travel dates for a better choice of places and prices.",
    "hotel.suggestions": "Our hotel suggestions are numbered on the map and in the list below.",
    "hotel.website": "Hotel website",

    "hall.short": "Town Hall",
    "hall.title": "Getting to Town Hall",
    "hall.intro": "The ceremony is at Palazzo Civico, Cagliari’s Town Hall, at Via Roma 145. It faces the harbour on the edge of the Marina district.",
    "hall.airport": "From the airport",
    "hall.train": "Take the train from Elmas Aeroporto to Cagliari (6–8 minutes). Town Hall is about a two-minute walk from the main station.",
    "hall.bus": "By bus",
    "hall.busStops": "Take a CTM bus to Piazza Matteotti or Via Roma. Both stops are a short walk from Town Hall.",
    "hall.car": "By car",
    "hall.parking": "We suggest parking by the harbour or the train station and walking from there. Parts of the historic centre have restricted traffic zones (ZTL).",
    "hall.walk": "On foot",
    "hall.walking": "From Marina or Stampace, walk towards the harbour and Via Roma. From Castello, allow a little extra time for the steps downhill.",

    "travel.places": "Places to see",
    "travel.bastione": "Wander through the lanes of Castello, then watch the sun set over the rooftops and harbour from the terrace.",
    "travel.poetto": "Start the day with a swim, then stop for coffee at one of the kiosks along the promenade.",
    "travel.molentargius": "Follow the paths along the old salt pans and look for pink flamingos in the shallow water.",
    "travel.food": "Sardinian dishes to try",
    "travel.fregula": "Tiny pearls of toasted semolina pasta cooked with clams in a rich fish broth.",
    "travel.culurgiones": "Look for the little braid along the edge of each pasta pocket. Inside are potatoes, pecorino and fresh mint.",
    "travel.seadas": "Save room for a warm, crisp pastry filled with fresh cheese and drizzled with honey.",
    privateNotes: "Only the couple will receive your note. Each new note replaces the previous one, so include all your dietary needs each time.",
    absent: "Submissions are not open yet. Please contact the couple.",
    outdated: "Your reply wasn’t saved. Please let the couple know the form needs updating.",
    invalid: "Please check your entries.",
    fullName: "Please enter your full first and last name.",
    checkName: "We couldn’t save your reply. Check your first and last name. If they’re correct, please contact the couple.",
    limit: "We are receiving a lot of replies. Please try again in a minute.",
    unavailable: "Delivery could not be confirmed. Please check with the couple before trying again.",
    pending: "Sending…",
    rsvpSent: "Thank you, we received your reply.",
    dietarySent: "Thank you, we received your dietary notes.",
  },
};

function setFeedback(node, key, mode) {
  node.dataset.i18n = key;
  node.textContent = dictionary[state.lang][key];
  node.classList.remove("error", "success");
  node.classList.add(mode);
}

function applyTranslations() {
  const langSet = dictionary[state.lang];
  document.documentElement.lang = state.lang;
  document.querySelectorAll("[data-i18n]").forEach((element) => {
    const key = element.getAttribute("data-i18n");
    const value = langSet[key];
    if (!value) {
      return;
    }

    element.textContent = value;
  });

  document.querySelectorAll("a[data-href-it]").forEach((link) => {
    link.dataset.hrefEn ??= link.href;
    link.href = state.lang === "it" ? link.dataset.hrefIt : link.dataset.hrefEn;
  });
}

function setupLanguageToggle() {
  const button = document.getElementById("language-toggle");
  button.addEventListener("click", () => {
    state.lang = state.lang === "it" ? "en" : "it";
    localStorage.setItem("weddingLang", state.lang);
    applyTranslations();
  });
}

function setupParallax() {
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    return;
  }

  const leaves = [...document.querySelectorAll("[data-parallax]")];
  if (!leaves.length) {
    return;
  }

  window.addEventListener(
    "scroll",
    () => {
      const y = window.scrollY;
      leaves.forEach((leaf) => {
        const ratio = Number(leaf.dataset.parallax) || 0.1;
        const offset = y * ratio;
        if (leaf.classList.contains("leaf-bottom")) {
          leaf.style.transform = `translate3d(0, ${offset}px, 0) rotate(180deg)`;
        } else {
          leaf.style.transform = `translate3d(0, ${offset}px, 0)`;
        }
      });
    },
    { passive: true }
  );
}

function setupReveal() {
  const items = document.querySelectorAll(".reveal");
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    items.forEach((item) => item.classList.add("is-visible"));
    return;
  }

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        }
      });
    },
    {
      threshold: 0.2,
      rootMargin: "0px 0px -8% 0px",
    }
  );

  items.forEach((item) => observer.observe(item));
}

function externalLink(url, label) {
  const link = document.createElement("a");
  link.href = url;
  link.textContent = label;
  link.target = "_blank";
  link.rel = "noopener noreferrer";
  return link;
}

function setupHotels() {
  const list = document.getElementById("hotel-list");
  const entries = (typeof hotels === "undefined" ? [] : hotels).filter(({ name, coordinates }) => {
    if (!name?.trim() || !Array.isArray(coordinates) || coordinates.length !== 2) return false;
    const [lat, lng] = coordinates;
    return coordinates.every(Number.isFinite) && Math.abs(lat) <= 90 && Math.abs(lng) <= 180;
  });

  if (entries.length) {
    list.hidden = false;
    document.getElementById("hotel-intro").hidden = false;
    document.getElementById("hotel-map").setAttribute("aria-labelledby", "hotel-title");
  }

  const locations = entries.map(({ name, address, coordinates, website }, index) => {
    const row = document.createElement("li");
    const title = document.createElement("h4");
    const number = document.createElement("span");
    number.className = "hotel-number";
    number.textContent = index + 1;
    title.append(number, name);
    row.append(title);
    if (address) {
      const street = document.createElement("p");
      street.textContent = address;
      row.append(street);
    }

    const mapsUrl = "https://www.google.com/maps/search/?api=1&query=" + encodeURIComponent(coordinates.join(","));
    row.append(externalLink(mapsUrl, "Google Maps"));
    if (/^https?:\/\//i.test(website)) {
      const link = externalLink(website, name);
      link.dataset.i18n = "hotel.website";
      row.append(link);
    }
    list.append(row);
    return { title, name, coordinates, mapsUrl };
  });

  // Keep the list and directions usable even if Leaflet is unavailable.
  if (window.L) renderHotelMap(locations);
}

function renderHotelMap(locations) {
  const container = document.getElementById("hotel-map");
  container.hidden = false;
  const map = L.map(container, { scrollWheelZoom: false, maxBoundsViscosity: 1 });
  const attribution = '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors';

  // Local files cannot send the HTTP referrer required by the live tile service.
  if (window.location.protocol === "file:") {
    const area = L.latLngBounds([39.164141, 9.052734], [39.266284, 9.228516]);
    map.setMinZoom(12).setMaxZoom(16).setMaxBounds(area);
    map.attributionControl.setPrefix(false);
    L.imageOverlay("assets/images/cagliari-map.svg", area, {
      attribution: '<a href="https://openfreemap.org/">OpenFreeMap</a> · ' +
        '<a href="https://openmaptiles.org/">&copy; OpenMapTiles</a> · ' + attribution,
    }).addTo(map);
  } else {
    L.tileLayer("https://tile.openstreetmap.org/{z}/{x}/{y}.png", { maxZoom: 19, attribution }).addTo(map);
  }

  if (!locations.length) {
    const townHall = [39.215333, 9.110556];
    map.setView(townHall, 15);
    L.circleMarker(townHall, {
      radius: 8, color: "white", weight: 3, fillColor: "#485f50", fillOpacity: 1,
    }).addTo(map).bindTooltip("Palazzo Civico", { permanent: true, direction: "top" });
    return;
  }

  const bounds = locations.map((hotel) => hotel.coordinates);
  const showAll = () => map.fitBounds(bounds, { padding: [32, 32], maxZoom: 16 });
  showAll();
  map.on("resize", showAll);
  locations.forEach(({ title, name, coordinates, mapsUrl }, index) => {
    const icon = L.divIcon({ className: "hotel-number", html: String(index + 1), iconSize: [32, 32] });
    const marker = L.marker(coordinates, { icon, title: name }).addTo(map);
    marker.bindPopup(externalLink(mapsUrl, name));

    const link = document.createElement("a");
    link.href = "#hotel-map";
    link.append(...title.childNodes);
    link.addEventListener("click", () => {
      map.panTo(coordinates, { animate: false });
      marker.openPopup();
    });
    title.append(link);
  });
}

async function submitResponse(payload) {
  if (!/^https:\/\/script\.google\.com\/macros\/s\/[a-zA-Z0-9_-]+\/exec$/.test(WEDDING_ENDPOINT)) {
    throw new Error('absent');
  }
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), 90000);
  try {
    const response = await fetch(WEDDING_ENDPOINT, {
      method: 'POST',
      headers: { 'Content-Type': 'text/plain;charset=UTF-8' },
      credentials: 'omit',
      redirect: 'follow',
      referrerPolicy: 'no-referrer',
      signal: controller.signal,
      // Older scripts reject this format instead of appending a duplicate row.
      body: JSON.stringify({ version: 2, submission: payload }),
    });
    if (!response.ok) throw new Error('unavailable');
    const reply = await response.json();
    if (reply.status === 'invalid' && !reply.version) throw new Error('outdated');
    if (reply.status !== 'ok') throw new Error(reply.status);
  } finally {
    clearTimeout(timer);
  }
}

function failureKey(error) {
  const known = ['absent', 'outdated', 'invalid', 'fullName', 'checkName', 'limit'];
  return known.includes(error.message) ? error.message : 'unavailable';
}

function setupForms() {
  for (const type of ['rsvp', 'dietary']) {
    const form = document.getElementById(type + '-form');
    const feedback = document.getElementById(type + '-feedback');
    const button = form.querySelector('button[type=submit]');
    form.addEventListener('submit', async event => {
      event.preventDefault();
      if (button.disabled || !form.reportValidity()) return;
      const fields = Object.fromEntries(new FormData(form));
      if (!fields.name.trim() || (type === 'dietary' && !fields.notes.trim())) {
        setFeedback(feedback, 'invalid', 'error');
        return;
      }
      button.disabled = true;
      setFeedback(feedback, 'pending', 'success');
      try {
        await submitResponse({ type, ...fields });
        setFeedback(feedback, type + 'Sent', 'success');
        form.reset();
      } catch (error) {
        setFeedback(feedback, failureKey(error), 'error');
      } finally {
        button.disabled = false;
      }
    });
  }
}

function setupPhotoNotice() {
  const modal = document.getElementById("gallery");
  document.getElementById("upload-trigger").addEventListener("click", () => modal.showModal());
  document.getElementById("close-upload").addEventListener("click", () => modal.close());
  modal.addEventListener("click", (event) => {
    if (event.target === modal) modal.close();
  });
}

function init() {
  setupHotels();
  applyTranslations();
  setupLanguageToggle();
  setupParallax();
  setupReveal();
  setupForms();
  setupPhotoNotice();
}

document.addEventListener("DOMContentLoaded", init);
