import { useRef, useState } from 'react';
import { useLocation } from 'react-router';
import { Arrow, Status, btnClass } from './ui.jsx';
import { INTERESTS, LIMITS } from '../content/plan.js';
import { postEnquiry } from '../lib/api.js';

const field = 'rounded-sm border-[1.5px] border-transparent bg-paper px-3.5 py-3 text-base text-ink caret-green-ink placeholder:text-muted focus:outline-3 focus:outline-offset-1 focus:outline-ochre user-invalid:border-error-line user-invalid:outline-error-line';
const label = 'flex flex-col gap-1.5 text-[.92rem] font-semibold text-on-forest';

export default function Contact() {
  const form = useRef(null);
  const { pathname } = useLocation();
  const [sending, setSending] = useState(false);
  const [msg, setMsg] = useState({ text: '', kind: '' });

  async function onSubmit(e) {
    e.preventDefault();
    const f = form.current;
    if (!f.checkValidity()) {
      f.reportValidity();
      setMsg({ text: 'Please fill in your name, email and a short message.', kind: 'bad' });
      return;
    }
    const body = Object.fromEntries(new FormData(f));
    body.page = pathname;
    setSending(true);
    setMsg({ text: '', kind: '' });
    try {
      const { status, data } = await postEnquiry(body);
      if (data.ok) {
        f.reset();
        setMsg({ text: 'Thank you. Your enquiry has reached 7MD and we will reply by email.', kind: 'ok' });
      } else if (data.errors) {
        const first = Object.keys(data.errors)[0];
        f.elements[first]?.focus();
        setMsg({ text: data.errors[first], kind: 'bad' });
      } else {
        setMsg({ text: data.error || (status === 429 ? 'Too many enquiries from this connection. Please try again later.' : 'Your enquiry could not be sent. Please try again in a moment.'), kind: 'bad' });
      }
    } catch {
      setMsg({ text: 'Your enquiry could not be sent. Please check your connection and try again.', kind: 'bad' });
    } finally {
      setSending(false);
    }
  }

  return (
    <section id="contact" aria-labelledby="contact-h" className="no-print relative bg-forest text-on-forest">
      <div className="bg-tibeb-wide absolute inset-x-0 top-0 h-8" />
      <div className="wrap grid grid-cols-1 gap-[clamp(32px,6vw,88px)] pt-[clamp(72px,9vw,112px)] pb-[clamp(64px,8vw,96px)] md:grid-cols-[minmax(0,1fr)_minmax(0,1.1fr)]">
        <div data-reveal="rv" className="flex flex-col gap-5">
          <h2 id="contact-h" className="text-h2 max-w-[14ch] text-on-forest">Talk with us about the plan</h2>
          <p className="max-w-[46ch] text-on-forest-2">
            7MD welcomes conversations with prospective investors, lenders and business partners in the United States and Ethiopia. Tell us who you are and what interests you.
          </p>
          <Status onDark>
            Future investors may be invited to participate through additional share issuances, subject to company valuation, shareholder approval and applicable securities laws. This plan is not an offer to sell shares.
          </Status>
        </div>
        <form ref={form} noValidate onSubmit={onSubmit} action="/api/enquiries" method="post" className="relative grid grid-cols-1 gap-[18px] sm:grid-cols-2">
          <label className="absolute -left-[10000px] size-px overflow-hidden" aria-hidden="true">
            Website<input name="website" tabIndex={-1} autoComplete="off" />
          </label>
          <label className={label}>Name<input className={field} name="name" autoComplete="name" required maxLength={LIMITS.name} /></label>
          <label className={label}>Organization<input className={field} name="org" autoComplete="organization" placeholder="Optional" maxLength={LIMITS.org} /></label>
          <label className={label}>Email<input className={field} name="email" type="email" autoComplete="email" required maxLength={LIMITS.email} /></label>
          <label className={label}>I am interested in
            <select className={field} name="interest" defaultValue={INTERESTS[0]}>
              {INTERESTS.map((i) => <option key={i}>{i}</option>)}
            </select>
          </label>
          <label className={`${label} sm:col-span-2`}>Message
            <textarea className={`${field} min-h-[120px] resize-y`} name="message" required maxLength={LIMITS.message} placeholder="A few lines about you and what you would like to discuss" />
          </label>
          <div className="flex flex-wrap items-center gap-3 sm:col-span-2">
            <button className={btnClass('ochre')} type="submit" disabled={sending}>
              {sending ? 'Sending…' : <>Send enquiry <Arrow /></>}
            </button>
            <p className="text-[.85rem] text-on-forest-2">We use these details only to reply to your enquiry.</p>
          </div>
          <p role="status" aria-live="polite" className={`min-h-[1.5em] text-[.92rem] sm:col-span-2 ${msg.kind ? 'font-semibold' : ''} ${msg.kind === 'bad' ? 'text-error-text' : 'text-on-forest'}`}>
            {msg.text}
          </p>
        </form>
      </div>
    </section>
  );
}
