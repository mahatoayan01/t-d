/**
 * ============================================================================
 * T&D MAKEUP AND BEAUTY PARLOUR — CENTRAL EDITABLE DATA FILE
 * ============================================================================
 * Edit ANY salon detail, price, service, offer, team member, review, image path,
 * or demo owner login credential right here in this single file.
 *
 * NOTES ON PLACEHOLDERS & SAMPLE IMAGES:
 * - Items marked "Add price here" or "Add ... here" were not listed on Google Maps.
 *   Replace those strings whenever you are ready to publish final rates/details.
 * - Images with `sampleImage: true` come from Pinterest editorial references for
 *   services without a dedicated Google Maps photo. Replace them in `/public/images/`
 *   with your own studio photography whenever ready.
 * - Images with `sampleImage: false` are real photos from T&D's Google Maps listing.
 * ============================================================================
 */

export const BRAND_BRIEF =
  'A women-owned, ladies-only bridal makeup studio and beauty parlour in Kompally, Hyderabad, blending South Indian bridal elegance, precision saree pre-pleating, and unhurried everyday care.';

export const SALON_INFO = {
  name: 'T&D Makeup and Beauty Parlour',
  shortName: 'T&D',
  subtitle: 'Bridal Makeup Studio & Ladies Beauty Parlour',
  tagline: 'Transforming Beauty With Elegance',
  heroHeadlinePrefix: 'Enhancing Beauty,',
  heroHeadlineItalic: 'Celebrating You.',
  brandValues: ['Beauty', 'Care', 'Confidence', 'Always'],
  audienceBadge: 'Only for Ladies · Women-Owned Studio',
  rating: 5.0,
  reviewCount: 40,
  reviewBreakdown: {
    fiveStar: 39,
    fourStar: 1,
  },
  address:
    '2-1-105, Ground Floor, North NCL Colony, Satyam Enclave, Ruby Block, Kompally, Hyderabad, Telangana 500100',
  shortAddress: 'North NCL Colony, Satyam Enclave, Kompally, Hyderabad',
  landmark: 'Beside Hamsa Homeopathy, Vegetable Market Road (Moved from Chintal to Kompally)',
  plusCode: 'GFGM+Q9 Secunderabad, Telangana',
  coordinates: {
    lat: 17.5269622,
    lng: 78.4834833,
  },
  phoneDisplay: '077940 54744',
  phoneRaw: '7794054744',
  phoneHref: 'tel:+917794054744',
  whatsappNumber: '917794054744',
  whatsappPrefill:
    'Hello T&D Makeup and Beauty Parlour, I would like to enquire about an appointment.',
  // Placeholder: No email address was listed on Google Maps
  email: 'Add email here',
  googleMapsUrl:
    'https://www.google.com/maps/search/?api=1&query=T%26D%20Makeup%20and%20Beauty%20Parlour&query_place_id=ChIJP62w4U6RyzsR4Pz-FCNsVP0',
  directionsUrl: 'https://www.google.com/maps/dir/?api=1&destination=17.5269622,78.4834833',
  // Derived from the Instagram QR code "TRIVENIMAJJIGA" printed on T&D's signboard
  instagramHandle: '@trivenimajjiga',
  instagramUrl: 'https://www.instagram.com/trivenimajjiga/',
  // Placeholder: Add your Facebook page URL if you use one
  facebookUrl: 'Add Facebook link here',
  paymentMethods: ['Google Pay', 'NFC Mobile Payments', 'Cash at Parlour'],
  serviceModes: ['In-Studio Appointments (Ladies Only)', 'On-Site & Outdoor Bridal Services'],
  planningNote: 'Appointment required · Call or book online to reserve your slot',
  amenities: ['Women-Owned Business', 'Gender-Neutral Toilets', 'Calm Ladies-Only Sanctuary'],
};

