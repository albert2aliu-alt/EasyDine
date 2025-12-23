/* script.js — Interactivity, filtering, form handling, lightbox, toast, language switching, and persistence */

/* ---------- Data (Translations Dictionary and Menu) ---------- */

// --- 1. MENU DATA STRUCTURE ---
// Kjo përmban 14 artikuj, ku i fundit është shtesa e re.
const MENU_ITEMS_DATA = [
    // STARTERS (Aperitivë)
    {
        id:1, 
        cat:"starters", 
        img:"UHSQIMI1.png", // image_ae917e.png
        sq: { title: "Pllakë Antipashto 'Premium'", desc: "Përzgjedhje proshutash, djathërash të vjetruar dhe ullinjash. E shoqëruar me bukë shtëpie.", price: "€15" },
        en: { title: "Premium Antipasto Platter", desc: "Selection of cured meats, aged cheeses, and marinated olives. Served with homemade bread.", price: "€15" },
        it: { title: "Piatto di Antipasti 'Premium'", desc: "Selezione di salumi, formaggi stagionati e olive marinate. Servito con pane fatto in casa.", price: "€15" }
    },
    {
        id:2, 
        cat:"starters", 
        img:"UHSQIMI2.png", // image_ae3837.png
        sq: { title: "Sallatë Caprese e Freskët", desc: "Domate të pjekura, mocarela bualli e freskët, borzilok dhe reduktim balsamic.", price: "€9" },
        en: { title: "Fresh Caprese Salad", desc: "Ripe tomato, fresh buffalo mozzarella, basil, and balsamic reduction.", price: "€9" },
        it: { title: "Insalata Caprese Fresca", desc: "Pomodoro maturo, mozzarella di bufala fresca, basilico e riduzione balsamica.", price: "€9" }
    },
    {
        id:3, 
        cat:"starters", 
        img:"UHSQIMI3.png", // image_ae9234.png
        sq: { title: "Mini Slider Mishi Vici", desc: "Dy mini-burgers të bërë me mish vici, djathë dhe sallatë turshi.", price: "€11" },
        en: { title: "Beef Mini Sliders", desc: "Two mini-burgers made with premium beef, cheese, and relish.", price: "€11" },
        it: { title: "Mini Slider di Manzo", desc: "Due mini-hamburger di manzo premium, formaggio e sottaceti.", price: "€11" }
    },
    
    // MAINS (Pjata Kryesore)
    {
        id:4, 
        cat:"mains", 
        img:"UHSQIMI4.png", // image_ae2fdd.png
        sq: { title: "Fileto Vici e Pjekur me Verë", desc: "Fileto vici e pjekur në perfeksion, me reduktim vere dhe pure kërpudhash.", price: "€32" },
        en: { title: "Seared Beef Tenderloin with Wine", desc: "Tenderloin seared to perfection, served with a rich red wine reduction and mushroom purée.", price: "€32" },
        it: { title: "Filetto di Manzo Scottato al Vino", desc: "Filetto scottato alla perfezione, servito con riduzione di vino rosso e purè di funghi.", price: "€32" }
    },
    {
        id:5, 
        cat:"mains", 
        img:"UHSQIMI5.png", // image_ae91f7.png
        sq: { title: "Biftek i Pjekur Ribeye 'Taverna'", desc: "300g Ribeye i përzgjedhur, i shoqëruar me patate të pjekura në furrë dhe salcë të tymosur.", price: "€28" },
        en: { title: "Taverna's Grilled Ribeye Steak", desc: "300g choice Ribeye, served with oven-roasted potatoes and smoky sauce.", price: "€28" },
        it: { title: "Bistecca Ribeye alla Griglia 'La Taverna'", desc: "300g Ribeye selezionato, servito con patate al forno e salsa affumicata.", price: "€28" }
    },
    {
        id:6, 
        cat:"mains", 
        img:"UHSQIMI6.png", // image_ae2fbe.png
        sq: { title: "Peshk i Zier i Zgjedhur", desc: "Peshk sezonal i zier me perime të freskëta dhe vaj ulliri aromatik. Pjatë e lehtë.", price: "€26" },
        en: { title: "Selected Pan-Seared Fish", desc: "Seasonal fish seared with fresh vegetables and aromatic olive oil. A lighter dish.", price: "€26" },
        it: { title: "Pesce Scottato Selezionato", desc: "Pesce di stagione scottato con verdure fresche e olio d'oliva aromatico. Un piatto leggero.", price: "€26" }
    },
    {
        id:7, 
        cat:"mains", 
        img:"UHSQIMI7.png", // image_ae3b5d.png
        sq: { title: "Zierje Vici Tradicionale 'Goulash'", desc: "Zierje vici e ngrohtë me domate, patate dhe erëza mesdhetare. Pjatë e bollshme.", price: "€19" },
        en: { title: "Traditional Beef Stew 'Goulash'", desc: "Warm beef stew with tomatoes, potatoes, and Mediterranean spices. A hearty dish.", price: "€19" },
        it: { title: "Spezzatino di Manzo Tradizionale 'Goulash'", desc: "Spezzatino caldo con pomodori, patate e spezie mediterranee. Un piatto sostanzioso.", price: "€19" }
    },
    // SHTESA E RE: Artifakti i kartelës së shpejtë Bootstrap u konvertua në një pjatë re
    {
        id:14, 
        cat:"mains", // Kategoria Kryesore
        img:"UHSQIMI14.png", // Duhet të ngarkoni këtë imazh!
        sq: { title: "Rizoto e Kremtë me Kërpudha", desc: "Rizoto klasike e përgatitur me përzgjedhje kërpudhash pylli dhe djathë Parmigiano. (Shtesë e Re)", price: "€18" },
        en: { title: "Creamy Mushroom Risotto", desc: "Classic risotto prepared with a selection of wild mushrooms and aged Parmigiano cheese. (New Addition)", price: "€18" },
        it: { title: "Risotto Cremoso ai Funghi", desc: "Risotto classico preparato con una selezione di funghi di bosco e parmigiano stagionato. (Nuova Aggiunta)", price: "€18" }
    },

    // DESSERTS (Ëmbëlsira)
    {
        id:8, 
        cat:"desserts", 
        img:"UHSQIMI8.png", // image_ae2d16.png
        sq: { title: "Trilogji Ëmbëlsirash 'Taverna'", desc: "Përzgjedhje e tre ëmbëlsirave tona ditore, ideale për ndarje.", price: "€12" },
        en: { title: "Taverna Dessert Trilogy", desc: "A selection of our three daily desserts, perfect for sharing.", price: "€12" },
        it: { title: "Trilogia di Dolci 'La Taverna'", desc: "Una selezione dei nostri tre dolci giornalieri, perfetta da condividere.", price: "€12" }
    },
    {
        id:9, 
        cat:"desserts", 
        img:"UHSQIMI9.png", // image_ae8e33.png
        sq: { title: "Cheesecake e Freskët me Manaferra", desc: "Cheesecake kremoze e shërbyer me komposto të freskët manaferrash të egra.", price: "€8" },
        en: { title: "Fresh Berry Cheesecake", desc: "Creamy cheesecake served with fresh wild berry compote.", price: "€8" },
        it: { title: "Cheesecake Fresca ai Frutti di Bosco", desc: "Cheesecake cremosa servita con fresca composta di frutti di bosco selvatici.", price: "€8" }
    },
    {
        id:10, 
        cat:"desserts", 
        img:"UHSQIMI10.png", // image_ae3c1a.png
        sq: { title: "Panna Cotta Tradicionale", desc: "Panna Cotta me vanilje dhe salcë karameli shtëpie.", price: "€6" },
        en: { title: "Traditional Panna Cotta", desc: "Vanilla Panna Cotta with homemade caramel sauce.", price: "€6" },
        it: { title: "Panna Cotta Tradizionale", desc: "Panna Cotta alla vaniglia con salsa al caramello fatta in casa.", price: "€6" }
    },
    {
        id:11, 
        cat:"desserts", 
        img:"UHSQIMI11.png", // image_ae3401.png
        sq: { title: "Biskota Artizanale të Shtëpisë", desc: "Biskota të buta me marmelatë, të pluhurosura me sheqer. Ideale me kafe.", price: "€5" },
        en: { title: "Artisanal Homemade Cookies", desc: "Soft jam cookies dusted with sugar. Ideal with coffee.", price: "€5" },
        it: { title: "Biscotti Artigianali Fatti in Casa", desc: "Biscotti morbidi alla marmellata spolverati di zucchero. Ideali con il caffè.", price: "€5" }
    },

    // DRINKS (Pije)
    {
        id:12, 
        cat:"drinks", 
        img:"UHSQIMI12.png", // image_ae37bf.png
        sq: { title: "Gotë Verë e Bardhë Sezonalë", desc: "Gotë verë e bardhë e thatë, e përzgjedhur nga vreshtat lokale.", price: "€6" },
        en: { title: "Glass of Seasonal White Wine", desc: "A glass of dry white wine, selected from local vineyards.", price: "€6" },
        it: { title: "Calice di Vino Bianco Stagionale", desc: "Un calice di vino bianco secco, selezionato dai vigneti locali.", price: "€6" }
    },
    {
        id:13, 
        cat:"drinks", 
        img:"UHSQIMI13.png", // image_ae8dd5.png
        sq: { title: "Aperol Spritz (Pije e Ftohtë)", desc: "Pije freskuese me Aperol, Prosecco dhe ujë sode. E shkëlqyer për ditët e nxehta.", price: "€7" },
        en: { title: "Aperol Spritz (Chilled Drink)", desc: "Refreshing drink with Aperol, Prosecco, and soda water. Excellent for hot days.", price: "€7" },
        it: { title: "Aperol Spritz (Bibita Fresca)", desc: "Bibita rinfrescante con Aperol, Prosecco e acqua frizzante. Ottima per le giornate calde.", price: "€7" }
    }
];

