const state = {
  lang: localStorage.getItem("weddingLang") || "it",
};

const dictionary = {
  it: {
    "hero.kicker": "Benvenuti al nostro inizio",
    "hero.subtitle": "Un giorno di amore, bellezza e festa.",
    "hero.scrollCta": "Programma",
    "hero.guide": "Esplora Cagliari",

    "details.kicker": "Programma della giornata",
    "details.ceremonyTitle": "Cerimonia",
    "details.ceremonyVenue": "Comune di Cagliari – Palazzo Civico",
    "details.ceremonyTime": "Inizio alle 16:00",
    "details.ceremonyMap": "Indicazioni per il Comune",
    "details.receptionTitle": "Ricevimento",
    "details.receptionAddress": "Via Paracelso snc, Cagliari (prolungamento di Via Parigi)",
    "details.timelineCocktail": "18:00 - Aperitivo in giardino",
    "details.timelineDinner": "20:00 - Cena e brindisi",
    "details.receptionMap": "Indicazioni per il ricevimento",

    "menu.title": "Menu",

    "gallery.button": "Foto",
    "gallery.close": "Chiudi",
    "gallery.title": "Condividi i tuoi momenti preferiti",
    "gallery.portalHint": "Scegli le foto o trascinale qui",

    "dietary.title": "Allergie e intolleranze",
    "dietary.notes": "Allergeni o altre esigenze alimentari",
    "dietary.submit": "Invia segnalazione",

    "rsvp.title": "Conferma di partecipazione",
    "rsvp.name": "Il tuo nome",
    "rsvp.attendance": "Parteciperai?",
    "rsvp.selectPlaceholder": "Seleziona un'opzione",
    "rsvp.yes": "Sì, con gioia",
    "rsvp.no": "Con dispiacere non potrò esserci",
    "rsvp.song": "Quale canzone vorresti ballare?",
    "rsvp.submit": "Invia risposta",

    "travel.kicker": "Esplora",
    "hotel.title": "Dove dormire",
    "hotel.pending": "Presto troverai qui i nostri consigli per il soggiorno. Per ora, sulla mappa abbiamo indicato il Municipio di Cagliari.",
    "hotel.intro": "Ecco gli hotel che ti suggeriamo a Cagliari. I numeri sulla mappa corrispondono a quelli dell’elenco.",
    "hotel.website": "Sito dell’hotel",
    "travel.places": "Cosa vedere",
    "travel.bastione": "Passeggia tra i vicoli di Castello e fermati sulla terrazza al tramonto per ammirare i tetti della città e il porto.",
    "travel.poetto": "Inizia la giornata con un tuffo e poi prenditi un caffè in uno dei chioschi sul lungomare.",
    "travel.molentargius": "Segui i sentieri lungo le vecchie saline e cerca i fenicotteri rosa nelle acque basse degli stagni.",
    "travel.food": "Cosa assaggiare",
    "travel.fregula": "Piccole sfere di semola tostata, cotte nel brodo di pesce con le arselle.",
    "travel.culurgiones": "Li riconosci dalla chiusura a spiga. Il ripieno è di patate, pecorino e menta fresca.",
    "travel.seadas": "Lascia un po’ di spazio per una seada calda, con la sfoglia croccante, il cuore di formaggio fresco e un filo di miele.",

    dietarySuccess: "Anteprima locale. La segnalazione non è stata inviata.",
    dietaryError: "Inserisci nome e note alimentari.",
    rsvpSuccess: "Anteprima locale. La risposta non è stata inviata.",
    rsvpError: "Compila tutti i campi RSVP.",
    uploadDone: "Foto aggiunte alla galleria in anteprima locale.",
    uploadEmpty: "Seleziona almeno una foto valida.",
  },
  en: {
    "hero.kicker": "Welcome to Our Beginning",
    "hero.subtitle": "A day of love, beauty, and celebration.",
    "hero.scrollCta": "Schedule",
    "hero.guide": "Explore Cagliari",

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

    "menu.title": "Menu",

    "gallery.button": "Photos",
    "gallery.close": "Close",
    "gallery.title": "Share your favorite moments",
    "gallery.portalHint": "Tap to select photos or drag and drop",

    "dietary.title": "Food allergies",
    "dietary.notes": "Allergens or other dietary needs",
    "dietary.submit": "Send dietary notes",

    "rsvp.title": "Confirm your attendance",
    "rsvp.name": "Your name",
    "rsvp.attendance": "Will you attend?",
    "rsvp.selectPlaceholder": "Select an option",
    "rsvp.yes": "Yes, with joy",
    "rsvp.no": "Sadly, I cannot attend",
    "rsvp.song": "Song request for the dance floor",
    "rsvp.submit": "Send RSVP",

    "travel.kicker": "Explore",
    "hotel.title": "Where to stay",
    "hotel.pending": "We’ll share our hotel suggestions here soon. For now, the map shows Cagliari Town Hall.",
    "hotel.intro": "Here are our hotel suggestions in Cagliari. The numbers on the map match the list below.",
    "hotel.website": "Hotel website",
    "travel.places": "Places to see",
    "travel.bastione": "Wander through the lanes of Castello, then watch the sun set over the rooftops and harbour from the terrace.",
    "travel.poetto": "Start the day with a swim, then stop for coffee at one of the kiosks along the promenade.",
    "travel.molentargius": "Follow the paths along the old salt pans and look for pink flamingos in the shallow water.",
    "travel.food": "Sardinian dishes to try",
    "travel.fregula": "Tiny pearls of toasted semolina pasta cooked with clams in a rich fish broth.",
    "travel.culurgiones": "Look for the little braid along the edge of each pasta pocket. Inside are potatoes, pecorino and fresh mint.",
    "travel.seadas": "Save room for a warm, crisp pastry filled with fresh cheese and drizzled with honey.",

    dietarySuccess: "Preview only. Your dietary notes have not been sent.",
    dietaryError: "Please enter your name and dietary notes.",
    rsvpSuccess: "Preview only. Your reply has not been sent.",
    rsvpError: "Please complete all RSVP fields.",
    uploadDone: "Photos added to the local preview gallery.",
    uploadEmpty: "Please select at least one valid photo.",
  },
};