export const OPENING_HOURS = [
  { day: 'Monday', hours: '10:00 AM – 9:00 PM', openHour: 10, closeHour: 21 },
  { day: 'Tuesday', hours: '10:00 AM – 9:00 PM', openHour: 10, closeHour: 21 },
  { day: 'Wednesday', hours: '10:00 AM – 9:00 PM', openHour: 10, closeHour: 21 },
  { day: 'Thursday', hours: '10:00 AM – 9:00 PM', openHour: 10, closeHour: 21 },
  { day: 'Friday', hours: '10:00 AM – 9:00 PM', openHour: 10, closeHour: 21 },
  { day: 'Saturday', hours: '10:00 AM – 9:00 PM', openHour: 10, closeHour: 21 },
  { day: 'Sunday', hours: '3:00 PM – 9:00 PM', openHour: 15, closeHour: 21 },
];

export const TRUST_PILLARS = [
  {
    title: 'Women-Owned & Ladies-Only',
    detail: 'Private, warm Kompally studio exclusively welcoming women and brides.',
  },
  {
    title: 'Natural, All-Day Finish',
    detail: 'Breathable HD & waterproof looks tailored to Indian skin tones.',
  },
  {
    title: 'Precision Saree Prep',
    detail: 'Neatly box-folded & hanger-folded saree pre-pleating plus crisp draping.',
  },
  {
    title: 'On-Site & In-Studio',
    detail: 'Visit our Satyam Enclave studio or book our artists to your venue.',
  },
];

// Only categories genuinely offered by T&D Makeup and Beauty Parlour (no men's grooming)
export const SERVICE_CATEGORIES = [
  'All',
  'Bridal',
  'Makeup',
  'Saree Draping & Pre-Pleating',
  'Hair & Styling',
  'Skin & Facials',
  'Waxing & Threading',
  'Manicure',
];

