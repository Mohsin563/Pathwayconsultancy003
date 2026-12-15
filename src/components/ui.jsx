import { Link } from 'react-router-dom';
import { ADDRESS, IMPORTANT, MOBILE, flagUrl, wa } from '../site';

const PATHS = {
  passport: 'M6 3h12a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2zm6 5a3 3 0 1 0 0 6 3 3 0 0 0 0-6zM8 17h8',
  calendar: 'M7 3v3M17 3v3M4 8h16M5 5h14a1 1 0 0 1 1 1v13a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V6a1 1 0 0 1 1-1zm4 8h2m3 0h1m-6 4h2',
  briefcase: 'M9 6V4h6v2M4 7h16a1 1 0 0 1 1 1v10a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1V8a1 1 0 0 1 1-1zm-1 5h18',
  clock: 'M12 7v5l3 2M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18z',
  users: 'M9 11a3.5 3.5 0 1 0 0-7 3.5 3.5 0 0 0 0 7zm-6 9a6 6 0 0 1 12 0M17 11a3 3 0 1 0 0-6M21 20a5 5 0 0 0-4-4.9',
  compass: 'M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18zm3.5 5.5-2 5-5 2 2-5z',
  shield: 'M12 3l8 3v6c0 5-3.5 8-8 9-4.5-1-8-4-8-9V6zM9 12l2 2 4-4',
  eye: 'M2 12s4-7 10-7 10 7 10 7-4 7-10 7S2 12 2 12zm10-3a3 3 0 1 0 0 6 3 3 0 0 0 0-6z',
  file: 'M7 3h7l5 5v12a1 1 0 0 1-1 1H7a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1zm7 0v5h5M9 13h6M9 17h6',
  coin: 'M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18zm2.5 6c-.5-1-1.4-1.5-2.5-1.5-1.4 0-2.5.8-2.5 2s1 1.7 2.5 2 2.5.8 2.5 2-1.1 2-2.5 2c-1.100 0-2-.5-2.500-1.500M12 6v1.500m0 9V18',
  chat: 'M4 5h16a1 1 0 0 1 1 1v10a1 1 0 0 1-1 1h-8l-5 4v-4H4a1 1 0 0 1-1-1V6a1 1 0 0 1 1-1z',
  phone: 'M5 4h4l2 5-2.500 1.500a11 11 0 0 0 5 5L15 13l5 2v4a1 1 0 0 1-1 1A16 16 0 0 1 4 5a1 1 0 0 1 1-1z',
  pin: 'M12 21s7-6.100 7-11a7 7 0 1 0-14 0c0 4.900 7 11 7 11zm0-8a3 3 0 1 0 0-6 3 3 0 0 0 0 6z',
  globe: 'M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18zM3 12h18M12 3c3 3 3 15 0 18M12 3c-3 3-3 15 0 18',
  info: 'M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18zm0 8v5m0-8.500v.01',
};
export function Icon({ name }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d={PATHS[name] || PATHS.info} />
    </svg>
  );
}
export const IconBox = ({ name }) => <span className="ic"><Icon name={name} /></span>;

export function Flag({ code, className = '', ...rest }) {
  const src = flagUrl(code);
  return src ? <img className={'flag ' + className} src={src} alt="" loading="lazy" {...rest} /> : null;
}

export function Head({ eyebrow, title, sub, gold }) {
  return (
    <header className="sec__head reveal">
      {eyebrow && <p className={'eyebrow' + (gold ? ' eyebrow--gold' : '')}>{eyebrow}</p>}
      <h2>{title}</h2>
      {sub && <p>{sub}</p>}
    </header>
  );
}

export function PageHero({ title, sub, crumbs = [], flag, children }) {
  return (
    <section className="phero">
      <div className="aurora" aria-hidden="true"><i /><i /><i /></div>
      <div className="wrap">
        <p className="crumbs"><Link to="/">Home</Link>{crumbs.map(([to, l]) => <span key={l}>/ {to ? <Link to={to}>{l}</Link> : l}</span>)}</p>
        <div className="phero__flex">
          {flag && <Flag code={flag} className="flag--xl" />}
          <div>
            <h1>{title}</h1>
            {sub && <p className="lead">{sub}</p>}
          </div>
        </div>
        {children}
      </div>
    </section>
  );
}