const menuData = {
  it: [
    {
      title: "Antipasti",
      text: "Giardino toscano di stagione, tartare di ricciola agli agrumi, focaccia artigianale all'olio nuovo.",
    },
    {
      title: "Primi e secondi",
      text: "Risotto al limone e rosmarino, filetto di branzino alle erbe, verdure arrosto al profumo di salvia.",
    },
    {
      title: "Dolci",
      text: "Millefoglie agli agrumi, torta nuziale alla vaniglia e frutti bianchi, piccola pasticceria.",
    },
  ],
  en: [
    {
      title: "Appetizers",
      text: "Seasonal Tuscan garden selection, citrus amberjack tartare, artisan focaccia with fresh olive oil.",
    },
    {
      title: "Main Courses",
      text: "Lemon and rosemary risotto, herb-crusted sea bass fillet, roasted vegetables with sage.",
    },
    {
      title: "Desserts",
      text: "Citrus mille-feuille, vanilla wedding cake with white berries, fine pastry assortment.",
    },
  ],
};

const initialGallery = [
  {
    src: "https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&w=900&q=70",
    caption: "Golden hour smiles",
  },
  {
    src: "https://images.unsplash.com/photo-1523438885200-e635ba2c371e?auto=format&fit=crop&w=800&q=70",
    caption: "Garden details",
  },
  {
    src: "https://images.unsplash.com/photo-1545232979-8bf68ee9b1af?auto=format&fit=crop&w=850&q=70",
    caption: "Table moments",
  },
  {
    src: "https://images.unsplash.com/photo-1511285560929-80b456fea0bc?auto=format&fit=crop&w=760&q=70",
    caption: "Dancing lights",
  },
  {
    src: "https://images.unsplash.com/photo-1520854221256-17451cc331bf?auto=format&fit=crop&w=740&q=70",
    caption: "Quiet elegance",
  },
];

function setFeedback(node, message, mode) {
  node.textContent = message;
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

    if (element.tagName === "OPTION") {
      element.textContent = value;
    } else {
      element.textContent = value;
    }
  });

  renderMenu();
}

function renderMenu() {
  const menuContainer = document.getElementById("menu-list");
  menuContainer.innerHTML = "";

  menuData[state.lang].forEach((course) => {
    const block = document.createElement("article");
    block.className = "course";

    const title = document.createElement("h3");
    title.textContent = course.title;

    const text = document.createElement("p");
    text.textContent = course.text;

    block.append(title, text);
    menuContainer.append(block);
  });
}

