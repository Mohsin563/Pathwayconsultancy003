import { useState } from 'react';
import { Link } from 'react-router-dom';
import { useSeo } from '../hooks';
import { activeOffers } from '../offers';
import { IMPORTANT } from '../site';
import { CtaBand, Head, PageHero } from '../components/ui';
import OfferCard from '../components/OfferCard';

const TABS = [['all', 'All offers'], ['visa', 'Visa offers'], ['tour', 'Group tours']];

export default function Offers() {
  useSeo('Current Offers | Pathway Consultancy Pvt Ltd', 'Current visa offers and group tours from Pathway Consultancy, Karachi: Schengen and Belgium visa offers, Europe, Scandinavia, UK and Turkey group tours.');
  const [t, setT] = useState('all');
  const all = activeOffers();
  const list = all.filter((o) => t === 'all' || o.type === t);
  return (
    <>
      <PageHero title="Current Offers" sub="Visa offers and group tours we are running right now. Offers have limited periods, so please contact our team to confirm availability." crumbs={[[null, 'Offers']]} />
      <section className="sec"><div className="wrap">
        <div className="tabs" role="tablist" aria-label="Offer type">
          {TABS.map(([k, l]) => (
            <button key={k} role="tab" aria-selected={t === k} className={'tab' + (t === k ? ' is-on' : '')} onClick={() => setT(k)}>{l}</button>
          ))}
        </div>
        {list.length ? <div className="offers">{list.map((o) => <OfferCard key={o.id} o={o} />)}</div>
          : <p className="prose">No offers in this category right now. <Link to="/contact">Contact our team</Link> for current options.</p>}
        <p className="fine offers__fine">Prices are per person unless stated. Embassy and visa fees are separate unless the offer says otherwise. Offer inclusions, dates and availability are confirmed by our team before booking. {IMPORTANT}</p>
      </div></section>
      <CtaBand />
    </>
  );
}
