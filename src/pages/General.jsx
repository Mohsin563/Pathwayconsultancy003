import { Link } from 'react-router-dom';
import { ADDRESS, MOBILE, PTCL, SERVICE_LINKS, SITE_URL, countryNote, pages, regionGroups, section, wa } from '../site';
import { useSeo } from '../hooks';
import { Callout, Checklist, CtaBand, Head, Icon, IconBox, Notice, PageHero, SectionBody, Steps, pairsOf } from '../components/ui';
import { CountryCard } from './Home';
import EnquiryForm from '../components/Forms';

const stepsOf = (key) => { const s = section(key, 'How Our Service Works'); return s ? pairsOf(s.blocks) : []; };
const SKIP = new Set(['How Our Service Works', 'Countries We Assist With', 'Destinations We Assist With', 'Our Six Core Service Areas']);

function SixServices({ pageKey }) {
  const items = pairsOf(section(pageKey, 'Our Six Core Service Areas').blocks);
  return (
    <div className="cards">
      {items.map((s) => {
        const l = SERVICE_LINKS[s.h];
        return <Link key={s.h} to={l.to} className="card reveal"><IconBox name={l.ic} /><h3>{s.h}</h3><p>{s.p}</p><span className="card__go">Learn more →</span></Link>;
      })}
    </div>
  );
}

/* ---------------- About ---------------- */
export function About() {
  const p = pages.about; useSeo(p.meta.title, p.meta.description);
  const who = section('about', 'Who We Are').blocks[0].text;
  const mission = section('about', 'Our Mission').blocks[0].text;
  const vision = section('about', 'Our Vision').blocks[0].text;
  const expect = section('about', 'What Clients Can Expect').blocks.map((b) => b.text);
  return (
    <>
      <PageHero title={p.title} sub={p.subtitle} crumbs={[[null, 'About']]} />
      <section className="sec"><div className="wrap split">
        <div className="reveal"><p className="eyebrow">Who we are</p><h2 style={{ fontSize: 'clamp(1.8rem,3.6vw,2.6rem)', marginBottom: '1rem' }}>Pathway Consultancy Pvt Ltd</h2>
          <div className="prose"><p>{who}</p></div>
          <div className="btns" style={{ marginTop: '1.4rem' }}><Link className="btn btn--gold" to="/book-consultation">Apply Now</Link><Link className="btn btn--line" to="/contact">Contact Our Team</Link></div>
        </div>
        <div className="aside reveal"><h3>Visit our office</h3><p>{ADDRESS}</p>
          <a className="btn btn--gold" href={`tel:+92${PTCL.replace(/-/g, '').replace(/^0/, '')}`}>PTCL {PTCL}</a>
          <a className="btn btn--ghost" href={wa('Hi Pathway Consultancy')} target="_blank" rel="noopener noreferrer">WhatsApp {MOBILE}</a>
        </div>
      </div></section>
      <section className="sec sec--tint sec--tight"><div className="wrap cards" style={{ gridTemplateColumns: 'repeat(auto-fit,minmax(300px,1fr))' }}>
        <div className="card reveal"><IconBox name="compass" /><h3>Our Mission</h3><p>{mission}</p></div>
        <div className="card reveal"><IconBox name="eye" /><h3>Our Vision</h3><p>{vision}</p></div>
      </div></section>
      <section className="sec"><div className="wrap"><Head eyebrow="What we do" title="Our six core service areas" /><SixServices pageKey="about" /></div></section>
      <section className="sec sec--navy"><div className="wrap"><Head gold eyebrow="How it works" title="How our service works" /><Steps steps={stepsOf('about')} /></div></section>
      <section className="sec"><div className="wrap"><Head eyebrow="Our commitment" title="What clients can expect" /><Checklist items={expect} /></div></section>
      <section className="sec sec--tint"><div className="wrap"><Head eyebrow="Destinations" title="Destinations we assist with" sub={section('about', 'Destinations We Assist With').blocks[0].text} />
        <p><Link className="btn btn--line" to="/countries">Browse all countries →</Link></p></div></section>
      <section className="sec sec--tight"><div className="wrap"><Notice /></div></section>
      <CtaBand />
    </>
  );
}

