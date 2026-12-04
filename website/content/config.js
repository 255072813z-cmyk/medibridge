/*
 * Site configuration — everything the business still has to confirm.
 * ---------------------------------------------------------------------
 * Rule: nothing here is invented. An empty value ("") is shown on the
 * page as a visible [TO BE FILLED] marker until you fill it in.
 *
 * After editing, run:  node tools/check-content.mjs
 * It lists every value that is still empty and catches typos
 * (a missing comma or quote here makes the whole page blank).
 *
 * Words that appear inside sentences on the page (times, hours, names of
 * roles, dates) are written once per language version:
 *     dataRequests: { "en-GB": "one month", "zh-CN": "一个月" }
 * A plain value ("") is shown the same in every language — fine for numbers,
 * phone numbers, addresses, web addresses and prices, but not for words.
 * While a language's text is missing, that page shows the English text and
 * the check lists it.
 */
window.MB_CONFIG = {
  // Provisional name. Check trademark, domain and company name before use.
  // To rename: change it here AND search-and-replace it in the three .html files (<title> and meta tags).
  brandName: "MediBridge China",
  brandTagline: { "en-GB": "International Patient Care & Coordination", "zh-CN": "国际患者就医协调与陪同" },

  // true = a slim "preview version" banner on every page. Set to false at launch.
  draftMode: true,

  // Public address of the site, ending in "/", e.g. "https://www.example.com/".
  // Used for the "send the link" buttons and the printed summary. Leave "" until known.
  siteUrl: "",

  // Language versions. Only enabled ones are offered (a switch at the top and foot of every page);
  // each needs content/<code>.js. English is the default; the others open with ?lang=<code>.
  // A translation is a draft until a qualified medical translator and a lawyer have reviewed it
  // (PRELAUNCH_CHECKLIST.md); then set reviewed: true. The launch check fails until then.
  languages: [
    { code: "en-GB", label: "English", enabled: true },
    { code: "zh-CN", label: "中文", enabled: true, reviewed: false },
    { code: "de-DE", label: "Deutsch", enabled: false },
    { code: "fr-FR", label: "Français", enabled: false }
  ],

  // Photos (README, section 8): real photographs from Unsplash, free for commercial use under the Unsplash License,
  // with no people in them. The hero photo fills the right of the first screen and fades into the teal; two sections
  // ("experience" and "treatments") open with a heading on teal beside a photo; five more ("why China", "waiting",
  // "journey", "family", "going home") have a framed photo beside the heading, and the four policy pages one beside
  // their title (wide screens only). No text is ever laid over a photo.
  // Every photo is labelled "Illustrative photo" / "示意图" (hero.photoLabel, ui.photoLabel), and the photographers
  // are named in the footer (footer.photoCredit: change it when you change a photo). source and licence are a record
  // only, never shown; the launch check needs both. A photo with people in it needs a model release for each person.
  // With heroPhoto.src "", the hero goes back to our own line drawing of a laboratory bench (hero-scene.svg, no
  // label); with a section's src "", that section gets its usual plain heading. The earlier AI-generated photo is kept
  // outside the website folder; README section 8 says how to put it back, with its "AI-generated" label.
  heroPhoto: {
    src: "assets/img/photos/corridor-1400.jpg",
    webp: "assets/img/photos/corridor-900.webp 900w, assets/img/photos/corridor-1400.webp 1400w, assets/img/photos/corridor-2000.webp 2000w",
    // record only, never shown: who took it, and what we changed
    source: "Photo by Arturo Esparza on Unsplash (unsplash.com/photos/ruHzyEwwZgo), downloaded 4 December 2026. Retouched by us: a person sitting in the background removed, a roadside billboard cropped off, colours graded",
    // record only, never shown: the licence, and model releases
    licence: "Unsplash License (unsplash.com/license): free to use, including commercially, without asking permission or giving credit (we credit the photographer in the footer anyway). No people in the photo after retouching, so no model release is needed"
  },
  sectionPhotos: {
    experience: {
      src: "assets/img/photos/lab-glassware-1280.jpg",
      webp: "assets/img/photos/lab-glassware-800.webp 800w, assets/img/photos/lab-glassware-1280.webp 1280w, assets/img/photos/lab-glassware-1800.webp 1800w",
      source: "Photo by Hans Reniers on Unsplash (unsplash.com/photos/lQGJCMY5qcM), downloaded 4 December 2026. Cropped and colour-graded by us",
      licence: "Unsplash License (unsplash.com/license): free to use, including commercially, without asking permission or giving credit. Laboratory glassware only: no people, no brand names"
    },
    treatments: {
      src: "assets/img/photos/operating-room-1280.jpg",
      webp: "assets/img/photos/operating-room-800.webp 800w, assets/img/photos/operating-room-1280.webp 1280w, assets/img/photos/operating-room-1800.webp 1800w",
      source: "Photo by Arseny Togulev on Unsplash (unsplash.com/photos/DE6rYp1nAho), downloaded 4 December 2026. Colour-graded by us",
      licence: "Unsplash License (unsplash.com/license): free to use, including commercially, without asking permission or giving credit. An empty operating room: no people, no brand names, no hospital named"
    },
    // framed photos beside the heading, on the section's own light background (app.js sectionOpenSide)
    whyChina: {
      src: "assets/img/photos/shanghai-skyline-960.jpg",
      webp: "assets/img/photos/shanghai-skyline-640.webp 640w, assets/img/photos/shanghai-skyline-960.webp 960w, assets/img/photos/shanghai-skyline-1280.webp 1280w",
      source: "Photo by Road Trip with Raj on Unsplash (unsplash.com/photos/py8eyAh9J3A), downloaded 4 December 2026. Cropped (no shop or bank signs left in the frame) and colour-graded by us",
      licence: "Unsplash License (unsplash.com/license): free to use, including commercially, without asking permission or giving credit. The Lujiazui skyline in Shanghai from the air: no people, no readable signs or brand names. Well-known buildings are in it; see PRELAUNCH_CHECKLIST (photos) for the question to the lawyer"
    },
    waiting: {
      src: "assets/img/photos/hourglass-960.jpg",
      webp: "assets/img/photos/hourglass-640.webp 640w, assets/img/photos/hourglass-960.webp 960w, assets/img/photos/hourglass-1280.webp 1280w",
      source: "Photo by Aron Visuals on Unsplash (unsplash.com/photos/BXOXnQ26B7o), downloaded 4 December 2026. Colour-graded by us",
      licence: "Unsplash License (unsplash.com/license): free to use, including commercially, without asking permission or giving credit. An hourglass on pebbles: no people, no brand names"
    },
    journey: {
      src: "assets/img/photos/wing-clouds-960.jpg",
      webp: "assets/img/photos/wing-clouds-640.webp 640w, assets/img/photos/wing-clouds-960.webp 960w, assets/img/photos/wing-clouds-1280.webp 1280w",
      source: "Photo by Lee Robinson on Unsplash (unsplash.com/photos/PJlkDMPtFEE), downloaded 4 December 2026. Colour-graded by us",
      licence: "Unsplash License (unsplash.com/license): free to use, including commercially, without asking permission or giving credit. An aircraft wing above the clouds: no people, no airline name, no registration or other readable marking"
    },
    family: {
      src: "assets/img/photos/tea-at-home-960.jpg",
      webp: "assets/img/photos/tea-at-home-640.webp 640w, assets/img/photos/tea-at-home-960.webp 960w, assets/img/photos/tea-at-home-1280.webp 1280w",
      source: "Photo by Jen P. on Unsplash (unsplash.com/photos/_7FriM3D0iw), downloaded 4 December 2026. Cropped and colour-graded by us",
      licence: "Unsplash License (unsplash.com/license): free to use, including commercially, without asking permission or giving credit. A cup of tea on a bed at home: no people, no brand names, nothing written"
    },
    goingHome: {
      src: "assets/img/photos/landing-dusk-960.jpg",
      webp: "assets/img/photos/landing-dusk-640.webp 640w, assets/img/photos/landing-dusk-960.webp 960w, assets/img/photos/landing-dusk-1280.webp 1280w",
      source: "Photo by Marius Dumitrascu on Unsplash (unsplash.com/photos/ZEU3HxtaZJI), downloaded 4 December 2026. Cropped from a portrait original and colour-graded by us",
      licence: "Unsplash License (unsplash.com/license): free to use, including commercially, without asking permission or giving credit. An aircraft landing over water at dusk, seen from far away: no people, no airline name or readable marking"
    },
    subPages: {
      src: "assets/img/photos/pen-paper-960.jpg",
      webp: "assets/img/photos/pen-paper-640.webp 640w, assets/img/photos/pen-paper-960.webp 960w, assets/img/photos/pen-paper-1280.webp 1280w",
      source: "Photo by Álvaro Serrano on Unsplash (unsplash.com/photos/hjwKMkehBco), downloaded 4 December 2026. Cropped (no handwriting or maker's mark left in the frame) and colour-graded by us",
      licence: "Unsplash License (unsplash.com/license): free to use, including commercially, without asking permission or giving credit. A fountain pen on writing paper: no people, no brand names, nothing written. Shown beside the title of the rights, complaints, privacy and sharing pages, on wide screens only"
    }
  },

  contact: {
    whatsappNumber: "",       // digits only, international format, no "+" or spaces, e.g. "447700900123"
    whatsappDisplay: "",      // how it is shown, e.g. "+44 7700 900123"
    email: "",                // e.g. "care@example.com"
    wechatId: "",             // for patients once they are in China
    videoCallBookingUrl: ""   // booking page for the 15-minute video call; "" = use the enquiry form instead
  },

  // Only state hours the team can genuinely staff. No 24-hour claims unless real.
  operations: {
    responseTime: "",          // e.g. "one working day"
    officeHours: "",           // e.g. "Monday to Friday, 9:00–17:00 UK time"
    inChinaContactHours: "",   // e.g. "8:00–20:00 China time, every day of your stay"
    emergencyArrangement: "",  // e.g. "a named on-call coordinator with a direct line during your hospital stay"
    familyUpdateFrequency: ""  // e.g. "once a day during a hospital stay"
  },

  // Service levels: only commit to what current staffing can really deliver.
  // Suggested values and how to measure them: internal/SERVICE_STANDARDS.md.
  serviceLevels: {
    tripIssueResponse: "",     // a problem during the trip (late interpreter, missed pick-up): first response within …, e.g. "30 minutes during contact hours"
    complaintAcknowledge: "",  // written complaint acknowledged within …, e.g. "2 working days"
    complaintResponse: "",     // full written answer within …, e.g. "15 working days"
    staffChange: "",           // a new coordinator or interpreter within …, e.g. "2 working days"
    budgetUpdate: "",          // revised written budget within … of any change, e.g. "1 working day"
    documentsTurnaround: "",   // translated discharge documents within …, e.g. "5 working days after the hospital issues them"
    postReturnCheckins: "",    // e.g. "1 week, 1 month and 3 months after you get home"
    dataRequests: { "en-GB": "one month", "zh-CN": "一个月" }  // answer to a request to see, correct or delete data (legal maximum under the GDPR)
  },

  // Who handles complaints. The complaints lead must not be the patient's own coordinator.
  people: {
    complaintsLead: "",        // role and name, e.g. "Operations Manager, [name]"
    complaintsEscalation: "",  // who reviews a complaint if the patient isn't satisfied, e.g. "the Founder"
    externalComplaintsBody: "" // independent body patients can turn to (only once joined; see services.externalComplaints)
  },

  // ---------------------------------------------------------------------
  // SERVICE READINESS: what the team can really deliver today.
  // Every promise on the site that needs people, money, a contract or a
  // partner is linked to one of these switches with {{ready:name}}.
  // While "ready" is false, the page shows [TO BE IMPLEMENTED] next to it.
  // Set true ONLY when it exists (people hired and trained, contract signed,
  // process tested) and write down the evidence. Before launch, every switch
  // is either true, or the sentences that use it are removed from the copy.
  // `node tools/check-content.mjs` lists every place each switch is used.
  // ---------------------------------------------------------------------
  services: {
    emergencyContact:     { ready: false, evidence: "", what: "A named emergency contact for every patient during a hospital stay (staffed rota, stated hours)" },
    backupCoordinator:    { ready: false, evidence: "", what: "A named backup coordinator for every patient, introduced before travel" },
    staffChange:          { ready: false, evidence: "", what: "A different coordinator or interpreter on request, within serviceLevels.staffChange" },
    staffGender:          { ready: false, evidence: "", what: "A female or male coordinator or interpreter on request" },
    otherLanguages:       { ready: false, evidence: "", what: "Medical interpreters for German- and French-speaking patients" },
    interpreterStandard:  { ready: false, evidence: "", what: "Every interpreter assessed against the interpreting standard in internal/SOP.md" },
    writtenTranslation:   { ready: false, evidence: "", what: "Written English translations of consent forms, reports and discharge documents by a qualified medical translator" },
    familyUpdates:        { ready: false, evidence: "", what: "Updates to the family contact the patient nominates, at the agreed frequency" },
    faithAndDiet:         { ready: false, evidence: "", what: "Checked arrangements in each city for halal, kosher and vegetarian food and a place to pray" },
    accessibleTransport:  { ready: false, evidence: "", what: "Wheelchair-accessible vehicles from a checked provider in each city" },
    mentalHealthReferral: { ready: false, evidence: "", what: "A checked list of English-speaking mental health services in each city" },
    medicalAdviser:       { ready: false, evidence: "", what: "An independent licensed doctor who reviews borderline suitability cases" },
    implantPassport:      { ready: false, evidence: "", what: "Implant Passport compiled from hospital records (each hospital has confirmed it releases implant labels / UDI)" },
    gpLetter:             { ready: false, evidence: "", what: "A handover letter for the patient's doctor at home, prepared with the treating hospital" },
    postReturnCalls:      { ready: false, evidence: "", what: "Follow-up calls after the patient gets home, at the times in serviceLevels.postReturnCheckins" },
    criticalIncident:     { ready: false, evidence: "", what: "A tested critical-incident procedure (serious accident, death, missing person) with checked consular, insurer and repatriation contacts" },
    backgroundChecks:     { ready: false, evidence: "", what: "Background checks completed for every team member who meets patients" },
    externalComplaints:   { ready: false, evidence: "", what: "Membership of an independent complaints / alternative dispute resolution scheme" }
  },

  company: {
    legalName: "",
    countryOfRegistration: "",
    registrationNumber: "",
    registeredAddress: "",
    liabilityInsurance: "",    // insurer and type of cover
    complaintsContact: "",
    dataProtectionContact: "",
    // "Why us" → "Our experience": only numbers that can be checked against our own records, with the date they were
    // counted, e.g. { "en-GB": "By March 2027, 32 patients from 5 countries.", "zh-CN": "截至 2027 年 3 月，来自 5 个国家的 32 位患者。" }.
    // No numbers yet? Delete that card from whyUs.cards in both content files instead (TO_BE_FILLED.md, section 8).
    trackRecord: ""
  },

  // Put a URL here once each document exists; until then the page shows [TO BE FILLED].
  // (The complaints procedure is its own page, complaints.html.)
  legal: {
    termsUrl: "",
    refundPolicyUrl: "",
    // The rights, complaints and privacy pages show their status under the title. While these two are empty they say
    // “Draft for legal review — not yet in force”. Once a lawyer has approved the final wording, fill in both, e.g.
    //   policyVersion: "1.0",
    //   policyEffectiveDate: { "en-GB": "1 February 2027", "zh-CN": "2027 年 2 月 1 日" }
    // and the pages say “Version 1.0, in force from 1 February 2027”. Change the version whenever the wording changes.
    policyVersion: "",
    policyEffectiveDate: ""
  },

  // Our own service fees (medical fees are never included). Write them exactly as they should appear, e.g. "£1,950".
  packages: {
    essential: { price: "" },
    complete: { price: "" },
    family: { price: "" }
  },

  // Indicative exchange rates for the currency switch. Shown on the page with this date.
  // Approximate market levels in late November 2026 — update before launch and then monthly.
  exchangeRates: {
    asOf: { "en-GB": "late November 2026", "zh-CN": "2026 年 11 月下旬" },
    usdPerGbp: 1.35,
    usdPerEur: 1.16,
    cnyPerUsd: 6.70
  },

  // Date the figures were last checked against their sources (see VERIFICATION_CHECKLIST.md).
  sourcesLastReviewed: "",

  // Off by default. If you switch analytics on, update the privacy page and the
  // "no cookies, no tracking" line in content/en-GB.js first. See README.
  analytics: { enabled: false }
};
