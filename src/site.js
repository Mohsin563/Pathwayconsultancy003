import countries from './content/countries.json';
import pages from './content/pages.json';

export { countries, pages };

/* ---------- Official contact details (from the approved copy) ---------- */
export const PTCL = '021-35244413';
export const MOBILE = '0328-2934713';
export const WA_NUMBER = '923282934713';
export const SITE_URL = 'www.pathwayconsultancy.co';
export const ADDRESS = 'Office No. 302, Building 9-C, Street No. 10, Badar Commercial Area, DHA Phase 5, Karachi, Pakistan';
export const IMPORTANT =
  'We are an independent private consultancy, not an embassy, consulate or official visa application centre. Approval, entry decisions, processing times and appointment availability are controlled by the relevant authorities. Consultancy service fees are separate from official fees. We do not provide employment/work-permit or study/academic visa services.';

export const wa = (msg) => `https://wa.me/${WA_NUMBER}?text=${encodeURIComponent(msg)}`;

/* ---------- Navigation ---------- */
export const NAV = [
  { to: '/', label: 'Home' },
  { to: '/about', label: 'About' },
  {
    to: '/services', label: 'Services', kids: [
      ['/services', 'All services'],
      ['/services/visit-visa', 'Visit Visa Services'],
      ['/services/business-visit-visa', 'Business Visit Visa'],
      ['/services/visit-visa-appointments', 'Visit Visa Appointments'],
      ['/services/business-visa-appointments', 'Business Visa Appointments'],
    ],
  },
  {
    to: '/group-tours', label: 'Tours', kids: [
      ['/group-tours', 'International Group Tours'],
      ['/private-tours', 'Customized Private Tours'],
    ],
  },
  { to: '/offers', label: 'Offers' },
  { to: '/countries', label: 'Countries' },
  { to: '/contact', label: 'Contact' },
];

/* The six core service areas and the page each one lives on */
export const SERVICE_LINKS = {
  'Visit Visa Consultation': { to: '/services/visit-visa', ic: 'passport' },
  'Visit Visa Appointments': { to: '/services/visit-visa-appointments', ic: 'calendar' },
  'Business Visit Visa Consultation': { to: '/services/business-visit-visa', ic: 'briefcase' },
  'Business Visit Visa Appointments': { to: '/services/business-visa-appointments', ic: 'clock' },
  'Group Tours & Tour Visa Files': { to: '/group-tours', ic: 'users' },
  'Customized Private Packages': { to: '/private-tours', ic: 'compass' },
};

/* ---------- Flags (only the SVGs we use are bundled) ---------- */
const flagFiles = import.meta.glob(
  '/node_modules/flag-icons/flags/4x3/{us,ca,gb,ie,al,tr,es,it,be,no,at,dk,is,ch,au,nz,jp,my,id,th,sg}.svg',
  { eager: true, query: '?url', import: 'default' },
);
export const flagUrl = (code) => flagFiles[`/node_modules/flag-icons/flags/4x3/${code}.svg`];

const EXTRA_FLAGS = { Albania: 'al', 'Türkiye': 'tr', Norway: 'no' };
const ALL_FLAGS = Object.fromEntries(countries.map((c) => [c.name, c.flag]));
export const flagFor = (name) => ALL_FLAGS[name] || EXTRA_FLAGS[name];

/* Regions as listed on the Countries page of the approved copy */
export function regionGroups() {
  const sec = pages.countries.sections.find((s) => s.h2 === 'Countries We Assist With');
  const groups = [];
  sec.blocks.forEach((b) => {
    if (b.type === 'h3') groups.push({ region: b.text, countries: [] });
    else if (b.type === 'p' && groups.length && !groups[groups.length - 1].countries.length) {
      groups[groups.length - 1].countries = b.text.split('•').map((s) => s.trim()).filter(Boolean).map((name) => {
        const guide = countries.find((c) => c.name === name);
        return { name, slug: guide?.slug, flag: flagFor(name), schengen: guide?.schengen, places: guide?.places.slice(0, 3) };
      });
    }
  });
  return groups;
}
export const countryNote = (pageKey) => {
  const sec = pages[pageKey].sections.find((s) => s.h2 === 'Countries We Assist With');
  const ps = sec?.blocks.filter((b) => b.type === 'p') || [];
  return ps[ps.length - 1]?.text || '';
};
export const section = (pageKey, h2) => pages[pageKey].sections.find((s) => s.h2 === h2);
export const allDestinationNames = () => regionGroups().flatMap((g) => g.countries.map((c) => c.name));
