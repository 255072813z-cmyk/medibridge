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
    pumch: {
      text: "Peking Union Medical College Hospital — official English website, ‘About’ pages: 29 National Key Clinical Specialties; named by the National Health Commission as a national guiding centre for the diagnosis and treatment of complex and severe conditions.",
      url: "https://www.pumch.cn/en/introduction.html",
      status: "listed"
    },
    fahsysu: {
      text: "The First Affiliated Hospital, Sun Yat-sen University — hospital profile (in Chinese; PDF on the website of Sun Yat-sen University’s medical journal, file dated July 2026): founded 1910; Grade 3A; 30 National Key Clinical Specialties and 5 National Key Disciplines; one of the first eight hospitals selected, with national guidance, to develop into a national medical centre.",
      url: "https://xuebaoyx.sysu.edu.cn/rc-pub/front/front-article/download/163627058/lowqualitypdf/%E4%B8%AD%E5%B1%B1%E5%A4%A7%E5%AD%A6%E9%99%84%E5%B1%9E%E7%AC%AC%E4%B8%80%E5%8C%BB%E9%99%A2%E7%AE%80%E4%BB%8B.pdf",
      status: "listed"
    },
    gdpilot: {
      text: "Guangdong Provincial People’s Government — first 25 hospitals in Guangdong’s international medical services pilot, announced 26 March 2026 (pilot period 2026–2027; who it serves).",
      url: "https://www.gd.gov.cn/gdywdt/bmdt/content/post_4875413.html",
      status: "listed"
    },
    hkuszh: {
      text: "The University of Hong Kong–Shenzhen Hospital — profile on the Shenzhen Municipal Government website (opening, management model, beds, ACHS accreditation, Grade 3A, four centres of excellence, chest pain and stroke centres, International Medical Center, package pricing); also the University of Hong Kong’s page on the hospital (mainlandaffairs.hku.hk/hkuszh).",
      url: "https://www.sz.gov.cn/hospital/ssyy/gdszyy/content/post_9383973.html",
      status: "listed"
    },
    wch: {
      text: "West China Hospital, Sichuan University — official English website (founding, beds, 2025 patient numbers, 43 National Key Clinical Specialties, listed specialties, International Medical Center).",
      url: "https://wchscu.cn/about_us.html",
      status: "listed"
    },
    sysucc: {
      text: "Sun Yat-sen University Cancer Center — official English website, ‘About SYSUCC’ (updated May 2024): founded 1964; National Key Clinical Specialties in oncology, thoracic surgery, radiation therapy and general surgery; nasopharyngeal carcinoma department.",
      url: "https://english.sysucc.org.cn/index_49.aspx",
      status: "listed"
    },
    zoc: {
      text: "Zhongshan Ophthalmic Center, Sun Yat-sen University — official website, centre profile (in Chinese): eye hospital administered by the National Health Commission; ophthalmology a National Key Discipline; national key laboratory for eye diseases.",
      url: "https://www.gzzoc.org.cn/zxjj",
      status: "listed"
    },
    gdph: {
      text: "Guangdong Provincial People’s Hospital — official website, hospital introduction (in Chinese): founded 1946; Guangdong Cardiovascular Institute; selected in 2019 to build a national regional medical centre for cardiovascular disease; 18 National Key Clinical Specialties.",
      url: "https://www.gdghospital.org.cn/introductiontothehospital/index.html",
      status: "listed"
    },
    szph: {
      text: "Shenzhen People’s Hospital — official website, hospital introduction (in Chinese): founded 1946; four National Key Clinical Specialties (respiratory and critical care medicine, general surgery, intensive care medicine, geriatric medicine).",
      url: "https://www.szhospital.com/?fid=A001&mnuid=2&type_code=A01",
      status: "listed"
    },
    pkush: {
      text: "Peking University Shenzhen Hospital — profile on the Shenzhen Municipal Government website (in Chinese): opened 1999; Grade 3A; orthopaedics a National Key Clinical Specialty; building a national advanced centre for cognitive disorders.",
      url: "https://www.sz.gov.cn/hospital/ssyy/bjdxszyy/content/post_9370612.html",
      status: "listed"
    },
    hxkq: {
      text: "West China Hospital of Stomatology, Sichuan University — official website, hospital description (in Chinese): origins in a Chengdu dental clinic of 1907; national medical centre for stomatology; national clinical research centre for oral diseases; 8 National Key Clinical Specialties.",
      url: "https://www.hxkq.org/Html/Hospitals/Main/Description.html",
      status: "listed"
    },
    wch2: {
      text: "West China Second University Hospital, Sichuan University — official website, hospital introduction (in Chinese): origins in a women’s hospital of 1896; national regional medical centre for children; obstetrics and gynaecology and paediatrics National Key Disciplines.",
      url: "https://www.motherchildren.com/intro_introduce/",
      status: "listed"
    },
    sph: {
      text: "Shandong Provincial Hospital — official website, hospital description (in Chinese): origins in 1897; 20 National Key Clinical Specialties, including cardiology, cardiovascular surgery, neurosurgery, gynaecology, obstetrics and endocrinology.",
      url: "https://www.sph.com.cn/Hospitals/Main/Description?siteid=120",
      status: "listed"
    },
    flights: {
      text: "Approximate direct flight times from airline timetables. Schedules change — check when booking.",
      url: "",
      status: "listed"
    }
  }
};
