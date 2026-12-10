export type NavItem = {
  label: string;
  href?: string;
  anchor?: string;
};

export const navItems: NavItem[] = [
  { label: "Home", href: "/" },
  { label: "About", href: "/about" },
  // { label: "Experience", anchor: "experiences" },
  { label: "Programme", href: "/programme" },
  { label: "Speakers", href: "/speakers" },
  { label: "Partners", href: "/partners" },
];

/** Home -> "#anchor", any other page -> "/#anchor" */
export function anchorHref(anchor: string, pathname: string) {
  return pathname === "/" ? `#${anchor}` : `/#${anchor}`;
}

export type ExperienceTrack = {
  id: string;
  title: string;
  subLine: string;
  body: string;
};

export const experienceTracks: ExperienceTrack[] = [
  {
    id: "policy-institutional-forum",
    title: "Policy & Institutional Forum",
    subLine: "Where innovation meets governance.",
    body:
      "Executive dialogue, regulatory conversations, institutional briefings and discussions around responsible adoption. For regulators, policymakers, financial institutions, legal professionals, compliance leaders and industry executives.",
  },
  {
    id: "developer-labs",
    title: "Developer Labs",
    subLine: "Where builders go deeper.",
    body:
      "Hands-on workshops, technical education, SDK training, developer programmes and opportunities to connect talent with global blockchain ecosystems. For developers, engineers, technical founders, students and protocol communities.",
  },
  {
    id: "product-marketplace",
    title: "Product Marketplace",
    subLine: "Where technology becomes tangible.",
    body:
      "Discover products, platforms and infrastructure being built across payments, wallets, blockchain applications and emerging digital services.\nExpect demonstrations, onboarding experiences and direct interaction between technology providers and users.",
  },
  {
    id: "startup-capital",
    title: "Start-up & Capital",
    subLine: "Where ideas meet opportunity.",
    body:
      "A meeting point for founders, investors and ecosystem partners.\nStartup showcases, curated introductions, investor conversations and opportunities for emerging companies to present what they are building.",
  },
  {
    id: "university-innovation",
    title: "University Innovation",
    subLine: "Where the next generation enters the ecosystem.",
    body:
      "Connecting universities, researchers and students to blockchain education, research, careers and innovation opportunities.\nCampus engagement begins before the main conference and continues into BCCG.",
  },
];

export type AudienceCard = {
  title: string;
  body: string;
  icon: "gov" | "chart" | "cube" | "person" | "capital" | "search";
  variant: "light" | "dark";
};

export const audienceCards: AudienceCard[] = [
  {
    title: "Government & Institutions",
    body:
      "Regulators, policymakers and public-sector leaders shaping the environment in which innovation develops.",
    icon: "gov",
    variant: "light",
  },
  {
    title: "Finance & Enterprise",
    body:
      "Banks, fintechs, enterprises, SMEs and financial-service providers exploring new technologies and integration opportunities.",
    icon: "chart",
    variant: "dark",
  },
  {
    title: "Blockchain Platforms",
    body:
      "Protocols, exchanges, wallets, payment infrastructure and technology companies building products for African markets.",
    icon: "cube",
    variant: "light",
  },
  {
    title: "Builders & Founders",
    body:
      "Developers, entrepreneurs and startups creating the next generation of applications and businesses.",
    icon: "person",
    variant: "dark",
  },
  {
    title: "Capital",
    body:
      "Venture capital, angel investors, institutional investors and organisations supporting emerging companies.",
    icon: "capital",
    variant: "light",
  },
  {
    title: "Talent & Research",
    body:
      "Universities, researchers, students and professionals looking to build careers, research and skills within the ecosystem.",
    icon: "search",
    variant: "dark",
  },
];

export type PartnerItem = {
  title: string;
  body: string;
};