// --- 2. TRANSLATIONS DICTIONARY (Non-menu texts) ---
const translations = {
    // ... (Kjo pjesë nuk ka nevojë për ndryshime)
    'sq': {
        pageTitle: "La Taverna — Ushqim i Zgjedhur",
        toggleMenu: "Hap/Mbyll menunë",
        ctaBook: "Rezervo Tavolinë",
        navMenu: "Menu",
        navReserve: "Rezervo",
        navContact: "Kontakt",
        ctaExploreMenu: "Eksploro Menunë",
        heroTitle1: "Ushqim i shkëlqyer. Mbrëmje të paharrueshme.",
        heroSubtitle1: "Përbërës sezonalë, pjata të punuara, mikpritje e ngrohtë.",
        heroTitle2: "Vera të zgjedhura & atmosferë komode",
        heroSubtitle2: "Menu me përzgjedhje të kuruar për çdo shije.",
        ctaReserveNow: "Rezervo Tani",
        metaOpen: "Hapur sot · 09:00 — 23:00",
        metaAddress: "Rruga Kryesore 12, Prishtinë",
        ctaOurMenu: "Menuja Jonë",
        ctaReserve: "Rezervo",
        menuHeading: "Menuja Jonë",
        menuSubtitle: "Pjata artizanale nga prodhime të freskëta lokale.",
        filterAll: "Të gjitha",
        filterStarters: "Aperitivë",
        filterMains: "Pjata Kryesore",
        filterDesserts: "Ëmbëlsira",
        filterDrinks: "Pije",
        reserveHeading: "Rezervo Tavolinë",
        reserveSubtitle: "Rezervim i shpejtë — konfirmojmë me email.",
        labelName: "Emri i plotë", phName: "Emri juaj i plotë",
        labelEmail: "Email", phEmail: "ju@shembull.com",
        labelDate: "Data",
        labelTime: "Ora",
        labelGuests: "Personat", optGuest1: "1 person", optGuest2: "2 persona", optGuest3: "3 persona", optGuest4: "4 persona", optGuest5: "5 persona", optGuest6: "6+ persona",
        labelPhone: "Telefoni", phPhone: "+383 44 000 000",
        labelNotes: "Shënime", phNotes: "Alergji, kërkesa speciale (opsionale)",
        btnRequest: "Kërko Rezervim",
        btnClear: "Pastro",
        asideHelp: "Keni nevojë për ndihmë?",
        asideCall: "Na telefononi:",
        asideEmail: "Email:",
        asideOpen: "Hapur",
        asideAddress: "Adresa",
        contactHeading: "Kontakt & Lokacioni",
        contactSubtitle: "Na gjeni dhe kontaktoni.",
        cardAddress: "Adresa",
        cardPhone: "Telefoni",
        cardEmail: "Email",
        cardHours: "Orari",
        cardHoursDesc: "Hën—Diel · 09:00 — 23:00",
        footerMuted: "Ushqim i zgjedhur · Përbërës lokalë",
        footerRights: "Të gjitha të drejtat të rezervuara",
        toastAddedFav: "Shtuar tek të preferuarat",
        toastRemovedFav: "Hequr nga të preferuarat",
        toastReserveSuccess: "Kërkesa për rezervim u dërgua — do t'ju konfirmojmë me email",
        toastErrorComplete: "Ju lutemi plotësoni fushat e kërkuara",
        toastErrorFuture: "Ju lutemi zgjidhni një datë/orë në të ardhmen",
        toastCleared: "Rezervimet u pastruan",
        confirmClear: "Pastro formën dhe rezervimet lokale?",
        ctaView: "Shiko"
    },
    'en': {
        pageTitle: "La Taverna — Fine Dining",
        toggleMenu: "Toggle menu",
        ctaBook: "Book a Table",
        navMenu: "Menu",
        navReserve: "Reserve",
        navContact: "Contact",
        ctaExploreMenu: "Explore Menu",
        heroTitle1: "Exceptional food. Memorable evenings.",
        heroSubtitle1: "Seasonal ingredients, crafted dishes, warm hospitality.",
        heroTitle2: "Handpicked wines & a cozy atmosphere",
        heroSubtitle2: "Curated pairing menu for every taste.",
        ctaReserveNow: "Reserve Now",
        metaOpen: "Open today · 09:00 — 23:00",
        metaAddress: "Rruga Kryesore 12, Prishtinë",
        ctaOurMenu: "Our Menu",
        ctaReserve: "Reserve",
        menuHeading: "Our Menu",
        menuSubtitle: "Handmade dishes from fresh local produce.",
        filterAll: "All",
        filterStarters: "Starters",
        filterMains: "Mains",
        filterDesserts: "Desserts",
        filterDrinks: "Drinks",
        reserveHeading: "Reserve a Table",
        reserveSubtitle: "Quick reservation — we'll confirm by email.",
        labelName: "Full name", phName: "Your full name",
        labelEmail: "Email", phEmail: "you@example.com",
        labelDate: "Date",
        labelTime: "Time",
        labelGuests: "Guests", optGuest1: "1 person", optGuest2: "2 people", optGuest3: "3 people", optGuest4: "4 people", optGuest5: "5 people", optGuest6: "6+ people",
        labelPhone: "Phone", phPhone: "+383 44 000 000",
        labelNotes: "Notes", phNotes: "Allergies, special requests (optional)",
        btnRequest: "Request Reservation",
        btnClear: "Clear",
        asideHelp: "Need help?",
        asideCall: "Call us:",
        asideEmail: "Email:",
        asideOpen: "Open",
        asideAddress: "Address",
        contactHeading: "Contact & Location",
        contactSubtitle: "Find us and get in touch.",
        cardAddress: "Address",
        cardPhone: "Phone",
        cardEmail: "Email",
        cardHours: "Hours",
        cardHoursDesc: "Mon—Sun · 09:00 — 23:00",
        footerMuted: "Fine dining · Local ingredients",
        footerRights: "All rights reserved",
        toastAddedFav: "Added to favorites",
        toastRemovedFav: "Removed from favorites",
        toastReserveSuccess: "Reservation requested — we will confirm by email",
        toastErrorComplete: "Please complete required fields",
        toastErrorFuture: "Please choose a future date/time",
        toastCleared: "Cleared reservations",
        confirmClear: "Clear form and local reservations?",
        ctaView: "View"
    },
    'it': {
        pageTitle: "La Taverna — Cucina Raffinata",
        toggleMenu: "Apri/Chiudi menu",
        ctaBook: "Prenota un Tavolo",
        navMenu: "Menu",
        navReserve: "Prenota",
        navContact: "Contatti",
        ctaExploreMenu: "Esplora Menu",
        heroTitle1: "Cibo eccezionale. Serate memorabili.",
        heroSubtitle1: "Ingredienti stagionali, piatti artigianali, calda ospitalità.",
        heroTitle2: "Vini selezionati e atmosfera accogliente",
        heroSubtitle2: "Curated pairing menu for every taste.",
        ctaReserveNow: "Prenota Ora",
        metaOpen: "Aperto oggi · 09:00 — 23:00",
        metaAddress: "Rruga Kryesore 12, Prishtinë",
        ctaOurMenu: "Il Nostro Menu",
        ctaReserve: "Prenota",
        menuHeading: "Il Nostro Menu",
        menuSubtitle: "Piatti fatti a mano con prodotti freschi locali.",
        filterAll: "Tutti",
        filterStarters: "Antipasti",
        filterMains: "Portate Principali",
        filterDesserts: "Dolci",
        filterDrinks: "Bevande",
        reserveHeading: "Prenota un Tavolo",
        reserveSubtitle: "Prenotazione rapida — confermeremo via email.",
        labelName: "Nome completo", phName: "Il tuo nome completo",
        labelEmail: "Email", phEmail: "tuo@esempio.com",
        labelDate: "Data",
        labelTime: "Ora",
        labelGuests: "Ospiti", optGuest1: "1 persona", optGuest2: "2 persone", optGuest3: "3 persone", optGuest4: "4 persone", optGuest5: "5 persone", optGuest6: "6+ persone",
        labelPhone: "Telefono", phPhone: "+383 44 000 000",
        labelNotes: "Note", phNotes: "Allergie, richieste speciali (opzionale)",
        btnRequest: "Richiedi Prenotazione",
        btnClear: "Cancella",
        asideHelp: "Hai bisogno di aiuto?",
        asideCall: "Chiamaci:",
        asideEmail: "Email:",
        asideOpen: "Aperto",
        asideAddress: "Indirizzo",
        contactHeading: "Contatti e Posizione",
        contactSubtitle: "Trovaci e mettiti in contatto.",
        cardAddress: "Indirizzo",
        cardPhone: "Telefono",
        cardEmail: "Email",
        cardHours: "Orario",
        cardHoursDesc: "Lun—Dom · 09:00 — 23:00",
        footerMuted: "Cucina raffinata · Ingredienti locali",
        footerRights: "Tutti i diritti riservati",
        toastAddedFav: "Aggiunto ai preferiti",
        toastRemovedFav: "Rimosso dai preferiti",
        toastReserveSuccess: "Richiesta di prenotazione inviata — ti confermeremo via email",
        toastErrorComplete: "Si prega di completare i campi richiesti",
        toastErrorFuture: "Si prega di scegliere una data/ora futura",
        toastCleared: "Prenotazioni cancellate",
        confirmClear: "Cancellare il modulo e le prenotazioni locali?",
        ctaView: "Visualizza"
    }
};


