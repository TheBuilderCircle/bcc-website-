/** Operator details and copy for the legal and help pages (Terms, Privacy, FAQ, Contact).
 * Change a detail here and every page picks it up. Inline links in the copy use
 * `[label](/path)`, and a bare email address becomes a mailto link. */

export const operator = {
  name: "The Builders Circle Ghana",
  short: "TBC Ghana",
  event: "Blockchain & Crypto Conference Ghana",
  eventShort: "BCCG",
  email: "info@tbcghana.org",
  location: "Accra, Ghana",
  website: "https://tbcghana.org",
  venue: "Ghana Shippers' House, Ridge, Accra",
  eventDate: "Friday, 11 December 2026",
  /** Shown as "Last updated" on the Terms and Privacy Policy. */
  updated: "10 December 2026",
} as const;

export type Block = { p: string } | { ul: string[] };

export type LegalSection = {
  id: string;
  heading: string;
  blocks: Block[];
};

export const termsIntro =
  "These Terms of Service (“Terms”) apply to your use of the Blockchain & Crypto Conference Ghana (“BCCG”) website and to your registration for, or attendance at, BCCG 2026. BCCG is convened by The Builders Circle Ghana (“TBC Ghana”, “we”, “us”). By using this website or submitting a form on it, you agree to these Terms. If you do not agree, please do not use the website.";