export const partnerItems: PartnerItem[] = [
  {
    title: "Market Entry",
    body:
      "Position your organisation at the centre of Ghana’s growing blockchain and digital economy.",
  },
  {
    title: "Developer Adoption",
    body:
      "Reach engineers, technical founders and protocol communities building for African markets.",
  },
  {
    title: "Customer Acquisition",
    body:
      "Demonstrate products directly to the institutions, enterprises and users evaluating them.",
  },
  {
    title: "Thought Leadership",
    body: "Shape the conversation on responsible adoption, policy and infrastructure.",
  },
  {
    title: "Talent Recruitment",
    body:
      "Connect with developers, researchers and emerging professionals across the ecosystem.",
  },
  {
    title: "Ecosystem Development",
    body: "Build participation around a defined audience and a measurable outcome.",
  },
];

export const aboutChips: string[] = [
  "Education",
  "Community Development",
  "Talent Development",
  "Innovation",
  "Partnerships",
  "Ecosystem Collaboration",
  "Research & Thought Leadership",
  "Emerging Technology Adoption",
];

export const footerColumns = {
  navigation: [
    { label: "Home", href: "/" },
    { label: "About", href: "/about" },
    { label: "Experience", anchor: "experiences" },
    { label: "Programme", href: "/programme" },
    { label: "Speakers", href: "/speakers" },
    { label: "Partner", href: "/partners" },
    { label: "Register", href: "/register" },
    { label: "FAQ", href: "/faq" },
    { label: "Contact", href: "/contact" },
  ] as NavItem[],
  connect: [
    { label: "X", href: "https://x.com/BCC_Ghana" },
    { label: "LinkedIn", href: "https://www.linkedin.com/company/the-builders-circle-ghana/" },
    { label: "Instagram", href: "https://www.instagram.com/bcc_ghana?cplk=ZDNlZDc0MzIxNw==" },
  ],
};

export type PartnerType =
  | "Official Sponsor"
  | "Official Partner"
  | "Official Networking Partner"
  | "Institutional Partner"
  | "Strategic Partner"
  | "Media Partner"
  | "Creative Partner"
  | "Community Partner";

export type PartnerLinks = {
  linkedin?: string;
  x?: string;
  instagram?: string;
  whatsapp?: string;
  facebook?: string;
  youtube?: string;
};

export type Partner = {
  name: string;
  type: PartnerType;
  /** Short headline describing what the partner does for BCCG. */
  role?: string;
  /** One string per paragraph. */
  description?: string[];
  links?: PartnerLinks;
  src: string;
  /** Tile background: "dark" for logos with white or black-edged artwork, "cream"
   * for logos baked onto an off-white (#faf7f3) background. */
  tone: "light" | "dark" | "cream";
  /** Logo shape: "wide" for wordmarks, "badge" for round or square marks. */
  fit?: "wide" | "badge";
};

export type PartnerGroup = {
  title: string;
  partners: Partner[];
};

/** The official sponsors and partners, from the "OFFICIAL PARTNERS" Drive folder (each
 * logo is cropped from its announcement graphic). Shown first on /partners and right
 * after the date card on the home page. Sponsors come before partners. */
export const officialGroup: PartnerGroup = {
  title: "Official sponsors & partners",
  partners: [
    {
      name: "Stellar",
      type: "Official Sponsor",
      description: [
        "Stellar takes the partner stage at BCCG 2026 with a presentation on blockchain infrastructure, innovation and ecosystem applications, delivered by Joojo Ocran, Africa Lead, Business Development at Stellar Development Foundation.",
      ],
      src: "/partners/official/stellar.png",
      tone: "light",
      fit: "wide",
    },
    {
      name: "Vaulta Digital Assets",
      type: "Official Sponsor",
      src: "/partners/official/vaulta.png",
      tone: "light",
      fit: "wide",
    },
    {
      name: "Sikadesk",
      type: "Official Sponsor",
      description: [
        "Sikadesk co-founder Emmanuel Kusi joins the Trade Finance and Tokenization workshop at BCCG 2026 with a product demonstration of Sikadesk.",
      ],
      src: "/partners/official/sikadesk.png",
      tone: "light",
      fit: "wide",
    },
    {
      name: "Dunia Connect",
      type: "Official Sponsor",
      src: "/partners/official/dunia-connect.png",
      tone: "light",
      fit: "wide",
    },
  ],
};

