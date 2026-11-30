/** Confirmed, shared site identity. Add details here only when they are verified. */
export const site = {
  name: 'Ajay Sir',
  tagline: 'Career ki Baat Ajay Sir Ke Saath.',
} as const;

export const homepageSeo = {
  title: 'Career Guidance in Bharuch | Ajay Sir – Career Counselling',
  description: 'Explore career guidance after Class 10 or 12 with Ajay Sir in Bharuch. Get help choosing a stream, course or college and planning your next step.',
  sharing: {
    path: '/media/ajay-sir-social.jpg',
    width: 1200,
    height: 630,
    alt: 'Ajay Sir beside the Career ki Baat logo, with career guidance after Class 10 and 12 in Bharuch, Gujarat. From confusion to clarity.',
  },
} as const;

interface ContactMethods {
  email?: string;
  /** Use the international format, including a leading + and country code. */
  phone?: `+${string}`;
  /** Use the international format, including a leading + and country code. */
  whatsapp?: `+${string}`;
}

/** Add a method here only after its destination has been verified. */
export const contactMethods: ContactMethods = {
  phone: '+919913006732',
  whatsapp: '+919913006732',
};

export const contactOffice = {
  name: 'Mahavir Classes',
  phoneDisplay: '+91 99130 06732',
  addressLines: [
    '2nd Floor, Harihar Complex, 234–236,',
    'Pramukh Swami Maharaj Marg,',
    'near Radhakrishna Bus Stand,',
    'Aalekh Society, Bholav,',
    'Bharuch, Gujarat 392012.',
  ],
  enquiryMessage: 'Hello Ajay Sir, I would like to enquire about career guidance. Please share more information about your guidance services and how I can get started.',
} as const;

export const directionsHref = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent([contactOffice.name, ...contactOffice.addressLines].join(' '))}`;

const { email, phone, whatsapp } = contactMethods;

export const contactLinks = [
  { label: 'Send an email', href: email && `mailto:${email}` },
  { label: 'Call Ajay Sir', href: phone && `tel:${phone}` },
  { label: 'Message on WhatsApp', href: whatsapp && `https://wa.me/${whatsapp.slice(1)}?text=${encodeURIComponent(contactOffice.enquiryMessage)}` },
].filter(({ href }) => Boolean(href));