export const SERVICES = [
  {
    id: 'bridal-muhurtham',
    name: 'South Indian Bridal Makeup',
    category: 'Bridal',
    popular: true,
    duration: '150–180 mins',
    price: null,
    priceLabel: 'Starting from — Add price here',
    description:
      'Complete bridal skin prep, natural long-lasting HD base, traditional eye work, temple-jewellery setting, and saree draping.',
    image: '/images/td-makeup-bridal-makeup-01.jpg',
    alt: 'South Indian bride styled by T&D Makeup and Beauty Parlour in purple and green Kanjeevaram silk saree with temple jewelry',
    sampleImage: false,
  },
  {
    id: 'bridal-hd-waterproof',
    name: 'HD & Waterproof Photoshoot Makeup',
    category: 'Bridal',
    popular: false,
    duration: '120–150 mins',
    price: null,
    priceLabel: 'Add price here',
    description:
      'Sweat-resistant, camera-ready waterproof complexion designed for outdoor muhurthams, engagements, and bridal shoots.',
    image: '/images/td-makeup-bridal-makeup-02.jpg',
    alt: 'Bride in white and gold Kanjeevaram saree with natural HD bridal makeup and jasmine floral braid by T&D',
    sampleImage: false,
  },
  {
    id: 'christian-bridal',
    name: 'Christian Bridal Gown & Veil Styling',
    category: 'Bridal',
    popular: false,
    duration: '120–150 mins',
    price: null,
    priceLabel: 'Add price here',
    description:
      'Soft luminous bridal makeup paired with structured veil pinning, tiara placement, and delicate hair setting.',
    image: '/images/td-makeup-christian-bridal-01.jpg',
    alt: 'Christian bride in white lace gown and veil styled by T&D Makeup and Beauty Parlour',
    sampleImage: false,
  },
  {
    id: 'festive-combo',
    name: 'Festive Ready Combo (Makeup + Saree Draping + Hair Style)',
    category: 'Makeup',
    popular: true,
    duration: '90 mins',
    price: 2500,
    priceLabel: '₹2,500',
    badge: 'Studio Offer',
    description:
      'Featured in our Kompally Dasara Special poster: Simple natural makeup, neat saree draping, and an occasion hair style.',
    image: '/images/td-makeup-lehenga-glam-01.jpg',
    alt: 'Client in silver embellished lehenga with soft festive makeup and waves by T&D',
    sampleImage: false,
  },
  {
    id: 'party-makeup',
    name: 'Party & Reception Makeup',
    category: 'Makeup',
    popular: true,
    duration: '75–90 mins',
    price: null,
    priceLabel: 'Add price here',
    description:
      'Lightweight, glowing evening or reception glam customized to your outfit, lighting, and comfort.',
    image: '/images/td-makeup-party-makeup-01.jpg',
    alt: 'Reception guest in deep wine gown with soft glam makeup and curls by T&D',
    sampleImage: false,
  },
  {
    id: 'half-saree-makeup',
    name: 'Half-Saree & Festive Function Look',
    category: 'Makeup',
    popular: false,
    duration: '75 mins',
    price: null,
    priceLabel: 'Add price here',
    description:
      'Age-appropriate, fresh natural makeup, half-saree pinning, and floral braid styling for traditional family celebrations.',
    image: '/images/td-makeup-festive-halfsaree-01.jpg',
    alt: 'Festive orange and pink half-saree look with traditional jasmine rose braid by T&D',
    sampleImage: false,
  },
  {
    id: 'saree-pre-pleating',
    name: 'Saree Pre-Pleating (Box & Hanger Folding)',
    category: 'Saree Draping & Pre-Pleating',
    popular: true,
    duration: '45 mins per saree',
    price: 300,
    priceLabel: '₹300',
    badge: 'Verified Rate',
    description:
      'Precision steam-ironed pallu and waist pleats packed in protective sleeves via neat box folding or hanger folding—ready to wear in minutes.',
    image: '/images/td-makeup-saree-prepleating-01.jpg',
    alt: 'Pre-pleated lavender and purple Kanjeevaram silk sarees folded neatly by T&D Kompally',
    sampleImage: false,
  },
  {
    id: 'saree-draping',
    name: 'Saree Draping',
    category: 'Saree Draping & Pre-Pleating',
    popular: true,
    duration: '30 mins',
    price: 300,
    priceLabel: '₹300',
    badge: 'Verified Rate',
    description:
      'Clean, secure, crease-free draping for Kanjeevaram, Banarasi, organza, and bridal sarees so you move with ease all day.',
    image: '/images/td-makeup-saree-draping-01.jpg',
    alt: 'Client draped in purple Banarasi silk saree with braided crown hairstyle by T&D',
    sampleImage: false,
  },
  {
    id: 'bridal-poola-jada',
    name: 'Traditional Bridal Braid (Poola Jada & Jada Billalu)',
    category: 'Hair & Styling',
    popular: true,
    duration: '60 mins',
    price: null,
    priceLabel: 'Add price here',
    description:
      'Classic South Indian bridal braids adorned with fresh white jasmine (gajra), floral motifs, or gold jada billalu medallions.',
    image: '/images/td-makeup-bridal-braid-01.jpg',
    alt: 'Traditional South Indian jasmine poola jada bridal braid on white and red Kanjeevaram saree by T&D',
    sampleImage: false,
  },
  {
    id: 'half-up-curls',
    name: 'Half-Up Curls & Hair Styling',
    category: 'Hair & Styling',
    popular: false,
    duration: '45–60 mins',
    price: null,
    priceLabel: 'Add price here',
    description:
      'Soft romantic waves, twisted half-up crowns, and pearl or butterfly pin embellishments tailored for parties and receptions.',
    image: '/images/td-makeup-hair-styling-01.jpg',
    alt: 'Glossy half-up twisted wavy curls styled at T&D Makeup and Beauty Parlour',
    sampleImage: false,
  },
  {
    id: 'haircut-styling',
    name: 'Basic & Advanced Haircut + Wash',
    category: 'Hair & Styling',
    popular: false,
    duration: '45 mins',
    price: null,
    priceLabel: 'Add price here',
    description:
      'Personalized consultation, refreshing shampoo & conditioning, and effortless layers or trim shaped to suit your daily routine.',
    image: '/images/td-makeup-hair-styling-02.jpg',
    alt: 'Seated salon hair styling with braided crown and floral hairpins at T&D studio',
    sampleImage: false,
  },
  {
    id: 'hair-spa',
    name: 'Relaxing Hair Spa & Conditioning',
    category: 'Hair & Styling',
    popular: false,
    duration: '45–60 mins',
    price: null,
    priceLabel: 'Add price here',
    description:
      'Nourishing scalp massage, deep-conditioning mask, and soothing steam ritual to restore softness and shine.',
    image: '/images/td-makeup-sample-hair-spa-01.jpg',
    alt: 'Sample photo: Relaxing salon hair spa and conditioning scalp massage at wash basin',
    sampleImage: true,
  },
  {
    id: 'glow-facial',
    name: 'Glow Facial & Facial Massage',
    category: 'Skin & Facials',
    popular: true,
    duration: '60 mins',
    price: null,
    priceLabel: 'Add price here',
    description:
      'Customized cleansing, gentle exfoliation, relaxing facial massage, and brightening mask for an instant, refreshed radiance.',
    image: '/images/td-makeup-sample-facial-01.jpg',
    alt: 'Sample photo: Woman receiving a calming facial massage and hydrating mask treatment',
    sampleImage: true,
  },
  {
    id: 'eyebrow-threading',
    name: 'Eyebrow Threading & Shaping',
    category: 'Waxing & Threading',
    popular: false,
    duration: '15 mins',
    price: null,
    priceLabel: 'Add price here',
    description:
      'Gentle, precise eyebrow shaping and facial threading designed to frame your features naturally.',
    image: '/images/td-makeup-sample-threading-01.jpg',
    alt: 'Sample photo: Beauty therapist shaping eyebrows with precision threading',
    sampleImage: true,
  },
  {
    id: 'smooth-waxing',
    name: 'Smooth & Painless Waxing',
    category: 'Waxing & Threading',
    popular: false,
    duration: '30–45 mins',
    price: null,
    priceLabel: 'Add price here',
    description:
      'Hygienic waxing focused on gentle technique for smooth skin with minimal redness or irritation.',
    image: '/images/td-makeup-sample-waxing-01.jpg',
    alt: 'Sample photo: Gloved aesthetician applying warm honey wax during a calm spa treatment',
    sampleImage: true,
  },
  {
    id: 'classic-manicure',
    name: 'Classic Manicure & Hand Care',
    category: 'Manicure',
    popular: false,
    duration: '40 mins',
    price: null,
    priceLabel: 'Add price here',
    description:
      'Warm soak, gentle cuticle care, nail shaping, relaxing hand massage, and clean polish finish.',
    image: '/images/td-makeup-sample-manicure-01.jpg',
    alt: 'Sample photo: Neutral luxury manicure performed on an ivory salon towel',
    sampleImage: true,
  },
];