/* ---------------- Services overview ---------------- */
export function Services() {
  const p = pages.services; useSeo(p.meta.title, p.meta.description);
  const dist = section('services', 'Appointment Assistance - Important Distinctions').blocks.map((b) => b.text);
  const rest = p.sections.filter((s) => !SKIP.has(s.h2) && !s.h2.startsWith('Appointment Assistance'));
  return (
    <>
      <PageHero title={p.title} sub={p.subtitle} crumbs={[[null, 'Services']]} />
      <section className="sec"><div className="wrap"><Head eyebrow="What we do" title="Our six core service areas" /><SixServices pageKey="services" /></div></section>
      {rest.filter((s) => ['Visit Visa File Preparation', 'Business Visit Preparation'].includes(s.h2)).length > 0 && (
        <section className="sec sec--tint"><div className="wrap cards" style={{ gridTemplateColumns: 'repeat(auto-fit,minmax(320px,1fr))' }}>
          {rest.filter((s) => ['Visit Visa File Preparation', 'Business Visit Preparation'].includes(s.h2)).map((s) => (
            <div key={s.h2} className="card reveal"><IconBox name="file" /><h3>{s.h2}</h3><p>{s.blocks[0].text}</p></div>
          ))}
        </div></section>
      )}
      <section className="sec"><div className="wrap">
        <Head eyebrow="Appointments" title="Appointment assistance: important distinctions" sub="Appointment requirements differ by destination." />
        <Checklist items={dist} labelled />
      </div></section>
      {rest.filter((s) => s.h2 === 'Tours Without Fixed Website Departures').map((s) => <SectionBody key={s.h2} s={s} />)}
      <section className="sec sec--navy"><div className="wrap"><Head gold eyebrow="How it works" title="How our service works" /><Steps steps={stepsOf('services')} /></div></section>
      <section className="sec sec--tint"><div className="wrap"><Head eyebrow="Destinations" title="Destinations we assist with" sub={section('services', 'Destinations We Assist With').blocks[0].text} />
        <p><Link className="btn btn--line" to="/countries">Browse all countries →</Link></p></div></section>
      <section className="sec sec--tight"><div className="wrap"><Notice /></div></section>
      <CtaBand />
    </>
  );
}

/* ---------------- Generic service / tour detail pages (07-12) ---------------- */
export function ServiceDetail({ pageKey, crumb }) {
  const p = pages[pageKey]; useSeo(p.meta.title, p.meta.description);
  const body = p.sections.filter((s) => !SKIP.has(s.h2));
  const hasCountries = !!section(pageKey, 'Countries We Assist With');
  return (
    <>
      <PageHero title={p.title} sub={p.subtitle} crumbs={crumb} />
      {body.map((s, i) => <SectionBody key={s.h2} s={s} tint={i % 2 === 1} />)}
      {stepsOf(pageKey).length > 0 && <section className="sec sec--navy"><div className="wrap"><Head gold eyebrow="How it works" title="How our service works" /><Steps steps={stepsOf(pageKey)} /></div></section>}
      {hasCountries && (
        <section className="sec sec--tint"><div className="wrap"><Head eyebrow="Destinations" title="Countries we assist with" sub={countryNote(pageKey)} />
          <p><Link className="btn btn--line" to="/countries">Browse all countries →</Link></p></div></section>
      )}
      <section className="sec sec--tight"><div className="wrap"><Notice /></div></section>
      <CtaBand />
    </>
  );
}

/* ---------------- Countries index ---------------- */
export function CountriesIndex() {
  const p = pages.countries; useSeo(p.meta.title, p.meta.description);
  const intro = p.sections.find((s) => !s.h2)?.blocks[0]?.text;
  const provide = section('countries', 'What We Provide for Listed Countries').blocks.map((b) => b.text);
  const diffs = section('countries', 'Important Country Differences').blocks.map((b) => b.text);
  return (
    <>
      <PageHero title={p.title} sub={p.subtitle} crumbs={[[null, 'Countries']]} />
      <section className="sec"><div className="wrap">
        {intro && <div className="prose reveal" style={{ marginBottom: '2.4rem' }}><p>{intro}</p></div>}
        {regionGroups().map((g) => (
          <div className="region" key={g.region}>
            <h2 className="reveal">{g.region}</h2>
            <div className="ccards">{g.countries.map((c) => <CountryCard key={c.name} c={c} />)}</div>
          </div>
        ))}
        <Callout blue title="Please note"><p>{countryNote('countries')}</p></Callout>
      </div></section>
      <section className="sec sec--tint"><div className="wrap"><Head eyebrow="What you get" title="What we provide for listed countries" /><Checklist items={provide} /></div></section>
      <section className="sec"><div className="wrap"><Head eyebrow="Know before you apply" title="Important country differences" /><Checklist items={diffs} labelled single /></div></section>
      <section className="sec sec--tight"><div className="wrap"><Notice /></div></section>
      <CtaBand />
    </>
  );
}

