import { Link, Navigate, useParams } from 'react-router-dom';
import { MOBILE, countries, wa } from '../site';
import { useSeo } from '../hooks';
import { offersForCountry } from '../offers';
import { Callout, Checklist, CtaBand, Faq, Flag, Head, IconBox, Notice, PageHero, Steps } from '../components/ui';

export default function Country() {
  const { slug } = useParams();
  const i = countries.findIndex((c) => c.slug === slug);
  const c = countries[i];
  useSeo(c?.meta.title, c?.meta.description);
  if (!c) return <Navigate to="/countries" replace />;
  const prev = countries[(i - 1 + countries.length) % countries.length];
  const next = countries[(i + 1) % countries.length];
  const rel = offersForCountry(slug);
  const apply = `/book-consultation?destination=${encodeURIComponent(c.name)}`;

  return (
    <>
      <PageHero title={c.name + ' Visa Consultancy'} sub={c.subtitle} flag={c.flag} crumbs={[['/countries', 'Countries'], [null, c.name]]}>
        <div className="btns" style={{ marginTop: '1.6rem' }}>
          <Link className="btn btn--gold" to={apply}>Apply Now</Link>
          <a className="btn btn--ghost" target="_blank" rel="noopener noreferrer" href={wa(`Hi Pathway Consultancy, I would like guidance on a ${c.name} visit / business visit visa.`)}>Ask about {c.name} on WhatsApp</a>
        </div>
      </PageHero>

      {rel.length > 0 && (
        <div className="wrap" style={{ marginTop: '1.4rem' }}>
          <div className="orelated">
            <div><h3>Current offer{rel.length > 1 ? 's' : ''} for {c.name}</h3><p>{rel.map((o) => o.title + (o.price ? ` (${o.price})` : '')).join(' · ')}</p></div>
            <Link className="btn btn--gold btn--sm" to="/offers">See offer{rel.length > 1 ? 's' : ''}</Link>
          </div>
        </div>
      )}

      <nav className="subnav" aria-label="On this page"><div className="wrap subnav__in">
        {[['overview', 'Overview'], ['services', 'Services'], ['route', 'Visa route'], ['documents', 'Documents'], ['explore', 'Explore'], ['process', 'Process'], ['faq', 'FAQ']].map(([id, l]) => (
          <a key={id} href={`#/countries/${c.slug}`} onClick={(e) => { e.preventDefault(); document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' }); }}>{l}</a>
        ))}
      </div></nav>

      <section className="sec" id="overview"><div className="wrap split">
        <div>
          <p className="eyebrow reveal">Overview {c.schengen && <span className="badge badge--blue" style={{ marginLeft: '.6rem' }}>Schengen</span>}</p>
          <h2 className="reveal" style={{ fontSize: 'clamp(1.7rem,3.4vw,2.4rem)', marginBottom: '1rem' }}>{c.introHeading}</h2>
          <div className="prose reveal">{c.intro.map((t) => <p key={t}>{t}</p>)}</div>
        </div>
        <aside className="aside reveal">
          <Flag code={c.flag} style={{ width: 64, height: 48, marginBottom: '1rem' }} />
          <h3>{c.name} enquiry</h3>
          <p>{c.cta}</p>
          <Link className="btn btn--gold" to={apply}>Apply Now</Link>
          <a className="btn btn--ghost" href={wa(`Hi Pathway Consultancy, I have a question about ${c.name}.`)} target="_blank" rel="noopener noreferrer">WhatsApp {MOBILE}</a>
        </aside>
      </div></section>

      <section className="sec sec--tint" id="services"><div className="wrap">
        <Head eyebrow="What we do" title={c.servicesHeading} />
        <div className="cards">
          {c.services.map((s, k) => <div key={s.h} className="card card--hover reveal"><IconBox name={['passport', 'briefcase', 'calendar', 'shield'][k % 4]} /><h3>{s.h}</h3><p>{s.p}</p></div>)}
        </div>
      </div></section>

      <section className="sec" id="route"><div className="wrap wrap--narrow">
        <Head eyebrow="Official process" title="Correct visa route and submission information" />
        <div className="route reveal">
          <div className="route__tag"><IconBox name="file" /><div><span className="badge">Relevant route</span><br /><b>{c.route.relevant}</b></div></div>
          {c.route.paras.map((t) => <p key={t} style={{ color: 'var(--mut)', marginBottom: '1rem' }}>{t}</p>)}
        </div>
      </div></section>

      <section className="sec sec--tint" id="documents"><div className="wrap">
        <Head eyebrow="Checklist" title="Common supporting documents" sub="Tailored to the applicant." />
        <Checklist items={c.docs.items} />
        {c.docs.note && <Callout blue><p>{c.docs.note}</p></Callout>}
      </div></section>

      <section className="sec" id="explore"><div className="wrap">
        <Head eyebrow="Inspiration" title={c.whyHeading} />
        <div className="chips reveal">{c.why.map((w) => <span className="chip2" key={w}>{w}</span>)}</div>
        <h3 className="reveal" style={{ margin: '2.4rem 0 1rem' }}>Popular places to explore</h3>
        <div className="chips reveal">{c.places.map((w) => <span className="chip2 chip2--pin" key={w}>{w}</span>)}</div>
        {c.placesNote && <p className="fine reveal" style={{ marginTop: '1rem', color: 'var(--mut)' }}>{c.placesNote}</p>}
      </div></section>

      <section className="sec sec--navy" id="process"><div className="wrap">
        <Head gold eyebrow="Step by step" title="Our application preparation process" />
        <Steps steps={c.steps} />
      </div></section>

      <section className="sec" id="faq"><div className="wrap wrap--narrow">
        <Head eyebrow="Good to know" title={`${c.name} visa: frequently asked questions`} />
        <Faq items={c.faqs} />
      </div></section>

      <section className="sec sec--tint sec--tight"><div className="wrap">
        <div className="refbox reveal">
          <div><b style={{ color: 'var(--navy)' }}>Official information reference</b><p style={{ color: 'var(--mut)', fontSize: '.92rem' }}>{c.refText}</p></div>
          <a href={c.refUrl} target="_blank" rel="noopener noreferrer">{c.refUrl.replace(/^https?:\/\//, '')} ↗</a>
        </div>
      </div></section>

      <section className="sec sec--tight"><div className="wrap">
        <div className="pager">
          <Link to={`/countries/${prev.slug}`}><small>← Previous</small><b><Flag code={prev.flag} style={{ width: 28, height: 21 }} />{prev.name}</b></Link>
          <Link to={`/countries/${next.slug}`}><small>Next →</small><b>{next.name}<Flag code={next.flag} style={{ width: 28, height: 21 }} /></b></Link>
        </div>
        <div style={{ marginTop: '1.6rem' }}><Notice /></div>
      </div></section>
      <CtaBand title={`Planning a trip to ${c.name}?`} text={c.cta} to={apply} waText={`Hi Pathway Consultancy, I would like guidance on a ${c.name} visa.`} />
    </>
  );
}
