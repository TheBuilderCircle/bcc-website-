/** Conference programme for Friday 11 December 2026, from "BCC_program_outline.pdf".
 * Internal team rows (volunteers, hospitality, protocol) are left out; this is the
 * public-facing agenda. */

export type ProgrammeKind =
  | "Registration"
  | "Opening"
  | "Keynote"
  | "Panel"
  | "Startup spotlight"
  | "Partner stage"
  | "Talk"
  | "Workshop"
  | "Masterclass"
  | "Lunch"
  | "Break"
  | "Closing"
  | "Networking";

export type ProgrammeRow = {
  time?: string;
  text: string;
  who?: string;
};

export type ProgrammeTrack = {
  label: string;
  title: string;
  detail?: string;
  who: string;
};

export type ProgrammeSegment = {
  start: string;
  end: string;
  kind: ProgrammeKind;
  title: string;
  /** Panel or session topic, set in italic under the title. */
  topic?: string;
  summary?: string;
  rows?: ProgrammeRow[];
  tracks?: ProgrammeTrack[];
};

/** Logistics segments are shown quieter than the sessions. */
export const quietKinds: ProgrammeKind[] = ["Registration", "Lunch", "Break", "Networking"];

export const programmeMeta = {
  date: "Friday, 11 December 2026",
  venue: "Ghana Shippers' House, Ridge, Accra",
  theme: "Powering Blockchain Innovation: Ghana's Next Digital Opportunity",
};