// Bridal, festive & saree packages tailored strictly for T&D's ladies-only clientele
export const PACKAGES = [
  {
    id: 'pkg-festive-special',
    name: 'Festive & Party Ready Special',
    tag: 'Verified Studio Offer',
    price: 2500,
    priceLabel: '₹2,500',
    description:
      'Our popular Kompally studio package for weddings, pujas, and family functions—everything you need to step out effortlessly.',
    includes: [
      'Simple Natural Makeup',
      'Clean Saree Draping',
      'Custom Occasion Hair Style',
    ],
    serviceIds: ['festive-combo'],
    featured: true,
  },
  {
    id: 'pkg-bridal-signature',
    name: 'South Indian Bridal Signature',
    tag: 'Bridal Specialist',
    price: null,
    priceLabel: 'Add package price here',
    description:
      'Designed around calm, patient bridal prep—combining natural HD or waterproof makeup, traditional braid work, and Kanjeevaram draping.',
    includes: [
      'HD / Waterproof Bridal Makeup',
      'Traditional Poola Jada or Jada Billalu Hair Style',
      'Bridal Saree Draping & Jewellery Pinning',
      'In-Studio or On-Site Venue Option',
    ],
    serviceIds: ['bridal-muhurtham', 'bridal-poola-jada', 'saree-draping'],
    featured: false,
  },
  {
    id: 'pkg-saree-trousseau',
    name: 'Trousseau Saree Pre-Pleating Bundle',
    tag: 'Bride & Family Favorite',
    price: null,
    priceLabel: 'Add package price here',
    description:
      'Drop off multiple silk or festive sarees ahead of your wedding week and collect them pre-pleated in protective box or hanger folds.',
    includes: [
      'Box Folding or Hanger Folding Option',
      '₹300 per saree standard rate',
      'Custom waist & pallu pleat measurement',
    ],
    serviceIds: ['saree-pre-pleating'],
    featured: false,
  },
];