/* ---------- Helpers ---------- */
const qs = sel => document.querySelector(sel);
const qsa = sel => Array.from(document.querySelectorAll(sel));
let CURRENT_LANG = 'sq'; 

/* ---------- DOM Elements ---------- */
const menuGrid = qs("#menu-grid");
const filterButtonsContainer = qs(".filters");
const toast = qs("#toast");
const lightbox = qs("#lightbox");
const lbImg = qs("#lb-img");
const lbCaption = qs("#lb-caption");
const lbClose = qs(".lb-close");
const navToggle = qs("#nav-toggle");
const navMenu = qs("#nav-menu");
const langSelector = qs("#language-selector");
const reserveForm = qs("#reserveForm");
const clearBtn = qs("#clear-res");


/* -----------------------------------
 * CORE FUNCTIONS: RENDERING & LANGUAGE
 * ----------------------------------- */

/** Renders menu cards based on the current language and filter. */
function renderMenu(filterCat = 'all'){
    const lang = CURRENT_LANG;
    // Përdorim filter() vetëm nëse filtri nuk është 'all'
    const itemsToRender = MENU_ITEMS_DATA.filter(i => filterCat === "all" || i.cat === filterCat);
    
    menuGrid.innerHTML = "";
    itemsToRender.forEach(it => {
        const itemLang = it[lang] || it['sq']; 
        
        const card = document.createElement("article");
        card.className = "card";
        
        // Përdorim dictionary për emrin e kategorisë
        const catKey = 'filter' + it.cat.charAt(0).toUpperCase() + it.cat.slice(1);
        const catDisplayName = translations[lang][catKey] || it.cat;

        card.innerHTML = `
            <div class="img" style="background-image:url('${it.img}')" tabindex="0" role="button" aria-label="${itemLang.title} image" data-id="${it.id}"></div>
            <div class="body">
                <div style="display:flex;justify-content:space-between;align-items:center">
                    <h3>${itemLang.title}</h3>
                    <strong>${itemLang.price}</strong>
                </div>
                <p>${itemLang.desc}</p>
                <div class="meta">
                    <div class="muted">${catDisplayName}</div>
                    <div>
                        <button class="icon-btn fav" title="${translations[lang]['toastAddedFav']}" aria-label="${translations[lang]['toastAddedFav']} - ${itemLang.title}" data-id="${it.id}">♡</button>
                        <button class="icon-btn view" title="${translations[lang]['ctaView']}" aria-label="${translations[lang]['ctaView']} - ${itemLang.title} image" data-id="${it.id}">🔍</button>
                    </div>
                </div>
            </div>
        `;
        menuGrid.appendChild(card);
    });

    // Re-mark favorites after rendering
    markFavs();
}

