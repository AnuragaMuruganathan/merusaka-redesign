import type { Shape } from './stage';

export const SITE = 'https://merusaka.com';
export const BOOK = 'https://www.swiftbook.io/inst/#home?propertyId=2187';
/** each desk answers its own WhatsApp, as listed on the resort's contact page */
export const wa = (number: string, text = '') => `https://wa.me/${number}${text && `?text=${encodeURIComponent(text)}`}`;
export const DESKS = [
  { ask: 'Ask a question', desk: 'Guest Services', wa: '628113997994', tel: '+62 811 399 7994', shape: 'roofs' as Shape, img: 'lobby', alt: 'The soaring timber roofs of the Merusaka lobby above the arrival driveway', text: 'Hello Merusaka, I have a question.' },
  { ask: 'Book a room', desk: 'Reservations', wa: '628113895552', tel: '+62 811 389 5552', shape: 'door' as Shape, img: 'r-pool', alt: 'Red woven chairs on a terrace that steps straight into the pool', text: 'Hello, I’d like to stay at Merusaka. Could you help me choose a room?' },
  { ask: 'Reserve a table', desk: 'Restaurants', wa: '6285179902714', tel: '+62 851 7990 2714', shape: 'plate' as Shape, img: 'd-sea', alt: 'Ja’Jan by the Sea’s timber deck under the trees, beside the beach', text: 'Hello, I’d like to reserve a table for tonight.' },
  { ask: 'Arrange a treatment', desk: 'Spa', wa: '6282339890438', tel: '+62 823 3989 0438', shape: 'frangipani' as Shape, img: 's-beach', alt: 'Guest in a foam bath looking out over palms to the ocean', text: 'Hello, I’d like to book a spa treatment. Which times are free?' },
];

export const NAV = [
  ['story', 'Story'],
  ['rooms', 'Rooms'],
  ['dining', 'Dining'],
  ['spa', 'Spa'],
  ['weddings', 'Weddings & Events'],
  ['resort', 'Resort'],
  ['offers', 'Offers'],
  ['contact', 'Contact'],
] as const;

export type Room = { name: string; img: string; guests: number; size: number; bed: string; view: string; href: string };
export const STAYS: { group: string; shape: Shape; items: Room[] }[] = [
  {
    group: 'Rooms', shape: 'door',
    items: [
      { name: 'Deluxe Room', img: 'r-deluxe', guests: 4, size: 48, bed: 'King or twins', view: 'Garden', href: '/room/merusaka-nusa-dua-deluxe-room/' },
      { name: 'Deluxe Plus Ocean View', img: 'r-ocean', guests: 4, size: 48, bed: 'King or twins', view: 'Ocean', href: '/room/merusaka-nusa-dua-deluxe-plus-ocean-view/' },
      { name: 'Deluxe Pool Access', img: 'r-pool', guests: 4, size: 51, bed: 'King or twins', view: 'Pool', href: '/room/merusaka-nusa-dua-deluxe-pool-access/' },
      { name: 'Deluxe Family Room', img: 'r-family', guests: 5, size: 48, bed: 'King with bunk beds', view: 'Garden', href: '/room/merusaka-nusa-dua-deluxe-family-room/' },
    ],
  },
  {
    group: 'Suites', shape: 'suite',
    items: [
      { name: 'One Bedroom Suite Ocean View', img: 'r-suite', guests: 4, size: 90, bed: 'King', view: 'Ocean', href: '/room-suites/one-bedroom-suite-ocean-view/' },
      { name: 'Two Bedroom Suite', img: 'r-suite2', guests: 7, size: 135, bed: 'King or twins', view: 'Pool', href: '/room-suites/merusaka-nusa-dua-two-bedroom-suite/' },
    ],
  },
  {
    group: 'Villas', shape: 'villa',
    items: [
      { name: 'One Bedroom Villa', img: 'r-villa-pool', guests: 2, size: 157, bed: 'King', view: 'Private pool', href: '/room-villas/merusaka-nusa-dua-one-bedroom-villa/' },
      { name: 'Two Bedroom Villa', img: 'r-villa2', guests: 4, size: 300, bed: 'King', view: 'Pool', href: '/room-villas/merusaka-nusa-dua-two-bedroom-villa/' },
    ],
  },
];