export const GALLERY_ITEMS = [
  {
    id: 'gal-1',
    title: 'Purple & Emerald Kanjeevaram Bridal Look',
    category: 'Bridal & Reception',
    image: '/images/td-makeup-bridal-makeup-01.jpg',
    alt: 'South Indian bride in purple and green Kanjeevaram saree with natural bridal makeup and temple jewelry',
  },
  {
    id: 'gal-2',
    title: 'Fresh Jasmine Poola Jada Braid',
    category: 'Hair & Poola Jada',
    image: '/images/td-makeup-bridal-braid-01.jpg',
    alt: 'Intricate jasmine flower bridal braid styled with white and red silk saree',
  },
  {
    id: 'gal-3',
    title: 'Pre-Pleated Silk Sarees (Box Folded)',
    category: 'Saree Pre-Pleating',
    image: '/images/td-makeup-saree-prepleating-01.jpg',
    alt: 'Two lavender and purple gold-zari Kanjeevaram sarees neatly pre-pleated by T&D',
  },
  {
    id: 'gal-4',
    title: 'Wine Gown Reception Soft Glam',
    category: 'Bridal & Reception',
    image: '/images/td-makeup-party-makeup-01.jpg',
    alt: 'Client in wine evening gown with natural reception makeup and bouncy curls',
  },
  {
    id: 'gal-5',
    title: 'Gold Jada Billalu Medallion Braid',
    category: 'Hair & Poola Jada',
    image: '/images/td-makeup-bridal-braid-02.jpg',
    alt: 'Traditional bridal braid decorated with gold jada billalu medallions on blue and pink saree',
  },
  {
    id: 'gal-6',
    title: 'White & Gold Bridal Collage',
    category: 'Bridal & Reception',
    image: '/images/td-makeup-bridal-makeup-02.jpg',
    alt: 'South Indian bride in ivory and gold silk saree with jasmine floral braid',
  },
  {
    id: 'gal-7',
    title: 'Half-Up Twisted Waves',
    category: 'Hair & Poola Jada',
    image: '/images/td-makeup-hair-styling-01.jpg',
    alt: 'Long dark wavy hair styled in a glossy half-up twist',
  },
  {
    id: 'gal-8',
    title: 'Six Trousseau Sarees Packed in Sleeves',
    category: 'Saree Pre-Pleating',
    image: '/images/td-makeup-saree-prepleating-02.jpg',
    alt: 'Six silk sarees pre-pleated and packed in individual clear sleeves with T&D labels',
  },
  {
    id: 'gal-9',
    title: 'Festive Half-Saree & Floral Braid',
    category: 'Bridal & Reception',
    image: '/images/td-makeup-festive-halfsaree-01.jpg',
    alt: 'Orange and pink silk half-saree look with traditional floral braid',
  },
];

// Team: Uses real founder name from Maps signboard & reviews + neutral monogram placeholders
export const TEAM_MEMBERS = [
  {
    id: 'team-triveni',
    name: 'Triveni',
    initials: 'TM',
    role: 'Founder & Lead Bridal Makeup Artist',
    specialty: 'Natural HD Bridal Makeup, Saree Draping & Personalized Consultations',
    bio: 'Praised by Kompally clients for her calm, patient approach and attention to every preference—whether crafting a timeless South Indian bridal look or a fresh everyday haircut.',
    isPlaceholder: false,
  },
  {
    id: 'team-hair',
    name: 'Add stylist name here',
    initials: 'HS',
    role: 'Hair Styling & Saree Pre-Pleating Specialist',
    specialty: 'Poola Jada Braids, Half-Up Curls, Box & Hanger Saree Folding',
    bio: 'Add a short 1-2 line bio here for your hair and saree draping artist.',
    isPlaceholder: true,
  },
  {
    id: 'team-skin',
    name: 'Add stylist name here',
    initials: 'BT',
    role: 'Skin & Beauty Therapist',
    specialty: 'Glow Facials, Hair Spa, Gentle Waxing & Eyebrow Threading',
    bio: 'Add a short 1-2 line bio here for your skin and beauty therapist.',
    isPlaceholder: true,
  },
];