export const programme: ProgrammeSegment[] = [
  {
    start: "8:00 AM",
    end: "9:00 AM",
    kind: "Registration",
    title: "Registration, exhibition and media engagement",
    summary:
      "Badge collection, partner booths, guest introductions and interviews, and the speaker and VIP reception.",
  },
  {
    start: "9:00 AM",
    end: "9:15 AM",
    kind: "Opening",
    title: "Official opening",
    rows: [
      {
        time: "9:00",
        text: "Opening, welcome and housekeeping",
        who: "MCs: Angela Akua Asante (Triple A) and Amoaning Samuel (Entamoty)",
      },
      { time: "9:05", text: "Official opening remarks", who: "Kwame Stalwart" },
      {
        time: "9:10",
        text: "Introduction to The Builders Circle Ghana and BCCG 2026, with a short showcase of TBC Ghana's blockchain education and ecosystem work",
        who: "Peter Ayea Okai",
      },
    ],
  },
  {
    start: "9:15 AM",
    end: "9:40 AM",
    kind: "Keynote",
    title: "Keynote presentations",
    rows: [
      {
        time: "9:15",
        text: "Keynote 1: The Evolution of Finance, from Traditional Banking to Digital Assets",
        who: "Philip Kwaw Sebuabe, Bank of Ghana",
      },
      {
        time: "9:25",
        text: "Special Guest of Honour speech: Powering Blockchain Innovation, Ghana's Next Digital Opportunity",
        who: "Hon. Seth E. Terkper, Presidential Advisor on Economy",
      },
      { time: "9:35", text: "Keynote reflections, transition and audience engagement", who: "MC" },
    ],
  },
  {
    start: "9:40 AM",
    end: "10:20 AM",
    kind: "Panel",
    title: "Panel 1",
    topic: "The Future of Work in the Age of Blockchain, AI and Digital Innovation",
    rows: [
      { time: "9:40", text: "Panel introduction and speaker introductions", who: "Moderator: Suhuyini Hussein" },
      {
        time: "9:45",
        text: "Panel discussion",
        who: "Derek Kweku Degbe (Chainalysis), Prof. Delali Kwasi Dake (UEW), Carlos Amoako (AlphaVecta Technologies), Isaac Aboah (YARA). Moderator: Suhuyini Hussein",
      },
      { time: "10:15", text: "Audience Q&A and transition", who: "Moderator" },
    ],
  },
  {
    start: "10:20 AM",
    end: "10:33 AM",
    kind: "Startup spotlight",
    title: "Startup and product spotlight I",
    rows: [{ text: "SikaDesk", who: "Emmanuel Kusi" }],
  },
  {
    start: "10:33 AM",
    end: "11:15 AM",
    kind: "Panel",
    title: "Panel 2",
    topic: "The State of Crypto in Ghana: Opportunities, Challenges and the Road Ahead",
    rows: [
      { time: "10:33", text: "MC introduces and invites the Panel 2 moderator", who: "MC" },
      { time: "10:35", text: "Moderator introduces speakers and frames the discussion", who: "Elorm Ofori" },
      {
        time: "10:40",
        text: "Panel discussion",
        who: "Benjamin Anderson, Joseph Mills, Nathaniel Dwamena, Emmanuel Aidoo (Ekow Reel), Crypto Popo. Moderator: Elorm Ofori",
      },
      { time: "11:10", text: "Audience Q&A", who: "Moderator" },
    ],
  },
  {
    start: "11:15 AM",
    end: "11:37 AM",
    kind: "Partner stage",
    title: "Stellar partner stage presentation",
    summary: "Blockchain infrastructure, innovation and ecosystem applications.",
    rows: [{ text: "Stellar stage presentation", who: "Joojo Ocran" }],
  },
  {
    start: "11:37 AM",
    end: "11:55 AM",
    kind: "Talk",
    title: "African SME trade spotlight",
    topic:
      "The Future of African SME Trade: Export Financing, Cross-Border Payments and Opportunities for Blockchain Innovation",
    rows: [{ text: "Speaker", who: "Peter Adetor, ASSETS Africa" }],
  },
  {
    start: "11:55 AM",
    end: "12:10 PM",
    kind: "Startup spotlight",
    title: "Startup and product spotlight II",
    rows: [
      { time: "11:55", text: "BlockFinaX", who: "Anthony K. Kumako, CEO" },
      { time: "12:00", text: "Learnway", who: "Francis Owusu Mensah" },
      { time: "12:05", text: "Hopeum", who: "Ryan Nii Akwei Brown, CEO" },
    ],
  },
  {
    start: "12:10 PM",
    end: "1:00 PM",
    kind: "Lunch",
    title: "Lunch, networking and exhibition",
    summary:
      "Lunch and refreshments, the partner and startup exhibition, ecosystem networking and media interviews.",
  },
  {
    start: "1:00 PM",
    end: "3:00 PM",
    kind: "Workshop",
    title: "Parallel technical and professional workshops",
    rows: [
      { time: "1:00", text: "Workshop introduction and participant orientation", who: "Workshop facilitators" },
      { time: "2:40", text: "Practical exercise, questions and workshop takeaways", who: "Workshop facilitators" },
    ],
    tracks: [
      {
        label: "Workshop A",
        title: "Trade Finance and Tokenization: Unlocking New Opportunities in Digital Assets",
        detail: "1:10 to 2:40 PM",
        who: "Norbert Dziwornu and Muntala Piniyini Shaibu. Support: Anthony K. Kumako",
      },
      {
        label: "Workshop B",
        title: "Building on Blockchain: Smart Contracts, Blockchain Architecture and Web3 Development Tools",
        detail: "1:10 to 2:40 PM",
        who: "Baah Kusi. Support: Kaleel Nnyuiela",
      },
    ],
  },
  {
    start: "3:00 PM",
    end: "3:20 PM",
    kind: "Break",
    title: "Refreshments and exhibition",
    summary: "Refreshments, exhibition engagement and the move to the final masterclasses.",
  },
  {
    start: "3:20 PM",
    end: "4:30 PM",
    kind: "Masterclass",
    title: "Parallel masterclasses",
    rows: [
      { time: "3:20", text: "Workshop introduction and participant orientation", who: "Workshop facilitators" },
      { time: "4:20", text: "Participant assessment and practical exercise", who: "Workshop facilitators" },
    ],
    tracks: [
      {
        label: "Masterclass A",
        title: "Introduction to the Agentic Economy",
        detail: "3:30 to 4:20 PM",
        who: "Jovells Appiah. Support: Samuel Akpah",
      },
      {
        label: "Masterclass B",
        title: "Understanding the Digital Asset Economy",
        detail:
          "Opens with \"What is the Blockchain?\" (3:30 to 3:40 PM), then a practical demonstration of digital assets, wallets and transactions (3:40 to 4:20 PM)",
        who: "Emmanuel Aidoo (Ekow Reel) and Elisha Owusu Akyaw, Blockchain.com",
      },
    ],
  },
  {
    start: "4:30 PM",
    end: "4:45 PM",
    kind: "Closing",
    title: "Official closing and appreciation",
    rows: [
      { time: "4:30", text: "Workshop highlights and key conference takeaways", who: "MC and rapporteur" },
      { time: "4:35", text: "Partner, speaker and stakeholder appreciation", who: "TBC Ghana leadership, Mailiana Zonky" },
      { time: "4:40", text: "Closing remarks and official photographs", who: "Mailiana Zonky and MC" },
    ],
  },
  {
    start: "4:50 PM",
    end: "5:00 PM",
    kind: "Networking",
    title: "Post-conference ecosystem networking",
    summary:
      "Open networking, partner, investor and startup connections, media interviews and final photographs.",
  },
];
