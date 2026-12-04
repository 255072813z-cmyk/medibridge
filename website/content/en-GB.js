/*
 * English (UK) copy for the whole site.
 * ---------------------------------------------------------------------
 * To add a language: copy this file to content/de-DE.js (or fr-FR.js,
 * zh-CN.js), change the first lines to MB_CONTENT["de-DE"] and lang,
 * translate the text values only (never the keys), then enable the
 * language in content/config.js and add a <script> tag for the file.
 * Medical-risk, consent and legal wording must be checked by a
 * professional translator.
 *
 * Inline marks you can use in any text:
 *   **bold**                 bold text
 *   [label](#anchor)         link (#sample opens the sample documents)
 *   [^nhs]                   numbered source note (ids in content/data.js)
 *   {{brand}} {{email}} …    values from content/config.js (empty = [TO BE FILLED])
 *   {{money:278000:CNY}}     an amount, auto-converted to the visitor's currency
 *   [TO BE FILLED: hint]     a visible placeholder
 *   {{ready:emergencyContact}}  shows [TO BE IMPLEMENTED] until that service is
 *                            switched on in content/config.js (services). Put it
 *                            after every promise that needs people, money or a
 *                            partner the team doesn’t have yet.
 * Use typographic apostrophes (’) — never a straight double quote inside a text.
 */
