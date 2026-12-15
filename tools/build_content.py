"""Builds src/content/*.json for the React site from the approved-copy PDFs."""
import json, re, sys, os, glob
sys.path.insert(0, os.path.dirname(__file__))
from parse_pdfs import parse, structure

SRC, OUT = sys.argv[1], sys.argv[2]
os.makedirs(OUT, exist_ok=True)

DROP = {'Contact Pathway Consultancy', 'Important Information', 'SEO Metadata - for Website Developer', 'Services at a Glance',
        'Website Enquiry Form - Suggested Fields', 'Consultation Request Fields', 'Privacy and Consent', 'Testimonials'}

def load(fn):
    return structure(parse(os.path.join(SRC, fn)), fn)

def sec(d, prefix):
    for s in d['sections']:
        if s['h2'] and s['h2'].startswith(prefix): return s
    return None

def pairs(blocks):
    out, cur = [], None
    for b in blocks:
        if b['type'] == 'h3': cur = {'h': b['text'], 'p': ''}; out.append(cur)
        elif cur is not None and b['type'] in ('p', 'note'): cur['p'] = (cur['p'] + ' ' + b['text']).strip()
    return out

def clean(t):
    t = t.replace('mentioned in the original content ', '')
    t = re.sub(r'\s*Do not advertise visa on arrival for Pakistani passport holders\.', '', t)
    t = t.replace('The public website intentionally does NOT list', 'We do not publish')
    t = t.replace('booking deadlines. These details', 'booking deadlines online. These details')
    t = t.replace('can change; current options are shared privately when the client contacts', 'can change; current options are shared privately when you contact')
    t = t.replace('To avoid monthly website changes, no package', 'No package')
    # Group-tour offers are now published on the Current Offers page, so the old "shared privately" copy is updated.
    t = t.replace('Tour details and customized quotations are shared directly with customers because offers may change. The website does not publish changing departures, durations, prices or specific schedules.',
                  'Current group tour departures, prices and availability are listed on our Current Offers page. Details can change, so our team confirms them with you before any booking.')
    t = t.replace('Departure dates, durations, exact programs, prices, availability and quotations are shared individually and are not embedded in evergreen website content.',
                  'Current group tour departures, durations and prices are listed on our Current Offers page, while customized private packages are quoted individually.')
    t = t.replace('We do not publish group tour departure dates, package durations, day-by-day itineraries, specific tour prices, availability, route schedules or booking deadlines online. These details can change; current options are shared privately when you contact Pathway Consultancy.',
                  'Current group tour departures, durations and prices are listed on our Current Offers page. Offers change, so availability, final itinerary and any booking deadline are confirmed by our team before you book.')
    return t

def fix_url(t):
    m = re.search(r'(https?://.*)$', t)
    if not m: return t, ''
    return t[:m.start()].strip().rstrip(':').strip(), m.group(1).replace(' ', '')

GENERAL = {'01': 'home', '02': 'about', '03': 'services', '04': 'countries', '05': 'contact', '06': 'book',
           '07': 'visit-visa', '08': 'business-visa', '09': 'visit-appointments', '10': 'business-appointments',
           '11': 'group-tours', '12': 'private-tours'}
pages = {}
for p in sorted(glob.glob(os.path.join(SRC, '*.pdf'))):
    fn = os.path.basename(p); n = fn[:2]
    if n not in GENERAL: continue
    d = load(fn)
    secs = []
    for s in d['sections']:
        if s['h2'] in DROP: continue
        blocks = [dict(b, text=clean(b['text'])) for b in s['blocks']]
        h2 = s['h2']
        if h2 == 'Hero Section - Approved Copy':
            blocks = [b for b in blocks if not b['text'].startswith('Primary button')]
        if h2 == 'What Is Kept Off the Website': h2 = 'Tour Details Are Shared Directly'
        if h2 == 'Consultation Fees':
            blocks = [{'type': 'p', 'text': 'Any consultancy fees and included services are confirmed with you before work begins.'}]
        secs.append({'h2': h2, 'blocks': blocks})
    # also keep the first Contact CTA text if present
    pages[GENERAL[n]] = {'title': d['title'], 'subtitle': d['subtitle'], 'meta': d['meta'], 'reviewed': d['reviewed'], 'sections': secs}