/* "Label: rest of sentence" → bold label */
function Labelled({ text }) {
  const m = text.match(/^([A-Z][\w\s/.\-()&]{1,34}):\s+(.*)$/);
  return m ? <><b>{m[1]}:</b> {m[2]}</> : text;
}
export function Checklist({ items, labelled, single }) {
  return <ul className={'checks reveal' + (single ? ' checks--1' : '')}>{items.map((t) => <li key={t}>{labelled ? <span><Labelled text={t} /></span> : <span>{t}</span>}</li>)}</ul>;
}

export function Steps({ steps, light }) {
  return (
    <ol className={'steps' + (light ? ' steps--light' : '')}>
      {steps.map((s, i) => (
        <li key={s.h} className="step reveal">
          <i>{i + 1}</i><h3>{s.h.replace(/^\d+\.\s*/, '')}</h3><p>{s.p}</p>
        </li>
      ))}
    </ol>
  );
}

export function Faq({ items }) {
  return (
    <div className="faq reveal">
      {items.map((f) => <details key={f.q}><summary>{f.q}</summary><p>{f.a}</p></details>)}
    </div>
  );
}

export function Callout({ title, children, blue }) {
  return (
    <div className={'callout reveal' + (blue ? ' callout--blue' : '')} role="note">
      <span className="callout__ic" aria-hidden="true">!</span>
      <div>{title && <h3>{title}</h3>}{children}</div>
    </div>
  );
}

export function Notice() {
  return (
    <div className="notice reveal">
      <span className="ic" style={{ width: 40, height: 40, borderRadius: 12 }}><Icon name="info" /></span>
      <div><b>Important information</b>{IMPORTANT}</div>
    </div>
  );
}

export function CtaBand({ title = 'Talk to our team about your travel plans.', text, to = '/book-consultation', waText = 'Hi Pathway Consultancy, I would like to discuss my travel plans.' }) {
  return (
    <section className="cta"><div className="wrap cta__in">
      <div><h2>{title}</h2>{text && <p>{text}</p>}</div>
      <div className="btns">
        <Link className="btn btn--gold" to={to}>Apply Now</Link>
        <a className="btn btn--ghost" href={wa(waText)} target="_blank" rel="noopener noreferrer">WhatsApp {MOBILE}</a>
      </div>
    </div></section>
  );
}

/* Renders a parsed approved-copy section generically */
const CALLOUT_H2 = new Set([
  'Business Visit Is Not an Employment Service', 'Important Appointment Limits', 'No Preferential Appointment Access',
  'Tour Details Are Shared Directly', 'No Fixed Tour Schedule Published', 'Tours Without Fixed Website Departures',
  'Package Inclusions and Terms', 'Travel and Visa Responsibilities', 'Group Tour File Preparation',
]);
export function SectionBody({ s, tint }) {
  const blocks = s.blocks;
  const onlyText = blocks.every((b) => b.type === 'p' || b.type === 'note');
  const hasPairs = blocks.some((b) => b.type === 'h3');
  const bullets = blocks.filter((b) => b.type === 'bullet').map((b) => b.text);
  const labelled = bullets.length && bullets.every((t) => /^[A-Z][\w\s/.\-()&]{1,34}:\s/.test(t));
  const cls = tint ? 'sec sec--tight sec--tint' : 'sec sec--tight';

  if (CALLOUT_H2.has(s.h2) && onlyText) {
    return <section className={cls}><div className="wrap wrap--narrow"><Callout title={s.h2}>{blocks.map((b, i) => <p key={i}>{b.text}</p>)}</Callout></div></section>;
  }
  return (
    <section className={cls}><div className="wrap">
      <Head title={s.h2} />
      {onlyText && <div className="prose reveal">{blocks.map((b, i) => <p key={i}>{b.text}</p>)}</div>}
      {hasPairs && (
        <div className="cards">
          {pairsOf(blocks).map((x) => <div key={x.h} className="card card--hover reveal"><h3 style={{ marginTop: 0 }}>{x.h}</h3><p>{x.p}</p></div>)}
        </div>
      )}
      {bullets.length > 0 && <Checklist items={bullets} labelled={labelled} />}
    </div></section>
  );
}
export function pairsOf(blocks) {
  const out = []; let cur = null;
  blocks.forEach((b) => {
    if (b.type === 'h3') { cur = { h: b.text, p: '' }; out.push(cur); }
    else if (cur && (b.type === 'p' || b.type === 'note')) cur.p = (cur.p + ' ' + b.text).trim();
  });
  return out;
}

export { ADDRESS };