window.MB_CONTENT = window.MB_CONTENT || {};
window.MB_CONTENT["en-GB"] = {
  lang: "en-GB",
  dir: "ltr",
  numberLocale: "en-GB",

  meta: {
    title: "{{brand}} — treatment in China, with a person beside you",
    description: "International patient care and coordination for patients from the UK and Europe: a hospital review of your case, a written price before you travel, an interpreter at every appointment, and support from the airport to home again.",
    shareTitle: "{{brand}} — a summary for your family and your doctor",
    privacyTitle: "{{brand}} — privacy and your medical data",
    rightsTitle: "{{brand}} — your rights and our standards",
    complaintsTitle: "{{brand}} — if our service lets you down"
  },

  ui: {
    skipLink: "Skip to main content",
    photoLabel: "Illustrative photo",    // on the section photos (config.js sectionPhotos)
    draftBanner: "Preview version. Details marked [TO BE FILLED] are still being confirmed; services marked [TO BE IMPLEMENTED] are not available yet. Every figure is re-checked before launch.",
    menu: "Menu",
    closeMenu: "Close",
    regionLabel: "Show prices for",
    regions: { uk: "UK · £", eu: "Germany & EU · €", usd: "USD · $" },
    regionNames: { uk: "the UK", eu: "Germany and the EU", usd: "elsewhere — prices in US dollars" },
    regionNote: "Changes the currency and the country notes. Converted amounts are indicative and rounded.",
    language: "Language",
    tbf: "TO BE FILLED",
    tbi: "TO BE IMPLEMENTED",
    tbiTitle: "This service isn’t available yet",
    onThisPage: "On this page",
    docStatusLabel: "Document status",
    docDraft: "Draft for legal review — not yet in force.",
    docFinal: "Version {{policyVersion}}, in force from {{policyEffectiveDate}}.",
    draftLabel: "Preview notice",
    dockLabel: "Quick contact",
    refundPolicy: "our refund policy",
    terms: "our terms of service",
    indicative: "Indicative guide only; final fee subject to hospital written quote.",
    published: "Published as",
    about: "about",
    opensInNewTab: "(opens in a new tab)",
    sourceNote: "Source note",
    close: "Close",
    showDetails: "Full details",
    step: "Step",
    youGet: "What you get",
    linkCopied: "Link copied — paste it into a message or an email.",
    copyThisLink: "Copy this link:",
    backHome: "Back to the main site",
    backHomeShort: "Main site",
    noJs: "This page needs JavaScript switched on to show its full content."
  },

  nav: {
    label: "Main",
    items: [
      { label: "About us", href: "#about" },
      { label: "What we do", href: "#services" },
      { label: "Why China", href: "#why-china" },
      { label: "How it works", href: "#how-it-works" },
      { label: "Costs", href: "#costs" },
      { label: "FAQ", href: "#faq" },
      { label: "Contact", href: "#contact" }
    ],
    cta: { label: "Free assessment", href: "#contact" }
  },

  hero: {
    eyebrow: "International patient care & coordination · for patients from Europe",
    title: "Treatment at China’s leading hospitals, with someone beside you at every step.",
    lead: "We are an international patient coordination service, helping patients from the UK and across Europe to be treated at China’s top-grade hospitals. A language you don’t speak, not knowing which hospital to choose, prices that make no sense, being alone in an unfamiliar country — we work through these with you.",
    // The only button on the first screen: it leads into the page ("About us"), never to the form.
    primary: { label: "Learn about our service", href: "#about" },
    trust: "No medical advice. No promises we can’t keep. A written plan, a written price, and a real person with you from the airport to the hospital and home again.",
    notHospital: "We are a patient coordination service, not a hospital or clinic. Your diagnosis and treatment are decided by you and your doctors.",
    panelTitle: "Before you travel, you’ll have:",
    panelItems: [
      "A review of your case by the hospital’s specialists, in English",
      "A written, itemised estimate — medical fees are paid straight to the hospital",
      "A day-by-day plan for your stay",
      "One named coordinator, and clear hours when you can reach them"
    ],
    verify: "You don’t have to trust our promises. You can verify our process.",
    // The photo itself is set in config.js (heroPhoto). It is illustrative only — never present the people in it as our team.
    photoLabel: "Illustrative photo"    // shown on the photo; required whenever there is one. An AI-generated image: "Illustrative image (AI-generated)"
  },

  empathy: {
    title: "If you’re waiting right now",
    paragraphs: [
      "Maybe you’re on a waiting list, and every morning starts with the same question: will today be worse? Maybe you’ve been given a private quote you can’t make sense of. Or maybe a doctor has told you there’s nothing more to try, and you’re not ready to accept that.",
      "Whatever brought you here, you’re probably tired — of pain, of phone calls, of not knowing. You may feel guilty about the money, or about leaving your family to worry. And China may feel very far away.",
      "We won’t tell you that China is the answer. Sometimes it isn’t, and we’ll say so. What we can do is help you find out, calmly and clearly: what’s possible, how long it would take, what it would really cost, and who would be beside you. Then the decision is yours."
    ],
  },

  // “With you”: the heart of the service in one place. Each moment restates a commitment made in full further down
  // the page, and links to it. Nothing here may promise more than the section it links to — anything that depends on
  // a readiness switch in config.js (family updates, emergency contact, implant passport…) stays out of this list.
  withYou: {
    eyebrow: "With you",
    title: "Every step of the way, you’re not on your own",
    intro: "From before you leave until after you’re home, these are the moments we go through with you. Each one stands for a commitment set out in full further down.",
    items: [
      { icon: "shield", when: "Before anything else", title: "Is the journey right for you?", text: "Before we talk about hospitals or prices, doctors check that the journey itself is safe for you. If it isn’t, we tell you plainly.", href: "#right-for-you", more: "What doctors check first" },
      { icon: "file", when: "Before you travel", title: "A plan and a price, in writing", text: "You receive the hospital specialists’ review of your case in English, a written itemised estimate, and a day-by-day plan for your stay.", href: "#how-it-works", more: "How it works, step by step" },
      { icon: "chat", when: "At the hospital", title: "An interpreter beside you", text: "An interpreter is with you at every appointment and interprets exactly — nothing added, nothing softened. One named coordinator looks after the details.", href: "#what-to-expect", more: "What a Chinese hospital feels like" },
      { icon: "video", when: "While you’re away", title: "The people you love, close by", text: "Family members can travel with you, with visa checklists, a hotel and local transport arranged for them too. Video calls home are set up before the trip, so you can talk every day.", href: "#family", more: "For your family" },
      { icon: "user", when: "All the way through", title: "The final say is yours", text: "Paying our fee or arriving in China never takes away your right to decide. You can say no to a treatment — even on the day itself.", href: "#your-rights", more: "Your rights" },
      { icon: "home", when: "Back home", title: "A record your doctor can read", text: "You leave with a complete record — an English discharge summary, your medicines by their international names, and your scans — so the doctor at home can see what was done.", href: "#going-home", more: "Going home" }
    ]
  },

  // ===== Round 11: the home page in eight stages (internal/INFORMATION_ARCHITECTURE.md) =====
  // 1 get to know us · 2 our service · 3 why China · 4 why us · 5 the whole experience · 6 your worries · 7 costs ·
  // 8 your own choice, and only then the form.

  // Stage 1: who we are and why we do this. The principles are only things we deliver elsewhere on the page, never slogans.
  about: {
    eyebrow: "About us",
    title: "Who we are, and why we do this",
    intro: "We are an international patient coordination service — not a hospital or a clinic. We are a bridge between you and a hospital in China: on one side, your life and your doctors at home; on the other, the hospital’s specialist team.",
    problemsTitle: "The problems we kept seeing",
    problemsIntro: "China has many excellent hospitals, and many have international departments. But for a patient in Europe, between “I’ve heard China might be an option” and “treated, and safely home again”, there is a long list of problems:",
    problems: [
      { icon: "compass", title: "Which hospital? Which department?", text: "Most of the information is in Chinese, and it is hard to tell which hospital or team suits your case." },
      { icon: "chat", title: "Lost in translation", text: "In the consulting room you can’t ask your questions, or follow the answers." },
      { icon: "tag", title: "No idea of the final bill", text: "Without a written quote you can’t compare it with your options at home — or travel with peace of mind." },
      { icon: "pin", title: "Alone in an unfamiliar country", text: "Payments, phones, transport and food all work differently, and when you feel unwell there is nobody to lean on." },
      { icon: "home", title: "No handover at home", text: "Your doctor at home can’t read records or medicine names in Chinese, so your care doesn’t join up." }
    ],
    problemsClosing: "These problems are the reason we exist.",
    missionTitle: "What we are here for",
    mission: "That every patient who travels to China for treatment knows, before they leave, what the options are, how long it will take, what it will really cost and who will be beside them — and then decides for themselves.",
    valuesTitle: "How we work",
    values: [
      { title: "Honest", text: "We interpret faithfully and quote honestly. If China isn’t right for you, we say so — even if it means you don’t use us." },
      { title: "In writing", text: "Your plan, your price and your rights, on paper, before you decide." },
      { title: "Independent", text: "We suggest a hospital only because it suits you — never because of anything it gives us." },
      { title: "Beside you", text: "From before you leave until after you’re home, there is always a coordinator you know by name." },
      { title: "Your decision", text: "Medical decisions are made by you and your doctors. You can stop at any step." }
    ],
    more: [
      { label: "What we actually do", href: "#services" },
      { label: "Meet the team", href: "#team" }
    ]
  },

  // Stage 2: what we do ourselves, what we arrange (provided or decided by others), and what isn’t ours to do.
  // Promises that depend on a readiness switch stay out of this list.
  services: {
    eyebrow: "What we do",
    title: "What we do, what we arrange, and what we don’t do",
    intro: "Treatment abroad involves many parties: you, the hospital, the embassy, the airline, the hotel. We set out who is responsible for what — so you know whom to ask, and where our promises end.",
    columns: [
      {
        id: "do", icon: "check", title: "What we do ourselves",
        items: [
          "Listen to your situation and needs, and give an honest first view of whether China makes sense",
          "With your written consent, organise your medical records and send them securely to a suitable hospital",
          "Give you one named coordinator, with clear hours when you can reach them",
          "Interpret at every appointment and ward round — faithfully",
          "Write a day-by-day plan and a pre-departure checklist",
          "Turn the hospital’s written quote into an itemised estimate, with a worst case",
          "Visit you every day while you’re in hospital, and help with food and daily needs",
          "Put together your discharge pack for your doctor at home"
        ]
      },
      {
        id: "arrange", icon: "users", title: "What we arrange — provided or decided by others",
        items: [
          "A remote review by the hospital’s specialists, and your appointments — the hospital decides whether to accept you",
          "Visa checklists and the hospital’s invitation letter — the embassy decides on visas",
          "Hotel, airport pick-up and local transport — provided by the hotel and the transport company",
          "Travel and accommodation for family members",
          "If you need to stay longer: extending your hotel and asking about a visa extension",
          "Communication and records if you move hospital or continue treatment at home"
        ]
      },
      {
        id: "not", icon: "shield", title: "What hospitals and others are responsible for — not us",
        items: [
          "Diagnosis, treatment plans and every medical decision — made by the hospital’s doctors and you; we don’t give medical advice",
          "Setting and collecting medical fees — you pay the hospital directly; the money never passes through us",
          "No guarantee of results — nobody can give one, and we never will",
          "Visas, insurance claims and flights — the embassy, your insurer and the airline",
          "We can’t help you pay to jump the queue or “use connections”, and we never charge for it"
        ]
      }
    ],
    note: "What is included depends on the level of support you choose, and is written into your contract.",
    more: [
      { label: "How it works: who does what at each step", href: "#how-it-works" },
      { label: "Three levels of support", href: "#packages" }
    ]
  },

  // Stage 2: the honest difference between going on your own and going with us. It starts by saying you can go alone.
  onYourOwn: {
    eyebrow: "On your own, or with us?",
    title: "You can go on your own. This is what we add.",
    intro: "Many of China’s leading hospitals have international departments, and some have English-speaking staff. If you know China, speak Chinese or have someone there to help you, you may not need us. Here is the real difference between the two.",
    head: { topic: "Topic", alone: "On your own", withUs: "With us" },
    rows: [
      { topic: "Choosing a hospital", alone: "You research it yourself, mostly in Chinese.", withUs: "We suggest hospitals that may suit you, with our reasons and sources. The choice is yours." },
      { topic: "A review before you travel", alone: "You contact the hospital yourself, often in Chinese.", withUs: "We organise your records and arrange a remote review by the hospital’s specialists, so you have their view in English before you go." },
      { topic: "The price", alone: "Often you only find out at the hospital.", withUs: "A written, itemised estimate before you travel, with a worst case." },
      { topic: "Language", alone: "The international department may have English speakers — but not always for tests or on the ward.", withUs: "A medical interpreter beside you at every appointment and ward round." },
      { topic: "Day-to-day arrangements", alone: "You book the hotel, find transport and set up mobile payments.", withUs: "We arrange them and put them on your pre-departure checklist." },
      { topic: "If something goes wrong", alone: "You deal with it.", withUs: "Your coordinator helps with communication and interpreting, and contacts your family as you wish." },
      { topic: "Back home", alone: "You bring back records in Chinese.", withUs: "You bring back a discharge pack: an English discharge summary, your medicines by their international names, and your scans." }
    ],
    sameTitle: "What doesn’t change either way",
    same: [
      "Medical fees are set by the hospital, and you pay the hospital directly.",
      "Diagnosis and treatment are the hospital doctors’ responsibility, and the decisions are yours.",
      "Nobody can guarantee the result of treatment."
    ],
    costNote: "With us, you also pay our service fee — agreed in writing before you decide. [See how the cost is made up](#money)"
  },

  // Stage 4: what we actually have and the rules we keep. Nothing without evidence; the experience card shows only
  // numbers that can be checked (config.js company.trackRecord).
  whyUs: {
    eyebrow: "Why us",
    title: "What we can do — and what you can check",
    intro: "We won’t tell you we’re “the best”. Below is what we actually have, and the rules we set ourselves so that you can rely on us. For every one, you can ask us for proof.",
    cards: [
      { icon: "building", title: "Hospitals", text: "We can help you reach seven leading hospitals in six cities, each with an international department or international medical service. We call a hospital a “formal partner” only when we have a written agreement with it — and we give the date it was signed.", more: { label: "See the hospitals", href: "#hospitals" } },
      { icon: "users", title: "Our team and languages", text: "For every coordinator and interpreter we give their name, languages, where they’re based and their background, with a real photo. How we choose and check our people is set out in our published staff standards.", more: { label: "Meet the team", href: "#team" } },
      { icon: "globe", title: "Our experience", text: "We don’t exaggerate our experience, and give only numbers you can check: {{trackRecord}}", more: { label: "Patient stories", href: "#stories" } },
      { icon: "tag", title: "Clear fees, no hidden interests", text: "We charge only you. We take no commission or referral fee from any hospital, and our staff earn no sales commission. Medical fees go straight to the hospital — never through us.", more: { label: "How the price works", href: "#money" } },
      { icon: "lock", title: "Your privacy", text: "We collect only what we need. The form on this website sends and stores nothing, and your medical records go to a hospital only with your written consent. We have a named data protection contact.", more: { label: "Privacy notice", href: "privacy.html" } },
      { icon: "alert", title: "Emergencies and complaints", text: "In a medical emergency the hospital’s emergency team acts first, and during a hospital stay you have a named emergency contact. {{ready:emergencyContact}} If you’re unhappy with our service, a complaints lead who doesn’t handle your day-to-day care deals with it, within written time limits.", more: { label: "Our complaints procedure", href: "complaints.html" } }
    ],
    verify: "Our company registration, liability insurance, and complaints and data protection contacts are listed under [“Check us before you trust us”](#team) in the team section."
  },

  // Stage 6: the ten worries patients raise most often. No answer promises more than the section it links to; anything
  // that depends on a readiness switch carries {{ready:…}}.
  concerns: {
    eyebrow: "Your worries",
    title: "It’s natural to have worries",
    intro: "Health, money, family, language, distance — treatment abroad is not an ordinary purchase. These are the ten worries patients raise most often, and what we actually do about each. Every answer links to the detail.",
    items: [
      { q: "What if I don’t speak the language?", a: "A medical interpreter is beside you at every appointment and ward round, interpreting exactly — nothing added, nothing softened. Before important appointments, your coordinator helps you write down your questions.", more: { label: "How we interpret", href: "rights.html#interpreting" } },
      { q: "What if I’ve never been to China?", a: "A driver meets you at the airport and your coordinator greets you in person. Payments, a local SIM card, WeChat, food and transport go on your checklist before you leave, and we go through it with you when you arrive.", more: { label: "What a Chinese hospital is like", href: "#what-to-expect" } },
      { q: "What if my family can’t come with me?", a: "Before you leave we set up video calls, so you can talk to home every day. With your written consent, we update the family members you choose, as often as you agree. {{ready:familyUpdates}}", more: { label: "For your family", href: "#family" } },
      { q: "What if the hospital or doctor isn’t right for me?", a: "The choice is always yours. You can ask for a second opinion, in China or at home. If the hospital can’t accept you, or the plan doesn’t suit you, we explain what has been spent, how refunds work and what your options are.", more: { label: "Your rights", href: "#your-rights" } },
      { q: "What if it costs more than my budget?", a: "Your estimate has a worst-case column. Any change is put to you in writing before it costs you anything, and we add no service without your written agreement.", more: { label: "How the price works", href: "#money" } },
      { q: "What if I need to stay longer?", a: "We get the hospital’s medical advice, extend your hotel, help you ask about a visa extension, and tell you in writing before there is any extra cost.", more: { label: "If things go wrong", href: "#if-things-go-wrong" } },
      { q: "What if the treatment doesn’t work as hoped?", a: "Nobody can guarantee results, and we never promise them. Before you go, we interpret the risks your doctors explain word for word. If there are complications, or you need to move hospital or continue treatment at home, the hospital decides the medical plan; we handle communication, translate documents and prepare your records for your doctor at home.", more: { label: "If things go wrong", href: "#if-things-go-wrong" } },
      { q: "What if there’s an emergency?", a: "In a medical emergency the hospital’s emergency team acts first — the emergency number in China is **120**. During a hospital stay you have a named emergency contact {{ready:emergencyContact}}, and your coordinator helps with communication and interpreting, and keeps your family informed.", more: { label: "Our emergency plan", href: "rights.html#emergencies" } },
      { q: "What if I’m unhappy with your service?", a: "Tell your coordinator or our complaints lead. We put it right straight away or arrange an alternative, and we pay costs caused by our mistakes. Complaints follow a written procedure with time limits.", more: { label: "Our complaints procedure", href: "complaints.html" } },
      { q: "Are my records and personal details safe?", a: "Your medical records go to a hospital only with your written consent. You can see, correct or ask us to delete your data at any time, and decide what your family is told.", more: { label: "Privacy notice", href: "privacy.html" } }
    ]
  },

  // Stage 8: having read everything, the reader decides the next step. Options with a purpose fill in the form’s first
  // question and take the reader there; nothing is sent.
  choose: {
    eyebrow: "Your next step",
    title: "Having read this far, what would you like to do?",
    intro: "There’s no need to decide now. None of these costs anything or needs an account. Choose one of the last four and we’ll fill in the first question of the form below for you — then there are just a few simple questions.",
    items: [
      { icon: "info", label: "I’d like to know more first", note: "A one-page summary you can print for your family or your GP.", href: "share.html" },
      { icon: "heart", label: "I’d like to ask about a specific condition", note: "Tell us what it’s about, and we explain what may be possible in China.", href: "#contact", purpose: "condition" },
      { icon: "building", label: "I’d like to know which hospital might suit me", note: "Based on your situation and the hospitals’ published strengths, with our reasons.", href: "#contact", purpose: "hospital" },
      { icon: "tag", label: "I’d like an idea of the cost", note: "Which costs your situation is likely to involve, and how to get a written quote from a hospital.", href: "#contact", purpose: "costs" },
      { icon: "clipboard", label: "Please assess my needs", note: "A free first assessment: whether China is worth considering, where, and roughly how long.", href: "#contact", purpose: "assessment" }
    ],
    moreTitle: "Rather look for yourself first?",
    more: [
      { label: "A sample written estimate", href: "#sample" },
      { label: "All questions and answers", href: "#faq" },
      { label: "A 15-minute video call with a coordinator", href: "#contact", meet: true }
    ]
  },

  suitability: {
    eyebrow: "Safety first",
    title: "Is travelling to China right for you?",
    intro: "However good China’s hospitals are, travelling for treatment isn’t right for everyone. Before we choose a hospital with you or give you a quote, we need to know that the journey itself is safe for you. Some people shouldn’t make it — and we’d rather say so now.",
    cards: [
      {
        icon: "alert", tone: "urgent",
        title: "If you need help now, don’t wait for a trip",
        text: "If you have symptoms that need urgent attention — such as chest pain, sudden breathlessness, signs of a stroke, heavy bleeding or a high fever — call your local emergency number now: **999** in the UK, **112** across the EU. Anything your doctor says must be treated or stabilised now should be treated at home first."
      },
      {
        icon: "clipboard",
        title: "What a doctor needs to check first",
        list: [
          "Whether you’re fit for a long-haul flight of 10–11 hours — especially with a heart or lung condition, after a recent operation, or with a higher risk of blood clots.",
          "How soon you could fly home after treatment — after joint surgery, for example.",
          "Your risk of infection, and anything else that would make travel unsafe.",
          "How well you can walk and manage stairs, and what help you’ll need at airports and in the hotel."
        ],
        note: "These checks are made by doctors — your own and the hospital’s. We arrange them, collect the answers and make sure you see them in writing."
      },
      {
        icon: "shield",
        title: "If it isn’t right for you, we’ll say so",
        text: "If the doctors think the trip is unsafe for you, or unlikely to help, we’ll tell you plainly. We won’t try to talk you round, and we won’t push you to travel to close a sale."
      }
    ]
  },

  why: {
    eyebrow: "Why China",
    title: "Why patients consider China",
    intro: "Three reasons come up again and again. None of them is a promise — they are what patients find when they compare their options.",
    time: {
      icon: "clock", label: "Time", figure: "24 weeks",
      figureNote: "The median wait for hip and knee (orthopaedic) treatment on the NHS in England, September 2026.[^nhs]",
      text: "In China, once a hospital has assessed you, surgery can often be scheduled within **1–2 weeks**. That depends on your condition and the hospital’s schedule — it is not a guarantee.",
      human: "Waiting isn’t only about time. For many people it means months of pain and a life on hold."
    },
    cost: {
      icon: "tag", label: "Cost",
      chinaLine: "A single dental implant (implant, abutment and crown) at a top-grade Chinese hospital",
      homeLine: "Privately in {{country}}",
      text: "Savings vary by treatment — sometimes large, sometimes small once travel is added. Every comparison is below, with its source.",
      link: { label: "See all the costs", href: "#costs" }
    },
    choice: {
      icon: "compass", label: "Choice", figure: "9,300+",
      figureNote: "Patients treated with proton or carbon-ion therapy at the Shanghai Proton and Heavy Ion Center since 2015 (hospital figure, May 2026).[^sphic]",
      text: "Some treatments are hard to reach at home: proton and carbon-ion therapy, CAR-T cell therapy, medicines and devices available under special rules in Hainan’s Boao Lecheng pilot zone, and traditional Chinese medicine alongside conventional care. Whether any of them suits you is for the hospital’s doctors to decide."
    },
    companion: {
      title: "And you won’t be on your own",
      text: "An interpreter at every appointment, a coordinator who visits every day you’re in hospital, and your family kept informed — with your permission."
    }
  },

  waiting: {
    eyebrow: "Waiting times",
    title: "How long you might wait — at home and in China",
    intro: "These are the most recent figures we have, with their sources. In China, timings depend on your condition and on the hospital’s schedule, so we show a usual range — not a promise.",
    colTopic: "What’s measured",
    colEurope: "In Europe",
    colChina: "In China",
    rows: [
      {
        topic: "NHS England — orthopaedics (hips and knees)",
        europe: "Median wait about **24 weeks** (September 2026). About 830,000 people waiting for orthopaedic treatment; about 1 in 12 waiting more than a year; 61.4% treated within 18 weeks, against the NHS’s own standard of 92%.[^nhs]",
        china: "After assessment, surgery can often be scheduled within **1–2 weeks**, depending on your condition and the hospital’s schedule. Not guaranteed."
      },
      {
        topic: "Median wait for a hip replacement",
        europe: "Slovenia 667 days (almost two years) · Poland 343 days · Hungary 209 days · UK 174 days.[^oecd]",
        china: "As above: often within 1–2 weeks of assessment."
      },
      {
        topic: "Seeing a specialist",
        europe: "UK: 11% of patients waited more than a year. France: 43% waited between two months and a year. Germany: 22% waited between two months and a year.[^specialist]",
        china: "International departments can usually arrange a specialist appointment within a few days."
      },
      {
        topic: "Germany",
        europe: "No official waiting-time statistics are published. By law, appointment service centres (Terminservicestellen) must offer a specialist appointment within four weeks.[^tss]",
        china: "—"
      }
    ],
    human: "Twenty-four weeks isn’t just a number. It’s twenty-four weeks of waking up with a painful knee, holding the banister on the stairs, and broken nights.",
    countryTitle: "Notes for patients from {{region}}",
    country: {
      uk: [
        { label: "Waiting", text: "The NHS figures above are for England. Scotland, Wales and Northern Ireland publish their own." },
        { label: "Flights", text: "Direct flights from London to Beijing or Shanghai take about 10–11 hours.[^flights]" },
        { label: "Insurance", text: "Some international departments bill insurers such as Bupa, Cigna, Allianz, Aetna and MSH directly. That doesn’t mean your policy covers your treatment — we help you get a written answer from your insurer before you travel." },
        { label: "Visa", text: "Rules for British passport holders are set by the Chinese Embassy and consulates in the UK. We check the current rules for your trip with you — see [the visa question](#faq-visa)." }
      ],
      eu: [
        { label: "Waiting", text: "Germany publishes no official waiting-time figures; the four-week rule applies to appointments arranged through the appointment service centres.[^tss] In France, 43% of patients waited between two months and a year to see a specialist.[^specialist] Median waits for a hip replacement reach 343 days in Poland and 667 days in Slovenia.[^oecd]" },
        { label: "Flights", text: "Direct flights take about 10 hours from Frankfurt to Beijing, and about 10 hours from Paris to Beijing.[^flights]" },
        { label: "Language", text: "This website is in English and Simplified Chinese. Languages our team can help you in: [TO BE FILLED]." },
        { label: "Insurance and visas", text: "Cover and visa rules differ from country to country. We help you get a written answer from your insurer, and check the current visa rules for your nationality, before you travel — see [the visa question](#faq-visa)." }
      ],
      usd: [
        { label: "Prices", text: "Amounts are shown in US dollars. Where a figure was published in another currency, it is converted at an indicative rate and rounded." },
        { label: "Waiting", text: "Median waits for a hip replacement range from 174 days in the UK to 667 days in Slovenia.[^oecd]" },
        { label: "Flights", text: "From Europe, direct flights to Beijing or Shanghai take about 10–11 hours.[^flights]" },
        { label: "Insurance and visas", text: "We help you get a written answer from your insurer, and check the current visa rules for your nationality, before you travel." }
      ]
    }
  },

  costs: {
    eyebrow: "Costs",
    title: "Costs: Europe and China side by side",
    intro: "These are prices that hospitals and clinics publish or typically quote. They show the size of the difference — not what you will pay. You get the hospital’s written quote before you travel.",
    colTreatment: "Treatment",
    colEurope: "Private care in Europe",
    colChina: "China — top-grade hospital",
    items: {
      implant: { name: "Single dental implant", note: "Implant, abutment and crown." },
      knee: { name: "Knee replacement", note: "One knee." },
      proton: {
        name: "Proton therapy",
        note: "Shanghai Proton and Heavy Ion Center’s published figures, unchanged since 2015.[^sphicfee]",
        chinaLabels: ["Fixed fee per course", "Average total bill"]
      },
      cart: { name: "CAR-T cell therapy", note: "China: price range of approved CAR-T products. Hospital stay, tests and other care are charged on top, and the hospital must first confirm you are eligible." },
      mri: { name: "MRI scan", note: "" },
      checkup: { name: "Full health check", note: "Including MRI, CT and blood tests." },
      allon4: { name: "Full-arch ‘All-on-4’ implants", note: "One jaw." }
    },
    countryNames: { UK: "UK", DE: "Germany", US: "US, for comparison" },
    ratesNote: "Converted at indicative exchange rates ({{ratesAsOf}}): £1 = US${{usdPerGbp}}, €1 = US${{usdPerEur}}, US$1 = ¥{{cnyPerUsd}}, and rounded. The figure as originally published is shown in small print. ¥ = Chinese yuan (RMB).",
    whyTitle: "Lower doesn’t mean worse",
    whyText: "It’s not about lower quality. Prices are lower mainly because public hospital prices in China are regulated by the state, and many medical supplies — implants included — are bought through national bulk purchasing (‘volume-based procurement’), with hospitals passing them on without a mark-up.",
    travelTitle: "Remember the whole picture",
    travelText: "Add flights, accommodation and time away from home. For some treatments the saving is large; for others it may be small once travel is included. Your written estimate shows everything, so you can compare properly.",
    moneyLink: { label: "How our pricing works", href: "#money" }
  },

  strengths: {
    eyebrow: "Experience",
    title: "Where Chinese hospitals have deep experience",
    intro: "One line each, with the evidence behind it. Where we can’t source a claim, we leave it out.",
    items: [
      { title: "Proton and carbon-ion therapy", text: "The Shanghai Proton and Heavy Ion Center has treated more than 9,300 patients since 2015, including 1,267 in 2025.[^sphic]" },
      { title: "CAR-T cell therapy", text: "Of 1,908 CAR-T clinical trials registered worldwide between 2010 and 2025, 1,006 — 52.7% — were in China.[^cart]" },
      { title: "Nasopharyngeal cancer", text: "Common in southern China and rare in Europe, so Chinese head-and-neck cancer teams see it far more often. It is one of the main cancers treated at the Shanghai Proton and Heavy Ion Center." },
      { title: "Oesophageal cancer", text: "Around half of the world’s cases occur in China, so Chinese chest surgeons operate on it far more often than most European teams.[^oeso]" },
      { title: "Lung cancer", text: "China diagnoses more new lung cancers each year than any other country, and keyhole (thoracoscopic) surgery is routine at its major chest-surgery centres.[^lung]" },
      { title: "Cataract surgery", text: "Since national bulk purchasing began, prices of artificial lenses have fallen by more than half, and cataract surgery at public hospitals often costs a few thousand yuan (indicative).[^cataract]" },
      { title: "Very high patient numbers", text: "Qilu Hospital in Jinan alone reports more than 4 million outpatient visits and over 120,000 operations a year.[^qilu]" },
      { title: "Traditional Chinese medicine", text: "Since 2019, the World Health Organization’s disease classification (ICD-11) has included a chapter on traditional medicine conditions — for recording and statistics, not as an endorsement of any treatment.[^icd]" }
    ],
    moreTitle: "More reasons patients mention",
    more: [
      {
        icon: "flask", title: "Boao Lecheng, Hainan: one more option to ask about",
        text: "Under special national rules, some medicines and medical devices already approved in other countries — but not yet in China — can be used legally in the Boao Lecheng International Medical Tourism Pilot Zone. A few of them may not be available in Europe yet either. For some cancer patients, that is one more option to ask about. Whether a particular medicine is available there, and whether it is right for you, is decided case by case by the treating doctors under the zone’s rules."
      },
      {
        icon: "leaf", title: "Traditional Chinese medicine: what it is — and what it isn’t",
        isLabel: "What it is",
        is: "A long-established system of care that includes herbal medicine, acupuncture, massage (tuina) and gentle exercise such as tai chi. In major Chinese hospitals it is practised by licensed doctors, often alongside conventional medicine. Some patients use it for long-term pain, for recovery after cancer treatment, or for rehabilitation after surgery.",
        isntLabel: "What it isn’t",
        isnt: "It is not a replacement for conventional treatment, and it is not a cure for cancer. The evidence varies from one treatment to another. Herbal medicines can interact with other drugs, so always tell every doctor what you take."
      },
      { icon: "cpu", title: "Up-to-date equipment", text: "Many of China’s top-grade hospitals use the same generation of equipment found in leading European and American hospitals: proton and carbon-ion therapy systems, da Vinci surgical robots and AI-assisted imaging." },
      { icon: "clock", title: "Things move quickly", text: "Tests, consultations and surgery tend to follow each other quickly, without repeated trips. During a hospital stay, most tests are done on site." },
      { icon: "plane", title: "The journey itself", text: "Direct flights take about 10–11 hours from London to Beijing or Shanghai, and about 10 hours from Frankfurt or Paris to Beijing.[^flights] High-speed trains make transfers between cities easy. And if your health allows, there may be time to see a little of China while you recover — for many older patients, part of the trip becomes a gentle holiday." },
      { icon: "clipboard", title: "A health check — and a few days of travel", text: "Some people come for a full health check: a day or two of tests, results explained in English, and — if all is well — a few days of travel before going home." }
    ]
  },

  hospitals: {
    eyebrow: "Hospitals",
    // Six cities (client decision, 3 December 2026: Guangzhou, Shenzhen and Chengdu opened, so all seven hospitals are
    // hospitals we can help you contact). Every fact about a hospital needs a source in data.js; no “world-class” or
    // “best”, and no “first” or “only” unless an authoritative source says so. “Also in this city” hospitals have no
    // status: never call them hospitals we can help you contact, and (client, December 2026) no “public information
    // only” or “we can’t help yet” notes.
    title: "Six cities, seven hospitals we can help you reach",
    intro: "Each of these hospitals has an international department or service for patients from abroad. We can help you contact them and coordinate your case. We call them ‘hospitals we can help you contact’, not ‘partner hospitals’ — we keep that term for hospitals with a signed written agreement, shown here with its date.",
    noContacts: "You won’t find hospital phone numbers or addresses here, on purpose: you contact us and we coordinate with the hospital, so you never have to deal with out-of-date numbers or a language barrier. Each hospital’s official source is listed so you can check it yourself.",
    statuses: {
      public: "Public information",
      contact: "Hospital we can help you contact",
      partner: "Formal partner — written agreement",
      planned: "Planned city"
    },
    chooser: {
      title: "Which city fits you?",
      question: "What matters most to you right now?",
      // match: the cities an answer points to, when there is more than one (city ids, separated by spaces)
      options: [
        { value: "beijing", match: "beijing chengdu", label: "I don’t have a clear diagnosis, or I want a second opinion on something complex or rare" },
        { value: "shanghai", label: "I’m looking into cancer treatment such as proton therapy or CAR-T" },
        { value: "south", match: "shenzhen guangzhou", label: "I’d prefer southern China, near Hong Kong, or care organised the Hong Kong way" },
        { value: "jinan", label: "My diagnosis is clear and I need to keep costs down" },
        { value: "unsure", label: "I’m not sure" }
      ],
      results: {
        beijing: "**Beijing** may suit you best: Peking Union Medical College Hospital focuses on complex and rare conditions and second opinions. **Chengdu** is another option: West China Hospital is in the top tier of China’s Fudan hospital rankings.",
        shanghai: "**Shanghai** may suit you best: the Shanghai Proton and Heavy Ion Center and Ruijin Hospital (CAR-T) are both there.",
        south: "**Shenzhen** or **Guangzhou** may suit you. The University of Hong Kong–Shenzhen Hospital works with package prices, booked appointments and care by a team of doctors. In Guangzhou, The First Affiliated Hospital of Sun Yat-sen University is in Guangdong’s pilot for international patients.",
        jinan: "**Jinan** may suit you best: the same top-grade hospital level, generally at lower cost and with fewer crowds.",
        unsure: "That’s exactly what the [free assessment](#contact) is for. Tell us a little, and we’ll suggest a city — with our reasons."
      },
      note: "Only a starting point. The hospital’s doctors decide whether they can help you."
    },
    // The city tiles are tabs: choosing one shows that city’s hospitals below. The client’s order, as in the form.
    citiesLabel: "Cities and their hospitals",
    citiesHint: "Choose a city to see its hospitals.",
    cities: [
      { id: "beijing", name: "Beijing", focus: "Complex and rare conditions, unclear diagnoses, second opinions.", hospitals: "Peking Union Medical College Hospital" },
      { id: "shanghai", name: "Shanghai", focus: "Advanced cancer treatment — proton and carbon-ion therapy, CAR-T — and large general hospitals.", hospitals: "Shanghai Proton and Heavy Ion Center · Ruijin Hospital" },
      { id: "guangzhou", name: "Guangzhou", focus: "Large general and specialist hospitals, and Guangdong’s pilot for international patients.", hospitals: "The First Affiliated Hospital, Sun Yat-sen University" },
      { id: "shenzhen", name: "Shenzhen", focus: "Next to Hong Kong, with a hospital run on the University of Hong Kong’s model.", hospitals: "The University of Hong Kong–Shenzhen Hospital" },
      { id: "chengdu", name: "Chengdu", focus: "A very large general hospital, and specialist hospitals for dental care and for women and children.", hospitals: "West China Hospital, Sichuan University" },
      { id: "jinan", name: "Jinan", focus: "Value: the same top grade of hospital (Grade 3A), generally at lower cost and with fewer crowds than Beijing or Shanghai.", hospitals: "Qilu Hospital of Shandong University" }
    ],
    // What the designations on the cards mean: plain descriptions of national designations, not claims about a hospital
    terms: {
      title: "What the designations on these cards mean",
      list: [
        { term: "Grade 3A", text: "The top grade in China’s national hospital grading system." },
        { term: "National Key Clinical Specialty", text: "A hospital department selected by China’s national health authorities, after assessment, for its clinical strength." },
        { term: "National Key Discipline", text: "A field of medicine at a university, recognised by China’s Ministry of Education." },
        { term: "National or regional medical centre", text: "A hospital chosen by China’s national health authorities to lead care in a field — for the whole country, or for a region." }
      ],
      note: "These are official designations, not rankings. Where we mention a ranking, we name it and give its source."
    },
    labels: {
      known: "Background",
      international: "International patients",
      languages: "Languages",
      strengths: "Strengths",
      bestFor: "Often suits",
      fees: "Fees",
      process: "How assessment works",
      honest: "Worth knowing",
      alsoInCity: "Also in this city",
      alsoNote: "If one of these suits you better, tell us — we’ll tell you what we can arrange.",
      source: "Official source"
    },
    // strengths: shown on the card, first. alsoInCity: other hospitals in the same city, each with a source.
    list: [
      {
        id: "pumch", city: "beijing", cityName: "Beijing", status: "contact",
        name: "Peking Union Medical College Hospital (PUMCH)", localName: "北京协和医院",
        strengths: [
          "Hard-to-diagnose and rare diseases, endocrinology, rheumatology and immunology, complex surgery, and multidisciplinary cancer consultations.",
          "29 National Key Clinical Specialties.[^pumch]",
          "Named by China’s National Health Commission as one of the national centres guiding the diagnosis and treatment of complex and severe conditions.[^pumch]"
        ],
        known: [
          "Founded in 1921 with support from the Rockefeller Foundation.",
          "Ranked first overall in China’s Fudan University hospital rankings for more than 14 consecutive years, with more than 20 specialties in the national top ten.[^fudan]"
        ],
        bestFor: "Patients without a clear diagnosis, those wanting a second opinion, and people with complex conditions.",
        international: "International Medical Services at the Dongdan campus: separate registration and consultation rooms, and reports in English. Direct billing with international insurers including Cigna, Bupa, MSH, Allianz and Aetna — which doesn’t mean your policy covers your treatment.",
        languages: "English-speaking coordinators in the international department.",
        process: "Your records are reviewed first. Surgery is only decided after you have been seen in person.",
        honest: [
          "International department fees are roughly 1.5–2 times the standard outpatient fee.",
          "PUMCH is a referral hospital for difficult cases. For a straightforward condition, another hospital will usually serve you better, and sooner."
        ],
        source: { label: "www.pumch.cn", url: "https://www.pumch.cn/" }
      },
      {
        id: "sphic", city: "shanghai", cityName: "Shanghai", status: "contact",
        name: "Shanghai Proton and Heavy Ion Center (SPHIC)", localName: "上海市质子重离子医院",
        strengths: [
          "More than 50 types of tumour, with a main focus on nasopharyngeal cancer, brain and skull-base tumours, and lung, prostate, breast, pancreatic and liver cancers."
        ],
        known: [
          "Opened in May 2015 — China’s first hospital to offer both proton and carbon-ion (heavy ion) therapy. Affiliated with Fudan University Shanghai Cancer Center.",
          "By May 2026 it had treated more than 9,300 patients — 1,267 in 2025 alone — including more than 100 from abroad: the US, UK, France, South Korea, Singapore and Romania among them, as well as Hong Kong, Macao and Taiwan.[^sphic]"
        ],
        bestFor: "Patients with certain solid tumours who want to know whether proton or carbon-ion therapy is an option.",
        languages: "Staff can help in several languages, including English, German and Japanese.",
        fees: "Published fixed fee: {{money:278000:CNY}} per course. Average total bill: about {{money:330000:CNY}}. Unchanged since 2015.[^sphicfee] Indicative guide only; final fee subject to hospital written quote.",
        process: "A remote eligibility review of your records and scans comes first. You only travel if the centre agrees to see you.",
        honest: [
          "The centre usually can’t accept patients whose cancer has spread to several parts of the body, patients with blood cancers, or anyone who has had radiotherapy in the past six months. The hospital makes the final decision.",
          "The hospital publishes its own outcome reports. Survival depends heavily on the type and stage of cancer, so we don’t quote headline figures here. Ask us for the original report — and ask the doctors what applies to you."
        ],
        source: { label: "Shanghai Municipal Government — hospital listing (English)", url: "https://english.shanghai.gov.cn/en-Hospitals/20241012/5bcd1afd5752428da050337895efafeb.html" }
      },
      {
        id: "ruijin", city: "shanghai", cityName: "Shanghai", status: "contact",
        name: "Ruijin Hospital", localName: "上海交通大学医学院附属瑞金医院",
        strengths: [
          "CAR-T cell therapy for relapsed or refractory B-cell lymphoma, multiple myeloma and acute lymphoblastic leukaemia.",
          "Its haematology department is among the most highly ranked in China, and its endocrinology and metabolism departments are also highly ranked nationally."
        ],
        known: [
          "Founded in 1907. A Grade 3A hospital ranked among China’s top five.[^fudan] Accredited by JCI and by DNV (DIAS, 2025).[^ruijin]"
        ],
        bestFor: "Patients with relapsed or hard-to-treat blood cancers asking about CAR-T, and people needing a large general hospital in Shanghai.",
        international: "International Medical Services, Monday to Saturday, 8:00–17:00. Direct billing with more than 20 Chinese and international insurers — which doesn’t guarantee that your policy covers your treatment.[^ruijin]",
        fees: "Approved CAR-T products in China cost about {{money:1000000-1300000:CNY}}; comparable products in the US cost US$400,000–500,000 or more. Hospital stay, tests and other care are extra. Indicative guide only; final fee subject to hospital written quote.",
        process: "Eligibility is assessed remotely first, and you only travel if the team agrees to see you. In Shanghai, expect about 4–6 weeks from cell collection to monitoring.",
        honest: [
          "CAR-T is only used for specific blood cancers in specific situations. The remote assessment tells you whether you are eligible before you spend money on travel."
        ],
        source: { label: "www.rjh.com.cn", url: "https://www.rjh.com.cn/" }
      },
      {
        id: "fahsysu", city: "guangzhou", cityName: "Guangzhou", status: "contact",
        name: "The First Affiliated Hospital, Sun Yat-sen University", localName: "中山大学附属第一医院",
        strengths: [
          "30 National Key Clinical Specialties and 5 National Key Disciplines, under one roof.[^fahsysu]",
          "One of the first eight hospitals selected, with national guidance, to develop into a national medical centre.[^fahsysu]",
          "One of the first 25 hospitals in Guangdong’s international medical services pilot (2026–2027).[^gdpilot]"
        ],
        known: [
          "Founded in 1910. A Grade 3A general hospital.[^fahsysu]",
          "In the top tier (A++++) of China’s Fudan University hospital rankings published in November 2024. The tier holds 20 hospitals, which are not ranked against each other.[^fudan2023]"
        ],
        bestFor: "Patients who want a large general hospital in southern China, including those paying for themselves or with international health insurance.",
        international: "In March 2026 it was named one of the first 25 hospitals in Guangdong’s international medical services pilot (2026–2027). The pilot serves people from outside mainland China — foreign nationals among them — who pay for themselves or have international commercial health insurance.[^gdpilot]",
        honest: [
          "The international pilot is new (2026–2027). Before you travel, we confirm in writing what it means for your case: booking, payment and language support."
        ],
        alsoInCity: [
          {
            name: "Sun Yat-sen University Cancer Center", localName: "中山大学肿瘤防治中心", focus: "Cancer",
            text: "Founded in 1964. Its National Key Clinical Specialties include oncology, thoracic surgery, radiation therapy and general surgery, and it has a department dedicated to nasopharyngeal cancer.[^sysucc]"
          },
          {
            name: "Zhongshan Ophthalmic Center, Sun Yat-sen University", localName: "中山大学中山眼科中心", focus: "Eyes",
            text: "A specialist eye hospital administered by China’s National Health Commission. Its ophthalmology is a National Key Discipline, and it hosts a national key laboratory for eye diseases.[^zoc]"
          },
          {
            name: "Guangdong Provincial People’s Hospital", localName: "广东省人民医院", focus: "Heart, brain and chest",
            text: "Founded in 1946; home to the Guangdong Cardiovascular Institute. Selected in 2019 to build a national regional medical centre for cardiovascular disease; 18 National Key Clinical Specialties.[^gdph]"
          }
        ],
        source: { label: "www.gzsums.net", url: "http://www.gzsums.net/" }
      },
      {
        id: "hkuszh", city: "shenzhen", cityName: "Shenzhen", status: "contact",
        name: "The University of Hong Kong–Shenzhen Hospital", localName: "香港大学深圳医院",
        strengths: [
          "Four centres of excellence: cardiovascular medicine, cancer, orthopaedics, and reproductive medicine and prenatal diagnosis.[^hkuszh]",
          "A nationally accredited chest pain centre and a national advanced stroke centre.[^hkuszh]",
          "Ways of working brought from Hong Kong: package prices for general practice, hospital stays and some conditions; appointments for every visit; and care by a team of doctors.[^hkuszh]"
        ],
        known: [
          "Opened in July 2012. A public hospital fully funded by the Shenzhen government and run on the University of Hong Kong’s management model; 2,000 beds.[^hkuszh]",
          "Accredited hospital-wide by the Australian Council on Healthcare Standards (ACHS) in September 2015, and a national Grade 3A general hospital since November 2017.[^hkuszh]"
        ],
        bestFor: "Patients who want care organised the Hong Kong way — package prices, booked appointments and a team of doctors — in a city next to Hong Kong.",
        international: "An International Medical Center offering medical care and health checks to international standards, according to the Shenzhen government and the University of Hong Kong.[^hkuszh]",
        honest: [
          "It isn’t among the 100 hospitals in China’s Fudan rankings published in November 2024.[^fudan2023] For a rare or very complex condition, we may suggest a hospital in another city."
        ],
        alsoInCity: [
          {
            name: "Shenzhen People’s Hospital", localName: "深圳市人民医院", focus: "General hospital",
            text: "Founded in 1946. Its four National Key Clinical Specialties are respiratory and critical care medicine, general surgery, intensive care medicine and geriatric medicine.[^szph] The only Shenzhen hospital among the 100 in the Fudan rankings published in November 2024.[^fudan2023]"
          },
          {
            name: "Peking University Shenzhen Hospital", localName: "北京大学深圳医院", focus: "General hospital",
            text: "Opened in 1999; a Grade 3A general hospital. Its orthopaedics department is a National Key Clinical Specialty, and it is building a national advanced centre for cognitive disorders.[^pkush]"
          }
        ],
        source: { label: "Shenzhen Municipal Government — hospital profile (Chinese)", url: "https://www.sz.gov.cn/hospital/ssyy/gdszyy/content/post_9383973.html" }
      },
      {
        id: "wch", city: "chengdu", cityName: "Chengdu", status: "contact",
        name: "West China Hospital, Sichuan University", localName: "四川大学华西医院",
        strengths: [
          "43 National Key Clinical Specialties.[^wch]",
          "Areas the hospital lists include lung cancer surgery, cardiac intervention, minimally invasive gastrointestinal surgery, and severe pancreatitis treated with combined Chinese and Western medicine.[^wch]"
        ],
        known: [
          "Founded in 1892. 4,900 beds; in 2025, 7.64 million outpatient and emergency visits and 220,000 operations.[^wch]",
          "Second overall in China’s Fudan University hospital rankings published in November 2023.[^fudan2022] The next edition, published in November 2024, switched to tiers and placed it among the 20 hospitals in the top tier (A++++).[^fudan2023]"
        ],
        bestFor: "Patients with complex or serious conditions who want a very large general hospital.",
        international: "An International Medical Center inside the hospital (also called the International Hospital of Sichuan Province): a daily outpatient clinic for most health problems and check-ups, whose nurses book specialist consultations when needed. The hospital has English web pages for booking and finding a doctor.[^wch]",
        honest: [
          "Expect a very busy hospital and some queues. We book ahead, and an interpreter is with you at every appointment."
        ],
        alsoInCity: [
          {
            name: "West China Hospital of Stomatology, Sichuan University", localName: "四川大学华西口腔医院", focus: "Dental and oral care",
            text: "Its origins go back to a dental clinic opened in Chengdu in 1907. A national medical centre for stomatology (dentistry and oral medicine) and a national clinical research centre for oral diseases, with 8 National Key Clinical Specialties.[^hxkq]"
          },
          {
            name: "West China Second University Hospital, Sichuan University", localName: "四川大学华西第二医院", focus: "Women and children",
            text: "Its origins go back to a women’s hospital founded in 1896. A national regional medical centre for children; obstetrics and gynaecology and paediatrics are both National Key Disciplines.[^wch2]"
          }
        ],
        source: { label: "wchscu.cn (English)", url: "https://wchscu.cn/about_us.html" }
      },
      {
        id: "qilu", city: "jinan", cityName: "Jinan", status: "contact",
        name: "Qilu Hospital of Shandong University", localName: "山东大学齐鲁医院",
        strengths: [
          "Haematology, emergency medicine, rehabilitation medicine, obstetrics and gynaecology, neurosurgery, cardiology and gastroenterology."
        ],
        known: [
          "Founded in 1890; administered by China’s National Health Commission.",
          "More than 5,000 beds. Each year: over 4 million outpatient visits, more than 200,000 inpatient stays and over 120,000 operations.[^qilu] In the top 20 of China’s Fudan hospital rankings.[^fudan]"
        ],
        bestFor: "Patients with a clear diagnosis who want top-grade care at a lower cost, away from the biggest crowds.",
        international: "International Medical Department, opened in November 2019: more than 20 specialties, multidisciplinary consultations, premium health checks, VIP wards and medical records in English.",
        languages: "English is mainly available through the international department and VIP services. In the hospital’s regular departments you’ll need an interpreter — which is exactly what we provide.",
        alsoInCity: [
          {
            name: "Shandong Provincial Hospital", localName: "山东省立医院", focus: "General hospital",
            text: "Its origins go back to 1897. Among its 20 National Key Clinical Specialties are cardiology, cardiovascular surgery, neurosurgery, gynaecology, obstetrics and endocrinology.[^sph]"
          }
        ],
        source: { label: "www.qiluhospital.com", url: "https://www.qiluhospital.com/" }
      }
    ]
  },

  treatments: {
    eyebrow: "Treatments",
    title: "Treatments patients most often ask us about",
    intro: "Who each one tends to suit, and roughly how long you’d be away. Your own timetable comes in your written plan.",
    labels: { suits: "Often suits", stay: "Time away", where: "Where" },
    list: [
      {
        icon: "smile", title: "Dental: implants and full-mouth treatment",
        suits: "People quoted high private prices at home, or who need several implants.",
        stay: "About 5 days for the first visit, then a second trip 3–6 months later to fit the final crowns.",
        where: "Top-grade hospitals in all six cities — we suggest options after your assessment. In Chengdu, West China Hospital of Stomatology is a national medical centre for dentistry and oral medicine.[^hxkq]"
      },
      {
        icon: "activity", title: "Orthopaedics: hip and knee replacement",
        suits: "People in pain now and facing a long wait at home.",
        stay: "About 14 days for a knee replacement, until your surgeon confirms you’re fit to fly.",
        where: "Top-grade hospitals in all six cities — we suggest options after your assessment. In Shenzhen, orthopaedics is one of The University of Hong Kong–Shenzhen Hospital’s four centres of excellence.[^hkuszh]"
      },
      {
        icon: "eye", title: "Eyes: cataract and vision correction",
        suits: "People facing a long wait or high private costs for cataract surgery, and adults considering vision correction.",
        stay: "Often a short stay. Your surgeon advises when it’s safe to fly, and your plan sets out the days.",
        where: "Top-grade hospitals in all six cities — we suggest options after your assessment. In Guangzhou, Zhongshan Ophthalmic Center is a specialist eye hospital.[^zoc]"
      },
      {
        icon: "target", title: "Cancer care: proton therapy, CAR-T and second opinions",
        suits: "People looking for a second opinion or another option — including those told at home that nothing more can be done. A review can’t promise there is one, but it can give you an answer.",
        stay: "Second-opinion visit 5–7 days. CAR-T about 4–6 weeks in Shanghai. A course of proton therapy usually runs over several weeks; the hospital confirms the schedule.",
        where: "Shanghai: Shanghai Proton and Heavy Ion Center; Ruijin Hospital (CAR-T). Beijing: Peking Union Medical College Hospital (multidisciplinary review). Guangzhou: Sun Yat-sen University Cancer Center, a specialist cancer hospital.[^sysucc]"
      },
      {
        icon: "heart", title: "Heart and circulation",
        suits: "People who need a heart condition investigated or treated and don’t want to wait.",
        stay: "Depends on the tests or procedure — set out in your plan.",
        where: "Guangzhou: Guangdong Provincial People’s Hospital (selected in 2019 to build a national regional medical centre for cardiovascular disease).[^gdph] Shenzhen: The University of Hong Kong–Shenzhen Hospital (cardiovascular centre of excellence).[^hkuszh] Jinan: Qilu Hospital (cardiology); Shandong Provincial Hospital (cardiology and cardiovascular surgery).[^sph]"
      },
      {
        icon: "clipboard", title: "Full health check",
        suits: "People who want a thorough check-up, with the results explained in English within days.",
        stay: "3–5 days.",
        where: "Jinan: Qilu Hospital (premium health checks in its international department). Shenzhen and Chengdu: the international medical centres at The University of Hong Kong–Shenzhen Hospital and West China Hospital.[^hkuszh][^wch] Other cities on request."
      },
      {
        icon: "leaf", title: "Traditional Chinese medicine and rehabilitation",
        suits: "People with long-term pain, recovering after cancer treatment, or rehabilitating after surgery — alongside conventional care, not instead of it.",
        stay: "Depends on the programme — set out in your plan.",
        where: "Jinan: Qilu Hospital (rehabilitation medicine). Traditional Chinese medicine departments and hospitals in all six cities on request."
      }
    ]
  },

  expect: {
    eyebrow: "What to expect",
    title: "What a Chinese hospital feels like",
    intro: "Most people arrive with no picture at all of what to expect. Here is an honest one.",
    blocks: [
      {
        icon: "building", title: "Modern — and busy",
        text: "The international departments of China’s top-grade hospitals are modern and well equipped, often with the same generation of technology you’d find in leading hospitals in Europe or the US. They are also busy: Qilu Hospital alone reports more than 4 million outpatient visits a year.[^qilu] Specialists see a very large number of patients, which is part of why their experience runs deep."
      },
      {
        icon: "clock", title: "A brisk pace",
        text: "Tests, consultations and procedures are booked close together, so a lot gets done in a day. That’s efficient — and it can be tiring. We build rest into your plan, and we slow things down if you need us to."
      },
      {
        icon: "chat", title: "Your questions, asked — and answered",
        text: "Before an important appointment, your coordinator helps you write down what you want to know. In the room, your interpreter makes sure every question is put to the doctor, and interprets the answers exactly — nothing added, nothing softened. Questions European patients often want answered:",
        questions: [
          "What side effects should I expect?",
          "How will this affect my daily life?",
          "When can I drive again?",
          "When can I lift my grandchildren?",
          "When can I go back to work?",
          "When is it safe to fly home?"
        ],
        after: "If an answer isn’t clear, they ask the doctor to explain again. Interpreters never give medical advice of their own. [How we interpret](rights.html#interpreting)"
      },
      {
        icon: "check", title: "The everyday things, sorted before you fly",
        list: [
          "**Paying:** most payments in China are made by phone. Before you leave, we help you link your own bank card to Alipay or WeChat Pay, and we check it works with you when you arrive.",
          "**Sleeping:** Chinese beds are often firm. Tell us, and we’ll ask for a softer mattress or a topper.",
          "**Eating:** plain Western food after surgery, nothing spicy, decent coffee — or vegetarian, halal or allergy needs. We check what the hotel and hospital can really provide. {{ready:faithAndDiet}}",
          "**Getting around:** an accessible room, step-free routes at the hospital, wheelchair help at airports (booked with your airline) and accessible transport. {{ready:accessibleTransport}}"
        ],
        after: "It all goes on your pre-departure checklist. For each item you get a written answer — arranged, we’ll try, or not possible — before you fly, not after you land. [Food, faith and privacy](rights.html#preferences)"
      },
      {
        icon: "shield", title: "You stay in charge",
        text: "You can stop at any point — even after you’ve met the surgeon in China. If something doesn’t feel right, you can decide not to go ahead. Anything you’ve already paid is handled under the refund rules in your contract, and nobody will try to change your mind."
      }
    ],
    photo: "Photo to come: a coordinator walking beside a patient in a hospital’s international department. A real team member, with the patient’s consent — never a stock image.",
    // When the real photo exists (with written consent from everyone in it and the hospital's permission):
    photoSrc: "",      // e.g. "assets/img/coordinator-with-patient.jpg"
    photoAlt: "",      // describe the scene, e.g. "A coordinator walking beside a patient in a hospital corridor"
    photoCaption: ""
  },

  journey: {
    eyebrow: "A real journey",
    title: "What the journey can look like",
    intro: "Two example timetables, so you can picture it. Yours is written for you, day by day, before you travel.",
    tabsLabel: "Example journeys",
    tabs: [
      {
        id: "knee", label: "Knee replacement · 14 days",
        days: [
          { when: "Day 1", title: "Arrive", mood: "Rest", text: "A driver meets you at the airport and takes you to a hotel close to the hospital — an accessible room, and a softer mattress if you asked for one. In the evening your coordinator comes by, goes through your records and medicines with you, then leaves you to sleep off the flight." },
          { when: "Day 2", title: "Meet your surgeon", mood: "Long day", text: "At the international department: blood tests, scans and a heart trace (ECG). Your surgeon explains the operation and its risks, sentence by sentence through your interpreter — who also asks your questions: when can I climb stairs, drive, fly home? Nothing goes ahead until you’re ready. If you have doubts, you can stop here." },
          { when: "Days 3–4", title: "Surgery", mood: "In hospital", text: "The operation, then close monitoring on the ward. Your coordinator is there every day, and your family gets updates if you’ve agreed to them. {{ready:familyUpdates}}" },
          { when: "Days 5–10", title: "Getting moving again", mood: "Steady progress", text: "Physiotherapy begins. Ward rounds with your interpreter beside you. Once you’re stable, you move back to the hotel to recover, and someone visits every day. Meals the way you like them." },
          { when: "Days 11–13", title: "Check-up", mood: "Family can join", text: "A follow-up check, and the doctor confirms you’re fit to fly. If you feel up to it, a short outing nearby with your family — a park, a tea house, a slow lunch." },
          { when: "Day 14", title: "Home", mood: "Going home", text: "A car to the airport, with your discharge pack in your bag: English summary, Implant Passport {{ready:implantPassport}} and medicines list. Two weeks later, a follow-up call {{ready:postReturnCalls}}; your check-up reports are translated and sent to you. {{ready:writtenTranslation}}" }
        ]
      },
      {
        id: "checkup", label: "Full health check · 4 days",
        days: [
          { when: "Day 1", title: "Arrive and rest", mood: "Rest", text: "Airport pick-up, the hotel, and a quick hello from your coordinator. An early night: some tests need you to fast the next morning." },
          { when: "Day 2", title: "A full day of tests", mood: "Busy day", text: "MRI, CT, blood tests, ultrasound, eye and dental checks and more. Someone walks you from department to department, so you never have to find your own way. A proper lunch once the fasting tests are done." },
          { when: "Day 3", title: "Your results", mood: "Easy afternoon", text: "A doctor goes through each result with you, with your interpreter at your side, and you receive an English report. The afternoon is yours — a walk, or a nap." },
          { when: "Day 4", title: "Home", mood: "Going home", text: "Back to the airport. The full report follows by email. If anything needs looking into, we explain your options — at home or in China." }
        ]
      }
    ],
    stopNote: "At every stage — even in the consulting room — you can say ‘stop’.",
    extraNote: "Would you like to stay on for a few days and see the city? We can arrange that too."
  },

  // Ten steps. Each says what you do (you), what we do (we), what the hospital or others are responsible for
  // (others) and what you’ll have (get). Promises that depend on a readiness switch carry {{ready:…}}.
  steps: {
    eyebrow: "How it works",
    title: "How it works: ten steps, and who does what",
    intro: "From your first message until after you’re home. Each step shows what you do, what we do, what the hospital or others are responsible for, and what you’ll have in your hands. You can stop after any of them.",
    roles: { you: "You", we: "Us", others: "Hospital or others" },
    list: [
      { title: "Tell us what’s going on", you: "Send a short message about your situation and any worries. No medical records at this stage.", we: "Reply within {{responseTime}} and give you a named coordinator.", get: "A coordinator you know by name, and an honest first view of whether China is worth considering." },
      { title: "Gathering your medical records", you: "With your written consent, share the records, test results, scans and list of medicines you already have.", we: "Tell you what the hospital needs, organise it and check nothing is missing.", get: "A clear list of your records: what’s missing, and why it’s needed." },
      { title: "A first look, and which hospitals to consider", you: "Decide which hospital your records go to.", we: "Based on your situation and each hospital’s published strengths, tell you which cities and hospitals may suit you and why, with our sources. This is not medical advice.", get: "One or two options worth considering, with the reasons for each." },
      { title: "A remote review by the hospital’s specialists", we: "With your written consent, send your records securely, follow up and interpret the correspondence.", others: "The hospital’s specialists review your records, give their view and decide whether they can see you. This usually takes 5–10 working days; if the hospital charges for the review, you know the fee in advance.", get: "The specialists’ view, in English. A remote review isn’t an admission, and it’s no promise of results." },
      { title: "Written confirmation and a written quote — then you decide", you: "Read it in your own time, compare, and decide whether to go ahead.", we: "Turn it into an itemised budget with a worst-case column (what’s included, what isn’t, how long it’s valid), with our contract.", others: "The hospital confirms in writing that it will see you, with a written estimate of the medical fees.", get: "The hospital’s written confirmation, an itemised budget and our contract. No pressure — and a service fee you’ve already paid never obliges you to go ahead with treatment." },
      { title: "Appointments, visa, flights and hotel", you: "Apply for your visa, and book flights and travel insurance (or ask us to book flights for you, at cost).", we: "Book your appointment dates, prepare a visa checklist checked person by person, book a hotel near the hospital and arrange your airport pick-up.", others: "The hospital issues an invitation letter; the embassy decides on visas — nobody can guarantee one.", get: "A pre-departure checklist: payments, phone, apps, medicines and packing." },
      { title: "Arriving in China", you: "Rest.", we: "A driver meets you at the airport and your coordinator greets you in person, helps you check in, and goes through your documents, medicines and mobile payments with you.", get: "From the first day, someone who knows the city is beside you." },
      { title: "Appointments, with an interpreter beside you", you: "Make medical decisions with your doctors — including saying no.", we: "An interpreter at every appointment; before important ones, we help you write down your questions.", others: "The hospital carries out tests, makes the diagnosis and proposes treatment.", get: "Every question asked, and every answer understood." },
      { title: "During treatment", we: "An interpreter at your bedside, daily visits and help with food and daily needs; updates for your family (with your consent) {{ready:familyUpdates}}; and a named emergency contact. {{ready:emergencyContact}}", others: "The hospital provides treatment and nursing care; in a medical emergency, its emergency team acts first.", get: "You can focus on getting better." },
      { title: "Home — and the handover", you: "Give the records to your doctor at home, who takes charge of your ongoing care.", we: "Put together your discharge pack, make follow-up calls {{ready:postReturnCalls}}, provide translated reports {{ready:writtenTranslation}} and help book your next appointment.", others: "The hospital issues your discharge summary and medical records.", get: "A complete record your doctor at home can read." }
    ]
  },

  family: {
    eyebrow: "For your family",
    title: "For your family",
    intro: "Often it’s a son or daughter reading this for a parent. Here is what we do for the people waiting at home.",
    items: [
      { icon: "send", title: "Updates you can count on", text: "The patient decides, in writing, who we update and what we may share: practical news only, general progress, or full medical details. They can change it at any time. How often: {{familyUpdates}}. {{ready:familyUpdates}}" },
      { icon: "user", title: "Medical decisions stay with the patient", text: "Doctors explain important decisions to the patient, who has the final say. Paying for the trip doesn’t give anyone a right to medical information, and when family members disagree, we don’t take sides. [How it works for families](share.html#family)" },
      { icon: "home", title: "Travelling together", text: "Visa checklists, a hotel near the hospital and local transport — arranged for family members too." },
      { icon: "video", title: "Seeing each other every day", text: "We set up WeChat video calls before the trip, so daily calls home are easy." },
      { icon: "phone", title: "If something urgent happens", text: "A named emergency contact during the hospital stay {{ready:emergencyContact}}, a clear escalation route, and stated contact hours: {{inChinaHours}}. We tell you exactly when we can be reached — we won’t claim to be available around the clock unless we genuinely are." }
    ]
  },

  contingency: {
    eyebrow: "If things go wrong",
    title: "What if something goes wrong?",
    intro: "No one likes to think about it. But you should know the plan before you need it.",
    items: [
      { title: "You become unwell, or there’s a medical emergency", text: "The hospital’s emergency team and local emergency services come first — in China, the ambulance number is **120**. Your coordinator then helps with communication, translation and keeping your family informed. Our team never stands in for emergency medical care. [Our four-level emergency plan](rights.html#emergencies)" },
      { title: "Treatment is delayed, or you can’t fly as planned", text: "We get the hospital’s medical opinion, extend your hotel, help you ask about extending your visa, and tell you about any extra costs in writing before they arise." },
      { title: "The hospital can’t accept you, or the treatment isn’t suitable", text: "We explain which costs have already been incurred, how the refund rules apply, and what your options are — including continuing your care at home." },
      { title: "Complications, a transfer, or continuing treatment at home", text: "The hospital decides the medical plan. We coordinate communication, translate documents and prepare your records for your doctors at home." },
      { title: "Our service lets you down", text: "A late interpreter, a missed pick-up, the wrong room: tell your coordinator or our complaints lead. We put it right or arrange an alternative straight away, and repay costs our mistakes caused. [How complaints work](complaints.html)" },
      { title: "Before you go", text: "We translate the risks your doctor explains, word for word, without softening them — every operation carries some risk. We can’t advise on insurance, but we give you the questions to ask your insurer: does the policy cover planned treatment abroad, its complications, and medical repatriation?" }
    ]
  },

  packages: {
    eyebrow: "Levels of support",
    title: "Three levels of support",
    intro: "Medical fees are never included: you pay those directly to the hospital. Our own fees are fixed in writing before you commit.",
    priceLabel: "Our service fee",
    list: [
      {
        id: "essential", name: "Essential", subtitle: "Coordination",
        features: [
          "A first look at your situation and what you need",
          "Organising your medical records, with your consent",
          "Contacting hospitals and arranging a remote review by their specialists",
          "Visa document checklist and travel planning (visas are decided by the embassy)",
          "Airport pick-up and hotel booking"
        ],
        note: "Medical fees are not included. What’s included, and for how long, is set out in your contract. Any fee the hospital charges for a remote review is quoted separately."
      },
      {
        id: "complete", name: "Complete", subtitle: "Coordination, and someone beside you", highlight: "Suggested for surgery",
        features: [
          "Everything in Essential",
          "A medical interpreter at consultations and at your bedside",
          "A coordinator who visits every day of your hospital stay — and a named backup {{ready:backupCoordinator}}",
          "A named emergency contact during your hospital stay {{ready:emergencyContact}}",
          "Translation of your reports {{ready:writtenTranslation}}",
          "Your discharge pack, ready for your doctor at home",
          "Follow-up calls after you get home {{ready:postReturnCalls}}"
        ],
        note: "Interpreter qualifications, service hours, and any travel or overtime costs are stated in writing."
      },
      {
        id: "family", name: "Family", subtitle: "Complete, plus support for your family",
        features: [
          "Everything in Complete",
          "Visa checklist and travel planning for family members",
          "Accommodation for family",
          "Progress updates for the family members you choose — only with your consent {{ready:familyUpdates}}",
          "Day-to-day support for your family while they’re in China"
        ],
        note: "Medical information is only shared with family if you have given your consent."
      }
    ],
    sampleLink: "See a sample estimate",
    meetLink: "Meet a coordinator (15 min)",
    addOns: "Extras — more interpreting days, transport, accommodation, document handling — are priced one by one. We don’t bundle services you don’t need."
  },

  money: {
    eyebrow: "Money, honestly",
    title: "How the price works — and how we earn ours",
    // The five parts of the cost: who is paid, and when each is known. This table replaces the old "Who you pay" item.
    partsTitle: "What the cost is made of",
    partsIntro: "The cost of a treatment trip has five parts, paid to different people. Some are fixed before you travel; some can only be known after a doctor has examined you.",
    partsHead: { part: "Cost", payee: "Paid to", when: "When it’s known" },
    parts: [
      { part: "Our service fee", payee: "Us, under a written contract.", when: "Agreed in writing before you decide." },
      { part: "Medical fees (consultations, tests, hospital stay, surgery)", payee: "The hospital, paid by you directly — never through us.", when: "A written estimate from the hospital before you travel. It may be updated after a doctor examines you; you see any new figure first." },
      { part: "Extra tests or treatment during your stay", payee: "The hospital.", when: "Only known once a doctor has examined you. Your estimate has a worst-case column, and you’re told in writing before anything extra is charged." },
      { part: "Flights, hotel and local transport", payee: "The airline, the hotel and the transport company — or us, at cost, with receipts.", when: "Mostly fixed before you travel." },
      { part: "Interpreting and other third-party costs", payee: "Interpreting: as in your level of support, with extra days priced item by item. Visa fees: the embassy. Travel insurance: your insurer.", when: "Set out in writing before you travel." }
    ],
    priceTitle: "How your estimate works",
    price: [
      { title: "Separate lines, nothing hidden", text: "Medical fees (from the hospital’s own written quote), our service fee, accommodation, local transport, interpreting, and anything for family members — each on its own line." },
      { title: "Estimate first, then the final quote", text: "Before you travel you get a written estimate showing how long it’s valid and what it excludes. The hospital may update its quote after examining you; if it does, you see the new figure before anything is done." },
      { title: "What’s not included", text: "Flights (unless you ask us to book them, at cost), travel insurance, personal spending, and any treatment not listed in your estimate." },
      { title: "The worst case, in writing", text: "Your budget shows what we expect and the worst case we can foresee: extra days, medicines, flight changes. If anything changes, you get a revised budget within {{budgetUpdate}} — before you agree to anything, never afterwards." },
      { title: "No fear, no loans", text: "We never use fear to sell a treatment, and we don’t arrange loans or finance. Compare our estimate with anyone’s, and get other medical opinions — we’ll send you the documents." }
    ],
    earnTitle: "How we work",
    earn: [
      { title: "How we earn our money", text: "From our service fee, which you see in writing before you commit. Medical fees go straight to the hospital." },
      { title: "No money from hospitals", text: "We’re paid only by you. We take no commission, referral fee or other payment from any hospital — so when we suggest a hospital, it’s because it suits you, not because it pays us." },
      { title: "No ‘fast-track’ or ‘connection’ fees", text: "We can’t buy you a place in a queue, and we never charge for one." },
      { title: "No commission for our staff", text: "Our coordinators and interpreters earn nothing from extras you buy, so nobody has a reason to push them." }
    ],
    noTitle: "When we’ll tell you to stay in Europe",
    no: [
      { title: "You need urgent care, or you’re not fit to fly", text: "Get treated or stabilised at home first. A long-haul trip can wait; your health can’t." },
      { title: "Your treatment needs long, continuous care close to home", text: "For example, months of ongoing cancer treatment — or the hospital’s own criteria rule you out." },
      { title: "The numbers or the timing don’t add up", text: "You can be treated soon at home, your insurance covers it there, or flights and accommodation would swallow most of the saving." }
    ],
    noClosing: "If one of these applies to you, we’ll say so plainly and in writing — even if it means you don’t use our services. We’ll encourage you to see your own doctor, refund fees for services we haven’t provided, and never suggest you delay treatment at home. [More about when we say no](rights.html#saying-no)",
    sampleCta: "See a sample estimate"
  },

  rights: {
    eyebrow: "Your rights",
    title: "Your decisions stay yours",
    intro: "Paying our fee, arriving in China or booking a hotel never takes away your right to decide about your own treatment. These rights are written into our contract.",
    items: [
      { title: "Choose your hospital and doctor", text: "We give you options and honest information. The choice is yours." },
      { title: "Say no to a treatment", text: "Before you travel, in China — even on the day itself." },
      { title: "Ask for a second opinion", text: "From another doctor, in China or at home. We help you arrange it." },
      { title: "Pause or cancel our service", text: "At any time. Refunds follow the stages set out in your contract." },
      { title: "Change your coordinator or interpreter", text: "You don’t have to give a reason. {{ready:staffChange}}" },
      { title: "Say no to extras", text: "Nothing is added without your written agreement." },
      { title: "See every cost and every receipt", text: "A full breakdown, and proof of every payment." },
      { title: "Control your personal data", text: "See it, correct it, or ask us to delete it." },
      { title: "Decide what your family is told", text: "And change your mind whenever you like." }
    ],
    links: [
      { label: "Your rights and our standards, in full", href: "rights.html" },
      { label: "If our service lets you down", href: "complaints.html" }
    ]
  },

  goingHome: {
    eyebrow: "Going home",
    title: "Going home: everything your doctor will need",
    intro: "Many patients worry less about the operation than about the weeks after it. What if the wound becomes infected, or something goes wrong with an implant — and the doctor at home doesn’t recognise the materials or the medicine names? So you leave with a complete record your doctor can read.",
    packTitle: "Your discharge pack",
    pack: [
      "English discharge summary",
      "Operation notes, if you had surgery",
      "**Implant Passport:** the brand, model and Unique Device Identifier (UDI) of any implant — a joint replacement or dental implant, for example — as recorded by the hospital {{ready:implantPassport}}",
      "**Medicines list** using international generic names (INN) and doses — not only Chinese brand names",
      "Your scans and X-rays in digital form",
      "A follow-up timetable: stitches, check-ups, scans, rehabilitation, and when each medicine ends",
      "A **warning-signs card**: the symptoms that need urgent attention, and where to go at home",
      "A **handover letter** for your doctor at home, prepared with the treating hospital, explaining how to reach the treating team through us {{ready:gpLetter}}"
    ],
    implantsTitle: "About implants and materials",
    implants: "Leading Chinese hospitals offer internationally recognised implant brands as well as Chinese-made ones. Before your operation we ask the hospital which brand and model they plan to use — so you know, and so does your doctor at home. The Implant Passport follows the format of the hospital’s own discharge documents.",
    afterTitle: "After you’re home",
    after: "Before you travel, we ask about follow-up at home — and if what you’ll need isn’t available there, we tell you before you decide. Once you’re home: follow-up calls {{ready:postReturnCalls}}, English translations of your check-up reports within {{documentsTurnaround}} {{ready:writtenTranslation}}, and help contacting your doctor at home — though we can’t guarantee they’ll take over your care. We coordinate; doctors do the medical follow-up. [Continuity of care](rights.html#after)",
    share: {
      title: "Share it with your family and your GP",
      text: "A one-page summary that explains, calmly and factually, what we do, how the process works, who makes medical decisions, who you pay, and what your doctor will receive after treatment. Print it, or send the link.",
      open: "Open the printable summary",
      send: "Send the link"
    }
  },

  faq: {
    eyebrow: "Questions",
    title: "Your worries, our answers",
    intro: "The questions people ask us most, in their own words. Choose a topic, then tap a question to open it.",
    tabsLabel: "Question topics",
    openAll: "Open all",
    closeAll: "Close all",
    categories: [
      { id: "medical", label: "Medical & Safety" },
      { id: "costs", label: "Costs & Trust" },
      { id: "life", label: "Life in China" },
      { id: "visas", label: "Visas & Aftercare" }
    ],
    items: [
      {
        id: "faq-hospitals", cat: "medical",
        q: "Are Chinese hospitals reliable? How good are the doctors?",
        a: [
          "We only coordinate care at the international departments of Grade 3A hospitals — the top grade in China’s national hospital system.",
          "Before you travel, we send you information about the doctor’s background and the department, so you can check them yourself. You start with a remote review of your records by the hospital’s specialists, and you only travel if you’re comfortable with what you hear. The international departments also have English-speaking coordinators."
        ]
      },
      {
        id: "faq-wrong", cat: "medical",
        q: "What if something goes wrong?",
        a: [
          "Your coordinator is with you throughout your hospital stay, and there’s a clear emergency procedure: in a medical emergency, the hospital’s own emergency team acts first.",
          "Before treatment, we translate exactly what the doctor tells you about the risks — every operation carries some. We can’t advise on insurance, but we give you the questions to ask your insurer. And if you need to continue treatment at home, your discharge summary and a referral letter are translated, ready for your doctor. {{ready:writtenTranslation}} The full plan is under [What if something goes wrong?](#if-things-go-wrong)"
        ]
      },
      {
        id: "faq-consent", cat: "medical",
        q: "I can’t read the consent form. Isn’t signing it meaningless?",
        a: [
          "Everything you sign is either available in English or explained clause by clause by your interpreter. The doctor explains the plan, the risks and the costs; the interpreter translates; you sign only once you’ve understood and agreed. If something isn’t clear, ask — and keep asking until it is. You can always ask for time before you sign.",
          "A written English translation of key consent documents: {{ready:writtenTranslation:available}}"
        ]
      },
      {
        id: "faq-longer", cat: "medical",
        q: "What if the treatment doesn’t work, or I need to stay longer?",
        a: [
          "We talk through the ‘what ifs’ before you leave. If you need to stay longer, we help you apply for a visa extension and extend your hotel. If you need to move to another hospital, or continue treatment at home, we translate your records and prepare a referral letter for your doctor. Any change in cost is explained to you before it happens."
        ]
      },
      {
        id: "faq-medicines", cat: "medical",
        q: "What about my medicines? Can I bring them into China?",
        a: [
          "Bring your prescriptions and a letter from your doctor. Everyday medicines for personal use can normally be carried in and declared under Chinese customs rules — just don’t bring more than a reasonable personal supply. Some medicines, such as strong painkillers or certain sleeping tablets, have special rules, so check with us before you pack.",
          "In China, your doctor checks your medicines list, and the hospital pharmacy can supply most common medicines."
        ]
      },
      {
        id: "faq-pause", cat: "medical",
        q: "What if I panic, or just need to stop and think?",
        a: [
          "That’s allowed, at any stage. Say ‘pause’ and the conversation stops until you’re ready. We never set deadlines for medical decisions; if a hospital or an airline has a date, we explain it, and if it passes, we look for another. Ask the same question as often as you need — we write the answers down.",
          "If it all becomes too much, we help you talk to a professional: the hospital’s doctors, or a mental health service that speaks your language. {{ready:mentalHealthReferral}} Our coordinators aren’t counsellors, and they won’t pretend to be. [Your pace, your feelings](rights.html#your-pace)"
        ]
      },
      {
        id: "faq-interpreting", cat: "medical",
        q: "How do I know the interpreter is telling me exactly what the doctor said?",
        a: [
          "Our interpreters interpret everything, as it’s said — they don’t add, leave out or soften anything, and they never give medical advice of their own. {{ready:interpreterStandard}}",
          "In important conversations we double-check the diagnosis, the medicine names and doses, the treatment plan, the risks, what you’re consenting to and your aftercare — and write them down for you. At the end, we ask you to tell us in your own words what you understood. If you’re unhappy with an interpreter, you can ask for another. {{ready:staffChange}} [How we interpret](rights.html#interpreting)"
        ]
      },
      {
        id: "faq-emergency", cat: "medical",
        q: "What happens in an emergency, and who do I call?",
        a: [
          "First call **120** for an ambulance, or alert the hospital staff. Then call your emergency contact. Our team doesn’t replace ambulance crews or doctors: we make sure everyone understands each other, and that your family hears from us in the way you’ve agreed.",
          "Our plan has four levels — from everyday questions to a serious incident — and each one says who does what. [See the four levels](rights.html#emergencies)"
        ]
      },
      {
        id: "faq-representative", cat: "medical",
        q: "Who signs the forms if I can’t — under anaesthetic, for example?",
        a: [
          "Hospitals in China usually ask patients to name someone who can sign forms for them if needed. Choose this person before you travel — usually a relative or friend who comes with you. If you’re travelling alone, tell us: we ask the hospital in advance how consent would work, and write down what they say.",
          "Our staff will never sign medical consent forms on your behalf. If you have a power of attorney at home, tell us and we’ll ask the hospital how it would treat it."
        ]
      },
      {
        id: "faq-costs", cat: "costs",
        q: "Will there be hidden costs?",
        a: [
          "Before you travel, you get a written estimate of the total, line by line: treatment, our service fee, accommodation, transport and interpreting. Medical fees are paid directly to the hospital, not through us. Our service fee is quoted separately and written into your contract.",
          "If anything might go over the estimate, we tell you beforehand — never after the fact. You can [look at a sample estimate](#sample) right now."
        ]
      },
      {
        id: "faq-scam", cat: "costs",
        q: "How do I know you’re not scammers?",
        a: [
          "It’s a fair question, and you should ask it. Medical fees go directly to the hospital, never through us. Our contract spells out what we do and what it costs. Before you decide, you can meet us on a video call and see the real people you’d be dealing with.",
          "The hospital’s invitation letter and the doctor’s details are documents you can check independently — each hospital’s official source is listed on this page. And we never charge ‘fast-track’ or ‘connection’ fees."
        ]
      },
      {
        id: "faq-insurance", cat: "costs",
        q: "Will my insurance pay?",
        a: [
          "Some international departments — at Peking Union Medical College Hospital and Ruijin Hospital, for example — bill insurers such as Cigna, Bupa, MSH, Allianz and Aetna directly. That doesn’t mean your policy covers your treatment.",
          "Before you travel, we help you ask your insurer whether it covers this hospital and this treatment, and to get the answer in writing. If you’re paying yourself, your estimate shows every cost clearly."
        ]
      },
      {
        id: "faq-change-mind", cat: "costs",
        q: "What if I get there and change my mind?",
        a: [
          "You can stop at any time during the assessment. Treatment fees only arise once you decide to go ahead; any consultation and test fees are listed in your estimate beforehand.",
          "Anything you’ve already paid is refunded according to the hospital’s refund rules and the terms of our contract, and we help you with the paperwork. Nobody will try to talk you into continuing — paying a fee, travelling or booking a hotel never limits your right to say no. [Your rights](rights.html#rights)"
        ]
      },
      {
        id: "faq-worst-case", cat: "costs",
        q: "What’s the most it could cost if things don’t go to plan?",
        a: [
          "Before you commit, you get a written budget with two columns: what we expect, and the worst case we can reasonably foresee. Hospital fees, our fee, accommodation, transport, interpreting, medicines, extra days and flight changes are each on their own line.",
          "The worst case isn’t a ceiling. If anything new comes up, you get a revised budget in writing before you agree to anything. [See what a budget looks like](#sample)"
        ]
      },
      {
        id: "faq-pressure", cat: "costs",
        q: "Will you push me into extra services, or into borrowing money?",
        a: [
          "No. Nothing is added without your written agreement, and our staff earn no commission on extras. We never use fear to sell a treatment.",
          "We don’t arrange loans or finance, and we earn nothing from them. If paying would mean borrowing, we’ll talk honestly about whether it’s right for you — including options at home. You’re always free to compare quotes and get other medical opinions."
        ]
      },
      {
        id: "faq-complaint", cat: "costs",
        q: "What if your service lets me down?",
        a: [
          "Tell your coordinator — or, if you’d rather, our complaints lead, who isn’t your coordinator. During your trip we respond within {{tripIssueResponse}}. A written complaint gets a full written answer within {{complaintResponse}}.",
          "If an interpreter is late, a pick-up is missed or a room is wrong, we put it right or arrange an alternative straight away, and repay costs our mistakes caused. If you’re still not satisfied, there are further steps. [Our complaints procedure](complaints.html)"
        ]
      },
      {
        id: "faq-family-info", cat: "costs",
        q: "My son is paying for the trip. Will he be told about my treatment?",
        a: [
          "Only if you want him to be. You decide, in writing, who we keep informed and what we may share: practical news only, general progress, or full medical details. Paying for the trip doesn’t give anyone a right to your medical information.",
          "You can change your mind at any time, and we confirm every change in writing. If your family disagrees about something, we listen, but we don’t take sides or put pressure on anyone. [How family updates work](share.html#family)"
        ]
      },
      {
        id: "faq-language", cat: "life",
        q: "I don’t speak Chinese. What happens at the hospital?",
        a: [
          "A professional medical interpreter is with you at every appointment {{ready:interpreterStandard}}, and your reports are translated into English. {{ready:writtenTranslation}}",
          "Before you leave home, we help you install and set up the apps you’ll need — WeChat for messages and calls, a translation app, a taxi app and maps — and show you how to use them. In China you have a named coordinator to contact during set hours, and a separate emergency contact while you’re in hospital. {{ready:emergencyContact}}"
        ]
      },
      {
        id: "faq-lonely", cat: "life",
        q: "I’m going on my own. Will I be lonely?",
        a: [
          "Someone meets you as you come out of arrivals. Your coordinator visits every day while you’re in hospital. Family can come with you — we arrange their visa paperwork and accommodation too. You can video-call home every day, and while you recover there’s someone to go for a walk or share a meal with."
        ]
      },
      {
        id: "faq-stay", cat: "life",
        q: "Where will I stay, what will I eat, and how will I get around?",
        a: [
          "In a hotel near the hospital — within walking distance or a short drive. Tell us about your diet and any allergies in advance (vegetarian, halal, kosher, gluten-free): we check what the hotel and hospital can really provide, and tell you in writing — including anything we can’t arrange. {{ready:faithAndDiet}} A private car meets you at the airport, and your local transport is organised for you.",
          "You also get a ‘life card’ in English and Chinese with your hotel address, key phone numbers and useful phrases."
        ]
      },
      {
        id: "faq-comfort", cat: "life",
        q: "How will I pay, eat and sleep comfortably once I’m there?",
        a: [
          "Most payments in China are made by phone. Before you travel, we help you link your own bank card to Alipay or WeChat Pay, and we check it works with you when you arrive.",
          "Beds in China are often firm — tell us and we’ll ask for a softer mattress or a topper. After surgery: plain Western-style meals, nothing spicy, a proper coffee — just let us know. If you use a wheelchair, we look for an accessible room and step-free routes and confirm in writing what’s really available, including accessible transport {{ready:accessibleTransport}}. It all goes on your pre-departure checklist, ticked off before you fly."
        ]
      },
      {
        id: "faq-whatsapp", cat: "life",
        q: "WhatsApp and Google don’t work in China. How will I stay in touch?",
        a: [
          "That’s right, and we’ll be straight with you: WhatsApp, Google and Gmail don’t work on mainland Chinese networks. Roaming on your home SIM sometimes gets through, but you can’t rely on it.",
          "So before you travel, we help you get a local SIM card, install WeChat and practise using it. Your family can use WeChat for video calls too. Before your trip you can reach us by WhatsApp or email; in China, your coordinator gives you a direct phone number with clear contact hours, plus an emergency contact during your hospital stay. {{ready:emergencyContact}}"
        ]
      },
      {
        id: "faq-family-hospital", cat: "life",
        q: "Can my family stay with me in hospital?",
        a: [
          "International departments and VIP wards often have room for a family member to stay. On general wards, family can’t stay overnight — but we book a hotel near the hospital so they can visit every day, and we arrange their meals and transport while you’re in hospital."
        ]
      },
      {
        id: "faq-safety", cat: "life",
        q: "Is China safe? Will I be all right walking around?",
        a: [
          "Chinese cities are generally safe, including in the evening. But you’ll be somewhere unfamiliar, so we advise patients not to travel far on their own: in the city, someone goes with you or a car takes you. Before you leave, we go through how to keep your passport and valuables safe."
        ]
      },
      {
        id: "faq-preferences", cat: "life",
        q: "Can you arrange halal food, a female interpreter, or somewhere to pray?",
        a: [
          "Tell us before you travel what matters to you: food and allergies, faith and prayer, whether you’d prefer a woman or a man, sleep, mobility, hearing or sight, privacy. For each one, you get a written answer — arranged, we’ll try, or not possible — and what we suggest instead.",
          "We won’t promise what we can’t deliver. A female or male interpreter on request: {{ready:staffGender:available.}} Food and prayer arrangements checked in each city: {{ready:faithAndDiet:available.}} [Food, faith and privacy](rights.html#preferences)"
        ]
      },
      {
        id: "faq-change-staff", cat: "life",
        q: "What if I don’t get on with my coordinator or interpreter?",
        a: [
          "Tell us — or tell our complaints lead, if that’s easier. You can ask for someone else without giving a reason, and it won’t affect how you’re treated. We arrange the change within {{staffChangeTime}}. {{ready:staffChange}}",
          "Every patient also has a named backup coordinator who knows your plan, so if your coordinator is ill or away, you don’t have to start again. {{ready:backupCoordinator}}"
        ]
      },
      {
        id: "faq-visa", cat: "visas",
        q: "What about the visa? Could it be refused?",
        a: [
          "For planned treatment, the usual route is an **S2 visa** (private affairs, which covers medical treatment), applied for with an invitation letter from the hospital. S2 visas can allow a stay of up to 180 days — the length is set on the visa itself. We prepare the invitation letter and a document checklist, and go through your documents with you one by one.",
          "Please note: China’s visa-free entry, where it applies to your nationality, is for tourism, business, visiting family and friends, exchanges and transit. Medical treatment isn’t on that list, so don’t assume you can come for treatment without a visa. That includes check-ups and consultations: if any part of your trip is medical, ask the Chinese embassy or consulate which visa you need before you book, and always state your purpose truthfully. The embassy or consulate has the final word.",
          "Visas are decided by the embassy or consulate. We can’t guarantee one — and nobody honest can."
        ]
      },
      {
        id: "faq-how-long", cat: "visas",
        q: "How long will I be away?",
        a: ["It depends on the treatment. Typical timetables:"],
        list: [
          "Full health check: 3–5 days",
          "Dental implants: about 5 days for the first visit, then a second trip 3–6 months later for the crowns",
          "Knee replacement: about 14 days",
          "Cancer second opinion: 5–7 days"
        ],
        after: "Your timetable is written into your plan, so before you leave home you know what happens on each day."
      },
      {
        id: "faq-pack", cat: "visas",
        q: "What should I pack?",
        a: ["We send you a full packing list. The essentials:"],
        list: [
          "Medical records and scans — originals and digital copies",
          "The medicines you take, with their prescriptions",
          "Passport and visa",
          "Loose, comfortable clothes",
          "Plug adapters — China uses 220V, and its sockets differ from European ones",
          "A little cash, and a bank card that works abroad"
        ]
      },
      {
        id: "faq-after", cat: "visas",
        q: "Once I’m home, will you forget about me?",
        a: [
          "No. After you get home we call you to see how you’re doing {{ready:postReturnCalls}}, translate your check-up reports {{ready:writtenTranslation}}, and make sure your recovery plan is written down clearly. If you need another appointment in China, we help you book it."
        ]
      },
      {
        id: "faq-who-looks-after", cat: "visas",
        q: "Back home, who looks after my stitches, check-ups and rehab?",
        a: [
          "When you leave hospital you get an English discharge summary, a rehabilitation plan, a timetable for check-ups and a card listing warning signs. Once you’re home, we call you to follow up {{ready:postReturnCalls}}. If your doctor at home has questions, they can reach the treating team through us. Your doctor at home stays in charge of your ongoing care.",
          "We help you contact your doctor at home, but we can’t guarantee they’ll agree to see you or take over your care — some doctors are wary of treatment done abroad. So please ask them before you travel, and tell us what they say. We coordinate; the medical follow-up is done by doctors."
        ]
      },
      {
        id: "faq-implants-home", cat: "visas",
        q: "Will my doctor at home recognise the implants and medicines used in China?",
        a: [
          "That’s exactly what your discharge pack is for. It includes an **Implant Passport** with the brand, model and Unique Device Identifier (UDI) of any implant {{ready:implantPassport}}, and a **medicines list** using international generic names (INN) and doses — not just Chinese brand names.",
          "Leading Chinese hospitals offer internationally recognised implant brands as well as Chinese-made ones. We ask which one will be used before your operation, so there are no surprises — for you or for your doctor at home."
        ]
      },
      {
        id: "faq-flight-change", cat: "visas",
        q: "What if I can’t fly home on the planned date?",
        a: [
          "Your treating doctor decides when you’re fit to fly; the airline decides whether to accept you, and what a change costs under your fare rules. We help you rebook, get the doctor’s letter or the airline’s medical form, request wheelchair help, and extend your hotel — and your visa, if needed.",
          "These costs are in your worst-case budget before you travel. Whether insurance pays depends on your policy, so check with your insurer before you go. We can’t advise on insurance, but we give you the questions to ask. [Who is responsible for what](rights.html#who-is-responsible)"
        ]
      },
      {
        id: "faq-serious", cat: "visas",
        q: "If something very serious happened to me in China, what would happen?",
        a: [
          "It’s a hard question, and you’re right to ask it. After a serious accident, a sudden illness or a death, our critical-incident lead takes charge of our side: working with the hospital, the police and your embassy or consulate, keeping your family informed as you’ve agreed, and contacting your insurer. {{ready:criticalIncident}}",
          "Bringing someone home after a death abroad can take time and cost a great deal, and whether insurance pays depends on the policy. Before you travel, please check your cover for repatriation and tell us who your next of kin is. [If the worst happens](rights.html#worst)"
        ]
      }
    ]
  },

  team: {
    eyebrow: "Our team",
    title: "The people behind {{brand}}",
    intro: "You’d be trusting us with something important. You should know who we are — and be able to check.",
    labels: { languages: "Languages", basedIn: "Based in", timeZone: "Time zone", why: "Why I do this", background: "Background and qualifications" },
    photoPlaceholder: "Real photo to come — never a stock image",
    members: [
      // photo: e.g. "assets/img/team/founder.jpg" (real photo, written consent); photoAlt: e.g. "Portrait of [name], founder"
      { role: "Founder", name: "", languages: "", basedIn: "", timeZone: "", why: "", background: "", photo: "", photoAlt: "" },
      { role: "Patient coordinator", name: "", languages: "", basedIn: "", timeZone: "", why: "", background: "", photo: "", photoAlt: "" },
      { role: "Medical interpreter", name: "", languages: "", basedIn: "", timeZone: "", why: "", background: "", photo: "", photoAlt: "" }
    ],
    verifyTitle: "Check us before you trust us",
    verify: [
      { label: "Company name and registration", text: "{{companyName}} · registered in {{countryOfRegistration}} · no. {{registrationNumber}}" },
      { label: "Registered address", text: "{{registeredAddress}}" },
      { label: "Professional liability insurance", text: "{{liabilityInsurance}}" },
      { label: "Sample estimate and contract terms", text: "[Available now — no sign-up](#sample)" },
      { label: "Complaints", text: "{{complaintsLead}} · {{complaintsContact}} · [Our complaints procedure](complaints.html)" },
      { label: "How we choose and check our team", text: "[Our staff standards](rights.html#our-people)" },
      { label: "Data protection contact", text: "{{dataProtectionContact}}" }
    ],
    labelsTitle: "How we label hospitals",
    labelsText: "We use three labels and never mix them up: **public information** (facts the hospital publishes), **hospitals we can help you contact**, and **formal partners** — only with a signed written agreement, shown with its date.",
    stories: {
      title: "Patient stories",
      card: "Real patients, in their own words.",
      text: "When patients choose to share their experience, you’ll read it here — in their own words, with their written consent. We never write a story on anyone’s behalf, and we never invent one."
    }
  },

  contact: {
    eyebrow: "Free assessment",
    title: "Free assessment: answer a few simple questions",
    intro: "No account and no medical records. Only a few questions need an answer — anything marked “optional” can be skipped. We turn your answers into a short message for you to send us, on WhatsApp or by email. The assessment is free, with no obligation — and it isn’t medical advice.",
    channelsTitle: "How to reach us",
    before: {
      title: "While you’re in Europe, before you travel",
      items: [
        "**WhatsApp:** {{whatsapp}}",
        "**Email:** {{email}}",
        "We reply within {{responseTime}}. Our hours: {{officeHours}}."
      ]
    },
    inChina: {
      title: "Once you’re in China",
      items: [
        "WhatsApp and Google don’t work reliably on mainland Chinese networks. Before you travel, we set you up with **WeChat** and help you get a **local SIM card**. Our WeChat ID: {{wechat}}.",
        "Your coordinator gives you a direct phone number. Contact hours: {{inChinaHours}}.",
        "During a hospital stay: a named emergency contact and a clear escalation route — {{emergencyArrangement}}. {{ready:emergencyContact}} In a medical emergency, the hospital’s emergency team acts first (ambulance: **120**).",
        "Outside our contact hours, use the hospital’s call button or call **120**. Messages sent outside our hours are read when we’re next on duty. [Our four-level emergency plan](rights.html#emergencies)"
      ]
    },
    meet: {
      title: "Prefer to meet us first?",
      text: "A 15-minute video call. No sales talk, no pressure, nothing to sign. See who you’d be dealing with, ask anything, then decide in your own time.",
      button: "Book a 15-minute video call",
      formNote: "We’ve chosen “A 15-minute video call” in the form below. Answer the other questions, then send us the message."
    },
    form: {
      legend: "Your answers",
      // Shown after optional questions. Keep the brackets: “(optional)” in English, full-width “（选填）” in Chinese.
      optional: "(optional)",
      // The questions are shown in three short groups, in this order.
      groups: { you: "About you", trip: "Your treatment and trip", help: "Services and preferences" },
      fields: {
        // Optional. Filled in for the reader when they come from "Your next step" (choose.items[].purpose).
        purpose: {
          label: "What would you like us to help with first?",
          hint: "Choose one. If you’re not sure, leave it.",
          placeholder: "Choose one",
          options: [
            { value: "condition", label: "A question about a specific condition" },
            { value: "hospital", label: "Which hospital might suit me" },
            { value: "costs", label: "An idea of the cost" },
            { value: "assessment", label: "An assessment of my needs" },
            { value: "learn", label: "Just finding out for now" }
          ]
        },
        country: {
          label: "Where do you live?",
          placeholder: "Choose your country",
          options: [
            "United Kingdom", "Ireland", "Germany", "France", "Netherlands", "Belgium", "Luxembourg", "Austria", "Switzerland",
            "Italy", "Spain", "Portugal", "Denmark", "Sweden", "Norway", "Finland", "Iceland", "Poland", "Czechia", "Slovakia",
            "Hungary", "Slovenia", "Croatia", "Romania", "Bulgaria", "Greece", "Cyprus", "Malta", "Estonia", "Latvia", "Lithuania",
            "Another European country", "Outside Europe"
          ]
        },
        // Optional. A wish, not a promise: the languages our team can work in are not confirmed yet (see waiting.country).
        // Each language is written in its own name, so these labels are the same in every version of the site.
        language: {
          label: "Preferred language",
          hint: "The language you’d like us to use with you. Our first reply confirms the languages we can help you in.",
          placeholder: "Choose a language",
          options: [
            { value: "en", label: "English", lang: "en" },
            { value: "de", label: "Deutsch", lang: "de" },
            { value: "fr", label: "Français", lang: "fr" },
            { value: "ru", label: "Русский", lang: "ru" },
            { value: "zh", label: "中文", lang: "zh" }
          ]
        },
        need: {
          label: "What would you like help with?",
          placeholder: "Choose a topic",
          options: [
            "Dental — implants or full-mouth treatment",
            "Hip or knee replacement",
            "Eyes — cataract or vision correction",
            "Cancer care — proton therapy, CAR-T or a second opinion",
            "Heart and circulation",
            "A full health check",
            "Traditional Chinese medicine or rehabilitation",
            "A second opinion on a complex or unclear condition",
            "I’m not sure yet"
          ]
        },
        // Optional. Only roughly what the reader has — never the records themselves (see the warning below).
        records: {
          label: "Which medical records do you have?",
          hint: "Just tell us roughly — please don’t send the records themselves yet.",
          placeholder: "Choose one",
          options: [
            { value: "full", label: "A clear diagnosis and recent test results" },
            { value: "some", label: "Some records" },
            { value: "none", label: "No diagnosis yet" }
          ]
        },
        // Optional. The cities are the client’s list, in the client’s order (final brief, section 14; Jinan added December 2026;
        // Guangzhou, Shenzhen and Chengdu opened 3 December 2026). Choosing a city is a wish, not a booking.
        destination: {
          label: "Preferred city in China",
          hint: "Only if you already have a city in mind. We’ll tell you which hospitals there we can help you contact.",
          placeholder: "Not sure yet",
          options: [
            { value: "beijing", label: "Beijing" },
            { value: "shanghai", label: "Shanghai" },
            { value: "guangzhou", label: "Guangzhou" },
            { value: "shenzhen", label: "Shenzhen" },
            { value: "chengdu", label: "Chengdu" },
            { value: "jinan", label: "Jinan" }
          ]
        },
        when: {
          label: "When are you hoping to travel?",
          placeholder: "Choose a time",
          options: ["As soon as possible", "In 1–3 months", "In 3–6 months", "Not sure yet — I’m just exploring"]
        },
        // Optional.
        stay: {
          label: "Planned stay",
          hint: "Roughly how long you could stay in China, including time to recover. Skip it if you’re not sure.",
          placeholder: "Not sure yet",
          options: [
            { value: "up-to-1w", label: "Up to 1 week" },
            { value: "1-2w", label: "1–2 weeks" },
            { value: "2-4w", label: "2–4 weeks" },
            { value: "over-1m", label: "More than 1 month" }
          ]
        },
        // Optional. A rough range in the reader's own currency; it never changes a hospital's quote.
        budget: {
          label: "Rough budget",
          hint: "In the currency you normally use (pounds or euros). It only helps us judge which options are worth showing you; it doesn’t change a hospital’s quote.",
          placeholder: "Not sure yet",
          options: [
            { value: "under-3k", label: "Under 3,000" },
            { value: "3k-10k", label: "3,000–10,000" },
            { value: "10k-30k", label: "10,000–30,000" },
            { value: "30k-100k", label: "30,000–100,000" },
            { value: "over-100k", label: "Over 100,000" }
          ]
        },
        // Who is coming. Companion age appears only when more than one person is travelling.
        party: {
          label: "Party size",
          hint: "How many people are travelling, including you?",
          placeholder: "Choose",
          options: [
            { value: "1", label: "Just me" },
            { value: "2", label: "2 people" },
            { value: "3", label: "3 people" },
            { value: "4+", label: "4 or more" }
          ]
        },
        companions: {
          label: "Companion age",
          hint: "Who’s coming with you? Choose all that apply.",
          options: [
            { value: "adults", label: "Adults 18–64" },
            { value: "seniors", label: "Seniors 65+" },
            { value: "children", label: "Children under 18" }
          ]
        },
        // Requests only — nothing here is booked, or included in any price, until the patient has agreed it in writing
        // (see README, section 11). Keep the note. The labels are copied into the patient’s own message, so don’t address
        // the reader as “you” in them.
        services: {
          label: "Services needed",
          hint: "Tick anything you’d like help with.",
          options: [
            { value: "airport", label: "Airport pick-up" },
            { value: "appointments", label: "Accompanied hospital visits + medical interpreting" },
            { value: "inpatient", label: "Support during a hospital stay" },
            { value: "hotel-transport", label: "Hotel and transport" },
            { value: "visa-letter", label: "Help with the visa invitation letter" },
            { value: "follow-up", label: "Remote follow-up after returning home" }
          ],
          note: "These are requests, not bookings. Before you decide anything, we’ll tell you in writing what we can arrange and what it costs."
        },
        // Wishes only — never write these up as included services (see README, section 11).
        prefs: {
          label: "Preferences",
          hint: "Choose anything you’d like us to try to arrange. Only share what you’re comfortable sharing.",
          options: [
            { value: "halal", label: "Halal food" },
            { value: "vegetarian", label: "Vegetarian" },
            { value: "step-free", label: "Step-free access" },
            { value: "quiet-room", label: "Quiet room" },
            { value: "sightseeing", label: "Sightseeing" },
            { value: "tcm", label: "TCM experience" },
            { value: "child-friendly", label: "Child-friendly arrangements" }
          ],
          note: "These are wishes, not services we’ve promised or included in any price. We’ll tell you what’s possible when we talk, and nothing is arranged until you’ve agreed to it."
        },
        reply: {
          label: "How would you like us to reply?",
          placeholder: "Choose how",
          options: [
            { value: "whatsapp", label: "A WhatsApp message" },
            { value: "email", label: "Email" },
            { value: "video", label: "A 15-minute video call (no sales talk)" },
            { value: "wechat", label: "WeChat" }
          ]
        }
      },
      purposeNote: "We’ve filled in the first question for you below. Answer the others, then send us the message.",
      warning: "**Do not enter sensitive medical records here.** Please don’t send medical records or detailed health information this way. Once we’ve spoken, we’ll explain how to share them safely — with your consent.",
      privacy: "This form doesn’t send or store anything. It simply writes a message on your screen. Nothing leaves your device unless you send it yourself.",
      submit: "Create my message",
      fieldError: "Please choose an answer.",
      textLabel: "Your message",
      errorTitle: "Please answer:",
      resultTitle: "Your message is ready",
      resultHelp: "Copy it and send it to us, or use a button below to open it in WhatsApp or your email.",
      copy: "Copy message",
      copied: "Copied — now paste it into WhatsApp or an email to us.",
      copyFailed: "Couldn’t copy automatically. Please select the text and copy it.",
      openWhatsApp: "Open in WhatsApp",
      openEmail: "Open in email",
      reset: "Start again",
      missingChannels: "Our WhatsApp number and email address: [TO BE FILLED]. Copy your message so it’s ready to send.",
      emailSubject: "Free assessment request",
      summary: {
        greeting: "Hello {{brand}},",
        intro: "I’d like a free initial assessment.",
        introVideo: "I’d like to start with a 15-minute video call with a coordinator.",
        // Optional answers appear in the message only when they were given.
        purpose: "I’d like help first with",
        country: "I live in",
        language: "Preferred language",
        need: "I’d like help with",
        records: "Medical records I have",
        destination: "Preferred city in China",
        when: "I’m hoping to travel",
        stay: "Planned stay",
        budget: "Rough budget (pounds or euros)",
        party: "Party size",
        companions: "Travelling with me",
        services: "Services I’d like",
        prefs: "Preferences, if possible",
        reply: "Please reply by",
        servicesNote: "I understand you’ll confirm which of these services you can arrange, and what they cost, before I decide.",
        prefsNote: "I understand my preferences are wishes, to be confirmed with you.",
        closing: "I understand this isn’t medical advice, and I haven’t included any medical records.",
        thanks: "Thank you.",
        // How answers are joined in the message (a language may use its own punctuation).
        colon: ": ",
        listSep: ", "
      }
    }
  },

  sources: {
    title: "Sources and notes",
    intro: "Where each figure on this page comes from. We re-check them regularly. Last reviewed: {{sourcesReviewed}}.",
    beingChecked: "Source being re-checked before launch."
  },

  footer: {
    columns: [
      {
        title: "Explore",
        links: [
          { label: "Why China", href: "#why-china" },
          { label: "Costs", href: "#costs" },
          { label: "Hospitals", href: "#hospitals" },
          { label: "How it works", href: "#how-it-works" },
          { label: "Questions and answers", href: "#faq" },
          { label: "Contact", href: "#contact" }
        ]
      },
      {
        title: "Trust",
        links: [
          { label: "Sample estimate", href: "#sample" },
          { label: "Your rights and our standards", href: "rights.html" },
          { label: "Summary for family and GP", href: "share.html" },
          { label: "Privacy and your data", href: "privacy.html" },
          { label: "Sources and notes", href: "#sources" }
        ]
      },
      {
        title: "Legal",
        links: [
          { label: "Terms of service", config: "termsUrl" },
          { label: "Refund policy", config: "refundPolicyUrl" },
          { label: "Complaints procedure", href: "complaints.html" }
        ]
      }
    ],
    company: "{{companyName}} · registered in {{countryOfRegistration}} · company no. {{registrationNumber}} · {{registeredAddress}}",
    disclaimer: [
      "We are a patient coordination service, not a hospital or clinic, and we don’t give medical advice. Diagnosis and treatment are decided by you and your treating doctors.",
      "Prices are indicative guides only; the final fee is subject to the hospital’s written quote. Exchange rates are indicative and dated.",
      "Visa rules are set by Chinese embassies and consulates and can change. We cannot guarantee a visa, an admission, a treatment date, an insurance payment or a medical result.",
      "Medical records are handled under the GDPR and China’s Personal Information Protection Law, and only used with your consent.",
      "This notice doesn’t limit the responsibilities we take on in our contract with you."
    ],
    noTracking: "This website uses no cookies and no tracking, and stores nothing in your browser.",
    copyright: "© {{year}} {{companyName}}",
    // shown only while a photo is on the page; name the photographers of the photos in config.js
    photoCredit: "Photos on Unsplash by Arturo Esparza, Hans Reniers, Arseny Togulev, Road Trip with Raj, Aron Visuals, Lee Robinson, Jen P., Marius Dumitrascu and Álvaro Serrano."
  },

  floating: { whatsapp: "WhatsApp us", fallback: "Contact us" },

  sample: {
    title: "Sample documents",
    intro: "De-identified samples, so you can see the format before you share anything. Amounts marked [TO BE FILLED] are completed in a real budget.",
    tabs: { estimate: "Sample budget", contract: "Sample contract terms" },
    print: "Print this sample",
    stamp: "SAMPLE — de-identified",
    estimate: {
      heading: "Written budget: expected and worst-case costs",
      meta: [
        ["Budget no.", "SAMPLE-0001"],
        ["Patient", "[removed]"],
        ["Country of residence", "United Kingdom"],
        ["Treatment", "Total knee replacement (one knee)"],
        ["Hospital", "[named in your real budget]"],
        ["Planned stay", "14 days"],
        ["Valid until", "[date of issue + validity period: TO BE FILLED]"],
        ["Status", "ESTIMATE — not a final quote"]
      ],
      columns: ["Item", "Expected", "Worst case we can foresee"],
      groups: [
        {
          title: "A. Medical fees — paid directly to the hospital",
          rows: [
            ["Surgery, implant, hospital stay and tests, as quoted by the hospital in writing", "about {{money:16700:USD}} — indicative", "[the hospital’s written figure for a longer stay]"],
            ["Medicines to take home", "[from the hospital’s quote]", "[from the hospital’s quote]"],
            ["Extra treatment, only if your doctors decide it’s needed", "—", "Listed with the hospital’s own prices"]
          ]
        },
        {
          title: "B. Our service fee — paid to {{brand}} under contract",
          rows: [
            ["Complete package, 14 days", "[TO BE FILLED]", "[TO BE FILLED]"],
            ["Each extra day of coordination and interpreting", "—", "[TO BE FILLED: price per day]"]
          ]
        },
        {
          title: "C. Accommodation and local transport — at cost, with receipts",
          rows: [
            ["Hotel near the hospital, accessible room", "13 nights: [hotel’s quote]", "plus 7 nights: [hotel’s quote]"],
            ["Airport transfers and local transport", "[provider’s quote]", "[provider’s quote]"]
          ]
        },
        {
          title: "D. Travel changes — fees set by others",
          rows: [
            ["Changing your return flight", "—", "[the airline’s fee under your fare rules]"],
            ["Visa extension, if needed", "—", "[the official fee]"],
            ["Travel insurance — arranged by you", "[your policy]", "—"]
          ]
        },
        {
          title: "E. Paying from abroad",
          rows: [
            ["Bank and currency-exchange charges", "[set by your bank]", "[set by your bank]"],
            ["If the yuan rises 5% against your currency, the medical fee costs you about", "—", "{{money:835:USD}} more"]
          ]
        },
        {
          title: "F. Optional — family",
          rows: [["Family package for one companion", "[TO BE FILLED]", "[TO BE FILLED]"]]
        }
      ],
      total: ["Estimated total", "Sum of A–F, in your currency", "Worst-case total"],
      notes: [
        "**Worst case** means the most we can foresee from the hospital’s information — it isn’t a cap. If anything changes, you get a revised budget before any extra cost arises.",
        "**Not included:** personal spending, and any treatment not listed above.",
        "**Who you pay:** A — the hospital directly; B and F — us; C — the provider, or us at cost with receipts; D — the airline, the authorities or your insurer; E — your bank.",
        "**Exchange rate:** amounts in your currency are indicative; the hospital charges in Chinese yuan (¥).",
        "**No loans, no pressure:** we don’t arrange finance, and nothing is added without your written agreement.",
        "**Cancellation and refunds:** see term 6 of the contract terms."
      ]
    },
    contract: {
      heading: "Service contract — key terms (illustrative)",
      intro: "A plain-English summary of the terms we intend to use. Your actual contract is sent to you to read in full before you pay anything. [Final wording TO BE FILLED after legal review]",
      terms: [
        { title: "1. What we do", text: "The coordination services in your chosen package, for the period and hours stated, to the service standards in the schedule. [Service hours and standards TO BE FILLED]" },
        { title: "2. What we don’t do", text: "We don’t diagnose, treat or give medical advice, and we are not an emergency service. Hospitals and doctors make all medical decisions, together with you." },
        { title: "3. Fees", text: "Our service fee is fixed in this contract and paid to us. Medical fees are paid directly to the hospital. We take no commission, referral fee or other payment from any hospital." },
        { title: "4. Your budget", text: "You receive a written budget with expected and worst-case costs. Nothing is added without your written agreement, and any change comes with a revised budget first." },
        { title: "5. Your rights", text: "You may choose your hospital and doctor, refuse any treatment, ask for a second opinion, change your coordinator or interpreter, refuse extra services, and pause or cancel our service at any time. Paying our fee, travelling or booking a hotel never limits these rights." },
        { title: "6. Stopping, and refunds", text: "Refunds of our service fee depend on the stage reached: [refund schedule TO BE FILLED]. If we decline to continue for safety reasons, we refund our fees for services not yet provided. Payments to the hospital follow the hospital’s own refund rules; we help with the paperwork." },
        { title: "7. Your family and your information", text: "You decide, on a signed form you can change at any time, who we inform and what we may share. Paying for your trip gives no one a right to your medical information." },
        { title: "8. Our people", text: "A named coordinator and a named backup {{ready:backupCoordinator}}, interpreters who meet our written standard {{ready:interpreterStandard}}, and a different coordinator or interpreter on request {{ready:staffChange}}. Our staff may not take payments, tips or commissions." },
        { title: "9. Your data", text: "Used only to coordinate your care, with your consent. Shared with a hospital only with your explicit consent. You can ask to see, correct or delete it." },
        { title: "10. Complaints", text: "Handled under our published complaints procedure, with stated response times and escalation. Your legal rights as a consumer are not affected. [Independent complaints body TO BE FILLED]" },
        { title: "11. Governing law", text: "[TO BE FILLED after legal review] This doesn’t take away the protection of the consumer laws of the country where you live." }
      ]
    }
  },

  // ---------------------------------------------------------------------------
  // share.html — for the family and the doctor at home
  // ---------------------------------------------------------------------------
  sharePage: {
    title: "A summary for your family and your doctor",
    intro: "Written to be read calmly — and checked. It explains what {{brand}} does, how the process works, what the family will be told, and what the doctor at home will receive after treatment.",
    printBtn: "Print or save as PDF",
    shareBtn: "Send the link",
    backBtn: "Back to the main site",
    sections: [
      {
        id: "who",
        title: "Who we are",
        paragraphs: [
          "{{brand}} is an international patient coordination service. We help patients from Europe to be assessed and treated at top-grade hospitals in China.",
          "We are **not** a hospital or clinic, and we don’t give medical advice. Diagnosis and treatment are decided by the patient and the treating doctors."
        ]
      },
      {
        id: "why",
        title: "Why patients consider China",
        list: [
          "**Time:** NHS England’s median wait for orthopaedic treatment was about 24 weeks in September 2026. In China, after assessment, surgery can often be scheduled within 1–2 weeks — not guaranteed.",
          "**Cost:** often lower than private care in Europe. For example, a single dental implant at about US$800, against £2,000–2,500 privately in the UK (indicative figures).",
          "**Options:** some treatments, such as proton and carbon-ion therapy or CAR-T, may be easier to reach."
        ]
      },
      {
        id: "how",
        title: "How it works",
        steps: [
          "A first message — no medical records needed.",
          "A remote review of the records by hospital specialists, with the patient’s written consent (usually 5–10 working days).",
          "Written confirmation from the hospital, and a written budget showing expected and worst-case costs. The patient decides — no pressure.",
          "Visa (decided by the embassy), flights and a hotel near the hospital.",
          "Arrival: airport pick-up, coordinator in person, an interpreter at every consultation.",
          "Treatment, with daily visits and a named emergency contact. {{ready:emergencyContact}}",
          "Home: discharge pack and follow-up calls. {{ready:postReturnCalls}}"
        ]
      },
      {
        id: "safety",
        title: "Safety",
        list: [
          "Fitness to travel is checked by doctors first. If the trip isn’t safe, or isn’t likely to help, we say so — in writing.",
          "In a medical emergency in China, the hospital and the ambulance service (**120**) act first. Our team never replaces them.",
          "The patient can stop at any point, even after meeting the surgeon."
        ]
      },
      {
        id: "money",
        title: "Money",
        list: [
          "Medical fees are paid directly to the hospital — never through us.",
          "Our service fee is agreed in writing, in advance.",
          "A written budget shows expected and worst-case costs, line by line. Nothing is added without the patient’s written agreement.",
          "No money from hospitals: we take no commission, referral fee or other payment from any hospital.",
          "We don’t arrange loans or finance.",
          "All prices are indicative until the hospital’s written quote."
        ]
      },
      {
        id: "family",
        title: "For the family: what you’ll be told, and who decides",
        paragraphs: ["The patient decides what we may tell you. Before the trip, they choose a main family contact — and a second one, if they wish — and what we may share:"],
        list: [
          "**Practical news only** — arrival, appointment times, where they are.",
          "**General progress** — for example, ‘the operation is over and went as planned’.",
          "**Full medical information** — diagnosis, results and treatment, and whether you may speak to the doctors directly."
        ],
        after: "This is written down, signed and dated. The patient can change or withdraw it at any time, and we confirm every change in writing. To protect them, we may ask callers for an agreed password before we share anything. **Paying for the trip doesn’t give anyone a right to the patient’s medical information.** How often you’ll hear from us: {{familyUpdates}}. {{ready:familyUpdates}}"
      },
      {
        id: "disagree",
        title: "When family members disagree",
        paragraphs: [
          "Families don’t always agree — about whether to go, which treatment to choose, or when to come home. We listen to everyone, but we don’t take sides and we don’t put pressure on anyone. With the patient’s permission, we can set up a call with the doctor, so that everyone hears the same information.",
          "A patient who is able to decide has the final say. If they can’t decide for themselves, the hospital follows the law and its own procedures, together with any written arrangements the patient has made, such as a power of attorney."
        ]
      },
      {
        id: "emergency",
        title: "If something urgent or serious happens",
        list: [
          "In a medical emergency, the hospital and the ambulance service (**120**) act first.",
          "We contact the emergency contact named on the patient’s form, and share what the patient has agreed to. If the patient’s life is at risk and they can’t consent, doctors and emergency services get the information they need.",
          "After a very serious event, our critical-incident lead keeps you informed, and helps you contact the embassy or consulate and the insurer. {{ready:criticalIncident}}",
          "Contact hours in China: {{inChinaHours}}. During a hospital stay: {{emergencyArrangement}}. {{ready:emergencyContact}}"
        ],
        after: "[The full four-level emergency plan](rights.html#emergencies)"
      },
      {
        id: "gp",
        title: "For the GP or family doctor",
        paragraphs: ["After treatment, the patient brings home a discharge pack including:"],
        list: [
          "English discharge summary and operation notes",
          "Implant Passport: brand, model and Unique Device Identifier (UDI) of any implant {{ready:implantPassport}}",
          "Medicines list with international non-proprietary names (INN) and doses",
          "Scans and X-rays in digital form",
          "A follow-up timetable, and a warning-signs card",
          "A handover letter prepared with the treating hospital, explaining how to contact the treating team through us {{ready:gpLetter}}"
        ],
        after: "We coordinate communication and translation; the doctor at home remains in charge of ongoing clinical care. We understand that you may not be able to take over the care of treatment carried out abroad. If so, please tell the patient before they travel, so that they can make other arrangements."
      },
      {
        id: "questions",
        title: "Questions families often ask us",
        list: [
          "Who exactly will be with my mother or father in hospital?",
          "What happens if they feel unwell at night — who do we call?",
          "How often will we get updates, and from whom?",
          "Who do we pay, and when? What is refundable?",
          "Can we join the video call with the coordinator?"
        ]
      },
      {
        id: "rights",
        title: "The patient’s rights",
        paragraphs: ["The patient can choose the hospital and doctor, refuse any treatment, ask for a second opinion, change their coordinator or interpreter, and pause or cancel our service at any time — even after paying a fee or arriving in China. [The patient’s rights in full](rights.html)"]
      },
      {
        id: "contact",
        title: "Contact",
        list: ["**WhatsApp:** {{whatsapp}}", "**Email:** {{email}}", "**Hours:** {{officeHours}}", "**Complaints:** [our complaints procedure](complaints.html)"]
      }
    ],
    footer: "Figures are indicative and dated; their sources are listed on the website. Website: {{siteUrl}}"
  },

  // ---------------------------------------------------------------------------
  // privacy.html
  // ---------------------------------------------------------------------------
  privacyPage: {
    title: "Privacy and your medical data",
    statusNote: "[Final version TO BE FILLED after a GDPR and PIPL assessment]",
    backBtn: "Back to the main site",
    sections: [
      {
        id: "website",
        title: "What this website does",
        list: [
          "No cookies, no tracking, no analytics.",
          "Nothing is stored in your browser.",
          "The enquiry form doesn’t send anything: it writes a message on your screen, which you can choose to send us yourself by WhatsApp or email.",
          "The form asks only general questions: what you’d like us to do first, where you live, your preferred language, what you’d like help with, roughly which medical records you have (not the records themselves), which city you have in mind, when you hope to travel and for how long, your rough budget, how many people are coming and their age groups, which services and preferences you’d like, and how you’d like us to reply. It doesn’t ask for your name, contact details or medical history.",
          "Some preferences, such as halal food or step-free access, can say something about your religion or your health. They’re optional, so choose only what you’re happy to share. If you send them to us, we use them only to plan your stay.",
          "Please don’t send medical records, scans or passport copies in your first message."
        ]
      },
      {
        id: "contact",
        title: "When you contact us",
        list: [
          "**Who is responsible (the controller):** {{companyName}}, {{registeredAddress}}.",
          "**Why we use your information:** to answer your enquiry and, if you choose, to coordinate your care.",
          "**Legal basis:** [TO BE FILLED after legal review — for example, steps taken at your request before a contract, and your explicit consent for health information]",
          "**Who can see it:** only the team members coordinating your case. [Access controls TO BE FILLED]",
          "**Where it is stored:** [TO BE FILLED]",
          "**How long we keep it:** [TO BE FILLED]"
        ]
      },
      {
        id: "hospitals",
        title: "Sharing with hospitals in China",
        list: [
          "We only share your medical records with a hospital after you have given explicit written consent for that specific hospital.",
          "Sending health information from Europe to China is an international transfer. It must meet the GDPR’s transfer rules and China’s Personal Information Protection Law. [Transfer safeguards TO BE FILLED after legal review]",
          "Interpreters and other service providers receive only what they need, under confidentiality terms. [TO BE FILLED]"
        ]
      },
      {
        id: "family",
        title: "Your family",
        list: [
          "Family members only receive the information you have agreed to in writing, and you can change that at any time.",
          "Someone who pays for your trip doesn’t automatically receive your medical information.",
          "If your life is at risk and you can’t give consent, we may share the information that doctors and emergency services need. We record what we shared, and why."
        ]
      },
      {
        id: "rights",
        title: "Your rights",
        list: [
          "**See your information:** ask for a copy of what we hold about you.",
          "**Correct it:** if anything is wrong or incomplete.",
          "**Delete it:** we delete it, unless the law requires us to keep part of it — invoices, for example, for tax — and we tell you what we keep and why.",
          "**Withdraw your consent** — for example, to sharing with a hospital or with your family — at any time, for the future.",
          "**Decide who in your family is told what:** see [information for families](share.html#family)."
        ],
        after: "We answer within {{dataRequests}}. Contact: {{dataProtectionContact}}. You can also complain to the data protection authority in your country — in the UK, the Information Commissioner’s Office (ICO)."
      },
      {
        id: "records",
        title: "Sharing your records safely",
        paragraphs: [
          "Medical records are never sent through this website. We agree a secure way to share them with you directly. [Secure channel TO BE FILLED]"
        ]
      }
    ]
  },

  // ---------------------------------------------------------------------------
  // rights.html — patient rights, our standards, who is responsible for what
  // ---------------------------------------------------------------------------
  rightsPage: {
    title: "Your rights and our standards",
    intro: "What you can always decide for yourself, how we look after you, and who is responsible for what. It’s written for patients and for the families supporting them, and the same commitments are in your contract.",
    levelLabels: { level: "Level", when: "When", you: "What you do", we: "What we do" },
    sections: [
      {
        id: "rights",
        title: "Your rights",
        blocks: [
          { p: "As our patient, you have the right to:" },
          { list: [
            "**Choose your hospital and your doctor.** We give you options and honest information; the choice is yours. Hospitals decide which doctors are available, and we tell you if a doctor you ask for isn’t.",
            "**Say no to a treatment** — before you travel, after you arrive, or on the day itself.",
            "**Ask for a second opinion** from another doctor, in China or at home. We help you arrange it; the doctor’s fee is paid to them.",
            "**Pause or cancel our service** at any time. Refunds follow the stages set out in your contract.",
            "**Change your coordinator or interpreter** without having to give a reason. {{ready:staffChange}}",
            "**Say no to any extra service.** Nothing is added without your written agreement.",
            "**See every cost, and get proof of every payment:** receipts from us, and the hospital’s official invoices — we help you ask for itemised ones.",
            "**See, correct or ask us to delete your personal information,** as the law allows. [Privacy and your data](privacy.html)",
            "**Decide what your family is told** — and change your mind at any time. [Information for families](share.html#family)"
          ], style: "check" },
          { note: "None of these rights ends because you’ve paid our fee, arrived in China or booked a hotel." }
        ]
      },
      {
        id: "decide",
        title: "If you can’t decide for yourself for a while",
        blocks: [
          { p: "Hospitals in China usually ask patients to name someone who can sign forms for them if needed — while they’re under anaesthetic, for example. Choose this person before you travel; usually it’s a relative or friend who comes with you. If you’re travelling alone, tell us: we ask the hospital in advance how consent would work, and write down what they say." },
          { p: "If you’ve made arrangements at home, such as a lasting power of attorney, tell us. With your consent, we share them with the hospital and ask how it would treat them. **Our staff never sign medical consent forms on your behalf.**" }
        ]
      },
      {
        id: "your-pace",
        title: "Your pace — and your feelings",
        blocks: [
          { p: "Fear, loneliness, regret, second thoughts: they’re normal when you’re ill and far from home. You don’t have to hide them from us." },
          { list: [
            "**No deadlines from us.** We never rush you into a medical decision. If a hospital or an airline sets a date, we explain it — and if it passes, we look for another.",
            "**Ask as often as you need.** The fifth time is as welcome as the first. We write the answers down, so you can read them again.",
            "**Questions prepared together.** Before an operation, your coordinator helps you write down what you want to know. The doctor — not us — explains the risks.",
            "**Say ‘pause’.** Any conversation or decision can wait until you’re ready — unless a doctor says it can’t safely wait. Then we tell you exactly what the doctor said about timing.",
            "**A different person, if it isn’t working.** Ask for another coordinator or interpreter. {{ready:staffChange}}",
            "**Real help if it gets too much.** We’re not counsellors or psychologists, and we won’t pretend to be. If you feel overwhelmed or very low, we help you reach a professional: the hospital’s doctors, or a mental health service that speaks your language. {{ready:mentalHealthReferral}}"
          ] },
          { note: "If you’re thinking about harming yourself, tell the hospital staff straight away or call **120** — and tell us, so that we can help you get support." }
        ]
      },
      {
        id: "interpreting",
        title: "How we interpret",
        blocks: [
          { p: "In a hospital, one wrong word can matter. This is the standard every interpreter we work with is held to. {{ready:interpreterStandard}}" },
          { list: [
            "**Qualified for medicine:** assessed in medical English and Chinese, trained in interpreting ethics, and bound by confidentiality. Qualifications: [TO BE FILLED]. We don’t use family members or untrained staff to interpret consent conversations.",
            "**Every word, nothing added:** they interpret everything that’s said, as it’s said — without adding, leaving out, softening or changing what the doctor or you say.",
            "**No advice of their own:** if you ask an interpreter what they think, they put the question to the doctor.",
            "**Asking until it’s clear:** if a term isn’t clear, they ask the doctor to explain it; if you’d like something said more simply, they ask for that too."
          ] },
          { h: "Checked twice, and written down" },
          { p: "In important conversations, we double-check six things and give them to you in writing — in English and in Chinese, so that the hospital can confirm them:" },
          { list: [
            "The name of your diagnosis",
            "Your medicines: international generic names (INN) and doses",
            "The operation or treatment plan",
            "The risks, and the alternatives",
            "Exactly what you’re consenting to",
            "Your aftercare instructions"
          ], style: "check" },
          { h: "Say it back" },
          { p: "At the end of an important conversation, we ask you to tell us in your own words what you understood. It isn’t a test of you — it’s a test of us." },
          { h: "Mistakes are corrected openly" },
          { p: "If an interpreting error comes to light, we correct it with the doctor straight away, tell you, and record it." },
          { h: "Consent forms" },
          { p: "Consent forms in Chinese hospitals are usually in Chinese. Your interpreter goes through them with you clause by clause, and you can ask for time before you sign. A written English translation of key documents: {{ready:writtenTranslation:available}}" },
          { h: "Languages and choice" },
          { list: [
            "Interpreting between English and Chinese.",
            "German and French: {{ready:otherLanguages:available}}",
            "A female or male interpreter on request: {{ready:staffGender:available}}",
            "A different interpreter at any time: {{ready:staffChange:available}}"
          ] }
        ]
      },
      {
        id: "money",
        title: "Money: no surprises",
        blocks: [
          { p: "Before you commit, you get a written budget with two columns — what we expect, and the worst case we can reasonably foresee. Each kind of cost is on its own line:" },
          { list: [
            "Hospital fees, from the hospital’s written quote — paid directly to the hospital",
            "Our coordination fee",
            "Accommodation, and local transport",
            "Interpreting beyond your package",
            "Medicines to take home",
            "Extra days, if your recovery takes longer",
            "Changing your flights — the airline’s fees under your fare rules",
            "Visa fees, and travel insurance",
            "Bank and currency-exchange charges"
          ], style: "dots" },
          { p: "The worst case isn’t a ceiling: it’s the most we can foresee from the hospital’s information. If anything new comes up, you get a revised budget within {{budgetUpdate}} — before you agree to anything." },
          { list: [
            "**Nothing extra without your written agreement.** Our staff earn no commission on extras.",
            "**No fear, no loans.** We never use fear to sell a treatment. We don’t arrange loans or finance, and we earn nothing from them. If paying for treatment in China would mean borrowing, we’ll talk honestly with you about whether it’s the right step — including options at home.",
            "**Compare freely.** Take our budget to anyone; get other quotes and other medical opinions. We’ll send you the documents you need.",
            "**Exchange rates.** Hospitals in China charge in yuan (¥). Your bank sets the rate and its fees. Your budget shows the rate we used, and what a 5% change would mean for your total.",
            "**Proof of every payment.** Receipts from us for our fees, and the hospital’s official invoices for medical fees."
          ] },
          { p: "[See a sample budget](#sample)" }
        ]
      },
      {
        id: "preferences",
        title: "Food, faith, privacy: what matters to you",
        blocks: [
          { p: "Before you travel, we ask about the things that make a stay in hospital bearable — and we tell you honestly what we can and can’t arrange." },
          { list: [
            "**Food and allergies** — including allergies to medicines or latex",
            "**Faith and prayer** — prayer times, a quiet place, religious items, modesty",
            "**Women or men** — whether you’d prefer a female or male interpreter or coordinator, and whether the hospital can offer a female or male doctor or nurse",
            "**Sleep** — a quiet room, a softer mattress, your usual routine",
            "**Mobility** — a wheelchair, stairs, the bathroom, getting in and out of cars",
            "**Hearing and sight** — written notes, large print, sign language",
            "**Privacy and personal space** — who is in the room, being touched, visitors, photographs",
            "**How much you want to know** — some people want every detail; others want the main points"
          ], style: "dots" },
          { p: "For each one, you get a written answer before you book:" },
          { defs: [
            { term: "Arranged", text: "confirmed with the hotel or the hospital." },
            { term: "We’ll try", text: "likely, but not guaranteed." },
            { term: "Not possible", text: "and what we suggest instead." }
          ] },
          { h: "What we’ll tell you before you book, not after you arrive" },
          { list: [
            "On general wards, rooms are often shared; a private room usually costs extra.",
            "Hospital food is mostly Chinese. We plan your meals with you.",
            "Interpreters for European sign languages are very hard to find in China — tell us early if you use one.",
            "Hospitals assign doctors and nurses, so a request for a female or male clinician can’t always be met."
          ], style: "dots" },
          { h: "What we can arrange" },
          { list: [
            "A female or male interpreter or coordinator, on request: {{ready:staffGender:available}}",
            "Halal, kosher or vegetarian food and a place to pray, checked in each city: {{ready:faithAndDiet:available}}",
            "Wheelchair-accessible transport: {{ready:accessibleTransport:available}}"
          ] }
        ]
      },
      {
        id: "emergencies",
        title: "Emergencies: four levels, and who does what",
        blocks: [
          { p: "Our team doesn’t replace ambulance crews, doctors or the police. Our job is to make sure the right people are called, that everyone understands each other, and that your family hears from us as you’ve agreed." },
          { levels: [
            { level: "1", tone: "calm", title: "An everyday question", when: "About an appointment, your hotel, your medicines list, or getting around.", you: "Message or call your coordinator.", we: "Reply within our contact hours: {{inChinaHours}}." },
            { level: "2", tone: "watch", title: "Your condition changes", when: "New or worse pain, a temperature, feeling unwell, a side effect.", you: "In hospital: press the call button or tell a nurse straight away. At the hotel: call your coordinator — and if you can’t reach us quickly, or it feels serious, treat it as level 3.", we: "Contact the treating team, interpret, arrange for you to be seen, and keep a written record." },
            { level: "3", tone: "urgent", title: "A serious medical emergency", when: "Chest pain, difficulty breathing, heavy bleeding, collapse, signs of a stroke, a severe allergic reaction.", you: "Call **120** for an ambulance, or alert hospital staff — **before** you call us. Then call your emergency contact: {{emergencyArrangement}} {{ready:emergencyContact}}", we: "Come to the hospital that receives you as quickly as we can, interpret, inform your nominated family contact as you’ve agreed, and contact your insurer if you’ve asked us to." },
            { level: "4", tone: "critical", title: "A critical incident", when: "A death, a life-threatening event, a serious accident or crime, or a patient we can’t reach or find.", you: "Families: contact us, and your embassy or consulate.", we: "Our critical-incident lead takes charge of our side: working with the hospital, the police (**110**) and your embassy or consulate, keeping your family informed, and contacting your insurer. {{ready:criticalIncident}}" }
          ] },
          { h: "Contact hours, honestly" },
          { p: "We’re not a 24-hour service unless we say so here. Contact hours in China: {{inChinaHours}}. During a hospital stay: {{emergencyArrangement}}. Outside these hours, use the hospital’s call button or call **120**. Messages sent outside our hours are read when we’re next on duty." },
          { h: "If we can’t reach you" },
          { p: "Before you travel, we agree with you when we’ll check in. If you miss a check-in and we can’t reach you by phone or WeChat, we contact your hotel and the hospital, then your nominated emergency contact. If we still can’t find you within [TO BE FILLED: number of hours], we report it to the police and to your embassy or consulate." }
        ]
      },
      {
        id: "worst",
        title: "If the worst happens",
        blocks: [
          { p: "This is hard to write, and hard to read. But you and your family deserve to know before you travel, not afterwards." },
          { p: "If a patient dies in China, the hospital issues a medical certificate of death, and the local authorities and the patient’s embassy or consulate must be informed. The family then has decisions to make — about bringing the patient home, or about a funeral in China. Repatriation can take time and cost a great deal; whether travel insurance pays depends on the policy." },
          { p: "**What we do:** our critical-incident lead supports your family — interpreting, liaising with the hospital, the authorities, the embassy or consulate and the insurer, and helping with the paperwork. {{ready:criticalIncident}} We can’t make decisions on your family’s behalf, and the costs are paid by the estate, the family or the insurer — not by us, unless your contract says otherwise." },
          { p: "**Before you travel:** check that your travel insurance covers repatriation, including after planned treatment abroad; tell us who your next of kin is; and consider telling them your wishes." }
        ]
      },
      {
        id: "after",
        title: "After you go home: continuity of care",
        blocks: [
          { p: "Before you travel, we ask about your follow-up at home: who your doctor is, whether you can get check-ups and physiotherapy nearby, and how long you’d wait. If the treatment needs follow-up you couldn’t get at home, we tell you before you decide." },
          { list: [
            "**Your discharge pack:** English discharge summary, medicines list with international generic names (INN) and doses, Implant Passport {{ready:implantPassport}}, scans, and a follow-up timetable.",
            "**A handover letter for your doctor at home,** prepared with the treating hospital. {{ready:gpLetter}}",
            "**Your follow-up calendar:** dates for stitches, check-ups, scans and rehabilitation, and when each medicine ends.",
            "**A warning-signs card** from your treating doctor, in English: the symptoms that need urgent attention, and where to go — your emergency number (999 in the UK, 112 in the EU), urgent care, or your GP.",
            "**Help contacting your doctor at home.** We help, but we can’t guarantee they’ll agree to see you or take over your care. Please ask them before you travel.",
            "**Follow-up calls:** {{postReturnCheckins}}. {{ready:postReturnCalls}}"
          ] },
          { note: "**Who does what:** we coordinate — documents, translations, appointments, and passing questions between your doctors. The medical follow-up is done by doctors: your doctor at home, and the treating hospital if it offers remote follow-up (usually for a fee, which the hospital sets)." }
        ]
      },
      {
        id: "saying-no",
        title: "When we say no — and what happens next",
        blocks: [
          { p: "Sometimes the risks of travelling to China clearly outweigh the likely benefits. Then we’ll advise you not to go — even if you’d like to, and even though it means we don’t earn a fee. These judgements rest on doctors’ advice: your own doctor’s, the hospital’s and, in borderline cases, an independent doctor who advises us. {{ready:medicalAdviser}}" },
          { h: "We’ll advise you not to travel if, for example:" },
          { list: [
            "You’re not fit for a long-haul flight, or you need urgent treatment that shouldn’t wait.",
            "You can be treated at home soon enough, at a similar cost.",
            "The hospital declines your case, or doesn’t think the treatment is likely to help you.",
            "You’d need close follow-up afterwards that you couldn’t get at home.",
            "Paying would mean borrowing money you can’t afford to repay.",
            "You tell us — or it becomes clear — that someone else is pushing you to go."
          ], style: "dots" },
          { h: "If we say no, we will:" },
          { list: [
            "Explain why, in writing.",
            "Encourage you to talk to your own doctor — and, if it’s urgent, to get care at home now.",
            "Refund what you’ve paid us for services we haven’t provided, as set out in your contract.",
            "Return or delete your documents, as you ask.",
            "Never suggest that you delay treatment at home while you ‘wait for China’."
          ], style: "check" }
        ]
      },
      {
        id: "our-people",
        title: "Our people: what they will and won’t do",
        blocks: [
          { list: [
            "**You always know who’s looking after you:** a named coordinator and a named backup, introduced before you travel. {{ready:backupCoordinator}} If your coordinator is ill or away, the backup takes over with your notes, so you don’t have to start again.",
            "**Checked before they meet you:** background checks {{ready:backgroundChecks}}, signed confidentiality and conduct agreements and, for interpreters, an assessment of their medical language. {{ready:interpreterStandard}}"
          ] },
          { h: "Our staff will never:" },
          { list: [
            "Ask you for cash, or for a payment to their own account",
            "Accept tips, commissions or gifts from hospitals, hotels, pharmacies or shops",
            "Recommend a business because they gain from it",
            "Hold on to your passport, bank cards or PIN numbers",
            "Pass on your information without your consent"
          ], style: "x" },
          { h: "Your belongings" },
          { p: "If you hand us anything for safekeeping — during an operation, for example — we list it, we both sign, and we return it against your signature." },
          { p: "If anyone on our team falls short of this, please tell us: [our complaints procedure](complaints.html)." }
        ]
      },
      {
        id: "who-is-responsible",
        title: "Who is responsible for what",
        blocks: [
          { p: "Travelling for treatment involves many organisations. Here is who decides what — and what we do." },
          { table: {
            head: ["Matter", "Who decides, or is responsible", "What we do", "Good to know"],
            rows: [
              ["Diagnosis, treatment and results", "The hospital and your doctors, with you", "Arrange appointments, interpret, help you prepare questions", "We aren’t a healthcare provider, and no one can guarantee a result."],
              ["Medical fees and hospital refunds", "The hospital, under its own rules", "Show you the written quote; help you ask for refunds and itemised invoices", "Paid directly to the hospital, never through us."],
              ["Our service fee and refunds", "Us, under our contract", "A fixed fee in writing; refunds by stage", "Refund policy: {{refundPolicyLink}}"],
              ["Visa", "The Chinese embassy or consulate decides; you apply", "A document checklist, and the hospital’s invitation letter", "No one can guarantee a visa."],
              ["Flights, changes and help at airports", "The airline, under your fare rules", "Help you change bookings and request wheelchair help", "Change fees are set by the airline."],
              ["Fitness to fly after treatment", "Your treating doctor, and the airline", "Get the doctor’s letter and any medical form the airline needs", "Some airlines need forms several days ahead."],
              ["Travel and medical insurance", "Your insurer, under your policy", "Give you questions to ask, and the documents your insurer needs", "We can’t advise on insurance. Many policies exclude planned treatment abroad — check in writing."],
              ["Accommodation and transport", "The hotel or transport company", "Book, check and rebook", "Accessible rooms and vehicles are confirmed in writing."],
              ["Exchange rates and bank charges", "Your bank or card provider", "Show the rate used in your budget", "Rates change every day."],
              ["Emergencies", "Ambulance (120), hospitals, police (110)", "Call for help, interpret, inform your family as agreed", "We don’t replace the emergency services."],
              ["Help from your government", "Your embassy or consulate", "Help you and your family contact them", "What consular staff can do is set by your government."],
              ["Your personal information", "Us, as the data controller", "Answer your requests within {{dataRequests}}", "[Privacy and your data](privacy.html)"]
            ]
          } }
        ]
      },
      {
        id: "complaints",
        title: "If our service lets you down",
        blocks: [
          { p: "Tell your coordinator, or contact our complaints lead directly. During your trip we respond within {{tripIssueResponse}}; a written complaint gets a full written answer within {{complaintResponse}}. [Our complaints procedure](complaints.html)" }
        ]
      }
    ]
  },

  // ---------------------------------------------------------------------------
  // complaints.html — service failures and complaints
  // ---------------------------------------------------------------------------
  complaintsPage: {
    title: "If our service lets you down",
    intro: "We’ll get things wrong sometimes. When we do, you deserve more than ‘we’ll do our best’. Here is exactly what happens: who handles it, how quickly, and what you can expect.",
    sections: [
      {
        id: "what",
        title: "What you can complain about",
        blocks: [
          { list: [
            "An interpreter who is late, or doesn’t come",
            "A missed airport pick-up",
            "The wrong accommodation, or a room that isn’t as promised — not accessible, for example",
            "The way someone on our team treated you",
            "A fee you don’t agree with",
            "Any part of our service that falls short of what we promised",
            "How we handled your personal information"
          ], style: "dots" },
          { note: "Complaining never affects the care and support you receive from us." }
        ]
      },
      {
        id: "how",
        title: "How to tell us",
        blocks: [
          { list: [
            "**On the spot:** tell your coordinator, or call the number you were given for your trip.",
            "**If you’d rather not speak to your coordinator:** contact our complaints lead directly — {{complaintsLead}}, {{complaintsContact}}. The complaints lead is never your own coordinator.",
            "**In any way that suits you:** by phone, message, email or in person. You don’t have to put it in writing.",
            "**Someone can complain for you:** a family member or friend, with your permission."
          ] }
        ]
      },
      {
        id: "when",
        title: "What happens, and when",
        blocks: [
          { steps: [
            "**During your trip,** we respond within {{tripIssueResponse}}, and put things right or arrange an alternative (see below).",
            "**We acknowledge your complaint** within {{complaintAcknowledge}}, and tell you who is handling it.",
            "**We look into it:** we talk to you and to the staff involved, and check our records.",
            "**You get a full written answer** within {{complaintResponse}}. If we need longer, we tell you why, and by when.",
            "**The answer explains** what we found, what we’re doing about it, any refund or compensation, and what we’ve changed so that it doesn’t happen again."
          ] }
        ]
      },
      {
        id: "straight-away",
        title: "What we do straight away",
        blocks: [
          { table: {
            head: ["If…", "What we do straight away", "Costs"],
            rows: [
              ["Your interpreter is late, or doesn’t come", "Your coordinator interprets or arranges interpreting by phone, asks the doctor to wait or rebook, and sends a replacement interpreter as soon as possible.", "If an appointment is missed because of us, we pay any rebooking fee."],
              ["Nobody meets you at the airport", "We call you, and send a car or arrange a licensed taxi to your hotel.", "We repay the fare against a receipt."],
              ["Your accommodation is wrong", "We fix it, or move you — the same day where possible.", "If it was our mistake, we pay the extra cost of the move."],
              ["You’re unhappy with how someone treated you", "We apologise, and offer a different coordinator or interpreter if you’d like one. {{ready:staffChange}}", "—"],
              ["You don’t agree with one of our fees", "We stop collecting the disputed amount, and give you a written breakdown within {{budgetUpdate}}.", "You pay nothing in dispute until it’s resolved."],
              ["Our service falls below what we promised", "We put it right wherever we can, and record what happened.", "A refund under our contract — see below."]
            ]
          } },
          { p: "[Final wording TO BE FILLED after legal review — the contract sets out the exact amounts.]" }
        ]
      },
      {
        id: "refunds",
        title: "Refunds and compensation: what they’re based on",
        blocks: [
          { list: [
            "**Our fees:** if we don’t deliver part of the service you paid for, we refund that part. Refund policy: {{refundPolicyLink}}",
            "**Costs our mistakes caused** — a taxi, an extra hotel night, a rebooking fee — repaid against receipts.",
            "**Other losses** are handled under our contract and the law. Your legal rights as a consumer are not affected.",
            "**Hospital fees** are refunded by the hospital, under its own rules. We help you ask and interpret for you, but we can’t decide them."
          ] }
        ]
      },
      {
        id: "escalation",
        title: "If you’re not satisfied with our answer",
        blocks: [
          { steps: [
            "**Your coordinator** — for anything that can be put right on the spot.",
            "**Our complaints lead:** {{complaintsLead}} — who reviews what happened and answers you in writing.",
            "**A further review:** {{complaintsEscalation}} looks at your complaint again and replies in writing.",
            "**An independent body:** {{externalComplaintsBody}} {{ready:externalComplaints}}"
          ] },
          { p: "You can also contact the consumer protection authority in your country, or go to court. Using our complaints procedure doesn’t take away either option." },
          { note: "**Complaints about medical care** are a matter for the hospital. We help you raise them with the hospital’s patient relations office, and interpret for you." }
        ]
      },
      {
        id: "learning",
        title: "What we do with complaints",
        blocks: [
          { p: "Every complaint is recorded, and we review them regularly to fix the cause, not just the case. Your personal details are used only to handle your complaint." }
        ]
      },
      {
        id: "contact",
        title: "Contact",
        blocks: [
          { list: ["**Complaints lead:** {{complaintsLead}}", "**How to reach them:** {{complaintsContact}}", "**Data protection:** {{dataProtectionContact}}"] }
        ]
      }
    ]
  }
};
