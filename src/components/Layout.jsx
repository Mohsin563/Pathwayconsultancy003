import { useEffect, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { ADDRESS, IMPORTANT, MOBILE, NAV, PTCL, SITE_URL, wa } from '../site';
import { useScrolled } from '../hooks';
import { logo } from '../offers';

export function Nav() {
  const solid = useScrolled();
  const [open, setOpen] = useState(false);
  const { pathname } = useLocation();
  useEffect(() => { setOpen(false); }, [pathname]);
  useEffect(() => {
    const k = (e) => e.key === 'Escape' && setOpen(false);
    document.addEventListener('keydown', k); return () => document.removeEventListener('keydown', k);
  }, []);
  return (
    <header className={'nav' + (solid ? ' solid' : '') + (open ? ' open' : '')}>
      <div className="wrap nav__in">
        <Link to="/" className="brand" aria-label="Pathway Consultancy home">
          <img src={logo} className="brand__img" alt="" width="46" height="46" />
          <span className="brand__txt">Pathway<small>Consultancy</small></span>
        </Link>
        <nav className="menu" aria-label="Main">
          {NAV.map((n) => n.kids ? (
            <div className="menu__item" key={n.label}>
              <NavLink to={n.to} className={() => (pathname.startsWith(n.to) || n.kids.some(([t]) => pathname === t) ? 'active' : '')}>
                {n.label}<span className="caret" aria-hidden="true">▾</span>
              </NavLink>
              <div className="drop">{n.kids.map(([to, l]) => <NavLink key={to} to={to} end>{l}</NavLink>)}</div>
            </div>
          ) : (
            <NavLink key={n.to} to={n.to} end={n.to === '/'} className={({ isActive }) => (isActive || (n.to === '/countries' && pathname.startsWith('/countries')) ? 'active' : '')}>{n.label}</NavLink>
          ))}
          <Link to="/book-consultation" className="btn btn--gold btn--sm">Apply Now</Link>
        </nav>
        <button className="burger" aria-label={open ? 'Close menu' : 'Open menu'} aria-expanded={open} onClick={() => setOpen(!open)}><span /><span /><span /></button>
      </div>
    </header>
  );
}

export function Footer() {
  return (
    <footer className="foot">
      <div className="wrap foot__cols">
        <div>
          <div className="foot__logo"><img src={logo} alt="" width="52" height="52" /><b className="foot__brand">Pathway Consultancy Pvt Ltd</b></div>
          <span>Your trusted partner for visitor visas, business visits, visa appointments, group tours and customized travel packages.</span>
        </div>
        <div>
          <b>Company</b>
          <Link to="/">Home</Link><Link to="/about">About Us</Link><Link to="/offers">Current Offers</Link><Link to="/countries">Countries We Serve</Link>
          <Link to="/contact">Contact Us</Link><Link to="/book-consultation">Book a Consultation</Link>
        </div>
        <div>
          <b>Services</b>
          <Link to="/services/visit-visa">Visit Visa Services</Link><Link to="/services/business-visit-visa">Business Visit Visa</Link>
          <Link to="/services/visit-visa-appointments">Visit Visa Appointments</Link><Link to="/services/business-visa-appointments">Business Visa Appointments</Link>
          <Link to="/group-tours">Group Tours</Link><Link to="/private-tours">Private Tours</Link>
        </div>
        <div>
          <b>Contact</b>
          <span>{ADDRESS}</span>
          <a href={`tel:+92${PTCL.replace(/-/g, '').replace(/^0/, '')}`}>PTCL: {PTCL}</a>
          <a href={wa('Hi Pathway Consultancy')} target="_blank" rel="noopener noreferrer">Call / WhatsApp: {MOBILE}</a>
          <span>{SITE_URL}</span>
        </div>
      </div>
      <div className="wrap">
        <p className="foot__legal">{IMPORTANT}</p>
        <div className="foot__in"><span>© {new Date().getFullYear()} Pathway Consultancy Pvt Ltd. All rights reserved.</span><span>Karachi, Pakistan</span></div>
      </div>
    </footer>
  );
}

export function WhatsAppFab() {
  return (
    <a className="fab" href={wa('Hi Pathway Consultancy')} target="_blank" rel="noopener noreferrer" aria-label="Chat on WhatsApp">
      <svg viewBox="0 0 24 24" width="28" height="28" aria-hidden="true"><path fill="#fff" d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2zm5.2 14.1c-.2.6-1.3 1.2-1.8 1.2-.5.1-1 .2-3.3-.7a11 11 0 0 1-4.7-4.2c-.4-.5-1.2-1.6-1.2-3s.8-2.1 1-2.4c.3-.3.6-.3.8-.3h.6c.2 0 .4 0 .6.5l.8 2c.1.2.1.4 0 .6l-.4.6c-.2.2-.3.4-.1.7.2.3.8 1.3 1.7 2.1a7 7 0 0 0 2 1.2c.3.1.5.1.7-.1l.9-1.1c.2-.3.4-.2.7-.1l1.9.9c.3.2.5.2.5.4 0 .1 0 .7-.2 1.3z" /></svg>
    </a>
  );
}
