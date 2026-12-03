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

  // Illustrative photo at the top of the home page (README, section 8). It is shown in a frame beside the
  // headline, always labelled "Illustrative photo" / "示意图". Leave src "" to show the drawn globe instead.
  // Before launch, write down where it comes from and what the licence allows (the launch check needs both):
  // a commercial licence that covers advertising a medical service, and model releases for everyone in it.
  heroPhoto: {
    src: "assets/img/hero/hero-1008.jpg",
    webp: "assets/img/hero/hero-672.webp 672w, assets/img/hero/hero-1008.webp 1008w, assets/img/hero/hero-1344.webp 1344w",
    // The client made this image with an AI tool and decided to keep it (3 December 2026), labelled as AI-generated
    // (hero.photoLabel). Record only — neither line is shown on the page.
    source: "AI-generated image, made by the site owner (owner\u2019s statement, 3 December 2026)",
    licence: ""   // TO BE FILLED: which AI tool, and that its terms allow commercial use, including healthcare advertising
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
    dataProtectionContact: ""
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
