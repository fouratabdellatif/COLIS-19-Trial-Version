import { useEffect, useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import { Search, PackageX, Link2, Check, Truck, CalendarClock, Receipt, Zap, ArrowRight } from 'lucide-react';
import { useT, money } from '../i18n';
import { useStore, actions, quote, useTick } from '../store';
import { PageHero, Timeline, StatusBadge, Stars, useTitle } from '../components/ui';

const EXAMPLES = ['C19-2048-7731', 'C19-9001-4420', 'C19-6620-5509'];

function RouteMap({ parcel }) {
  const pct = { created: 0.04, picked: 0.25, hub: 0.5, out: 0.78, delivered: 1 }[parcel.status];
  return (
    <div className="rounded-2xl bg-ink-900 p-5 text-white">
      <svg viewBox="0 0 400 90" className="w-full" aria-hidden="true">
        <path id="route" d="M20 60 C 120 10, 260 100, 380 40" fill="none" stroke="rgba(255,255,255,.15)" strokeWidth="10" strokeLinecap="round" />
        <path d="M20 60 C 120 10, 260 100, 380 40" fill="none" stroke="#f0a672" strokeWidth="4" strokeLinecap="round" pathLength="1"
          strokeDasharray="1" strokeDashoffset={1 - pct} style={{ transition: 'stroke-dashoffset 1.2s ease' }} />
        <circle cx="20" cy="60" r="7" fill="#fff" />
        <circle cx="380" cy="40" r="7" fill={parcel.status === 'delivered' ? '#34d399' : '#fff'} />
      </svg>
      <div className="mt-1 flex justify-between text-sm">
        <span><span className="block text-xs text-ink-300">{parcel.sender.name}</span><span className="font-semibold">{parcel.from}</span></span>
        <span className="text-right"><span className="block text-xs text-ink-300">{parcel.receiver.name}</span><span className="font-semibold">{parcel.to}</span></span>
      </div>
    </div>
  );
}

export default function Track() {
  const { t, lang } = useT();
  useTick();
  const { code: param = '' } = useParams();
  const navigate = useNavigate();
  const [code, setCode] = useState(param);
  const [copied, setCopied] = useState(false);
  useEffect(() => setCode(param), [param]);
  const parcel = useStore((s) => s.parcels.find((p) => p.code.toUpperCase() === param.trim().toUpperCase()));
  useTitle(param ? `${t('nav.track')} ${param}` : t('track.title'));

  const eta = parcel && (() => {
    const q = quote(parcel);
    const d = new Date(parcel.createdAt + q.days[1] * 864e5);
    return d.toLocaleDateString(lang === 'fr' ? 'fr-FR' : 'en-GB', { weekday: 'long', day: 'numeric', month: 'long' });
  })();

  return (
    <>
      <PageHero eyebrow={t('nav.track')} title={t('track.title')}>
        <form onSubmit={(e) => { e.preventDefault(); if (code.trim()) navigate(`/suivi/${encodeURIComponent(code.trim().toUpperCase())}`); }}
          className="mt-8 flex max-w-xl gap-2 rounded-2xl bg-white p-2 shadow-soft">
          <label htmlFor="track-code" className="sr-only">{t('hero.trackPh')}</label>
          <div className="flex min-w-0 flex-1 items-center gap-2 pl-3">
            <Search className="h-5 w-5 shrink-0 text-ink-300" />
            <input id="track-code" value={code} onChange={(e) => setCode(e.target.value)} placeholder={t('hero.trackPh')}
              className="w-full min-w-0 border-0 bg-transparent py-2 font-mono text-sm text-ink-800 placeholder:font-sans placeholder:text-ink-300 focus:outline-none focus:ring-0" />
          </div>
          <button className="btn-primary px-5">{t('track.search')}</button>
        </form>
        <p className="mt-4 flex flex-wrap items-center gap-2 text-sm text-ink-300">
          {t('track.lead')}
          {EXAMPLES.map((c) => <Link key={c} to={`/suivi/${c}`} className="rounded-lg bg-white/10 px-2 py-1 font-mono text-xs text-white hover:bg-white/20">{c}</Link>)}
        </p>
      </PageHero>

      <section className="container-x py-14 pb-24">
        {param && !parcel && (
          <div className="card mx-auto max-w-lg p-10 text-center">
            <PackageX className="mx-auto h-12 w-12 text-ink-300" />
            <p className="mt-4 font-mono font-bold text-ink-900">{param}</p>
            <p className="mt-2 text-sm text-ink-500">{t('track.notFound')}</p>
          </div>
        )}

        {parcel && (
          <div className="grid gap-8 lg:grid-cols-[1fr_22rem] lg:items-start">
            <div className="card p-6 sm:p-8">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div>
                  <p className="text-xs font-semibold uppercase tracking-wider text-ink-300">{t('track.title')}</p>
                  <p className="font-mono text-2xl font-bold text-ink-900">{parcel.code}</p>
                </div>
                <div className="flex items-center gap-2">
                  <StatusBadge status={parcel.status} />
                  <button className="btn-ghost px-3 py-2" onClick={() => { navigator.clipboard?.writeText(window.location.href); setCopied(true); setTimeout(() => setCopied(false), 1500); }}>
                    {copied ? <Check className="h-4 w-4 text-emerald-600" /> : <Link2 className="h-4 w-4" />}<span className="hidden sm:inline">{copied ? t('send.copied') : t('track.share')}</span>
                  </button>
                </div>
              </div>
              <div className="mt-6"><RouteMap parcel={parcel} /></div>
              <div className="mt-8"><Timeline parcel={parcel} /></div>
            </div>

            <aside className="space-y-4">
              <div className="card divide-y divide-ink-100 p-0">
                {[
                  [CalendarClock, t('track.eta'), parcel.status === 'delivered' ? t('track.status.delivered') : eta],
                  [Zap, t('track.service'), t(`svc.${parcel.service}`)[0]],
                  [Truck, t('track.courier'), parcel.courier || '—'],
                  [Receipt, t('track.price'), money(parcel.price, lang)],
                ].map(([Icon, k, v]) => (
                  <div key={k} className="flex items-center gap-3 p-4">
                    <Icon className="h-5 w-5 text-brand-600" />
                    <span className="text-sm text-ink-500">{k}</span>
                    <span className="ml-auto text-right text-sm font-semibold capitalize text-ink-900">{v}</span>
                  </div>
                ))}
              </div>
              {parcel.status === 'delivered' && (
                <div className="card p-5">
                  <p className="font-semibold text-ink-900">{parcel.rating ? t('track.thanks') : t('track.rate')}</p>
                  <div className="mt-3"><Stars value={parcel.rating || 0} onRate={parcel.rating ? null : (n) => actions.rate(parcel.code, n)} /></div>
                </div>
              )}
              <Link to="/envoyer" className="btn-light w-full">{t('send.another')}<ArrowRight className="h-4 w-4" /></Link>
            </aside>
          </div>
        )}
      </section>
    </>
  );
}