// Stylist choices shown on the Book Appointment page
export const BOOKABLE_STYLISTS = [
  { id: 'any', label: 'Any available stylist (Recommended)' },
  { id: 'triveni', label: 'Triveni — Founder & Lead Makeup Artist' },
  { id: 'stylist-2', label: 'Hair & Saree Specialist (Add name here)' },
  { id: 'stylist-3', label: 'Skin & Beauty Therapist (Add name here)' },
];

// 100% real, verbatim customer reviews from T&D's Google Maps listing (40 total reviews · 5.0 ★)
export const REVIEWS = [
  {
    id: 'rev-1',
    author: 'Sumavarshitha Kamatala',
    rating: 5,
    date: '1 year ago',
    services: ['Makeup', 'Haircut'],
    text: 'I’m really happy with my makeup and haircut! The makeup looked flawless yet natural, and it lasted all day without feeling heavy. The haircut was exactly how I wanted—fresh, stylish, and easy to manage. The stylist listened carefully to my preferences and gave helpful suggestions. Overall, I left feeling confident and refreshed',
    ownerReply: null,
  },
  {
    id: 'rev-2',
    author: 'Surekha Chintada',
    rating: 5,
    date: '1 year ago',
    services: ['Makeup', 'Haircut', 'Facials'],
    text: "I'm absolutely OBSESSED with T&D Makeup Studio and Beauty Parlour! The staff's warm and welcoming nature made me feel like royalty. The haircut, facial, and makeup services were done to perfection - exceeded my expectations in every way! The ambiance was relaxing and calming, the perfect haven for some me-time.",
    ownerReply: 'Thank you so much andi',
  },
  {
    id: 'rev-3',
    author: 'varshitha Reddy Baddam',
    rating: 5,
    date: '7 months ago',
    services: ['Bridal Makeup', 'Eyebrow Threading', 'Special Occasion Makeup'],
    text: 'Amazing work done by T&D makeup and beauty parlour, my makeup looked so natural, does makeup with so much patience. Satisfied with makeup and hair style.',
    ownerReply: 'Thank you so much',
  },
  {
    id: 'rev-4',
    author: 'Haritha Dasari',
    rating: 5,
    date: '1 year ago',
    services: ['Facials', 'Hair Spa'],
    text: 'Best parlour experience I’ve had in a long time. My skin feels amazing after the facial, and the hair spa was so relaxing. Thank you for the great services.',
    ownerReply: 'Thank you for your Valuable Feedback.',
  },
  {
    id: 'rev-5',
    author: 'shalini ch',
    rating: 5,
    date: '1 year ago',
    services: ['Haircut'],
    text: 'Excellent service by T&D parlour. I loved the way she had styled my daughter hair. Thank you Triveni, such a humble person you are.',
    ownerReply: 'Thank you for your Valuable feedback..',
  },
  {
    id: 'rev-6',
    author: 'Sandya Sandy',
    rating: 5,
    date: '1 year ago',
    services: ['Bridal Makeup', 'Saree Draping'],
    text: 'I went for bridal makeup and saree draping, the results were beyond my expectations.Thank you so much!',
    ownerReply: null,
  },
  {
    id: 'rev-7',
    author: 'Poojitha Reddy Baddam',
    rating: 5,
    date: '7 months ago',
    services: ['Makeup', 'Hair Style'],
    text: 'Excellent work done by T&D makeup and beauty parlour.I loved my makeup and hairstyle my makeup was so natural and it lasted all day.',
    ownerReply: 'Thank you so much',
  },
  {
    id: 'rev-8',
    author: 'Vyshnavi Yerragunta',
    rating: 5,
    date: '1 year ago',
    services: ['Saree Pre-Pleating', 'Saree Draping'],
    text: 'Saree pre-pleating and saree draping excellent ga chesaru, neat and perfect chesaru I liked so much.',
    ownerReply: null,
  },
  {
    id: 'rev-9',
    author: 'Mounika Goundla',
    rating: 5,
    date: '1 year ago',
    services: ['Waxing'],
    text: 'Waxing smooth and painless ga chesaru no redness and no irritation excellent service.',
    ownerReply: null,
  },
  {
    id: 'rev-10',
    author: 'madala lakshmi Prasanna',
    rating: 5,
    date: '1 year ago',
    services: ['Braids', 'Manicure', 'Facials', 'Beauty Makeovers'],
    text: "I have taken beauty services and makeup for bridal. It's really natural and we loved the look. Thanks mam.",
    ownerReply: 'Thank you so much',
  },
  {
    id: 'rev-11',
    author: 'Vallepu Vaishnavi 09',
    rating: 5,
    date: '1 year ago',
    services: ['Beauty Services'],
    text: 'Good service at reasonable prices.',
    ownerReply: 'Thank you',
  },
  {
    id: 'rev-12',
    author: 'kranthi a',
    rating: 5,
    date: '2 months ago',
    services: ['Bridal Services', 'Bridal Makeup'],
    text: 'Absolutely exceptional service!',
    ownerReply: null,
  },
];