/** Updates all static text content, placeholders, and filter buttons on the page. */
function updateContent(language) {
    const dictionary = translations[language];
    if (!dictionary) return;
    CURRENT_LANG = language;

    // 1. Update Text Content (data-key)
    qsa('[data-key]').forEach(element => {
        const key = element.getAttribute('data-key');
        if (dictionary[key]) {
            element.textContent = dictionary[key];
        }
    });

    // 2. Update Placeholders (data-key for input/textarea)
    qsa('input[data-key], textarea[data-key]').forEach(element => {
        const key = element.getAttribute('data-key');
        if (dictionary[key]) {
            element.placeholder = dictionary[key];
        }
    });
    
    // 3. Update Labels (for form elements)
    qsa('label[data-key]').forEach(element => {
        const key = element.getAttribute('data-key');
        if (dictionary[key]) {
            element.textContent = dictionary[key];
        }
    });

    // 4. Update Select Options (Guests)
    qsa('#guests option').forEach(option => {
        const key = 'optGuest' + option.value.replace('+', '');
        if (dictionary[key]) {
             option.textContent = dictionary[key];
        }
    });

    // 5. Update HTML Language Attribute
    document.documentElement.lang = language;
    
    // 6. Update Page Title
    const titleElement = qs('title');
    if (titleElement) {
        titleElement.textContent = dictionary['pageTitle'];
    }

    // 7. Re-render menu and filters to apply new language
    renderMenu(qs('.filters .active')?.dataset.cat || 'all');
    updateFilterLabels(language);
}

