import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { WA_NUMBER } from '../site';
import { daysLeft, offerApply, offerMessage } from '../offers';

const waTo = (num, msg) => `https://wa.me/${num}?text=${encodeURIComponent(msg)}`;

function FlyerDialog({ o, onClose }) {
  const ref = useRef(null);
  useEffect(() => {
    const d = ref.current; if (!d) return;
    if (!d.open) d.showModal();
    const prev = document.activeElement;
    return () => { prev && prev.focus && prev.focus(); };
  }, []);
  return (
    <dialog ref={ref} className="flyer" onClose={onClose} onClick={(e) => e.target === ref.current && onClose()} aria-label={o.title + ' flyer'}>
      <button className="flyer__x" onClick={onClose} aria-label="Close flyer">×</button>
      <img src={o.image} alt={o.title + ' offer flyer'} />
    </dialog>
  );
}

export default function OfferCard({ o }) {
  const [open, setOpen] = useState(false);
  const left = daysLeft(o);
  const urgent = left !== null && left <= 21;
  const [opName, opShow, opNum] = o.operator || [];
  const chatNum = opNum || WA_NUMBER;
  return (
    <article className="offer reveal">
      <button className="offer__img" onClick={() => setOpen(true)} aria-label={`View ${o.title} flyer`}>
        <img src={o.image} alt={`${o.title} flyer`} loading="lazy" />
        <span className="offer__zoom">View flyer</span>
      </button>
      <div className="offer__body">
        <div className="offer__tags">
          <span className="badge">{o.tag}</span>
          {urgent && <span className="badge badge--blue">{left <= 0 ? 'Ends today' : `${left} day${left === 1 ? '' : 's'} left`}</span>}
        </div>
        <h3>{o.title}</h3>
        <p className="offer__sub">{o.sub}</p>

        {o.price && <p className="offer__price"><b>{o.price}</b><span>{o.priceNote}</span></p>}
        {o.prices && (
          <ul className="offer__prices">
            {o.prices.map(([l, p, was]) => (
              <li key={l}><span>{l}</span><b>{p}</b>{was && <s>{was}</s>}</li>
            ))}
            {o.priceNote && <li className="offer__per">{o.priceNote}</li>}
          </ul>
        )}
        {o.facts && <dl className="offer__facts">{o.facts.map(([k, v]) => <div key={k}><dt>{k}</dt><dd>{v}</dd></div>)}</dl>}
        {o.valid && <p className="offer__valid">{o.valid}</p>}
        {o.includes && <><h4>Included</h4><ul className="chips2">{o.includes.map((x) => <li key={x}>{x}</li>)}</ul></>}
        {o.highlights && <><h4>Highlights</h4><ul className="chips2">{o.highlights.map((x) => <li key={x}>{x}</li>)}</ul></>}
        {o.docs && <p className="offer__note"><b>Initial documents:</b> {o.docs.join(', ')}</p>}
        {o.note && <p className="offer__note">{o.note}</p>}
        {opName && <p className="offer__op">Tour operator: <b>{opName}</b>{opShow ? ` · ${opShow}` : ''}</p>}
        <div className="btns offer__cta">
          <Link className="btn btn--gold btn--sm" to={offerApply(o)}>Apply Now</Link>
          <a className="btn btn--line btn--sm" target="_blank" rel="noopener noreferrer" href={waTo(chatNum, offerMessage(o))}>WhatsApp us</a>
        </div>
      </div>
      {open && <FlyerDialog o={o} onClose={() => setOpen(false)} />}
    </article>
  );
}