export const VENUES = [
  { name: 'Gading Restaurant', img: 'd-gading', open: 7, close: 23, place: 'Pool side', text: 'All-day dining from around the world.', href: '/dining/gading-restaurant-nusa-dua/' },
  { name: 'Ja’Jan Bistro', img: 'd-bistro', open: 8, close: 24, place: 'Below the main lobby', text: 'Light meals and blended teas.', href: '/dining/jajan-bistro-nusa-dua/' },
  { name: 'Ja’Jan by the Sea', img: 'd-sea', open: 9, close: 21, place: 'Beachfront', text: 'Wood-fired pizza and BBQ on the beach.', href: '/dining/jajan-by-the-sea-nusa-dua/' },
  { name: 'Paradise Beach Club', img: 'd-paradise', open: 10, close: 22, place: 'Beachfront', text: 'Drinks, a diving board, the Indian Ocean.', href: '/dining/paradise-beach-club-nusa-dua/' },
  { name: 'SAMASA Indian', img: 'd-samasa', open: 10, close: 23, place: 'Beachfront', text: 'Regional Indian cooking and tandoor.', href: '/dining/samasa-indian-restaurant/' },
  { name: 'CakeShop', img: 'd-cake', open: 11, close: 23, place: 'Between Gading and Homaya', text: 'Cakes between swims.', href: '/dining/cakeshop/' },
  { name: 'Bar Lounge', img: 'd-bar', open: 11, close: 23, place: 'Ocean view', text: 'Mix your own at the mixology trolley.', href: '/dining/bar-lounge/' },
  { name: 'Homaya Restaurant', img: 'd-homaya', open: 17.5, close: 23, place: 'Pool side', text: 'Flavours of the archipelago, one long table.', href: '/dining/homaya-restaurant-nusa-dua/' },
];

export const HALLS = [
  { name: 'Wedding Chapel', cap: 20, img: 'w-chapel', text: 'A glass house facing the ocean.' },
  { name: 'Ja’Jan by the Sea Garden', cap: 40, img: 'w-jajan', text: 'A palm-fringed lawn in the sea breeze.' },
  { name: 'Wedding Deck', cap: 60, img: 'w-aru', text: 'Right beside the white sand.' },
  { name: 'Lobby Garden', cap: 80, img: 'w-lobby', text: 'A secluded evening among the trees.' },
  { name: 'Garden by the Beach', cap: 500, img: 'w-markus', text: 'Open lawn, sand and sea.' },
  { name: 'Ballroom', cap: 1000, img: 'm-ballroom', text: 'Our largest room.' },
];

export const RESORT = [
  { name: 'Lagoon pools', shape: 'lagoon' as Shape, img: 'main-pool', text: 'Layered pools stepping down to Mengiat Beach.', href: '/facilities/' },
  { name: 'Tamaya Kids Land', shape: 'kite' as Shape, img: 'kids', text: 'A clubhouse of their own, busy every day.', href: '/facilities/' },
  { name: 'FoamTastic Fest', shape: 'foam' as Shape, img: 'o-dsc', text: 'Wednesday and Sunday, 4 to 7 pm, Paradise Beach Club.', href: '/offers/' },
  { name: 'The gardens', shape: 'leaf' as Shape, img: 'm-garden', text: 'Laid out like a Balinese village.', href: '/sustainability/' },
];

export const FESTIVE = [
  { day: 24, name: 'Christmas Eve Dinner', shape: 'star' as Shape, where: 'Gading Restaurant', time: '18:30–21:30', price: 588000, img: 'd-gading', alt: 'Gading Restaurant laid for service under hexagonal timber lamps' },
  { day: 25, name: 'Christmas Brunch', shape: 'scallop' as Shape, where: 'Ja’Jan Bistro', time: '12:00–15:00', price: 678000, img: 'o-brunch', alt: 'Flowers and dishes set out on a brunch buffet' },
  { day: 27, name: 'Magical White Party', shape: 'sunset' as Shape, where: 'Paradise Beach Club', time: '16:00–21:00', price: 528000, img: 'd-paradise', alt: 'Paradise Beach Club pool and lawn beside the ocean' },
  { day: 28, name: 'Balinese Cultural Night', shape: 'fan' as Shape, where: 'Main Garden', time: '18:30–21:30', price: 518000, img: 'o-dance', alt: 'Balinese dancers in gold and crimson performing at night' },
  { day: 31, name: 'Midnight Odyssey', shape: 'burst' as Shape, where: 'Across the resort', time: 'from 18:00', price: 0, img: 'd-homaya', alt: 'Homaya Restaurant’s terrace lit at dusk' },
];

/** pages that live on the resort's main site; each pours its own photo into the footer */
export const PAGES = [
  { name: 'Gallery', img: 'main-pool', href: '/gallery/' },
  { name: 'Bali Travel Insider', img: 'd-sea', href: '/bali-travel-insider/' },
  { name: 'Bali Cultural Experience', img: 'o-dance', href: '/bali-cultural-experience/' },
  { name: 'Sustainability', img: 'm-garden', href: '/sustainability/' },
  { name: 'News', img: 'o-dsc', href: '/news/' },
  { name: 'FAQ', img: 'lobby', href: '/faq/' },
];