function createGalleryItem({ src, caption }) {
  const figure = document.createElement("figure");
  figure.className = "gallery-item";

  const image = document.createElement("img");
  image.src = src;
  image.alt = caption;
  image.loading = "lazy";

  const text = document.createElement("figcaption");
  text.textContent = caption;

  figure.append(image, text);
  return figure;
}

function renderInitialGallery() {
  const gallery = document.getElementById("gallery-grid");
  initialGallery.forEach((entry) => {
    gallery.append(createGalleryItem(entry));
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
    document.getElementById("town-hall").hidden = true;
    document.getElementById("hotel-intro").dataset.i18n = "hotel.intro";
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

function setupForms() {
  const dietaryForm = document.getElementById("dietary-form");
  const dietaryFeedback = document.getElementById("dietary-feedback");
  const rsvpForm = document.getElementById("rsvp-form");
  const rsvpFeedback = document.getElementById("rsvp-feedback");

  dietaryForm.addEventListener("submit", (event) => {
    event.preventDefault();
    const formData = new FormData(dietaryForm);
    const name = String(formData.get("name") || "").trim();
    const notes = String(formData.get("notes") || "").trim();

    if (!name || !notes) {
      setFeedback(dietaryFeedback, dictionary[state.lang].dietaryError, "error");
      return;
    }

    setFeedback(dietaryFeedback, dictionary[state.lang].dietarySuccess, "success");
    dietaryForm.reset();
  });

  rsvpForm.addEventListener("submit", (event) => {
    event.preventDefault();
    const formData = new FormData(rsvpForm);
    const name = String(formData.get("name") || "").trim();
    const attendance = String(formData.get("attendance") || "").trim();
    const song = String(formData.get("song") || "").trim();

    if (!name || !attendance || !song) {
      setFeedback(rsvpFeedback, dictionary[state.lang].rsvpError, "error");
      return;
    }

    setFeedback(rsvpFeedback, dictionary[state.lang].rsvpSuccess, "success");
    rsvpForm.reset();
  });
}

function setupUploadPortal() {
  const modal = document.getElementById("gallery");
  const open = document.getElementById("upload-trigger");
  const close = document.getElementById("close-upload");
  const dropzone = document.getElementById("dropzone");
  const fileInput = document.getElementById("file-input");
  const feedback = document.getElementById("upload-feedback");
  const gallery = document.getElementById("gallery-grid");

  open.addEventListener("click", () => {
    feedback.textContent = "";
    modal.showModal();
  });
  close.addEventListener("click", () => modal.close());
  modal.addEventListener("click", (event) => {
    if (event.target === modal) modal.close();
  });

  function appendFiles(fileList) {
    const files = [...fileList].filter((file) => file.type.startsWith("image/"));
    if (!files.length) {
      setFeedback(feedback, dictionary[state.lang].uploadEmpty, "error");
      return;
    }

    files.forEach((file) => {
      const src = URL.createObjectURL(file);
      gallery.prepend(
        createGalleryItem({
          src,
          caption: file.name,
        })
      );
    });

    setFeedback(feedback, dictionary[state.lang].uploadDone, "success");
  }

  fileInput.addEventListener("change", (event) => {
    appendFiles(event.target.files || []);
    fileInput.value = "";
  });

  ["dragenter", "dragover"].forEach((eventName) => {
    dropzone.addEventListener(eventName, (event) => {
      event.preventDefault();
      dropzone.style.borderColor = "#74907d";
    });
  });

  ["dragleave", "drop"].forEach((eventName) => {
    dropzone.addEventListener(eventName, (event) => {
      event.preventDefault();
      dropzone.style.borderColor = "";
    });
  });

  dropzone.addEventListener("drop", (event) => {
    const dt = event.dataTransfer;
    if (!dt) {
      return;
    }
    appendFiles(dt.files);
  });
}

function init() {
  setupHotels();
  applyTranslations();
  renderInitialGallery();
  setupLanguageToggle();
  setupParallax();
  setupReveal();
  setupForms();
  setupUploadPortal();
}

document.addEventListener("DOMContentLoaded", init);
