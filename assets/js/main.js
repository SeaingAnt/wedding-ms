const state = {
  lang: localStorage.getItem("weddingLang") || "it",
};

const dictionary = {
  it: {
    "hero.kicker": "Benvenuti al nostro inizio",
    "hero.subtitle": "Un giorno di amore, bellezza e festa.",
    "hero.scrollCta": "Scorri per i dettagli",

    "details.kicker": "Quando e dove",
    "details.ceremonyTitle": "Cerimonia",
    "details.ceremonyVenue": "Abbazia di San Giuliano",
    "details.ceremonyAddress": "Via degli Ulivi 14, 56017 Pisa (PI)",
    "details.ceremonyTime": "Inizio alle 16:00",
    "details.receptionTitle": "Ricevimento",
    "details.receptionVenue": "Tenuta La Quercia",
    "details.receptionAddress": "Strada del Vino 9, 56040 Fauglia (PI)",
    "details.timelineCocktail": "18:00 - Aperitivo in giardino",
    "details.timelineDinner": "20:00 - Cena e brindisi",
    "details.map": "Apri indicazioni su mappa",

    "menu.title": "Menu",
    "menu.formTitle": "Note alimentari",
    "menu.formName": "Il tuo nome",
    "menu.formNotes": "Allergie o preferenze",
    "menu.formSubmit": "Invia preferenze",

    "gallery.kicker": "Racconta l'amore",
    "gallery.title": "Condividi i tuoi momenti preferiti",
    "gallery.subtitle": "Aggiungi le tue foto e vivi la storia del giorno insieme a noi.",
    "gallery.uploadCta": "Carica le tue foto",
    "gallery.portalTitle": "Portale upload invitati",
    "gallery.portalSubtitle": "Trascina le immagini qui oppure selezionale dal telefono.",
    "gallery.portalHint": "Tocca per selezionare o trascina le foto",

    "rsvp.kicker": "Unisciti alla festa",
    "rsvp.title": "RSVP",
    "rsvp.name": "Il tuo nome",
    "rsvp.attendance": "Parteciperai?",
    "rsvp.selectPlaceholder": "Seleziona un'opzione",
    "rsvp.yes": "Sì, con gioia",
    "rsvp.no": "Con dispiacere non potrò esserci",
    "rsvp.song": "Richiesta canzone per la pista",
    "rsvp.submit": "Invia RSVP",

    dietarySuccess: "Grazie. Abbiamo registrato le tue note alimentari (anteprima locale).",
    dietaryError: "Inserisci nome e note alimentari.",
    rsvpSuccess: "Grazie! RSVP registrato in anteprima locale.",
    rsvpError: "Compila tutti i campi RSVP.",
    uploadDone: "Foto aggiunte alla galleria in anteprima locale.",
    uploadEmpty: "Seleziona almeno una foto valida.",
  },
  en: {
    "hero.kicker": "Welcome to Our Beginning",
    "hero.subtitle": "A day of love, beauty, and celebration.",
    "hero.scrollCta": "Scroll for details",

    "details.kicker": "When & Where",
    "details.ceremonyTitle": "Ceremony",
    "details.ceremonyVenue": "Abbazia di San Giuliano",
    "details.ceremonyAddress": "Via degli Ulivi 14, 56017 Pisa (PI)",
    "details.ceremonyTime": "Starts at 16:00",
    "details.receptionTitle": "Reception",
    "details.receptionVenue": "Tenuta La Quercia",
    "details.receptionAddress": "Strada del Vino 9, 56040 Fauglia (PI)",
    "details.timelineCocktail": "18:00 - Cocktail hour in the garden",
    "details.timelineDinner": "20:00 - Dinner and toasts",
    "details.map": "Open map directions",

    "menu.title": "Menu",
    "menu.formTitle": "Dietary Notes",
    "menu.formName": "Your name",
    "menu.formNotes": "Allergies or restrictions",
    "menu.formSubmit": "Send preferences",

    "gallery.kicker": "Capture the Love",
    "gallery.title": "Share your favorite moments",
    "gallery.subtitle": "Add your photos and enjoy the story of the day together.",
    "gallery.uploadCta": "Upload Your Photos",
    "gallery.portalTitle": "Guest Upload Portal",
    "gallery.portalSubtitle": "Drop images here or choose files from your phone.",
    "gallery.portalHint": "Tap to select photos or drag and drop",

    "rsvp.kicker": "Join the Celebration",
    "rsvp.title": "RSVP",
    "rsvp.name": "Your name",
    "rsvp.attendance": "Will you attend?",
    "rsvp.selectPlaceholder": "Select an option",
    "rsvp.yes": "Yes, with joy",
    "rsvp.no": "Sadly, I cannot attend",
    "rsvp.song": "Song request for the dance floor",
    "rsvp.submit": "Send RSVP",

    dietarySuccess: "Thank you. Your dietary notes are saved locally (preview mode).",
    dietaryError: "Please enter your name and dietary notes.",
    rsvpSuccess: "Thank you! RSVP saved locally in preview mode.",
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
  const modal = document.getElementById("upload-modal");
  const open = document.getElementById("upload-trigger");
  const close = document.getElementById("close-upload");
  const dropzone = document.getElementById("dropzone");
  const fileInput = document.getElementById("file-input");
  const feedback = document.getElementById("upload-feedback");
  const gallery = document.getElementById("gallery-grid");

  const closeModal = () => {
    modal.hidden = true;
    document.body.style.overflow = "";
  };

  const openModal = () => {
    modal.hidden = false;
    document.body.style.overflow = "hidden";
    feedback.textContent = "";
  };

  open.addEventListener("click", openModal);
  close.addEventListener("click", closeModal);

  modal.addEventListener("click", (event) => {
    if (event.target === modal) {
      closeModal();
    }
  });

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && !modal.hidden) {
      closeModal();
    }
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
  applyTranslations();
  renderInitialGallery();
  setupLanguageToggle();
  setupParallax();
  setupReveal();
  setupForms();
  setupUploadPortal();
}

document.addEventListener("DOMContentLoaded", init);