/** Updates the text on the filter buttons based on the selected language. */
function updateFilterLabels(language) {
    qsa(".filters .filter").forEach(btn => {
        const cat = btn.dataset.cat;
        let key = 'filter' + cat.charAt(0).toUpperCase() + cat.slice(1);
        if (cat === 'all') key = 'filterAll';
        
        btn.textContent = translations[language][key] || cat;
    });
}


/* -----------------------------------
 * EVENT LISTENERS AND INTERACTIVITY
 * ----------------------------------- */

// --- Nav toggle (mobile) ---
navToggle.addEventListener("click", () => {
    const expanded = navToggle.getAttribute("aria-expanded") === "true";
    navToggle.setAttribute("aria-expanded", String(!expanded));
    navMenu.classList.toggle("show");
});

// Close mobile menu on link click
qsa(".nav-link").forEach(a => a.addEventListener("click", () => {
    if (navMenu.classList.contains("show")) {
        navMenu.classList.remove("show");
        navToggle.setAttribute("aria-expanded","false");
    }
}));


// --- Language Switching ---
langSelector.addEventListener('change', (event) => {
    updateContent(event.target.value);
    localStorage.setItem('lang', event.target.value); // Store preference
});


// --- Filtering ---
filterButtonsContainer.addEventListener("click", (e) => {
    const btn = e.target.closest(".filter");
    if (!btn) return;

    qsa(".filter").forEach(b => b.classList.remove("active"));
    btn.classList.add("active");
    const cat = btn.dataset.cat;
    renderMenu(cat);
});