export const termsSections: LegalSection[] = [
  {
    id: "who-we-are",
    heading: "Who we are",
    blocks: [
      {
        p: "BCCG is convened by The Builders Circle Ghana, based in Accra, Ghana. You can reach us at info@tbcghana.org or through the [Contact page](/contact).",
      },
    ],
  },
  {
    id: "the-event",
    heading: "The event",
    blocks: [
      {
        p: "BCCG 2026 takes place on Friday 11 December 2026 at Ghana Shippers’ House, Ridge, Accra. The programme, speakers, partners and timings shown on this website are published in good faith and may change.",
      },
    ],
  },
  {
    id: "registration",
    heading: "Registration and applications",
    blocks: [
      {
        p: "This website has forms to register as a delegate and to apply as a partner, volunteer or speaker. When you submit a form:",
      },
      {
        ul: [
          "it is a registration or an application, and it does not guarantee a place, a speaking slot, a partnership or a volunteer role;",
          "we may accept, decline or waitlist it, for example because of venue capacity or programme fit;",
          "you must give accurate and complete information, and you may only register yourself, or someone who has asked you to register them;",
          "if you are under 18, please get the permission of a parent or guardian first;",
          "we may cancel a registration if the information is false or these Terms are broken.",
        ],
      },
    ],
  },
  {
    id: "no-online-payments",
    heading: "No online payments",
    blocks: [
      {
        p: "Registration through this website is free. This website does not accept payments, and we do not ask you to pay anything through it.",
      },
      {
        p: "If anyone asks you for money in the name of BCCG or TBC Ghana, for example for a ticket, a speaking slot or a partnership, please confirm with us at info@tbcghana.org before you pay. Any commercial arrangement with a partner or sponsor is set out in a separate written agreement between the parties.",
      },
    ],
  },
  {
    id: "refunds-and-changes",
    heading: "Refunds, cancellations and changes",
    blocks: [
      {
        p: "Because no payment is taken through this website, there is nothing to refund when you register.",
      },
      {
        p: "If a paid arrangement is made in future, such as a sponsorship or exhibition package, its fees, refund terms and cancellation terms will be set out in the written agreement or invoice for it. Those terms take priority over this section for that arrangement.",
      },
      {
        p: "We may change the programme, speakers, timings or venue, or postpone or cancel the event, for reasons such as safety, regulatory requirements, venue availability or events outside our control. We will announce material changes on this website and, where we can, by email to registered participants. To the extent the law allows, we are not responsible for costs you incur in connection with the event, such as travel or accommodation.",
      },
    ],
  },
  {
    id: "conduct",
    heading: "Conduct at the event",
    blocks: [
      { p: "BCCG is a professional event for the whole ecosystem. At the event, you agree to:" },
      {
        ul: [
          "treat other attendees, speakers, partners, volunteers and venue staff with respect, and not harass, threaten or discriminate against anyone;",
          "follow the instructions of the event team and the rules and security procedures of the venue;",
          "not sell, promote or solicit products, tokens or investments to attendees outside the spaces agreed with us;",
          "not bring anything dangerous or unlawful onto the premises.",
        ],
      },
      {
        p: "We may refuse entry to, or remove, anyone who does not follow these rules, without refund of any amount paid under a separate agreement.",
      },
    ],
  },
  {
    id: "photography",
    heading: "Photography, video and livestream",
    blocks: [
      {
        p: "BCCG is photographed and filmed, and parts of it may be livestreamed. By attending, you accept that you may appear in photos, video and audio that we and our media partners use to document and promote BCCG and TBC Ghana, including on this website and on social media.",
      },
      {
        p: "If you do not want to be featured, tell a member of the event team or email us. We will make reasonable efforts to leave you out of, or remove you from, published material.",
      },
    ],
  },
  {
    id: "speakers-partners-volunteers",
    heading: "Speakers, partners and volunteers",
    blocks: [
      {
        p: "If you are accepted as a speaker, partner or volunteer, you allow us to publish your name, role, organisation, photo, biography and logo on this website and in event materials to promote BCCG. You confirm that you have the right to give us those materials.",
      },
      {
        p: "Names and logos of partners belong to their owners and appear on this website to identify them as partners of BCCG.",
      },
    ],
  },
  {
    id: "intellectual-property",
    heading: "Intellectual property",
    blocks: [
      {
        p: "The content of this website, including text, design, graphics and the BCCG and TBC Ghana names and logos, belongs to TBC Ghana or its licensors. You may view and share it for personal, non-commercial purposes, but you may not copy, modify or reuse it for other purposes without our written permission.",
      },
    ],
  },
  {
    id: "acceptable-use",
    heading: "Acceptable use of the website",
    blocks: [
      { p: "You agree not to:" },
      {
        ul: [
          "submit false, misleading or someone else’s information in our forms;",
          "attempt to gain unauthorised access to the website or its systems, or interfere with its operation;",
          "use automated tools to scrape the site or to send spam through its forms;",
          "use the website for anything unlawful.",
        ],
      },
    ],
  },
  {
    id: "no-advice",
    heading: "No financial or legal advice",
    blocks: [
      {
        p: "Everything on this website and at BCCG is for information and education only. It is not financial, investment, legal, tax or regulatory advice, and nothing in it is an offer to sell, or a request to buy, any digital asset or financial product.",
      },
      {
        p: "Digital assets are volatile and carry risk, including the loss of everything you put in. Speakers and partners speak for themselves, and their views are not necessarily ours. Do your own research and get advice from a qualified professional before you make any decision.",
      },
    ],
  },
  {
    id: "third-parties",
    heading: "Third-party links and services",
    blocks: [
      {
        p: "This website links to other sites and services, such as Google Maps, social media platforms and partner websites. We do not control them and are not responsible for their content or practices. Our forms are processed by a third-party form service, as described in the [Privacy Policy](/privacy).",
      },
    ],
  },
  {
    id: "liability",
    heading: "Disclaimer and limit of liability",
    blocks: [
      {
        p: "This website is provided “as is”. We try to keep it accurate and available, but we do not promise that it will be free of errors or interruptions.",
      },
      {
        p: "To the fullest extent permitted by the laws of Ghana, we are not liable for indirect or consequential loss, or for loss of profit, opportunity or data, arising from your use of this website or attendance at BCCG. Nothing in these Terms limits liability that cannot lawfully be limited, including liability for fraud or for death or personal injury caused by negligence.",
      },
    ],
  },
  {
    id: "privacy",
    heading: "Privacy",
    blocks: [
      {
        p: "How we collect and use your personal information is explained in our [Privacy Policy](/privacy), which forms part of these Terms.",
      },
    ],
  },
  {
    id: "changes",
    heading: "Changes to these Terms",
    blocks: [
      {
        p: "We may update these Terms from time to time. The date at the top shows when they were last changed. If you keep using the website after a change, you accept the updated Terms.",
      },
    ],
  },
  {
    id: "governing-law",
    heading: "Governing law and disputes",
    blocks: [
      {
        p: "These Terms are governed by the laws of the Republic of Ghana. If you have a complaint, please contact us first at info@tbcghana.org so that we can try to resolve it informally. If we cannot, the courts of Ghana have jurisdiction.",
      },
    ],
  },
  {
    id: "contact",
    heading: "Contact us",
    blocks: [
      {
        p: "Questions about these Terms? Email info@tbcghana.org or visit the [Contact page](/contact).",
      },
    ],
  },
];