export const INSTAGRAM_POSTS = [
  {
    id: 'ig-1',
    image: '/images/td-makeup-bridal-makeup-01.jpg',
    caption: 'Classic South Indian muhurtham look in purple & emerald Kanjeevaram silk.',
    tag: 'Bridal Look',
  },
  {
    id: 'ig-2',
    image: '/images/td-makeup-bridal-braid-01.jpg',
    caption: 'Fresh jasmine poola jada crafted for long ceremony hours.',
    tag: 'Poola Jada',
  },
  {
    id: 'ig-3',
    image: '/images/td-makeup-saree-prepleating-01.jpg',
    caption: 'Ready-to-drape pre-pleated Kanjeevaram sarees — box & hanger folding.',
    tag: 'Saree Pre-Pleating',
  },
  {
    id: 'ig-4',
    image: '/images/td-makeup-party-makeup-01.jpg',
    caption: 'Soft, breathable reception glam that stays fresh till the last photo.',
    tag: 'Party Glam',
  },
  {
    id: 'ig-5',
    image: '/images/td-makeup-hair-styling-01.jpg',
    caption: 'Effortless half-up twisted curls for sangeet and festive evenings.',
    tag: 'Hair Styling',
  },
  {
    id: 'ig-6',
    image: '/images/td-makeup-interior-01.jpg',
    caption: 'Inside our serene ladies-only studio in North NCL Colony, Kompally.',
    tag: 'Kompally Studio',
  },
];

export const FAQ_ITEMS = [
  {
    question: 'Is T&D Makeup and Beauty Parlour strictly for ladies?',
    answer:
      'Yes. T&D is a women-owned, ladies-only studio designed to give brides, mothers, daughters, and everyday clients complete privacy and comfort.',
  },
  {
    question: 'Do I need to book an appointment in advance?',
    answer:
      'Yes, appointments are required so every client receives unhurried, one-on-one attention. You can reserve online on this demo site or call 077940 54744.',
  },
  {
    question: 'How does Saree Pre-Pleating (₹300) work?',
    answer:
      'Drop off your sarees at our Kompally studio and choose either compact Box Folding (great for travel and trousseau packing) or Hanger Folding. Pleats are neatly steam-set and packed in protective sleeves.',
  },
  {
    question: 'Do you travel for outdoor or venue bridal makeup?',
    answer:
      'Yes! In addition to our studio in Satyam Enclave, Kompally, we offer on-site and outdoor bridal & saree draping services across Hyderabad.',
  },
  {
    question: 'What payment methods are accepted at the parlour?',
    answer:
      'At the studio, we accept Google Pay, NFC mobile payments, and cash. Note: any online payment option on this website is a demo flow only and charges no real money.',
  },
  {
    question: 'Where is your new Kompally location?',
    answer:
      'We relocated from Chintal to 2-1-105, Ground Floor, North NCL Colony, Satyam Enclave, Ruby Block, Kompally (beside Hamsa Homeopathy, Vegetable Market Road).',
  },
];

