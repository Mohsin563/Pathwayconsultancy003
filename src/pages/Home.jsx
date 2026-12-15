import { useState } from 'react';
import { Link } from 'react-router-dom';
import { SERVICE_LINKS, allDestinationNames, countries, countryNote, flagFor, pages, regionGroups, section } from '../site';
import { MOBILE, wa } from '../site';
import { useCountUp, useSeo } from '../hooks';
import OfferCard from '../components/OfferCard';
import { activeOffers } from '../offers';
import { CtaBand, Faq, Flag, Head, IconBox, Notice, Steps, pairsOf } from '../components/ui';

const FEATURED = ['united-kingdom', 'usa', 'canada', 'spain', 'japan', 'australia'];
const WHY_ICONS = ['compass', 'file', 'shield', 'coin', 'chat'];

function Stat({ end, label }) {
  const [ref, n] = useCountUp(end);
  return <div ref={ref}><b>{n}</b><span>{label}</span></div>;
}

export function RegionExplorer() {
  const groups = regionGroups();
  const [i, setI] = useState(1);
  return (
    <>
      <div className="tabs" role="tablist" aria-label="Regions">
        {groups.map((g, k) => (
          <button key={g.region} role="tab" aria-selected={i === k} className={'tab' + (i === k ? ' is-on' : '')} onClick={() => setI(k)}>{g.region}</button>
        ))}
      </div>
      <div className="ccards" key={groups[i].region}>
        {groups[i].countries.map((c) => <CountryCard key={c.name} c={c} />)}
      </div>
    </>
  );
}

export function CountryCard({ c }) {
  const inner = (
    <>
      <div className="ccard__top">
        <Flag code={c.flag} />
        {c.schengen && <span className="badge badge--blue">Schengen</span>}
      </div>
      <h3>{c.name}</h3>
      <p>{c.places ? c.places.join(' · ') : 'Ask our team about this destination.'}</p>
      {c.slug ? <span className="card__go">View guide →</span> : <span className="card__go">Contact our team →</span>}
    </>
  );
  return c.slug
    ? <Link className="ccard" to={`/countries/${c.slug}`}>{inner}</Link>
    : <Link className="ccard ccard--ask" to="/contact">{inner}</Link>;
}