json.dump(pages, open(os.path.join(OUT, 'pages.json'), 'w'), ensure_ascii=False, indent=1)

REGION = {'USA': 'North America', 'Canada': 'North America', 'Australia': 'Oceania', 'New Zealand': 'Oceania',
          'Japan': 'Asia', 'Malaysia': 'Asia', 'Indonesia': 'Asia', 'Thailand': 'Asia', 'Singapore': 'Asia'}
SCHENGEN = {'Spain', 'Italy', 'Belgium', 'Austria', 'Denmark', 'Iceland', 'Switzerland'}
FLAG = {'USA': 'us', 'Canada': 'ca', 'United Kingdom': 'gb', 'Ireland': 'ie', 'Spain': 'es', 'Italy': 'it', 'Belgium': 'be',
        'Austria': 'at', 'Denmark': 'dk', 'Iceland': 'is', 'Switzerland': 'ch', 'Australia': 'au', 'New Zealand': 'nz',
        'Japan': 'jp', 'Malaysia': 'my', 'Indonesia': 'id', 'Thailand': 'th', 'Singapore': 'sg'}
def split_list(t):
    t = t.rstrip('.').replace('Washington, D.C.', 'Washington@@D.C.')
    return [x.strip().replace('@@', ', ') for x in t.split(', ') if x.strip()]

countries = []
for p in sorted(glob.glob(os.path.join(SRC, '*.pdf'))):
    fn = os.path.basename(p); n = int(fn[:2])
    if n < 14: continue
    d = load(fn)
    name = re.sub(r' Visa Consultancy$', '', d['title'])
    intro = sec(d, 'Professional')
    svc = sec(d, 'Our ' ); svc = [s for s in d['sections'] if s['h2'] and s['h2'].startswith('Our ') and 'Services' in s['h2']][0]
    route = sec(d, 'Correct Visa Route')
    docs = sec(d, 'Common Supporting')
    why = sec(d, 'Why Visit'); places = sec(d, 'Popular Places')
    steps = sec(d, 'Our Application Preparation'); faq = sec(d, 'Frequently Asked')
    contact = sec(d, 'Contact Pathway'); ref = sec(d, 'Official Information')
    rb = [clean(b['text']) for b in route['blocks']]
    relevant = re.sub(r'^Relevant route:\s*', '', rb[0]).rstrip('.')
    refText, refUrl = fix_url(ref['blocks'][0]['text'])
    why_txt = why['blocks'][0]['text']
    why_items = split_list(why_txt.split(':', 1)[1]) if ':' in why_txt else []
    qa = pairs(faq['blocks'])
    countries.append({
        'slug': re.sub(r'[^a-z]+', '-', name.lower()).strip('-'), 'name': name, 'flag': FLAG[name],
        'region': REGION.get(name, 'Europe'), 'schengen': name in SCHENGEN, 'meta': d['meta'], 'subtitle': d['subtitle'],
        'introHeading': intro['h2'], 'intro': [clean(b['text']) for b in intro['blocks']],
        'servicesHeading': svc['h2'], 'services': pairs(svc['blocks']),
        'route': {'relevant': relevant, 'paras': rb[1:]},
        'docs': {'items': [b['text'] for b in docs['blocks'] if b['type'] == 'bullet'],
                 'note': ' '.join(b['text'] for b in docs['blocks'] if b['type'] != 'bullet')},
        'whyHeading': why['h2'], 'why': why_items,
        'places': split_list(places['blocks'][0]['text']), 'placesNote': places['blocks'][1]['text'] if len(places['blocks']) > 1 else '',
        'steps': pairs(steps['blocks']), 'faqs': [{'q': x['h'], 'a': x['p']} for x in qa],
        'cta': contact['blocks'][0]['text'], 'refText': refText, 'refUrl': refUrl, 'reviewed': d['reviewed'],
    })
json.dump(countries, open(os.path.join(OUT, 'countries.json'), 'w'), ensure_ascii=False, indent=1)
print(len(pages), 'general pages,', len(countries), 'countries')