// --- Lightbox (view image) ---
menuGrid.addEventListener("click", (e) => {
    const viewBtn = e.target.closest(".view");
    const imgDiv = e.target.closest(".img");
    if (viewBtn || imgDiv) {
        const id = (viewBtn || imgDiv).dataset.id;
        const item = MENU_ITEMS_DATA.find(m => String(m.id) === String(id));
        if (!item) return;
        
        const itemLang = item[CURRENT_LANG] || item['sq'];
        lbImg.src = item.img;
        lbImg.alt = itemLang.title;
        lbCaption.textContent = `${itemLang.title} — ${itemLang.desc}`;
        lightbox.classList.add("show");
        lightbox.setAttribute("aria-hidden","false");
    }
});

// close lightbox
lbClose.addEventListener("click", closeLightbox);
lightbox.addEventListener("click", (e) => { if (e.target === lightbox) closeLightbox(); });
function closeLightbox(){
    lightbox.classList.remove("show");
    lightbox.setAttribute("aria-hidden","true");
    lbImg.src = "";
}

// keyboard close
document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && lightbox.classList.contains("show")) closeLightbox();
});


// --- Favorites (toggle with localStorage) ---
function toggleFavorite(id, btn){
    const lang = CURRENT_LANG;
    const favs = JSON.parse(localStorage.getItem("favs")||"[]");
    const exists = favs.includes(id);
    if (exists){
        const newFavs = favs.filter(x=>x!==id);
        localStorage.setItem("favs", JSON.stringify(newFavs));
        btn.textContent = "♡";
        showToast(translations[lang]["toastRemovedFav"]);
    } else {
        favs.push(id);
        localStorage.setItem("favs", JSON.stringify(favs));
        btn.textContent = "♥";
        showToast(translations[lang]["toastAddedFav"]);
    }
}
menuGrid.addEventListener("click", (e)=>{
    const favBtn = e.target.closest(".fav");
    if(!favBtn) return;
    const id = parseInt(favBtn.dataset.id,10);
    toggleFavorite(id, favBtn);
});

