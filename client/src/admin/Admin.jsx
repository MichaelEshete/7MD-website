import { useCallback, useEffect, useState } from 'react';
import { Link, useSearchParams } from 'react-router';
import { admin } from '../lib/api.js';
import { Mark } from '../components/Logo.jsx';
import { btnClass } from '../components/ui.jsx';
import ThemeToggle from '../components/ThemeToggle.jsx';

const STATUSES = ['new', 'replied', 'archived'];
const TABS = [['new', 'New'], ['replied', 'Replied'], ['archived', 'Archived'], ['all', 'All']];
const input = 'rounded-sm border border-line bg-paper px-3 py-2 text-base';
const STATUS_EDGE = { new: 'border-l-ochre', replied: 'border-l-green', archived: 'border-l-muted opacity-80' };

function useTitle() {
  useEffect(() => {
    document.title = 'Enquiries · 7MD admin';
    let m = document.querySelector('meta[name="robots"]');
    if (!m) { m = document.createElement('meta'); m.name = 'robots'; document.head.append(m); }
    m.content = 'noindex';
  }, []);
}

function Shell({ children, onLogout }) {
  return (
    <div className="min-h-screen bg-cotton text-ink">
      <header className="bg-forest text-on-forest">
        <div className="bg-tibeb h-2.5" />
        <div className="mx-auto flex max-w-[1100px] flex-wrap items-center justify-between gap-4 px-6 py-4">
          <span className="flex items-center gap-3">
            <span className="inline-flex rounded-sm bg-tile p-1"><Mark className="h-8" /></span>
            <b className="font-display text-lg">7MD Corporation · Enquiries</b>
          </span>
          <span className="flex flex-wrap items-center gap-4 text-[.92rem]">
            <ThemeToggle className="text-on-forest-2 hover:bg-white/10 hover:text-on-forest" />
            <Link to="/" className="text-on-forest">View site</Link>
            {onLogout && <>
              <a className={btnClass('ochre', true)} href="/api/admin/enquiries.csv">Download CSV</a>
              <button type="button" onClick={onLogout} className="underline">Sign out</button>
            </>}
          </span>
        </div>
      </header>
      <main id="main" className="mx-auto max-w-[1100px] px-6 py-6">{children}</main>
    </div>
  );
}

function Login({ onDone, disabled }) {
  const [err, setErr] = useState('');
  const [busy, setBusy] = useState(false);
  async function submit(e) {
    e.preventDefault();
    const f = new FormData(e.currentTarget);
    setBusy(true); setErr('');
    const { status, data } = await admin.login(f.get('user'), f.get('password')).catch(() => ({ data: {} }));
    setBusy(false);
    if (data.ok) onDone();
    else setErr(data.error || (status === 429 ? 'Too many attempts. Try again later.' : 'Sign-in failed.'));
  }
  if (disabled) {
    return <p className="py-10 text-center text-muted">The admin inbox is disabled. Set ADMIN_PASSWORD in the server environment to enable it.</p>;
  }
  return (
    <form onSubmit={submit} className="mx-auto mt-10 grid max-w-sm gap-4 rounded-sm border border-line bg-paper p-6">
      <h1 className="text-2xl">Sign in</h1>
      <label className="grid gap-1 text-[.92rem] font-semibold">User<input className={input} name="user" autoComplete="username" defaultValue="admin" required /></label>
      <label className="grid gap-1 text-[.92rem] font-semibold">Password<input className={input} name="password" type="password" autoComplete="current-password" required autoFocus /></label>
      <button className={btnClass('primary')} disabled={busy}>{busy ? 'Signing in…' : 'Sign in'}</button>
      <p role="alert" className="min-h-[1.5em] text-[.92rem] font-semibold text-madder-ink">{err}</p>
    </form>
  );
}

function fmt(iso) {
  return new Date(iso).toISOString().slice(0, 16).replace('T', ' ') + ' UTC';
}

function Enquiry({ e, onStatus, onDelete }) {
  const [status, setStatus] = useState(e.status);
  return (
    <article className={`mb-3.5 rounded-sm border border-l-4 border-line bg-paper px-5 py-4 ${STATUS_EDGE[e.status]}`}>
      <h2 className="font-display text-[1.1rem]">{e.name}{e.org && <small className="font-sans font-normal text-muted"> · {e.org}</small>}</h2>
      <div className="mt-1 flex flex-wrap gap-x-[18px] gap-y-1.5 text-[.9rem] text-muted">
        <span>#{e.ref}</span>
        <time dateTime={e.createdAt}>{fmt(e.createdAt)}</time>
        <a href={`mailto:${e.email}?subject=${encodeURIComponent('Re: your enquiry about 7MD Corporation')}`}>{e.email}</a>
        <span>Interest: {e.interest}</span>
        {e.page && <span>From: {e.page}</span>}
        <span>{e.notified ? 'Email sent' : 'No email sent'}</span>
      </div>
      <p className="my-3 whitespace-pre-wrap">{e.message}</p>
      <div className="flex flex-wrap items-center gap-x-5 gap-y-3">
        <form className="inline-flex items-center gap-1.5" onSubmit={(ev) => { ev.preventDefault(); onStatus(e.id, status); }}>
          <label className="inline-flex items-center gap-1.5 text-[.9rem]">Status
            <select className={`${input} py-1 text-[.9rem]`} value={status} onChange={(ev) => setStatus(ev.target.value)}>
              {STATUSES.map((s) => <option key={s}>{s}</option>)}
            </select>
          </label>
          <button className="rounded-sm bg-forest px-2.5 py-1 text-[.9rem] text-white">Update</button>
        </form>
        <details>
          <summary className="cursor-pointer text-[.9rem] text-madder-ink">Delete…</summary>
          <p className="mt-2 text-[.9rem]">
            This removes the enquiry for good.{' '}
            <button type="button" onClick={() => onDelete(e.id)} className="rounded-sm bg-madder px-2.5 py-1 text-white">Delete permanently</button>
          </p>
        </details>
      </div>
    </article>
  );
}

