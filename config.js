/* =====================================================================
 *  EVENT CONFIGURATION — the ONLY file you need to edit for content.
 *  Change times, wording, names or acknowledgements here; every part of
 *  the pass, the e-brochure and the saved souvenir image reads from it.
 * ===================================================================== */
window.EVENT = {
  // ---- Backend --------------------------------------------------------
  // Leave empty ("") to run the PROTOTYPE with fictional data (mock-api.js).
  // For production, paste the Apps Script Web App URL ending in /exec.
  apiUrl: "https://script.google.com/macros/s/AKfycbw0mwZ45Hw4aAmMwiFAGd7NIRpbkV00EKdMp_z8_UsC6FziAsSTcfYaLNNmIAH5rpOM/exec",
  // From when guests may tear off their stub at the hall door (Malaysia time).
  // The prototype ignores this so you can test any day.
  tearOpensAt: "2026-12-01T00:00:00+08:00",   // TEST ONLY. Real: 2026-12-17T13:00:00+08:00

  // ---- Identity -------------------------------------------------------
  shortTitle: "A Conversation with Tan Sri Lim Kit Siang",
  topic: "Legal Education, Parliamentary Scrutiny, and the Malaysian Constitution",
  passSeries: "LKS26",                    // prefix shown on pass numbers
  hostedBy: "ATC Penang Law Society",
  supportedBy: "ATC Penang",

  // ---- When & where ---------------------------------------------------
  dateLabel: "Thursday, 17 December 2026",
  dateShort: "17 DEC 2026",
  timeLabel: "1.30 pm – 4.30 pm",
  venue: "Lecture Hall 1, Level 1",
  venueSub: "ATC Penang",
  // Used to highlight the current programme item on the day (Malaysia time).
  eventDateISO: "2026-12-17",
  timezoneOffset: "+08:00",

  // ---- Speakers -------------------------------------------------------
  // Bios are DRAFTS written for the prototype: please have them checked
  // (ideally approved by each speaker's office) before going live.
  speakers: [
    {
      key: "lks",
      honorific: "Tan Sri Dato' Seri Utama",
      name: "Lim Kit Siang",
      role: "Guest Speaker",
      photo: "assets/lks.jpg",
      tagline: "Malaysia's longest-serving Leader of the Opposition and the second longest-serving Member of Parliament",
      bio: [
        "Tan Sri Lim Kit Siang spent more than five decades in public life. He represented several constituencies in the Dewan Rakyat and led the Opposition for longer than anyone else in Malaysia's history.",
        "Parliamentary accountability and constitutional government, the subjects of this afternoon's conversation, ran through much of that work."
      ]
    },
    {
      key: "rayer",
      honorific: "YB",
      name: "RSN Rayer",
      role: "Special Guest Speaker",
      photo: "assets/rayer.jpg",
      tagline: "Member of Parliament for Jelutong",
      bio: [
        "RSN Rayer is the Member of Parliament for Jelutong, Penang, and a lawyer by training.",
        "He brings a sitting legislator's view of parliamentary scrutiny and of how legal training carries into public office."
      ]
    }
  ],

  // ---- About ----------------------------------------------------------
  about: [
    "An afternoon dialogue on how lawyers are formed, how Parliament holds power to account, and how the Federal Constitution shapes both.",
    "Organised by the ATC Penang Law Society for students of law and anyone who cares about Malaysia's constitutional future."
  ],
  themes: ["Legal Education", "Parliamentary Scrutiny", "The Malaysian Constitution"],

  // ---- Programme (edit freely; order = display order) ----------------
  // start/end are 24h "HH:MM" Malaysia time; used for the live "Now" marker.
  programme: [
    { start: "13:30", end: "13:50", title: "Registration" },
    { start: "13:50", end: "14:00", title: "Roll call" },
    { start: "14:00", end: "14:10", title: "Welcoming remarks and guest introduction" },
    { start: "14:10", end: "15:40", title: "Moderated dialogue", note: "With Tan Sri Lim Kit Siang and special guest YB RSN Rayer", highlight: true },
    { start: "15:40", end: "16:00", title: "Q&A session" },
    { start: "16:00", end: "16:30", title: "Group photo and presentation of appreciation gifts", note: "Followed by closing remarks" },
    { start: "16:30", end: "17:00", title: "Dismissal", note: "Optional autograph session, subject to the guest speaker's availability" }
  ],
  programmeFootnote: "Programme subject to change.",

  // ---- Acknowledgements ----------------------------------------------
  organisers: [
    { label: "Organised by", name: "ATC Penang Law Society", logo: "assets/law-society-seal.jpg",
      url: "https://www.instagram.com/lawsocietyatcpg_/", linkLabel: "@lawsocietyatcpg_ on Instagram" },
    { label: "Supported by", name: "ATC Penang", logo: "assets/atc-logo.png" }
  ],
  acknowledgements: [
    "Tan Sri Lim Kit Siang, for so generously giving his time and insight.",
    "YB RSN Rayer, for joining us as our special guest speaker.",
    "The management and staff of ATC Penang, for their continued support.",
    "The organising committee and the volunteers on the registration counter."
  ],

  // ---- Souvenir -------------------------------------------------------
  souvenirNote: "Your link stays active until 31 January 2027. Save your pass as an image to keep it forever."
};