/** Marks the favorite icons after the menu is rendered or on load. */
function markFavs(){
    const favs = JSON.parse(localStorage.getItem("favs") || "[]").map(Number);
    qsa(".card").forEach(card=>{
        const btn = card.querySelector(".fav");
        if (btn && favs.includes(Number(btn.dataset.id))) btn.textContent = "♥";
    });
}


// --- Reservation form handling ---
reserveForm.addEventListener("submit", (e) => {
    e.preventDefault();
    const lang = CURRENT_LANG;
    
    // basic validation
    const data = new FormData(reserveForm);
    const payload = Object.fromEntries(data.entries());
    if (!payload.name || !payload.email || !payload.date || !payload.time) {
        showToast(translations[lang]["toastErrorComplete"], true);
        return;
    }

    // normalize date not in past
    const selected = new Date(`${payload.date}T${payload.time}`);
    const now = new Date();
    if (selected < now) {
        showToast(translations[lang]["toastErrorFuture"], true);
        return;
    }

    // Save reservation into localStorage (simple mock persistence)
    const reservations = JSON.parse(localStorage.getItem("reservations") || "[]");
    reservations.push({
        id: Date.now(),
        ...payload,
        guests: payload.guests || "1"
    });
    localStorage.setItem("reservations", JSON.stringify(reservations));

    // Visual confirmation
    showToast(translations[lang]["toastReserveSuccess"]);
    reserveForm.reset();
});