export default function Home() {
  const p = pages.home;
  useSeo(p.meta.title, p.meta.description);
  const hero = section('home', 'Hero Section - Approved Copy').blocks;
  const heroText = hero.find((b) => b.type === 'p').text;
  const lead = heroText.replace(/^Plan international travel with clear guidance from Pathway Consultancy Pvt Ltd\.\s*/, '');
  const bullets = hero.filter((b) => b.type === 'bullet').map((b) => b.text);
  const services = pairsOf(section('home', 'Our Six Core Service Areas').blocks);
  const why = section('home', 'Why Choose Pathway Consultancy?').blocks.map((b) => b.text);
  const steps = pairsOf(section('home', 'How Our Service Works').blocks).map((x) => ({ h: x.h, p: x.p }));
  const faqs = pairsOf(section('home', 'Frequently Asked Questions').blocks).map((x) => ({ q: x.h, a: x.p }));
  const featured = FEATURED.map((s) => countries.find((c) => c.slug === s));

  return (
    <>
      <section className="hero">
        <div className="aurora" aria-hidden="true"><i /><i /><i /></div>
        <div className="wrap hero__grid">
          <div>
            <p className="chip reveal"><span className="dot" /> Pathway Consultancy Pvt Ltd · Karachi</p>
            <h1 className="reveal">Plan international travel with <span className="grad">clear guidance.</span></h1>
            <p className="lead reveal">{lead}</p>
            <div className="btns reveal">
              <Link className="btn btn--gold" to="/book-consultation">Apply Now <span aria-hidden="true">→</span></Link>
              <Link className="btn btn--ghost" to="/contact">Contact Our Team</Link>
            </div>
            <ul className="ticks reveal">{bullets.map((b) => <li key={b}>{b}</li>)}</ul>
          </div>
          <div className="cluster reveal" aria-label="Featured destinations">
            {featured.map((c) => (
              <Link className="dcard" key={c.slug} to={`/countries/${c.slug}`}>
                <Flag code={c.flag} />
                <b>{c.name}</b>
                <small>{c.places.slice(0, 3).join(' · ')}</small>
              </Link>
            ))}
          </div>
        </div>
        <svg className="wave" viewBox="0 0 1440 90" preserveAspectRatio="none" aria-hidden="true"><path d="M0 40 C 240 100 480 0 720 40 S 1200 90 1440 30 V90 H0z" fill="#f6f8fc" /></svg>
      </section>

      <div className="ribbon"><div className="wrap"><div className="ribbon__in reveal">
        <Stat end={allDestinationNames().length} label="destinations we assist with" />
        <Stat end={countries.length} label="detailed country guides" />
        <Stat end={services.length} label="core service areas" />
      </div></div></div>

      <section className="sec sec--tint" id="offers"><div className="wrap">
        <Head eyebrow="Current offers" title="What we are offering right now" sub="Visa offers and 2027 group tours. Swipe to browse, or open the full list." />
        <div className="orow">{activeOffers().map((o) => <OfferCard key={o.id} o={o} />)}</div>
        <p style={{ marginTop: '1rem' }}><Link className="btn btn--gold" to="/offers">View all offers →</Link></p>
      </div></section>

      <section className="sec" id="services"><div className="wrap">
        <Head eyebrow="What we do" title="Our six core service areas" sub="Clear support for short-term visitors, business travellers, international group tours and personalized travel packages." />
        <div className="cards">
          {services.map((s) => {
            const l = SERVICE_LINKS[s.h];
            return (
              <Link key={s.h} to={l.to} className="card reveal">
                <IconBox name={l.ic} /><h3>{s.h}</h3><p>{s.p}</p><span className="card__go">Learn more →</span>
              </Link>
            );
          })}
        </div>
      </div></section>

      <section className="sec sec--navy"><div className="wrap">
        <Head gold eyebrow="Why choose us" title="Why choose Pathway Consultancy?" />
        <div className="cards">
          {why.map((w, i) => <div key={w} className="card reveal"><IconBox name={WHY_ICONS[i]} /><h3>{w}</h3></div>)}
        </div>
      </div></section>

      <section className="sec"><div className="wrap">
        <Head eyebrow="How it works" title="How our service works" />
        <Steps steps={steps} light />
      </div></section>

      <section className="sec sec--tint" id="countries"><div className="wrap">
        <Head eyebrow="Destinations" title="Countries we assist with" sub={countryNote('home')} />
        <div className="reveal"><RegionExplorer /></div>
        <p style={{ marginTop: '1.6rem' }}><Link className="btn btn--line" to="/countries">See all countries →</Link></p>
      </div></section>

      <section className="sec"><div className="wrap">
        <Head eyebrow="Tours and packages" title="Group tours and customized private packages" sub="Current group tours are listed on our Offers page. Private package quotations are shared directly by our team." />
        <div className="cards" style={{ gridTemplateColumns: 'repeat(auto-fit,minmax(300px,1fr))' }}>
          <Link to="/group-tours" className="card reveal"><IconBox name="users" /><h3>{pages['group-tours'].title}</h3><p>{pages['group-tours'].subtitle}</p><span className="card__go">Explore group tours →</span></Link>
          <Link to="/private-tours" className="card reveal"><IconBox name="compass" /><h3>{pages['private-tours'].title}</h3><p>{pages['private-tours'].subtitle}</p><span className="card__go">Explore private packages →</span></Link>
        </div>
      </div></section>

      <section className="sec sec--tint"><div className="wrap wrap--narrow">
        <Head eyebrow="Good to know" title="Frequently asked questions" />
        <Faq items={faqs} />
      </div></section>

      <section className="sec sec--tight"><div className="wrap"><Notice /></div></section>
      <CtaBand title="Discuss your destination and travel purpose with our team." waText="Hi Pathway Consultancy, I would like to discuss a visa enquiry." />
    </>
  );
}