function Inbox() {
  const [params, setParams] = useSearchParams();
  const view = { status: params.get('status') || 'new', q: params.get('q') || '', p: Math.max(1, Number(params.get('p')) || 1) };
  const [data, setData] = useState(null);
  const [err, setErr] = useState('');

  const load = useCallback(async () => {
    const { status, data } = await admin.list({ status: view.status, q: view.q, p: view.p }).catch(() => ({ data: {} }));
    if (status === 401) return window.location.reload();
    if (data.ok) { setData(data); setErr(''); } else setErr(data.error || 'Could not load enquiries.');
  }, [view.status, view.q, view.p]);

  useEffect(() => { load(); }, [load]);

  const go = (next) => {
    const v = { ...view, ...next };
    const qs = new URLSearchParams({ status: v.status });
    if (v.q) qs.set('q', v.q);
    if (v.p > 1) qs.set('p', String(v.p));
    setParams(qs);
  };

  async function onStatus(id, status) {
    const r = await admin.setStatus(id, status);
    if (!r.data.ok) setErr(r.data.error || 'Update failed.');
    load();
  }
  async function onDelete(id) {
    const r = await admin.remove(id);
    if (!r.data.ok) setErr(r.data.error || 'Delete failed.');
    load();
  }

  const counts = data?.counts || {};
  const total = STATUSES.reduce((n, s) => n + (counts[s] || 0), 0);

  return (
    <>
      <nav className="mb-5 flex flex-wrap gap-2" aria-label="Status">
        {TABS.map(([key, label]) => (
          <button
            key={key}
            type="button"
            aria-current={view.status === key ? 'page' : undefined}
            onClick={() => go({ status: key, p: 1 })}
            className={`rounded-sm border px-3.5 py-1.5 ${view.status === key ? 'border-green bg-green text-white' : 'border-line bg-paper'}`}
          >
            {label} ({key === 'all' ? total : counts[key] || 0})
          </button>
        ))}
      </nav>
      <form
        role="search"
        className="mb-5 flex flex-wrap gap-2"
        onSubmit={(e) => { e.preventDefault(); go({ q: new FormData(e.currentTarget).get('q').trim(), p: 1 }); }}
      >
        <label className="sr-only" htmlFor="q">Search enquiries</label>
        <input key={view.q} id="q" name="q" type="search" defaultValue={view.q} placeholder="Search name, organization, email or message" className={`${input} min-w-[220px] flex-1`} />
        <button className="rounded-sm bg-forest px-3 py-1.5 text-white">Search</button>
        {view.q && <button type="button" className="underline" onClick={() => go({ q: '', p: 1 })}>Clear</button>}
      </form>
      {err && <p role="alert" className="mb-4 font-semibold text-madder-ink">{err}</p>}
      {!data ? <p className="py-10 text-center text-muted">Loading…</p>
        : data.items.length === 0 ? <p className="py-10 text-center text-muted">{view.q ? 'No enquiries match this search.' : 'No enquiries here yet.'}</p>
          : data.items.map((e) => <Enquiry key={`${e.id}-${e.status}`} e={e} onStatus={onStatus} onDelete={onDelete} />)}
      {data && data.pages > 1 && (
        <nav aria-label="Pages" className="mt-5 flex items-center justify-between gap-3 text-[.9rem]">
          {data.page > 1 ? <button type="button" className="underline" onClick={() => go({ p: data.page - 1 })}>← Newer</button> : <span />}
          <span>Page {data.page} of {data.pages} · {data.total} enquiries</span>
          {data.page < data.pages ? <button type="button" className="underline" onClick={() => go({ p: data.page + 1 })}>Older →</button> : <span />}
        </nav>
      )}
    </>
  );
}

export default function Admin() {
  useTitle();
  const [state, setState] = useState('checking'); // checking | out | in | disabled
  const check = useCallback(async () => {
    const { status, data } = await admin.session().catch(() => ({ data: {} }));
    setState(status === 503 ? 'disabled' : data.ok ? 'in' : 'out');
  }, []);
  useEffect(() => { check(); }, [check]);

  async function logout() { await admin.logout(); setState('out'); }

  if (state === 'checking') return <Shell><p className="py-10 text-center text-muted">Loading…</p></Shell>;
  if (state !== 'in') return <Shell><Login onDone={check} disabled={state === 'disabled'} /></Shell>;
  return <Shell onLogout={logout}><Inbox /></Shell>;
}
