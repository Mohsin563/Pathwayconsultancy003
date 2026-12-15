import { useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { allDestinationNames, wa } from '../site';
import { OFFERS } from '../offers';

const SERVICES = ['Visit Visa', 'Business Visit', 'Appointment guidance', 'Group Tour', 'Custom Package'];

/* No backend: the form opens WhatsApp with the message prefilled. Nothing is sent until the visitor presses send there. */
export default function EnquiryForm({ variant = 'contact' }) {
  const book = variant === 'book';
  const [params] = useSearchParams();
  const [f, setF] = useState({
    name: '', phone: '', email: '', residence: 'Pakistan', destination: params.get('destination') || '', service: params.get('service') || SERVICES[0],
    period: '', method: 'WhatsApp', message: '', consent: false,
  });
  const offer = OFFERS.find((o) => o.id === params.get('offer'));
  const [err, setErr] = useState({});
  const [sent, setSent] = useState(false);
  const set = (k) => (e) => { setF({ ...f, [k]: e.target.type === 'checkbox' ? e.target.checked : e.target.value }); setErr({ ...err, [k]: '' }); };
  const dests = allDestinationNames();

  const submit = (e) => {
    e.preventDefault();
    const er = {};
    if (!f.name.trim()) er.name = 'Please enter your full name.';
    if (f.phone.replace(/\D/g, '').length < 7) er.phone = 'Please enter a valid mobile / WhatsApp number.';
    if (f.email && !/^\S+@\S+\.\S+$/.test(f.email)) er.email = 'This email address looks incomplete.';
    if (!f.consent) er.consent = 'Please tick the box so we may contact you about this enquiry.';
    setErr(er);
    if (Object.keys(er).length) return;
    const lines = [
      book ? 'Consultation request - Pathway Consultancy' : 'Enquiry - Pathway Consultancy',
      `Name: ${f.name.trim()}`, `Phone / WhatsApp: ${f.phone.trim()}`,
      !book && f.email && `Email: ${f.email.trim()}`,
      !book && `Country of residence: ${f.residence}`,
      `Destination: ${f.destination || 'Not sure yet'}`,
      `Service needed: ${f.service}`,
      book && `Preferred contact method: ${f.method}`,
      !book && f.period && `Preferred travel period: ${f.period}`,
      offer && `Offer: ${offer.title}${offer.price ? ' (' + offer.price + ')' : ''}`,
      f.message && `Message: ${f.message.trim()}`,
      'I agree to be contacted about this enquiry.',
    ].filter(Boolean);
    window.open(wa(lines.join('\n')), '_blank', 'noopener');
    setSent(true);
  };

  const Field = ({ k, label, optional, children }) => (
    <label>{label}{optional && <em> (optional)</em>}{children}{err[k] && <span className="err" role="alert">{err[k]}</span>}</label>
  );

  return (
    <form className="form reveal" onSubmit={submit} noValidate>
      <h3>{book ? 'Request a consultation' : 'Send us an enquiry'}</h3>
      <p className="fine">Opens WhatsApp with your message ready to send. Please do not share passport numbers, passwords or bank login details in this form.</p>
      <div className="two">
        <Field k="name" label="Full name"><input className={err.name ? 'bad' : ''} value={f.name} onChange={set('name')} autoComplete="name" /></Field>
        <Field k="phone" label={book ? 'Phone / WhatsApp' : 'Mobile / WhatsApp number'}><input className={err.phone ? 'bad' : ''} type="tel" value={f.phone} onChange={set('phone')} autoComplete="tel" /></Field>
      </div>
      {!book && (
        <div className="two">
          <Field k="email" label="Email address" optional><input className={err.email ? 'bad' : ''} type="email" value={f.email} onChange={set('email')} autoComplete="email" /></Field>
          <Field k="residence" label="Country of current residence"><input value={f.residence} onChange={set('residence')} /></Field>
        </div>
      )}
      <div className="two">
        <Field k="destination" label="Destination country">
          <select value={f.destination} onChange={set('destination')}>
            <option value="">Not sure yet</option>
            {dests.map((d) => <option key={d}>{d}</option>)}
            <option>Other</option>
          </select>
        </Field>
        <Field k="service" label="Service needed">
          <select value={f.service} onChange={set('service')}>{SERVICES.map((s) => <option key={s}>{s}</option>)}</select>
        </Field>
      </div>
      {book
        ? <Field k="method" label="Preferred contact method"><select value={f.method} onChange={set('method')}><option>WhatsApp</option><option>Phone call</option></select></Field>
        : <Field k="period" label="Preferred period of travel" optional><input value={f.period} onChange={set('period')} placeholder="e.g. next spring" /></Field>}
      <Field k="message" label="Message" optional><textarea value={f.message} onChange={set('message')} placeholder="Tell us your purpose of travel and any questions." /></Field>
      <label className="consent">
        <input type="checkbox" checked={f.consent} onChange={set('consent')} aria-invalid={!!err.consent} />
        <span>I agree that Pathway Consultancy may contact me about this enquiry and use the details above only to respond to it.</span>
      </label>
      {err.consent && <span className="err" role="alert">{err.consent}</span>}
      <button className="btn btn--gold btn--block" type="submit">{book ? 'Request consultation on WhatsApp' : 'Send enquiry on WhatsApp'} →</button>
      {sent && <p className="fine" role="status"><b>WhatsApp should have opened with your message.</b> Your enquiry is sent once you press send there.</p>}
      <p className="fine">A message or enquiry does not reserve an official visa appointment or guarantee eligibility.</p>
    </form>
  );
}