/** Partner details come from the "BCC Speaker & Partner Assets" sheet (Partners tab). */
export const partnerGroups: PartnerGroup[] = [
  officialGroup,
  {
    title: "Institutional partners",
    partners: [
      {
        name: "International Trade Centre (ITC)",
        type: "Strategic Partner",
        role: "Strategic International Trade & SME Development Partner",
        description: [
          "The International Trade Centre (ITC) is the joint agency of the United Nations and the World Trade Organization, dedicated to strengthening the competitiveness of small and medium-sized enterprises in developing economies. Through trade intelligence, export development, market access initiatives, capacity-building programmes and institutional partnerships, ITC helps businesses participate more effectively in regional and international markets.",
          "With a strong focus on inclusive trade, digital commerce, sustainable value chains and African economic integration, ITC supports enterprises and trade institutions in overcoming barriers to international business and accessing new commercial opportunities.",
        ],
        links: {
          linkedin: "https://www.linkedin.com/company/international-trade-centre",
          x: "https://x.com/ITCnews",
          instagram: "https://www.instagram.com/internationaltradecentre",
        },
        src: "/partners/institutional/international-trade-centre.jpg",
        tone: "light",
        fit: "wide",
      },
      {
        name: "Ghana Fintech and Payments Association",
        type: "Institutional Partner",
        description: [
          "A nonprofit industry association promoting fintech innovation, digital payments, financial inclusion and regulatory engagement in Ghana.",
        ],
        links: {
          linkedin: "https://www.linkedin.com/company/ghana-fintech-and-payments-association",
        },
        src: "/partners/institutional/ghana-fintech-payments-association.png",
        tone: "light",
        fit: "wide",
      },
      {
        name: "Chamber of Digital Assets and Blockchain Innovations (CDABI-GH)",
        type: "Institutional Partner",
        description: [
          "Industry association supporting digital asset regulation, blockchain innovation, compliance education and ecosystem development in Ghana.",
        ],
        links: {
          linkedin:
            "https://www.linkedin.com/company/chamber-of-digital-assets-and-blockchain-innovation",
          x: "https://x.com/cdabighana",
        },
        src: "/partners/institutional/cdabi-ghana.jpg",
        tone: "dark",
        fit: "badge",
      },
      {
        name: "Virtual Asset Service Providers Association Ghana (VASPA Ghana)",
        type: "Institutional Partner",
        description: [
          "Virtual Asset Service Providers Association Ghana (VASPA Ghana) is an industry association representing stakeholders in Ghana's digital asset ecosystem, with activities focused on regulatory engagement, compliance, industry development and professional education.",
        ],
        src: "/partners/institutional/vasp-ghana.jpg",
        tone: "light",
        fit: "badge",
      },
      {
        name: "Africa Blockchain Institute (ABI)",
        type: "Strategic Partner",
        description: [
          "Africa Blockchain Institute (ABI) is Africa's foremost blockchain think tank, dedicated to addressing critical blockchain policy gaps, building a resilient ecosystem, and powering sustainable innovation through real-world applications. With a presence across multiple regions in Africa, ABI works with governments, multinationals, universities, and global blockchain organisations to advance blockchain research, policy development, ecosystem growth and digital transformation across the continent.",
        ],
        links: {
          linkedin: "https://www.linkedin.com/company/africablockinst",
          x: "https://x.com/AfricaBlockInst",
        },
        src: "/partners/institutional/africa-blockchain-institute.png",
        tone: "light",
        fit: "wide",
      },
      {
        name: "Africa Web3 Institute (AWI)",
        type: "Institutional Partner",
        role: "Strategic Policy, Research & Institutional Knowledge Partner",
        description: [
          "Africa Web3 Institute (AWI) is a pan-African public policy think tank advancing blockchain innovation, digital asset regulation and institutional development through research, policy engagement, education and capacity-building. Established in 2017, the Institute works to strengthen Africa's participation in the evolving digital economy by supporting responsible Web3 adoption and the development of appropriate regulatory and market infrastructure.",
          "Its work spans virtual asset regulatory frameworks, stablecoin policy, real-world asset tokenisation, cross-border payment systems and institutional blockchain education. Through research, professional training and ecosystem partnerships, AWI connects policymakers, financial institutions, researchers and technology innovators to advance the responsible development of Africa's digital asset ecosystem.",
        ],
        links: {
          linkedin: "https://www.linkedin.com/company/africa-web3-institute",
          x: "https://x.com/AfricaWeb3_Inst",
        },
        src: "/partners/institutional/africa-web3-institute.png",
        tone: "light",
        fit: "badge",
      },
      {
        name: "African Startups & SMEs in Export & Trade Secretariat (ASSETS)",
        type: "Strategic Partner",
        role: "Strategic SME Trade Partner",
        description: [
          "ASSETS Africa (African Startups & SMEs in Export & Trade Secretariat) is a pan-African trade development organisation dedicated to strengthening the competitiveness of startups and small and medium-sized enterprises in regional and international markets. Through export readiness training, trade advisory, market access programmes, investment and trade missions, and capacity-building initiatives, ASSETS empowers African businesses to expand beyond domestic markets and leverage opportunities under the African Continental Free Trade Area (AfCFTA).",
          "The organisation connects entrepreneurs, exporters, policymakers and trade institutions to promote inclusive economic growth, cross-border commerce and sustainable enterprise development across Africa.",
        ],
        links: {
          linkedin:
            "https://www.linkedin.com/company/african-startups-and-smes-in-export-and-trade-secretariat",
          instagram: "https://www.instagram.com/assetsafrica",
        },
        src: "/partners/institutional/assets.png",
        tone: "light",
        fit: "wide",
      },
      {
        name: "One Vecta Africa AI Week",
        type: "Institutional Partner",
        description: [
          "AlphaVecta is also the organiser of One Vecta Africa AI Week, a continental platform bringing together policymakers, technology leaders, investors and innovators to advance responsible AI adoption, institutional collaboration and Africa's digital transformation.",
        ],
        links: {
          linkedin: "https://www.linkedin.com/company/one-vecta-africa-ai-week-2026/",
          x: "https://x.com/ovaaiweek",
          instagram: "https://www.instagram.com/onevectaafricaaiweek",
          whatsapp: "https://whatsapp.com/channel/0029Vb7hp8LKWEKkXR8KpM16",
        },
        src: "/partners/institutional/one-vecta.png",
        tone: "dark",
        fit: "wide",
      },
      {
        name: "AlphaVecta Technologies Limited",
        type: "Institutional Partner",
        description: [
          "AlphaVecta Technologies Limited is an artificial intelligence and technology advisory firm operating across Ghana and the United Kingdom. The company specialises in enterprise AI strategy, intelligent automation, fraud detection, institutional risk management and the development of AI-powered solutions for businesses, financial institutions and government organisations.",
          "AlphaVecta is also the organiser of One Vecta Africa AI Week, a continental platform bringing together policymakers, technology leaders, investors and innovators to advance responsible AI adoption, institutional collaboration and Africa's digital transformation.",
        ],
        src: "/partners/institutional/alphavecta.png",
        tone: "dark",
        fit: "wide",
      },
      {
        name: "LearnWay",
        type: "Institutional Partner",
        src: "/partners/institutional/learnway.png",
        tone: "dark",
        fit: "badge",
      },
      {
        name: "ATIGS Network",
        type: "Institutional Partner",
        src: "/partners/institutional/atigs-network.jpg",
        tone: "light",
        fit: "badge",
      },
      {
        name: "Women in Blockchain Africa (WIB)",
        type: "Institutional Partner",
        src: "/partners/institutional/women-in-blockchain-africa.png",
        tone: "light",
        fit: "wide",
      },
      {
        name: "YAFO Institute",
        type: "Institutional Partner",
        src: "/partners/institutional/yafo-institute.png",
        tone: "light",
        fit: "badge",
      },
      {
        name: "Building Bytes",
        type: "Institutional Partner",
        src: "/partners/institutional/building-bytes.png",
        tone: "light",
        fit: "wide",
      },
      {
        name: "Ghana Shippers Authority",
        type: "Institutional Partner",
        src: "/partners/institutional/ghana-shippers-authority.png",
        tone: "light",
        fit: "badge",
      },
    ],
  },
  {
    title: "Media partners",
    partners: [
      {
        name: "Kweku Tech",
        type: "Media Partner",
        role: "Official Photography, Videography & Livestream Production Partner",
        description: [
          "Kweku Tech is a Ghana-based technology media and creative production company specialising in photography, videography, livestreaming and digital storytelling. Through high-quality visual content and event coverage, the company documents and amplifies innovation, entrepreneurship and developments across Africa's technology ecosystem, connecting innovators, businesses and communities through compelling media experiences.",
        ],
        links: {
          linkedin: "https://www.linkedin.com/company/kwekutech",
          x: "https://x.com/kwekutech",
        },
        src: "/partners/media/kweku-tech.png",
        tone: "light",
      },
      {
        name: "Norvan Reports",
        type: "Media Partner",
        src: "/partners/media/norvan-reports.jpg",
        tone: "light",
        fit: "wide",
      },
      {
        name: "Triple A",
        type: "Media Partner",
        src: "/partners/media/triple-a.png",
        tone: "light",
        fit: "badge",
      },
      {
        name: "Nana Yaw",
        type: "Media Partner",
        role: "Content creator",
        src: "/partners/media/nana-yaw.jpg",
        tone: "dark",
        fit: "badge",
      },
      {
        name: "Casuum",
        type: "Media Partner",
        role: "Content & opportunities platform",
        description: [
          "Casuum is a content and opportunities platform where creators, professionals and communities share their work and discover opportunities. Through Casuum, readers in Ghana and abroad can follow BCC Ghana and The Builders Circle Ghana, catch up on highlights from X Spaces and find official links to take part in upcoming events.",
        ],
        links: {
          x: "https://x.com/casuumapps",
          facebook: "https://www.facebook.com/share/1FHbDqowii/",
          youtube: "https://youtube.com/@casuum-00",
        },
        src: "/partners/media/casuum.jpeg",
        tone: "cream",
        fit: "wide",
      },
      {
        name: "Bulbling247",
        type: "Media Partner",
        src: "/partners/media/bulbling247.png",
        tone: "light",
        fit: "wide",
      },
      {
        name: "Business & Financial Times (B&FT)",
        type: "Media Partner",
        src: "/partners/media/business-financial-times.png",
        tone: "light",
        fit: "badge",
      },
    ],
  },
  {
    title: "Creative partners",
    partners: [
      {
        name: "Nook & Cranny Studio",
        type: "Creative Partner",
        src: "/partners/creative/nook-and-cranny-studio.png",
        tone: "light",
        fit: "wide",
      },
    ],
  },
  {
    title: "Community partners",
    partners: [
      {
        name: "Hopeum",
        type: "Community Partner",
        src: "/partners/community/hopeum.png",
        tone: "dark",
        fit: "wide",
      },
      {
        name: "Griot Community",
        type: "Community Partner",
        src: "/partners/community/griot-community.png",
        tone: "light",
        fit: "badge",
      },
      {
        name: "Hills Digixchange",
        type: "Community Partner",
        src: "/partners/community/hills-digixchange.jpg",
        tone: "light",
        fit: "badge",
      },
      {
        name: "Milan Crypto Community",
        type: "Community Partner",
        src: "/partners/community/milan-crypto-community.jpg",
        tone: "dark",
        fit: "badge",
      },
      {
        name: "Web3 Agenda",
        type: "Community Partner",
        src: "/partners/community/web3-agenda.png",
        tone: "light",
        fit: "badge",
      },
      {
        name: "Web3 Society",
        type: "Community Partner",
        src: "/partners/community/web3-society.png",
        tone: "dark",
        fit: "wide",
      },
      {
        name: "BitSpenda",
        type: "Community Partner",
        src: "/partners/community/bitspenda.png",
        tone: "dark",
        fit: "badge",
      },
      {
        name: "Clifford Scott",
        type: "Community Partner",
        src: "/partners/community/clifford-scott.jpg",
        tone: "dark",
        fit: "badge",
      },
      {
        name: "Crypto Focus",
        type: "Community Partner",
        src: "/partners/community/crypto-focus.png",
        tone: "dark",
        fit: "badge",
      },
      {
        name: "CINA (Crypto Investors Network Africa)",
        type: "Community Partner",
        src: "/partners/community/cina.png",
        tone: "light",
        fit: "wide",
      },
      {
        name: "The Digital College",
        type: "Community Partner",
        src: "/partners/community/the-digital-college.png",
        tone: "light",
        fit: "badge",
      },
      {
        name: "Decrypting Crypto",
        type: "Community Partner",
        src: "/partners/community/decrypting-crypto.jpg",
        tone: "dark",
        fit: "badge",
      },
      {
        name: "Chosen Fintech",
        type: "Community Partner",
        src: "/partners/community/chosen-fintech.jpg",
        tone: "light",
        fit: "badge",
      },
      {
        name: "beTech Connected",
        type: "Community Partner",
        src: "/partners/community/betech-connected.png",
        tone: "light",
        fit: "wide",
      },
      {
        name: "GhanaOnChain",
        type: "Community Partner",
        src: "/partners/community/ghanaonchain.jpg",
        tone: "light",
        fit: "badge",
      },
    ],
  },
];