/* ---------------- Contact ---------------- */
export function Contact() {
  const p = pages.contact; useSeo(p.meta.title, p.meta.description);
  const how = section('contact', 'How to Contact Us').blocks[0].text;
  const visits = section('contact', 'Office Visits').blocks[0].text;
  const response = section('contact', 'Response Expectations').blocks[0].text;
  const tel = `tel:+92${PTCL.replace(/-/g, '').replace(/^0/, '')}`;
  const row = (ic, label, node) => <li><IconBox name={ic} /><div><small>{label}</small>{node}</div></li>;
  return (
    <>
      <PageHero title={p.title} sub={p.subtitle} crumbs={[[null, 'Contact']]} />
      <section className="sec"><div className="wrap contact">
        <div className="reveal">
          <p className="eyebrow">Official contact information</p>
          <h2 style={{ fontSize: 'clamp(1.7rem,3.4vw,2.4rem)', marginBottom: '1.2rem' }}>Pathway Consultancy Pvt Ltd</h2>
          <ul className="clist">
            {row('pin', 'Office', <span className="v">{ADDRESS}</span>)}
            {row('phone', 'PTCL', <a href={tel}>{PTCL}</a>)}
            {row('chat', 'Call / WhatsApp', <a href={wa('Hi Pathway Consultancy')} target="_blank" rel="noopener noreferrer">{MOBILE}</a>)}
            {row('globe', 'Website', <span className="v">{SITE_URL}</span>)}
          </ul>
          <div className="prose" style={{ marginTop: '1.6rem' }}><p>{how}</p></div>
          <Callout blue title="Office visits"><p>{visits}</p></Callout>
          <Callout blue title="Response expectations"><p>{response}</p></Callout>
        </div>
        <EnquiryForm variant="contact" />
      </div></section>
      <section className="sec sec--tint"><div className="wrap"><Head eyebrow="What we do" title="Services at a glance" /><SixServices pageKey="contact" /></div></section>
      <section className="sec sec--tight"><div className="wrap"><Notice /></div></section>
    </>
  );
}

/* ---------------- Book a consultation ---------------- */
export function Book() {
  const p = pages.book; useSeo(p.meta.title, p.meta.description);
  const why = section('book', 'Why Book a Consultation?').blocks[0].text;
  const topics = section('book', 'Consultation Topics').blocks.map((b) => b.text);
  const before = section('book', 'Before Your Consultation').blocks.map((b) => b.text);
  const fees = section('book', 'Consultation Fees').blocks[0].text;
  return (
    <>
      <PageHero title={p.title} sub={p.subtitle} crumbs={[[null, 'Book a Consultation']]} />
      <section className="sec"><div className="wrap contact">
        <div className="reveal">
          <p className="eyebrow">Why book</p>
          <h2 style={{ fontSize: 'clamp(1.7rem,3.4vw,2.4rem)', marginBottom: '1rem' }}>Why book a consultation?</h2>
          <div className="prose"><p>{why}</p></div>
          <h3 style={{ margin: '1.6rem 0 .8rem' }}>Consultation topics</h3>
          <Checklist items={topics} single />
          <Callout blue title="Consultation fees"><p>{fees}</p></Callout>
        </div>
        <EnquiryForm variant="book" />
      </div></section>
      <section className="sec sec--tint"><div className="wrap"><Head eyebrow="Be prepared" title="Before your consultation" /><Checklist items={before} /></div></section>
      <section className="sec sec--navy"><div className="wrap"><Head gold eyebrow="How it works" title="How our service works" /><Steps steps={stepsOf('book')} /></div></section>
      <section className="sec sec--tight"><div className="wrap"><Notice /></div></section>
    </>
  );
}