// clear stored reservations (user action)
clearBtn.addEventListener("click", () => {
    const lang = CURRENT_LANG;
    if (confirm(translations[lang]["confirmClear"])) { 
        reserveForm.reset();
        localStorage.removeItem("reservations");
        showToast(translations[lang]["toastCleared"]);
    }
});


// --- Toast utility ---
let toastTimer = null;
function showToast(message, isError=false){
    toast.textContent = message;
    toast.style.background = isError ? "#c0392b" : "#7b0f0f"; 
    toast.classList.add("show");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(()=>toast.classList.remove("show"), 3500);
}


// --- Simple hero carousel auto-advance (assuming slide1.jpg and slide2.jpg exist) ---
function heroCarousel(){
    const slides = qsa(".hero .slide");
    let idx = 0;
    // Set first slide active initially (handled in init, but added here for safety)
    if(slides.length > 0) slides[0].classList.add('active');
    
    setInterval(()=>{
        slides[idx].classList.remove('active');
        idx = (idx+1) % slides.length;
        slides[idx].classList.add('active');
    }, 6000);
}


// --- Smooth scroll & active nav highlighting ---
qsa(".nav-link").forEach(a => {
    a.addEventListener("click", (e) => {
        e.preventDefault();
        const href = a.getAttribute("href");
        // Don't try to scroll if href is a URL
        if(href.startsWith('#')) {
            const target = document.querySelector(href);
            if (!target) return;
            target.scrollIntoView({behavior:"smooth", block:"start"});
        }
    });
});

const sections = qsa("main section, header.hero");
function onScroll(){
    const fromTop = window.scrollY + 80; 
    sections.forEach(sec => {
        const id = sec.id;
        if (!id) return;
        const link = qs(`.nav-links a[href="#${id}"]`);
        if (!link) return;
        const top = sec.offsetTop;
        const height = sec.offsetHeight;
        if (fromTop >= top && fromTop < top + height) {
            qsa(".nav-links a").forEach(a => a.classList.remove("active"));
            link.classList.add("active");
        }
    });
}
window.addEventListener("scroll", onScroll);


// --- Accessibility: keyboard nav for menu images ---
menuGrid.addEventListener("keydown", (e) => {
    if (e.key === "Enter" && e.target.classList.contains("img")) {
        const id = e.target.dataset.id;
        const item = MENU_ITEMS_DATA.find(m => String(m.id) === String(id));
        if (item) {
            const itemLang = item[CURRENT_LANG] || item['sq'];
            lbImg.src = item.img;
            lbImg.alt = itemLang.title;
            lbCaption.textContent = `${itemLang.title} — ${itemLang.desc}`;
            lightbox.classList.add("show");
            lightbox.setAttribute("aria-hidden","false");
        }
    }
});


/* -----------------------------------
 * INITIALIZATION   
 * ----------------------------------- */

function init() {
    // 1. Set current year in footer
    qs("#year").textContent = new Date().getFullYear();

    // 2. Load language preference
    const storedLang = localStorage.getItem('lang') || 'sq';
    if (langSelector.querySelector(`option[value="${storedLang}"]`)) {
        langSelector.value = storedLang;
    }
    
    // 3. Apply initial content and render menu
    updateContent(storedLang);
    
    // 4. Initialize active hero slide
    heroCarousel();
    
    // 5. Initial scroll check for nav highlighting
    onScroll();
}

document.addEventListener('DOMContentLoaded', init);