export type SpeakerRole =
  | "Keynote Speaker"
  | "MC"
  | "Speaker"
  | "Moderator"
  | "Instructor"
  | "Facilitator"
  | "Product Demo";

export type Speaker = {
  name: string;
  /** Job title, e.g. "Group Head, Innovation & Strategy". */
  title: string;
  org?: string;
  role: SpeakerRole;
  /** Session the speaker is on, e.g. "Crypto Panel". */
  session?: string;
  topic?: string;
  src: string;
  /** "cutout": transparent PNG of a person (sits on the card background, feet to
   * the bottom edge); "photo": a full-frame portrait that fills the card. */
  image: "cutout" | "photo";
};

export type SpeakerGroup = {
  title: string;
  speakers: Speaker[];
};

const TOPIC_CRYPTO = "The State of Crypto in Ghana: Opportunities, Challenges and the Road Ahead";
const TOPIC_WORK = "The Future of Work in the Age of Blockchain, AI and Digital Innovation";
const TOPIC_TRADE_FINANCE =
  "Trade Finance and Tokenization: Unlocking New Opportunities in Digital Assets";

/** Speakers come from the "BCC Speaker & Partner Assets" sheet (Speakers tab) and the
 * "Confirmed speakers" Drive folder. Only people with a photo are listed. */