export const privacyIntro =
  "This Privacy Policy explains what personal information The Builders Circle Ghana (“TBC Ghana”, “we”, “us”) collects through the Blockchain & Crypto Conference Ghana (“BCCG”) website, why we collect it, and the choices you have. We handle personal data in line with the Data Protection Act, 2012 (Act 843) of Ghana.";

export const privacySections: LegalSection[] = [
  {
    id: "who-we-are",
    heading: "Who is responsible for your data",
    blocks: [
      {
        p: "The Builders Circle Ghana, based in Accra, Ghana, decides how and why your personal information is used for BCCG, and is the data controller. Contact us at info@tbcghana.org.",
      },
    ],
  },
  {
    id: "what-we-collect",
    heading: "What we collect",
    blocks: [
      {
        p: "We only collect what you choose to give us through our forms and messages, plus a little technical information that every website receives.",
      },
      {
        ul: [
          "Delegate registration: full name, email address, phone or WhatsApp number, organisation, job title, country, the part of BCCG you are most interested in, and how you heard about us.",
          "Partner enquiry: contact person, work email, phone number, organisation, job title, company website, type of partnership and your message.",
          "Volunteer application: full name, email, phone number, city, occupation or school, T-shirt size, the area you would like to help in, availability and previous experience.",
          "Speaker application: full name, email, phone number, organisation, job title, LinkedIn or X profile, talk title, topic track, session format, abstract, biography and links to past talks.",
          "Updates: your email address and your choice to receive BCCG updates, which you give by ticking the consent box on our forms or by signing up for updates.",
          "Messages you send us, such as emails to info@tbcghana.org.",
          "Technical information: like most websites, our hosting provider receives your IP address, browser type and the pages you request, in standard server logs.",
        ],
      },
      { p: "We do not ask for payment card, bank or mobile money details on this website." },
    ],
  },
  {
    id: "how-we-use",
    heading: "How we use your information",
    blocks: [
      {
        ul: [
          "To process your registration or application and to contact you about it.",
          "To plan and run BCCG, including programme, venue access, badges and event communications.",
          "To review speaker, partner and volunteer submissions.",
          "To send you updates about BCCG, if you have agreed to receive them.",
          "To keep the website and our systems secure and to prevent misuse.",
          "To meet legal obligations and to respond to your requests.",
        ],
      },
      { p: "We do not sell your personal information." },
    ],
  },
  {
    id: "lawful-basis",
    heading: "Why we are allowed to use it",
    blocks: [
      {
        p: "We use your information with your consent (for example, to send you updates), to take the steps you ask for when you register or apply, where we have a legitimate interest in running and promoting BCCG in a way that respects your rights, and where the law requires it. You can withdraw your consent at any time.",
      },
    ],
  },
  {
    id: "sharing",
    heading: "Who we share it with",
    blocks: [
      {
        ul: [
          "Form service: our registration and application forms are processed by Formspree (formspree.io), which receives your submission and passes it to us.",
          "Hosting: our website hosting provider, which keeps the site online.",
          "Event partners and the venue: only what is needed to run the event, such as an attendee list for venue access and security, and details of speakers and partners shared with the people organising their sessions.",
          "Published information: if you are accepted as a speaker or partner, your name, role, organisation, photo, biography or logo may appear on this website and in event materials.",
          "Authorities: where the law requires it, or to protect rights, safety and security.",
        ],
      },
      {
        p: "Anyone who handles your information for us is expected to protect it and to use it only for the purposes we describe.",
      },
    ],
  },
  {
    id: "transfers",
    heading: "Transfers outside Ghana",
    blocks: [
      {
        p: "Some of our service providers, including our form service, may store or process information outside Ghana, for example in the United States. Where this happens we take reasonable steps to make sure your information stays protected.",
      },
    ],
  },
  {
    id: "retention",
    heading: "How long we keep it",
    blocks: [
      {
        p: "We keep registration and application information for as long as we need it to run BCCG 2026 and to follow up with you afterwards, normally no longer than 24 months after the event. We may keep it longer if the law requires it, or for a shorter time if you ask us to delete it. We then delete it or make it anonymous.",
      },
    ],
  },
  {
    id: "security",
    heading: "How we protect it",
    blocks: [
      {
        p: "We use reasonable technical and organisational measures to protect your information, including encrypted connections (HTTPS) and limiting access to those who need it. No method of transmission or storage is completely secure, so we cannot guarantee absolute security.",
      },
    ],
  },
  {
    id: "your-rights",
    heading: "Your rights",
    blocks: [
      { p: "Under the Data Protection Act, 2012 (Act 843) you can ask us to:" },
      {
        ul: [
          "tell you what personal information we hold about you and give you a copy;",
          "correct information that is wrong or incomplete;",
          "delete your information, or stop using it, where the law allows;",
          "stop sending you updates, which you can do at any time;",
          "withdraw a consent you have given.",
        ],
      },
      {
        p: "To use any of these rights, email info@tbcghana.org from the address you registered with. If you are not happy with how we have handled your information, you can also complain to the Data Protection Commission of Ghana (dataprotection.org.gh).",
      },
    ],
  },
  {
    id: "photography",
    heading: "Photos and video",
    blocks: [
      {
        p: "We photograph and film BCCG and may livestream parts of it. Pictures and recordings of attendees can be personal information. If you do not want to appear in published material, tell the event team or email us and we will make reasonable efforts to remove you. See also the [Terms of Service](/terms).",
      },
    ],
  },
  {
    id: "cookies",
    heading: "Cookies and tracking",
    blocks: [
      {
        p: "This website does not use advertising cookies or analytics tracking. If that changes, we will update this policy and, where needed, ask for your consent first. Links to other sites, such as Google Maps and social media, are governed by those sites’ own policies.",
      },
    ],
  },
  {
    id: "children",
    heading: "Children",
    blocks: [
      {
        p: "BCCG and this website are not aimed at children under 18. If you are under 18, please ask a parent or guardian before you send us your information. If we learn that we hold a child’s information without a parent’s or guardian’s permission, we will delete it.",
      },
    ],
  },
  {
    id: "changes",
    heading: "Changes to this policy",
    blocks: [
      {
        p: "We may update this Privacy Policy. The date at the top shows when it was last changed, and we will highlight any significant change on this website.",
      },
    ],
  },
  {
    id: "contact",
    heading: "Contact us",
    blocks: [
      {
        p: "Privacy questions or requests? Email info@tbcghana.org or visit the [Contact page](/contact).",
      },
    ],
  },
];

