/* Current offers. To add, change or retire an offer edit this file only.
   An offer disappears automatically after its `endsOn` date (Pakistan time). Leave `endsOn` out for ongoing offers. */
import logo from './assets/logo.png';
import fGrandWinter from './assets/offers/grand-europe-winter.jpg';
import fBelgium from './assets/offers/belgium-visa.jpg';
import fSchengen from './assets/offers/schengen-1212.jpg';
import fScandi from './assets/offers/scandinavian.jpg';
import fItSw from './assets/offers/italy-switzerland.jpg';
import fEscape from './assets/offers/europe-winter-escape.jpg';
import fEngland from './assets/offers/england-scotland.jpg';
import fAus from './assets/offers/australia-visa.jpg';
import fTurkey from './assets/offers/turkey.jpg';
import fGrandSpring from './assets/offers/grand-europe-spring.jpg';

export { logo };

const FATIMA = '923301155054';
const AREEBA = '923370105870';

export const OFFERS = [
  {
    id: 'schengen-1212', type: 'visa', image: fSchengen, tag: 'Limited time · 12.12 Sale',
    title: 'Any Schengen Country Visa', sub: 'Apply for any Schengen country visa with our 12.12 sale package.',
    price: 'PKR 50,000', priceNote: 'Visa fee / embassy fee not included',
    valid: 'Valid for the entire month of December', endsOn: '2026-12-31',
    includes: ['Appointment booking', 'File preparation', 'End-to-end case handling'],
    destination: 'Other', service: 'Visit Visa',
    countries: ['spain', 'italy', 'belgium', 'austria', 'denmark', 'iceland', 'switzerland'],
  },
  {
    id: 'belgium-visa', type: 'visa', image: fBelgium, tag: 'Apply before New Year Night',
    title: 'Belgium Visitor Visa', sub: 'Start your first European adventure of 2027 in Belgium.',
    price: 'PKR 45,000', priceNote: 'Apply before New Year Night, 31 December',
    valid: 'Apply before 31 December', endsOn: '2026-12-31',
    includes: ['Early appointment booking (subject to availability)', 'Travel insurance', 'Health insurance', 'Paid hotel booking', 'Paid ticket itinerary', 'Cover letter', 'Travel plan'],
    docs: ['Passport', 'CNIC (picture)', 'Email'],
    destination: 'Belgium', service: 'Visit Visa', countries: ['belgium'],
  },
  {
    id: 'grand-europe-winter', type: 'tour', image: fGrandWinter, tag: 'Group tour · 2027',
    title: 'Grand Europe Winter Group Tour', sub: 'Italy, Switzerland, Germany and Belgium.',
    facts: [['Countries', '4'], ['Duration', '14 days / 13 nights'], ['Departs', '20 Jan 2027'], ['Returns', '02 Feb 2027']],
    prices: [['From Karachi', 'PKR 600,000', 'PKR 650,000'], ['From Islamabad', 'PKR 660,000', 'PKR 710,000']], priceNote: 'Per person',
    departs: '2027-01-20', endsOn: '2027-01-19',
    highlights: ['Swiss Alps & Mount Titlis', 'Scenic train journeys', 'Historic city tours', 'Private cruise party (subject to confirmation)'],
    operator: ['Miss Fatima', '0330 1155054', FATIMA],
    destination: 'Other', service: 'Group Tour', countries: ['italy', 'switzerland', 'belgium'],
  },
  {
    id: 'scandinavian', type: 'tour', image: fScandi, tag: 'New group tour · 2027',
    title: 'Scandinavian & Nordic Winter Tour', sub: 'Denmark, Norway, Sweden and Finland, for solo travellers, couples and families.',
    facts: [['Countries', '4'], ['Duration', '14 days'], ['Departs', '20 Jan 2027']],
    departs: '2027-01-20', endsOn: '2027-01-19',
    highlights: ['Appointment assistance', 'Visa file preparation', 'Hotel arrangements', 'Flight arrangements'],
    operator: ['Miss Areeba', '0337-0105870', AREEBA],
    destination: 'Denmark', service: 'Group Tour', countries: ['denmark'],
  },
  {
    id: 'italy-switzerland', type: 'tour', image: fItSw, tag: 'Winter group tour · 2027',
    title: 'Italy & Switzerland Winter Group Tour', sub: 'An adventure-filled European escape.',
    facts: [['Countries', '2'], ['Duration', '7 days / 6 nights'], ['Departs', '23 Jan 2027']],
    prices: [['Per person', 'PKR 475,000']],
    departs: '2027-01-23', endsOn: '2027-01-22',
    destination: 'Italy', service: 'Group Tour', countries: ['italy', 'switzerland'],
  },
  {
    id: 'europe-winter-escape', type: 'tour', image: fEscape, tag: 'Winter escape · 2027',
    title: 'Europe Winter Escape 2027', sub: 'Italy, Switzerland and Spain: 3 countries, one extraordinary journey.',
    facts: [['Countries', '3'], ['Duration', '9 days / 8 nights'], ['Departs', '22 Jan 2027']],
    prices: [['Per person', 'PKR 570,000', 'PKR 660,000']],
    departs: '2027-01-22', endsOn: '2027-01-21',
    highlights: ['Venice Carnival', 'Swiss Balloon Festival', '4-star hotels'],
    note: 'Both festivals begin on 23 January 2027.',
    destination: 'Italy', service: 'Group Tour', countries: ['italy', 'switzerland', 'spain'],
  },
  {
    id: 'england-scotland', type: 'tour', image: fEngland, tag: 'Winter group tour · 2027',
    title: 'England & Scotland Winter Group Tour', sub: 'London, York, Edinburgh and the Scottish Highlands.',
    facts: [['Duration', '11 days'], ['Departs', '22 Jan 2027']],
    prices: [['Per person', 'PKR 660,000', 'PKR 760,000']],
    departs: '2027-01-22', endsOn: '2027-01-21',
    includes: ['Return air tickets', '4-star hotels', 'Daily breakfast', 'Luxury transportation', 'Professional tour guide', 'Travel insurance', 'UK visa assistance'],
    highlights: ['London Eye', 'Madame Tussauds', 'Thames River Cruise', 'Edinburgh Castle', 'Scottish Highlands'],
    operator: ['Mr. Christopher', null, null],
    destination: 'United Kingdom', service: 'Group Tour', countries: ['united-kingdom'],
  },
  {
    id: 'australia-visa', type: 'visa', image: fAus, tag: 'Subclass 600',
    title: 'Australia Visitor Visa', sub: 'Plan your Australia visitor visa application for the early months of 2027.',
    valid: 'Apply in the early months of 2027',
    includes: ['Profile assessment', 'Personalized document checklist', 'Application preparation & submission', 'Appointment guidance (online process)', 'Travel plan, cover letter & itinerary', 'End-to-end visa support & follow-up'],
    destination: 'Australia', service: 'Visit Visa', countries: ['australia'],
  },
  {
    id: 'turkey', type: 'tour', image: fTurkey, tag: 'Group tour · 2027',
    title: 'Turkey Group Tour 2027', sub: 'Two tour options and two departure dates.',
    facts: [['Option 1', '7 days / 6 nights'], ['Option 2', '11 days / 10 nights'], ['Departures', '20 Jan and 13 Mar 2027']],
    departs: '2027-01-20', endsOn: '2027-03-12',
    includes: ['Visa assistance', 'Return air tickets', 'Hotel accommodation', 'Daily breakfast', 'Airport transfers', 'Luxury transportation', 'Guided sightseeing', 'Dedicated tour support'],
    note: 'Both options are available on both dates. 13 March is the post-Eid departure.',
    destination: 'Türkiye', service: 'Group Tour', countries: [],
  },
  {
    id: 'grand-europe-spring', type: 'tour', image: fGrandSpring, tag: 'Group tour · 2027',
    title: 'Grand Europe Spring Group Tour', sub: 'Italy, Switzerland, Germany and Belgium.',
    facts: [['Countries', '4'], ['Duration', '14 days / 13 nights'], ['Departs', '20 Mar 2027'], ['Ends', '02 Apr 2027']],
    prices: [['From Karachi', 'PKR 600,000'], ['From Islamabad', 'PKR 660,000']], priceNote: 'Per person',
    departs: '2027-03-20', endsOn: '2027-03-19',
    highlights: ['Swiss Alps & Mount Titlis', 'Scenic train journeys', 'Historic city tours', 'Planned private cruise party'],
    operator: ['Miss Fatima', '0330 1155054', FATIMA],
    destination: 'Other', service: 'Group Tour', countries: ['italy', 'switzerland', 'belgium'],
  },
];

const endOfDay = (d) => new Date(`${d}T23:59:59+05:00`);
export const isActive = (o, now = new Date()) => !o.endsOn || now <= endOfDay(o.endsOn);
export const daysLeft = (o, now = new Date()) => (o.endsOn ? Math.ceil((endOfDay(o.endsOn) - now) / 864e5) : null);
export const activeOffers = (now = new Date()) => OFFERS.filter((o) => isActive(o, now));
export const offersForCountry = (slug) => activeOffers().filter((o) => o.countries.includes(slug));

export const offerApply = (o) =>
  `/book-consultation?destination=${encodeURIComponent(o.destination)}&service=${encodeURIComponent(o.service)}&offer=${encodeURIComponent(o.id)}`;
export const offerMessage = (o) =>
  `Hi Pathway Consultancy, I am interested in the "${o.title}" offer${o.price ? ` (${o.price})` : ''}. Please share the details and next steps.`;