// ============================================================================
// DEMO OWNER LOGIN & INITIAL SAMPLE BOOKINGS (Client-side localStorage demo)
// ============================================================================
export const OWNER_DEMO_CREDENTIALS = {
  username: 'triveni',
  password: 'tdmakeup2026',
  ownerName: 'Triveni (Studio Owner)',
};

const todayISO = () => new Date().toISOString().split('T')[0];

export const INITIAL_DEMO_BOOKINGS = [
  {
    id: 'TD-2026-1041',
    customerName: 'Ananya Reddy',
    phone: '98490 11223',
    services: [
      { id: 'festive-combo', name: 'Festive Ready Combo (Makeup + Saree Draping + Hair Style)', price: 2500, priceLabel: '₹2,500' },
    ],
    date: todayISO(),
    timeSlot: '11:00 AM',
    stylist: 'Triveni — Founder & Lead Makeup Artist',
    status: 'Confirmed',
    paymentMethod: 'Demo Online Payment (Demo – no real money charged)',
    paymentStatus: 'Demo Paid',
    totalAmount: 2500,
    notes: 'Soft natural finish for family engagement lunch',
    createdAt: new Date(Date.now() - 86400000).toISOString(),
  },
  {
    id: 'TD-2026-1042',
    customerName: 'Keerthi Sharma',
    phone: '99851 44556',
    services: [
      { id: 'saree-pre-pleating', name: 'Saree Pre-Pleating (Box & Hanger Folding)', price: 300, priceLabel: '₹300' },
      { id: 'saree-draping', name: 'Saree Draping', price: 300, priceLabel: '₹300' },
    ],
    date: todayISO(),
    timeSlot: '04:00 PM',
    stylist: 'Any available stylist (Recommended)',
    status: 'Completed',
    paymentMethod: 'Pay at Parlour (Google Pay / NFC / Cash)',
    paymentStatus: 'Settled at Studio (Demo)',
    totalAmount: 600,
    notes: 'Two Kanjeevaram silk sarees — box folding preferred',
    createdAt: new Date(Date.now() - 172800000).toISOString(),
  },
  {
    id: 'TD-2026-1043',
    customerName: 'Deepika Rao',
    phone: '91210 77889',
    services: [
      { id: 'bridal-muhurtham', name: 'South Indian Bridal Makeup', price: null, priceLabel: 'Starting from — Add price here' },
      { id: 'bridal-poola-jada', name: 'Traditional Bridal Braid (Poola Jada & Jada Billalu)', price: null, priceLabel: 'Add price here' },
    ],
    date: '2026-12-08',
    timeSlot: '10:00 AM',
    stylist: 'Triveni — Founder & Lead Makeup Artist',
    status: 'Pending',
    paymentMethod: 'Pay at Parlour (Google Pay / NFC / Cash)',
    paymentStatus: 'Quote Pending',
    totalAmount: 0,
    notes: 'Muhurtham trial consultation & saree pin check',
    createdAt: new Date(Date.now() - 43200000).toISOString(),
  },
  {
    id: 'TD-2026-1044',
    customerName: 'Sneha Kulkarni',
    phone: '90001 33445',
    services: [
      { id: 'glow-facial', name: 'Glow Facial & Facial Massage', price: null, priceLabel: 'Add price here' },
      { id: 'eyebrow-threading', name: 'Eyebrow Threading & Shaping', price: null, priceLabel: 'Add price here' },
    ],
    date: '2026-12-03',
    timeSlot: '05:30 PM',
    stylist: 'Skin & Beauty Therapist (Add name here)',
    status: 'Confirmed',
    paymentMethod: 'Pay at Parlour (Google Pay / NFC / Cash)',
    paymentStatus: 'Pay at Studio',
    totalAmount: 0,
    notes: 'Sensitive skin — gentle massage requested',
    createdAt: new Date(Date.now() - 21600000).toISOString(),
  },
];