export type FaqItem = { q: string; a: string[] };
export type FaqGroup = { title: string; items: FaqItem[] };

export const faqGroups: FaqGroup[] = [
  {
    title: "About BCCG",
    items: [
      {
        q: "What is BCCG?",
        a: [
          "Blockchain & Crypto Conference Ghana (BCCG) is a one-day conference that brings together the builders, protocols, institutions, capital and talent shaping blockchain innovation in Ghana and across Africa. Its 2026 theme is “Powering Blockchain Innovation: Africa’s Next Digital Opportunity”.",
        ],
      },
      {
        q: "Who organises BCCG?",
        a: [
          "BCCG is convened by The Builders Circle Ghana, which develops ecosystem infrastructure that connects communities, protocols, institutions and talent around responsible emerging technology adoption. Read more on the [About page](/about) or at tbcghana.org.",
        ],
      },
      {
        q: "When and where is BCCG 2026?",
        a: [
          "BCCG 2026 is on Friday 11 December 2026 at Ghana Shippers’ House, Ridge, Accra. Registration opens at 8:00 AM, and the full day’s sessions are on the [Programme page](/programme).",
        ],
      },
      {
        q: "Who should attend?",
        a: [
          "BCCG is for government and institutional leaders, finance and enterprise teams, blockchain platforms, builders and founders, investors, and universities, researchers and students.",
        ],
      },
      {
        q: "What will happen on the day?",
        a: [
          "Expect keynotes, panels, startup product demos, partner stage sessions, workshops and masterclasses, plus time to meet other people in the ecosystem. See the [Programme](/programme) and [Speakers](/speakers) pages for details.",
        ],
      },
    ],
  },
  {
    title: "Registration and tickets",
    items: [
      {
        q: "How do I register?",
        a: [
          "Go to the [Register page](/register), choose Delegate, and fill in the form. You can also use the same page to apply as a speaker, partner or volunteer.",
        ],
      },
      {
        q: "Does it cost anything to register?",
        a: [
          "No. Registration through this website is free. This website does not collect payments and will never ask you for money.",
        ],
      },
      {
        q: "Someone is asking me to pay for a ticket or a speaking slot. Is that real?",
        a: [
          "Please be careful. We do not sell tickets or speaking slots through this website. If anyone asks you to pay in the name of BCCG or TBC Ghana, check with us first at info@tbcghana.org.",
        ],
      },
      {
        q: "Can I register someone else, or a group?",
        a: [
          "Each person should register with their own name and contact details so that we can reach them with event updates. For group or organisation enquiries, email info@tbcghana.org.",
        ],
      },
      {
        q: "I made a mistake on my form. How do I fix it?",
        a: ["Email info@tbcghana.org with the correction and the email address you registered with."],
      },
      {
        q: "What if the event changes?",
        a: [
          "We will announce changes to the programme, speakers or venue on this website and, where we can, by email to registered participants.",
        ],
      },
    ],
  },
  {
    title: "Speakers, partners and volunteers",
    items: [
      {
        q: "How can I speak at BCCG?",
        a: [
          "Choose Speaker on the [Register page](/register) and send your talk title, track, format, abstract and bio. Submissions are reviewed by our programme team, and we will contact you about the outcome.",
        ],
      },
      {
        q: "How can my organisation partner with BCCG?",
        a: [
          "Choose Partner on the [Register page](/register) and tell us about your organisation and how you would like to be involved. You can see current partners on the [Partners page](/partners).",
        ],
      },
      {
        q: "Can I volunteer?",
        a: [
          "Yes. Choose Volunteer on the [Register page](/register) and tell us where you would like to help and when you are available. Helping on the day gives you a behind-the-scenes look at the event.",
        ],
      },
    ],
  },
  {
    title: "Your information",
    items: [
      {
        q: "What happens to the information I submit?",
        a: [
          "We use it to process your registration or application, run the event and, if you agreed, send you BCCG updates. We do not sell it. Read the full details in our [Privacy Policy](/privacy).",
        ],
      },
      {
        q: "Will I be photographed or filmed?",
        a: [
          "Yes, BCCG is photographed and filmed, and parts may be livestreamed. If you would rather not appear, tell the event team or email us. See the [Terms of Service](/terms) for more.",
        ],
      },
      {
        q: "How do I stop receiving updates or ask for my data to be deleted?",
        a: [
          "Email info@tbcghana.org from the address you registered with and tell us what you would like us to do.",
        ],
      },
    ],
  },
  {
    title: "Still have a question?",
    items: [
      {
        q: "How can I contact the BCCG team?",
        a: [
          "Email info@tbcghana.org, or find us on X, LinkedIn and Instagram through the links in the footer. The [Contact page](/contact) has everything in one place.",
        ],
      },
    ],
  },
];
