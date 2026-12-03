/*
 * Language-neutral data: price comparison figures and sources.
 * ---------------------------------------------------------------------
 * PRICES: figures exactly as given in the project brief (section 3.2).
 * Do not add new figures from the internet — every change must be
 * recorded in VERIFICATION_CHECKLIST.md first.
 *
 *   amount: [value] or [min, max]
 *   cur:    "GBP" | "EUR" | "USD" | "CNY"  (currency the figure was published in)
 *   q:      "about" (approximate) | "over" (this much or more) | omitted
 *   where:  "UK" | "DE" | "US"  (Europe/US column only)
 *   label:  key into the item's chinaLabels in the language file (optional)
 *
 * The page converts each figure into the visitor's chosen currency
 * (rates in config.js) and always shows the original figure as well.
 */
window.MB_DATA = {
  prices: [
    {
      id: "implant",
      europe: [
        { where: "DE", amount: [1800, 3000], cur: "EUR" },
        { where: "UK", amount: [2000, 2500], cur: "GBP" }
      ],
      china: [{ amount: [800], cur: "USD", q: "about" }]
    },
    {
      id: "knee",
      europe: [{ where: "DE", amount: [25000], cur: "USD", q: "over" }],
      china: [{ amount: [16700], cur: "USD", q: "about" }]
    },
    {
      id: "proton",
      europe: [{ where: "DE", amount: [65000], cur: "USD", q: "over" }],
      china: [
        { label: 0, amount: [278000], cur: "CNY" },
        { label: 1, amount: [330000], cur: "CNY", q: "about" }
      ]
    },
    {
      id: "cart",
      europe: [
        { where: "DE", amount: [300000], cur: "USD", q: "over" },
        { where: "US", amount: [400000, 500000], cur: "USD", q: "over" }
      ],
      china: [{ amount: [1000000, 1300000], cur: "CNY", q: "about" }]
    },
    {
      id: "mri",
      europe: [{ where: "DE", amount: [700], cur: "USD", q: "about" }],
      china: [{ amount: [70, 300], cur: "USD", q: "about" }]
    },
    {
      id: "checkup",
      europe: [{ where: "UK", amount: [1200], cur: "GBP", q: "over" }],
      china: [{ amount: [500], cur: "USD", q: "about" }]
    },
    {
      id: "allon4",
      europe: [
        { where: "UK", amount: [14000, 22000], cur: "GBP" },
        { where: "US", amount: [22000, 30000], cur: "USD" }
      ],
      china: [{ amount: [7700, 14000], cur: "USD", q: "about" }]
    }
  ],

  // Which comparison figure each region sees first.
  regionOrder: {
    uk: ["UK", "DE", "US"],
    eu: ["DE", "UK", "US"],
    usd: ["US", "DE", "UK"]
  },
  regionCurrency: { uk: "GBP", eu: "EUR", usd: "USD" },

  /*
   * SOURCES — shown as numbered notes under the page.
   * status "listed": source named in the brief (still to be re-checked before launch).
   * status "confirm": the brief gives no usable source yet — the page says it is being re-checked.
   * Full verification notes: VERIFICATION_CHECKLIST.md
   */
  sources: {
    nhs: {
      text: "NHS England, Referral to Treatment (RTT) waiting times — trauma and orthopaedics, September 2026.",
      url: "https://www.england.nhs.uk/statistics/statistical-work-areas/rtt-waiting-times/",
      status: "listed"
    },
    oecd: {
      text: "OECD, Health at a Glance 2025 — median waiting times for hip replacement.",
      url: "",
      status: "listed"
    },
    specialist: {
      text: "Share of patients waiting to see a specialist in the UK, France and Germany (international comparison).",
      url: "",
      status: "confirm"
    },
    tss: {
      text: "Germany: appointment service centres (Terminservicestellen), German Social Code Book V (SGB V), section 75(1a).",
      url: "",
      status: "listed"
    },
    sphic: {
      text: "Shanghai Proton and Heavy Ion Center — figures published by the hospital (patients treated to May 2026; 2025 total; international patients).",
      url: "",
      status: "listed"
    },
    sphicfee: {
      text: "Shanghai Proton and Heavy Ion Center — published fixed fee per course and average total bill.",
      url: "",
      status: "listed"
    },
    cart: {
      text: "Analysis of CAR-T clinical trials registered 2010–2025, published in Nature (2026).",
      url: "",
      status: "listed"
    },
    oeso: {
      text: "Share of the world’s oesophageal cancer cases occurring in China.",
      url: "",
      status: "confirm"
    },
    lung: {
      text: "New lung cancer cases by country; use of keyhole (thoracoscopic) surgery at major Chinese chest-surgery centres.",
      url: "",
      status: "confirm"
    },
    cataract: {
      text: "China’s national volume-based procurement of intraocular lenses, and resulting cataract surgery fees.",
      url: "",
      status: "confirm"
    },
    icd: {
      text: "World Health Organization, International Classification of Diseases (ICD-11), adopted 2019 — supplementary chapter on traditional medicine conditions.",
      url: "https://icd.who.int/",
      status: "listed"
    },
    fudan: {
      text: "Fudan University Hospital Management Institute — China hospital rankings (overall and specialty). Edition and year to be cited.",
      url: "",
      status: "listed"
    },
    qilu: {
      text: "Qilu Hospital of Shandong University — hospital profile (founding, beds, annual outpatient visits, inpatient stays and operations).",
      url: "https://www.qiluhospital.com/",
      status: "listed"
    },
    ruijin: {
      text: "Ruijin Hospital — accreditation (JCI; DNV DIAS 2025), International Medical Services opening hours and insurer direct billing.",
      url: "https://www.rjh.com.cn/",
      status: "listed"
    },
    fudan2022: {
      text: "Fudan University Hospital Management Institute — China Hospital Rankings, 2022 edition (published November 2023): overall top ten, as reported by The Paper (thepaper.cn) on 25 November 2023.",
      url: "https://www.thepaper.cn/newsDetail_forward_25427491",
      status: "listed"
    },
    fudan2023: {
      text: "Fudan University Hospital Management Institute — China Hospital Rankings, 2023 edition (published November 2024): 100 hospitals in five tiers of 20 (A++++ to A); hospitals in the same tier are not ranked against each other.",
      url: "https://rank.cn-healthcare.com/fudan/national-general/year/2023",
      status: "listed"
    },
    fahsysu: {
      text: "The First Affiliated Hospital, Sun Yat-sen University — hospital profile (founding year, grade). The official site could not be opened when this was written.",
      url: "http://www.gzsums.net/",
      status: "confirm"
    },
    gdpilot: {
      text: "Guangdong Provincial People’s Government — first 25 hospitals in Guangdong’s international medical services pilot, announced 26 March 2026 (pilot period 2026–2027; who it serves).",
      url: "https://www.gd.gov.cn/gdywdt/bmdt/content/post_4875413.html",
      status: "listed"
    },
    hkuszh: {
      text: "The University of Hong Kong–Shenzhen Hospital — profile on the Shenzhen Municipal Government website (opening, management model, beds, ACHS accreditation, Grade 3A, International Medical Center, package pricing); also the University of Hong Kong’s page on the hospital (mainlandaffairs.hku.hk/hkuszh).",
      url: "https://www.sz.gov.cn/hospital/ssyy/gdszyy/content/post_9383973.html",
      status: "listed"
    },
    wch: {
      text: "West China Hospital, Sichuan University — official English website (founding, beds, 2025 patient numbers, listed specialties, International Medical Center).",
      url: "https://wchscu.cn/about_us.html",
      status: "listed"
    },
    flights: {
      text: "Approximate direct flight times from airline timetables. Schedules change — check when booking.",
      url: "",
      status: "listed"
    }
  }
};
