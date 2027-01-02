export interface ServiceFaq {
  q: string;
  a: string;
}

export interface Service {
  slug: string;
  name: string;
  kicker: string;
  h1: string;
  glitch: string;
  glitchAlt: string;
  title: string;
  description: string;
  intro: string[];
  priceHeading: string;
  packagesKey?: 'weddingPackages' | 'corporatePackages';
  priceLines?: string[];
  priceNote?: string;
  bookHref: string;
  bookLabel: string;
  films: string[];
  filmsTitle: string;
  filmsNote?: string;
  faqs: ServiceFaq[];
}

export const services: Service[] = [
  {
    slug: 'wedding-videography',
    name: 'Wedding videography',
    kicker: 'Wedding videography',
    h1: 'Wedding',
    glitch: 'films.',
    glitchAlt: 'stories.,reels.,moments.',
    title: 'Wedding videography in Nigeria',
    description:
      'Wedding videography in Nigeria by Alpha Movies. Wedding packages from ₦250,000 with highlights, multiple cameras, drone and pre-wedding shoot options.',
    intro: [
      'We film weddings in Kano and across Nigeria. Every package gives you professional highlights of the event and fast delivery.',
      'Pick the 1st, 2nd or 3rd Package. You can add cameras, a drone and a pre-wedding shoot as your day needs.',
    ],
    priceHeading: 'Wedding packages',
    packagesKey: 'weddingPackages',
    priceNote:
      'Each package is charged per event. Transport and accommodation are not included if the team travels to another state or country. Contact us on WhatsApp to confirm payment terms.',
    bookHref: '/book?type=wedding',
    bookLabel: 'Start a wedding booking',
    films: ['at-love-story', 'nimeche-arrival'],
    filmsTitle: 'Wedding films from the showcase',
    faqs: [
      {
        q: 'How much is wedding videography?',
        a: 'Wedding packages start at ₦250,000. The 1st Package is ₦250,000, the 2nd Package is ₦450,000 and the 3rd Package is ₦750,000. Each package is charged per event.',
      },
      {
        q: 'What is the difference between the wedding packages?',
        a: 'The 1st Package covers the event with 1 mirrorless cinematic camera. The 2nd Package adds a drone and 2 mirrorless cinematic cameras. The 3rd Package adds a 360 camera booth and a pre-wedding shoot. Every package includes professional highlights and fast delivery.',
      },
      {
        q: 'Does a wedding package include a drone?',
        a: 'Yes. The 2nd Package and the 3rd Package include a drone. Drone work is flown with a permitted pilot.',
      },
      {
        q: 'Do you travel outside Kano for a wedding?',
        a: 'Yes. We are based in Kano and work across Nigeria. Transport and accommodation are not included if the team travels to another state or country.',
      },
      {
        q: 'How do I book a wedding film?',
        a: 'Go to the Book page and send your date, venue, city and deliverables in the brief. The brief opens WhatsApp ready to send. We reply with scope and a price.',
      },
    ],
  },
  {
    slug: 'corporate-video-production',
    name: 'Corporate video production',
    kicker: 'Corporate video production',
    h1: 'Corporate',
    glitch: 'films.',
    glitchAlt: 'stories.,brands.,reels.',
    title: 'Corporate video production',
    description:
      'Corporate video production in Nigeria by Alpha Movies. Event highlight packages from ₦350,000 with full coverage, interviews, instant reel and drone options.',
    intro: [
      'We make corporate event highlights, brand ads and founder interviews for companies and brands in Nigeria.',
      'Our corporate packages cover full event coverage, a three (3) minute highlight, executive interviews and more.',
    ],
    priceHeading: 'Corporate event packages',
    packagesKey: 'corporatePackages',
    priceNote:
      'Each package is charged per event. Transport and accommodation are not included if the team travels to another state or country. Brand ads and aerial-only jobs are quoted per brief.',
    bookHref: '/book?type=corporate',
    bookLabel: 'Start a corporate booking',
    films: [
      'wema-bank-commissioning',
      'matrix-scent-ad',
      'dmy-sweatshirt-transition',
      'saki-cloth',
      'cool-jallabiya',
      'merch-by-nini-founder-interview',
    ],
    filmsTitle: 'Brand and corporate films from the showcase',
    faqs: [
      {
        q: 'How much is corporate video production?',
        a: 'Corporate event packages start at ₦350,000. The Essential Package is ₦350,000, the Signature Package is ₦500,000 and the Apex Package is ₦800,000. Each package is charged per event.',
      },
      {
        q: 'What is in each corporate package?',
        a: 'The Essential Package gives a three (3) minute event highlight, full event coverage and a team of professional videographers. The Signature Package adds executive interviews and testimonials. The Apex Package adds one instant reel of the event, drone footage, a full videography team and full coverage.',
      },
      {
        q: 'Do you make brand ads and commercials?',
        a: 'Yes. Our showcase includes brand ads and commercials for Matrix, Dmy Sweatshirt, Cool Jallabiya, Saki Cloth and Wema Bank. Brand ads are quoted per brief.',
      },
      {
        q: 'Can you include drone footage in a corporate shoot?',
        a: 'Yes. Drone footage is in the Apex Package. Drone work is flown with a permitted pilot.',
      },
      {
        q: 'How do I book a corporate shoot?',
        a: 'Send your date, venue, city and deliverables in the brief on the Book page. It opens WhatsApp with your details. We reply with scope and a price.',
      },
    ],
  },
  {
    slug: 'festival-and-event-coverage',
    name: 'Festival and event coverage',
    kicker: 'Festival and event coverage',
    h1: 'Festival',
    glitch: 'coverage.',
    glitchAlt: 'films.,energy.,days.',
    title: 'Festival and event coverage',
    description:
      'Festival and event coverage in Nigeria by Alpha Movies. Highlights, vertical social cuts and full event coverage for festivals, ceremonies and live events.',
    intro: [
      'We cover festivals, ceremonies and live events across Nigeria. Our work includes the Arewa International Film Festival, Ojude Oba Festival and ADUSTECH 5th Convocation.',
      'We shoot in landscape and in vertical for social media. Fast edits get your highlights out quickly.',
    ],
    priceHeading: 'Event coverage pricing',
    priceLines: [
      'Corporate event coverage starts at ₦350,000 with the Essential Package. See the full list on the Prices page.',
      'Wedding coverage starts at ₦250,000 with the 1st Package.',
      'For festivals and other events, send your brief for a quote.',
    ],
    priceNote:
      'Each package is charged per event. Transport and accommodation are not included if the team travels to another state or country. Contact us on WhatsApp to confirm payment terms.',
    bookHref: '/book?type=corporate',
    bookLabel: 'Start an event booking',
    films: [
      'arewa-film-festival-day-1',
      'ojude-oba-festival',
      'adustech-convocation',
      'coderina-day-1',
      'couch-day-1',
    ],
    filmsTitle: 'Festival and event films from the showcase',
    faqs: [
      {
        q: 'Do you cover festivals and events?',
        a: 'Yes. Our showcase includes coverage of the Arewa International Film Festival, Ojude Oba Festival, ADUSTECH 5th Convocation, Coderina: Day 1 and Couch: Day 1.',
      },
      {
        q: 'How much does event coverage cost?',
        a: 'Corporate event coverage starts at ₦350,000 with the Essential Package, which gives a three (3) minute highlight, full event coverage and a team of professional videographers. For festivals and other events, send your brief for a quote.',
      },
      {
        q: 'Do you shoot vertical video for social media?',
        a: 'Yes. We shoot in vertical as well as landscape. Ojude Oba Festival and Cool Jallabiya are examples of vertical films in our showcase.',
      },
      {
        q: 'Can you use a drone at a festival?',
        a: 'Yes. Drone footage is in the corporate Apex Package. Drone work is flown with a permitted pilot.',
      },
      {
        q: 'Do you travel to events outside Kano?',
        a: 'Yes. We are based in Kano and work across Nigeria. Transport and accommodation are not included if the team travels to another state or country.',
      },
    ],
  },
  {
    slug: 'documentaries',
    name: 'Documentary filmmaking',
    kicker: 'Documentary filmmaking',
    h1: 'Documentary',
    glitch: 'films.',
    glitchAlt: 'stories.,people.,truth.',
    title: 'Documentary filmmaking',
    description:
      'Documentary filmmaking in Nigeria by Alpha Movies. People-led documentaries, profiles, interviews and talks. Pricing is custom tailored to your project.',
    intro: [
      'We make people-led documentaries, profile films, interviews and talk coverage.',
      'Our showcase includes Community: The Bucket List, New Jamie Pajel, Mc Anthony: TEDx and Relationship: First Guest.',
    ],
    priceHeading: 'Documentary pricing',
    priceLines: [
      'Documentary pricing is custom tailored to your project. Tell us your idea, scope and deliverables in the booking brief for a quote.',
    ],
    bookHref: '/book?type=documentary',
    bookLabel: 'Start a documentary booking',
    films: [
      'community-bucket-list',
      'jamie-pajel',
      'mc-anthony-tedx',
      'relationship-first-guest',
    ],
    filmsTitle: 'Documentary films from the showcase',
    faqs: [
      {
        q: 'How much does a documentary cost?',
        a: 'Documentary pricing is custom tailored to your project. Tell us your idea, scope and deliverables in the booking brief for a quote.',
      },
      {
        q: 'What kind of documentaries do you make?',
        a: 'We make people-led documentaries, documentary profiles, interviews and talks. Examples in our showcase are Community: The Bucket List, New Jamie Pajel, Mc Anthony: TEDx and Relationship: First Guest.',
      },
      {
        q: 'Can you film an interview?',
        a: 'Yes. We film interviews and conversations with clean lighting and clear audio. Our equipment includes on-camera and wireless audio, LED lighting and a full-frame mirrorless camera kit.',
      },
      {
        q: 'Do you travel for a documentary shoot?',
        a: 'Yes. We are based in Kano and work across Nigeria. Transport and accommodation are not included if the team travels to another state or country.',
      },
      {
        q: 'How do I start a documentary project?',
        a: 'Send your idea, scope, city and deliverables in the brief on the Book page. It opens WhatsApp with your details. We reply with scope and a quote.',
      },
    ],
  },
  {
    slug: 'drone-videography',
    name: 'Drone videography',
    kicker: 'Drone videography',
    h1: 'Drone',
    glitch: 'videography.',
    glitchAlt: 'shots.,films.,views.',
    title: 'Drone videography',
    description:
      'Drone videography in Nigeria by Alpha Movies. Cinema drone shots for weddings, corporate events and brand films. Drone work is flown with a permitted pilot.',
    intro: [
      'We add aerial shots to weddings, corporate events and brand films with our cinema drone.',
      'Drone work is flown with a permitted pilot. A drone is included in some of our packages, and aerial-only jobs are quoted per brief.',
    ],
    priceHeading: 'Packages with a drone',
    priceLines: [
      'Wedding 2nd Package — ₦450,000. Includes a drone and 2 mirrorless cinematic cameras.',
      'Wedding 3rd Package — ₦750,000. Includes a drone, 2 mirrorless cinematic cameras, a 360 camera booth and a pre-wedding shoot.',
      'Corporate Apex Package — ₦800,000. Includes drone footage, an instant reel, executive interviews and a full videography team.',
      'Aerial-only jobs are quoted per brief. Drone work is flown with a permitted pilot.',
    ],
    priceNote:
      'Each package is charged per event. Transport and accommodation are not included if the team travels to another state or country. Contact us on WhatsApp to confirm payment terms.',
    bookHref: '/book',
    bookLabel: 'Ask for a drone quote',
    films: [
      'wema-bank-commissioning',
      'arewa-film-festival-day-1',
      'matrix-scent-ad',
      'ojude-oba-festival',
    ],
    filmsTitle: 'Selected films from the showcase',
    filmsNote:
      'Drone work is flown with a permitted pilot. Aerial shots appear in our work, such as Wema Bank Commissioning.',
    faqs: [
      {
        q: 'Do you offer drone videography?',
        a: 'Yes. We have a cinema drone and add aerial shots to weddings, corporate events and brand films. Drone work is flown with a permitted pilot.',
      },
      {
        q: 'Which packages include a drone?',
        a: 'The Wedding 2nd Package (₦450,000), the Wedding 3rd Package (₦750,000) and the Corporate Apex Package (₦800,000) include a drone.',
      },
      {
        q: 'Can I book a drone-only shoot?',
        a: 'Yes. Aerial-only jobs are quoted per brief. Send your date, city and deliverables in the brief on the Book page for a quote.',
      },
      {
        q: 'Who flies the drone?',
        a: 'Drone work is flown with a permitted pilot.',
      },
    ],
  },
];