export const speakerGroups: SpeakerGroup[] = [
  {
    title: "Keynote and hosts",
    speakers: [
      {
        name: "Philip Kwaw Sebuabe",
        title: "Head, Virtual Assets Department",
        org: "Bank of Ghana",
        role: "Keynote Speaker",
        session: "Keynote",
        topic: "The Evolution of Finance: From Traditional Banking to Digital Assets",
        src: "/speakers/philip-kwaw-sebuabe.webp",
        image: "cutout",
      },
      {
        name: "Hon. Seth E. Terkper",
        title: "Presidential Advisor on Economy",
        role: "Keynote Speaker",
        session: "Special Guest of Honour",
        topic: "Powering Blockchain Innovation, Ghana's Next Digital Opportunity",
        src: "/speakers/seth-terkper.webp",
        image: "photo",
      },
      {
        name: "Angela Akua Asante",
        title: "Emcee",
        role: "MC",
        src: "/speakers/angela-akua-asante.webp",
        image: "cutout",
      },
      {
        name: "Amoaning Samuel",
        title: "MC",
        role: "MC",
        src: "/speakers/amoaning-samuel.webp",
        image: "photo",
      },
      {
        name: "Kwame Stalwart",
        title: "President",
        org: "The Builders Circle",
        role: "Speaker",
        session: "Official Opening",
        topic: "Official opening remarks",
        src: "/speakers/kwame-stalwart.webp",
        image: "photo",
      },
      {
        name: "Peter Ayea Okai",
        title: "Operations & Strategy",
        org: "The Builders Circle Ghana",
        role: "Speaker",
        session: "Official Opening",
        topic: "Introduction to The Builders Circle Ghana and BCCG 2026",
        src: "/speakers/peter-ayea-okai.webp",
        image: "photo",
      },
    ],
  },
  {
    title: "Speakers and facilitators",
    speakers: [
      {
        name: "Joseph Kwesi Mills",
        title: "Country Lead, Blockchain",
        role: "Speaker",
        session: "Crypto Panel",
        topic: TOPIC_CRYPTO,
        src: "/speakers/joseph-kwesi-mills.webp",
        image: "cutout",
      },
      {
        name: "Benjamin Anderson",
        title: "Entrepreneur",
        role: "Speaker",
        session: "Crypto Panel",
        topic: TOPIC_CRYPTO,
        src: "/speakers/benjamin-anderson.webp",
        image: "cutout",
      },
      {
        name: "Nathaniel Dwamena Esq",
        title: "President",
        org: "YAFO",
        role: "Speaker",
        session: "Crypto Panel",
        topic: TOPIC_CRYPTO,
        src: "/speakers/nathaniel-dwamena.webp",
        image: "cutout",
      },
      {
        name: "Emmanuel Aidoo",
        title: "Fintech & Web3 Educator",
        role: "Speaker",
        session: "Crypto Panel",
        topic: TOPIC_CRYPTO,
        src: "/speakers/emmanuel-aidoo.webp",
        image: "cutout",
      },
      {
        name: "Crypto Popo",
        title: "Panelist",
        role: "Speaker",
        session: "Crypto Panel",
        topic: TOPIC_CRYPTO,
        src: "/speakers/crypto-popo.webp",
        image: "cutout",
      },
      {
        name: "Suhuyini Hussein",
        title: "CEO",
        org: "KayabaLabs",
        role: "Moderator",
        session: "Blockchain Panel",
        topic: TOPIC_WORK,
        src: "/speakers/suhuyini-hussein.webp",
        image: "photo",
      },
      {
        name: "Elorm Ofori",
        title: "Product Manager",
        role: "Moderator",
        session: "Crypto Panel",
        topic: TOPIC_WORK,
        src: "/speakers/elorm-ofori.webp",
        image: "photo",
      },
      {
        name: "Jovells Appiah",
        title: "Blockchain & AI Engineer",
        role: "Speaker",
        session: "Crypto Panel",
        topic: "Introduction to the Agentic Economy",
        src: "/speakers/jovells-appiah.webp",
        image: "cutout",
      },
      {
        name: "Derek Kweku Degbe",
        title: "Senior Analytics Engineer",
        org: "Chainalysis",
        role: "Speaker",
        session: "Blockchain Panel",
        topic: TOPIC_WORK,
        src: "/speakers/derek-kweku-degbe.webp",
        image: "cutout",
      },
      {
        name: "Prof. Delali Kwasi Dake",
        title: "Vice Dean, Faculty of Science Education",
        org: "University of Education, Winneba",
        role: "Speaker",
        session: "Blockchain Panel",
        topic: TOPIC_WORK,
        src: "/speakers/delali-kwasi-dake.webp",
        image: "cutout",
      },
      {
        name: "Carlos Amoako",
        title: "Founder and Chief Executive Officer",
        org: "AlphaVecta Technologies Limited",
        role: "Speaker",
        session: "Blockchain Panel",
        topic: TOPIC_WORK,
        src: "/speakers/carlos-amoako.webp",
        image: "cutout",
      },
      {
        name: "Isaac Aboah",
        title: "Founder and Executive Director",
        org: "Young Africans Research Academy",
        role: "Speaker",
        session: "Crypto Panel",
        topic: TOPIC_WORK,
        src: "/speakers/isaac-aboah.webp",
        image: "cutout",
      },
      {
        name: "Peter Adetor",
        title: "International Trade Advisor, AfCFTA Champion and SME Development Specialist",
        org: "ASSETS Africa",
        role: "Speaker",
        session: "Small Talk",
        topic:
          "The Future of African SME Trade: Export Financing, Cross-Border Payments and Opportunities for Blockchain Innovation",
        src: "/speakers/peter-adetor.webp",
        image: "cutout",
      },
      {
        name: "Joojo Ocran",
        title: "Africa Lead, Business Development",
        org: "Stellar Development Foundation",
        role: "Speaker",
        session: "Small Talk",
        topic: "Sponsor talk: Stellar",
        src: "/speakers/joojo-ocran.webp",
        image: "photo",
      },
      {
        name: "Norbert Dziwornu",
        title: "Group Head, Innovation & Strategy",
        org: "One Africa Markets",
        role: "Speaker",
        session: "Workshop",
        topic: TOPIC_TRADE_FINANCE,
        src: "/speakers/norbert-dziwornu.webp",
        image: "cutout",
      },
      {
        name: "Muntala Piniyini Shaibu",
        title: "CEO",
        org: "Yield Paper",
        role: "Facilitator",
        session: "Workshop",
        topic: TOPIC_TRADE_FINANCE,
        src: "/speakers/muntala-piniyini-shaibu.webp",
        image: "cutout",
      },
      {
        name: "Baah Kusi",
        title: "Blockchain & AI Engineer",
        role: "Instructor",
        session: "Workshop",
        topic:
          "Building on Blockchain: Smart Contracts, Blockchain Architecture and Web3 Development Tools",
        src: "/speakers/baah-kusi.webp",
        image: "cutout",
      },
      {
        name: "Emmanuel Kusi",
        title: "Co-founder",
        org: "SikaDesk",
        role: "Speaker",
        session: "Workshop",
        topic: `Product demonstration of SikaDesk, and ${TOPIC_TRADE_FINANCE}`,
        src: "/speakers/emmanuel-kusi.webp",
        image: "cutout",
      },
      {
        name: "Elisha Owusu Akyaw",
        title: "Marketing Analyst (Africa)",
        org: "Blockchain.com",
        role: "Speaker",
        session: "Workshop",
        topic:
          "Understanding the Digital Asset Economy: practical demonstration of digital assets, wallets and transactions",
        src: "/speakers/elisha-owusu-akyaw.webp",
        image: "photo",
      },
      {
        name: "Kaleel",
        title: "Co-founder",
        org: "Morapay",
        role: "Facilitator",
        session: "Workshop",
        src: "/speakers/kaleel.webp",
        image: "photo",
      },
    ],
  },
  {
    title: "Startup product demos",
    speakers: [
      {
        name: "Anthony K. Kumako",
        title: "Founder",
        org: "BlockFinaX, FX hedging infrastructure for global trade",
        role: "Product Demo",
        session: "Product Demo",
        topic: "Startup and product spotlight",
        src: "/speakers/anthony-kumako.webp",
        image: "photo",
      },
      {
        name: "Francis Owusu Mensah",
        title: "Co-founder",
        org: "Learnway",
        role: "Product Demo",
        session: "Product Demo",
        topic: "Startup and product spotlight",
        src: "/speakers/francis-owusu-mensah.webp",
        image: "photo",
      },
      {
        name: "Ryan Nii Akwei Brown",
        title: "CEO",
        org: "Hopeum",
        role: "Product Demo",
        session: "Product Demo",
        topic: "Startup and product spotlight",
        src: "/speakers/ryan-nii-akwei-brown.webp",
        image: "photo",
      },
    ],
  },
];
