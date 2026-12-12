import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { Search, ChevronRight, RotateCcw, Package, Truck, PackageCheck, Wallet, Star } from 'lucide-react';
import { useT, money, useAgo } from '../i18n';
import { useStore, actions, STATUSES, useTick } from '../store';
import { PageHero, StatusBadge, useTitle } from '../components/ui';

export default function Staff() {
  const { t, lang } = useT();
  const ago = useAgo();
  useTick();
  useTitle(t('staff.title'));
  const parcels = useStore((s) => s.parcels);
  const [q, setQ] = useState('');
  const [status, setStatus] = useState('all');

  const list = useMemo(() => {
    const n = q.trim().toLowerCase();
    return parcels.filter((p) => (status === 'all' || p.status === status)
      && (!n || [p.code, p.from, p.to, p.sender.name, p.receiver.name].some((v) => v?.toLowerCase().includes(n))));
  }, [parcels, q, status]);

  const transit = parcels.filter((p) => !['created', 'delivered'].includes(p.status)).length;
  const done = parcels.filter((p) => p.status === 'delivered').length;
  const revenue = parcels.reduce((a, p) => a + p.price, 0);
  const rated = parcels.filter((p) => p.rating);
  const avg = rated.length ? (rated.reduce((a, p) => a + p.rating, 0) / rated.length).toFixed(1) : '—';
  const byCity = Object.entries(parcels.reduce((m, p) => ({ ...m, [p.from]: (m[p.from] || 0) + 1 }), {})).sort((a, b) => b[1] - a[1]).slice(0, 6);
  const max = byCity[0]?.[1] || 1;
  const counts = Object.fromEntries(STATUSES.map((s) => [s, parcels.filter((p) => p.status === s).length]));

  return (
    <>
      <PageHero eyebrow={t('nav.staff')} title={t('staff.title')} lead={t('staff.lead')}>
        <button onClick={() => actions.reset()} className="btn mt-8 bg-white/10 text-white hover:bg-white/20"><RotateCcw className="h-4 w-4" />{t('staff.reset')}</button>
      </PageHero>
      <section className="container-x relative z-10 -mt-10 pb-24">
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
          {[[Package, t('staff.total'), parcels.length], [Truck, t('staff.transit'), transit], [PackageCheck, t('staff.done'), done], [Wallet, t('staff.revenue'), money(revenue, lang)], [Star, t('staff.rating'), `${avg}/5`]].map(([Icon, k, v]) => (
            <div key={k} className="card p-5">
              <Icon className="h-5 w-5 text-brand-600" />
              <p className="mt-3 text-sm text-ink-500">{k}</p>
              <p className="font-display text-2xl font-bold text-ink-900">{v}</p>
            </div>
          ))}
        </div>

        <div className="mt-6 grid gap-6 xl:grid-cols-[1fr_17rem]">
          <div className="card overflow-hidden p-0">
            <div className="flex flex-col gap-3 border-b border-ink-100 p-4">
              <div className="relative flex-1">
                <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-ink-300" />
                <input value={q} onChange={(e) => setQ(e.target.value)} placeholder={t('staff.search')} className="input pl-10" aria-label={t('staff.search')} />
              </div>
              <div className="flex gap-1 overflow-x-auto">
                {['all', ...STATUSES].map((s) => (
                  <button key={s} onClick={() => setStatus(s)} className={`chip whitespace-nowrap px-3 py-2 ${status === s ? 'bg-ink-900 text-white' : 'bg-ink-100/70 text-ink-700 hover:bg-ink-100'}`}>
                    {s === 'all' ? t('acc.all') : t(`track.status.${s}`)} <span className="opacity-60">{s === 'all' ? parcels.length : counts[s]}</span>
                  </button>
                ))}
              </div>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full min-w-[720px] text-left text-sm">
                <thead className="bg-ink-100/40 text-xs uppercase tracking-wider text-ink-500">
                  <tr>{t('staff.cols').map((c, i) => <th key={i} className="px-4 py-3 font-semibold">{c}</th>)}</tr>
                </thead>
                <tbody className="divide-y divide-ink-100">
                  {list.map((p) => (
                    <tr key={p.code} className="hover:bg-ink-100/20">
                      <td className="whitespace-nowrap px-4 py-3"><Link to={`/suivi/${p.code}`} className="font-mono font-semibold text-ink-900 hover:text-brand-600">{p.code}</Link><p className="text-xs text-ink-300">{ago(p.createdAt)}</p></td>
                      <td className="whitespace-nowrap px-4 py-3 text-ink-700">{p.from} → {p.to}</td>
                      <td className="px-4 py-3 text-ink-700">{p.sender.name}</td>
                      <td className="px-4 py-3 text-ink-700">{t(`svc.${p.service}`)[0]}</td>
                      <td className="whitespace-nowrap px-4 py-3"><StatusBadge status={p.status} />{p.courier && <p className="mt-1 text-xs text-ink-300">{p.courier}</p>}</td>
                      <td className="whitespace-nowrap px-4 py-3 font-medium text-ink-900">{money(p.price, lang)}</td>
                      <td className="px-4 py-3 text-right">
                        {p.status !== 'delivered' && (
                          <button onClick={() => actions.advance(p.code)} className="btn-light whitespace-nowrap px-3 py-2 text-xs">{t('staff.advance')}<ChevronRight className="h-3.5 w-3.5" /></button>
                        )}
                      </td>
                    </tr>
                  ))}
                  {list.length === 0 && <tr><td colSpan={7} className="px-4 py-10 text-center text-ink-500">{t('staff.none')}</td></tr>}
                </tbody>
              </table>
            </div>
          </div>

          <div className="card h-fit p-5 xl:sticky xl:top-24">
            <p className="font-semibold text-ink-900">{t('staff.byCity')}</p>
            <ul className="mt-5 space-y-3">
              {byCity.map(([city, n]) => (
                <li key={city}>
                  <div className="flex justify-between text-sm"><span className="text-ink-700">{city}</span><span className="font-semibold text-ink-900">{n}</span></div>
                  <div className="mt-1.5 h-2 rounded-full bg-ink-100"><div className="h-2 rounded-full bg-brand-600" style={{ width: `${(n / max) * 100}%` }} /></div>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>
    </>
  );
}
